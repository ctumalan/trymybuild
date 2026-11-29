import test from 'node:test';
import assert from 'node:assert/strict';
import {invitationProgress,progressLabel} from '../src/server/invitation-progress.mjs';
import {moduleFixture,mockDatabase} from '../scripts/workspace-fixtures.mjs';
import {invitationOpen,invitationExpiresAt} from '../src/server/listing-invitation.mjs';
import {setupLanguage,invitationSetupPath} from '../src/server/setup-language.mjs';
import {feedbackDestination} from '../src/server/feedback-policy.mjs';
const e=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const token='77777777-7777-4777-8777-777777777777.'+'a'.repeat(64);
const base={id:'invite',created_by:'admin',title:'Sample',recipient_email:'maker@example.invalid',created_at:new Date().toISOString(),expires_at:new Date(Date.now()+86400000).toISOString(),claimed_by:null,project_id:null,revoked_at:null};
const member={id:'member',workos_user_id:'user',account_status:'active',created_at:new Date().toISOString()};
const identity={id:'user',email:'maker@example.invalid',emailVerified:true};
const lookup=async()=>({data:[identity]});
function helpers(){const scope={URL,e,invitationOpen,invitationSetupPath,setupLanguage,signedInvitation:()=>token,console};return moduleFixture('src/server/pending-invitations.ts',['resumeInvitationDestination','pendingInvitations'],scope);}
const context={url:new URL('https://trymybuild.com/auth/callback'),request:new Request('https://trymybuild.com/auth/callback',{headers:{'accept-language':'es'}})};
test('exact verified email plus a TryMyBuild account identifies registered but unsaved creators',async()=>{
 const db=mockDatabase({users:[member],projects:[]});const progress=(await invitationProgress(db,[base],lookup)).get('invite');
 assert.equal(progress.registration,'registered');assert.equal(progress.saved,false);assert.equal(progress.published,false);assert.equal(progress.needsSave,true);assert.equal(progressLabel(progress),'Registered · needs to save');
});
test('absent, mismatched, unverified and provider-only accounts remain distinct',async()=>{
 for(const [data,users,status] of [[[],[],'not_found'],[[{...identity,email:'other@example.invalid',firstName:'maker'}],[],'not_found'],[[{...identity,emailVerified:false}],[],'unverified'],[[identity],[],'unfinished'],[[identity],[{...member,account_status:'suspended'}],'restricted']]){
  const state=(await invitationProgress(mockDatabase({users}),[base],async()=>({data}))).get(base.id);assert.equal(state.registration,status);assert.equal(state.needsSave,false);
 }
 const mixed=(await invitationProgress(mockDatabase({users:[member]}),[base],async()=>({data:[{...identity,email:' MAKER@EXAMPLE.INVALID '}]}))).get(base.id);assert.equal(mixed.registration,'registered');
});
test('service errors, timeouts, ambiguous identities and partial pagination never imply no signup',async()=>{
 for(const lookupUsers of [async()=>{throw Error('provider down');},async()=>({data:[identity,{...identity,id:'another'}]}),async()=>({data:[],listMetadata:{after:'another-page'}}),()=>new Promise(()=>{})]){
  const state=(await invitationProgress(mockDatabase({users:[member]}),[base],lookupUsers,10)).get(base.id);assert.equal(state.registration,'unknown');assert.equal(state.needsSave,false);
 }
 const badDb={from(){return{select(){return this;},in:async()=>({error:{message:'down'}})}}};
 assert.equal((await invitationProgress(badDb,[base],lookup)).get(base.id).registration,'unknown');
});
test('saving and publication use the invitation-linked app and matching owner only',async()=>{
 const saved={...base,claimed_by:'member',project_id:'project'};
 for(const [projects,published,missing] of [[[{id:'project',owner_user_id:'member',slug:'sample',listing_status:'draft',visibility:'draft'}],false,false],[[{id:'project',owner_user_id:'member',listing_status:'published',visibility:'public'}],true,false],[[{id:'project',owner_user_id:'foreign',listing_status:'published',visibility:'public'}],null,true],[[],null,true]]){
  const state=(await invitationProgress(mockDatabase({users:[member],projects}),[saved],lookup)).get(base.id);assert.equal(state.saved,true);assert.equal(state.published,published);assert.equal(state.projectMissing,missing);assert.equal(state.needsSave,false);
 }
});
test('expired and withdrawn invitations retain registration history without suggesting an invalid recovery',async()=>{
 for(const row of [{...base,expires_at:'2000-01-01'},{...base,revoked_at:new Date().toISOString()}]){
  const state=(await invitationProgress(mockDatabase({users:[member]}),[row],lookup)).get(base.id);assert.equal(state.registration,'registered');assert.equal(state.needsSave,false);assert.ok(['Expired','Withdrawn'].includes(progressLabel(state)));
 }
});
test('lookups are deduplicated per exact email and bounded to four simultaneous checks',async()=>{
 let active=0,max=0,calls=0;const rows=Array.from({length:9},(_,i)=>({...base,id:String(i),recipient_email:i===8?'person0@example.invalid':`person${i}@example.invalid`}));
 await invitationProgress(mockDatabase({}),rows,async()=>{calls++;active++;max=Math.max(max,active);await new Promise(r=>setTimeout(r,2));active--;return{data:[]};});assert.equal(calls,8);assert.ok(max<=4);
});
test('generic sign-in resumes one verified matching invitation while deliberate destinations are preserved',async()=>{
 const db=mockDatabase({listing_invitations:[base]});const {resumeInvitationDestination}=helpers();
 for(const destination of ['/?account=1','/dashboard','/dashboard/overview','/dashboard?view=creator'])assert.equal(await resumeInvitationDestination(db,identity,destination,context),invitationSetupPath(token,'es',true));
 for(const destination of ['/dashboard/security','/projects/sample','/tell/sample','/dashboard/messages','/dashboard/publish?project=sample'])assert.equal(await resumeInvitationDestination(db,identity,destination,context),destination);
 for(const user of [{...identity,email:'other@example.invalid'},{...identity,emailVerified:false}])assert.equal(await resumeInvitationDestination(db,user,'/dashboard',context),'/dashboard');
});
test('multiple invitations retain the chooser and explicit invitation intent preserves language and share action',async()=>{
 const {resumeInvitationDestination}=helpers();const db=mockDatabase({listing_invitations:[base,{...base,id:'second'}]});
 assert.equal(await resumeInvitationDestination(db,identity,'/dashboard',context),'/dashboard');
 const original='/listing-invitation/'+token+'?lang=en&share=copy';const result=await resumeInvitationDestination(db,identity,original,context);assert.equal(result,original+'&step=save');assert.equal(feedbackDestination(result),result);
});
test('admin progress is protected, displays independent stages and separates delivery from invitation creation',async()=>{
 const scope={URL,Date,Response,e,invitationProgress,progressLabel,invitationSetupPath,invitationOpen,invitationExpiresAt,signedInvitation:()=>token,origin:()=> 'https://trymybuild.com',validId:()=>true,invitationFields:()=>'',invitationPreview:()=>'',invitationAssets:'',adminSurface:(_title,html)=>new Response(html),unavailable:()=>new Response('unavailable',{status:503}),signIn:()=>new Response('signin',{status:401})};
 Object.assign(scope,moduleFixture('src/server/invitation-progress-view.ts',['adminProgressStages','adminProgressDetail'],scope));
 let role='guest',lookups=0;
 scope.workos=()=>({userManagement:{listUsers:async()=>{lookups++;return lookup();}}});scope.memberContext=async()=>role==='guest'?null:{admin:role==='admin',member:{id:'admin'},db:mockDatabase({listing_invitations:[base],users:[member],projects:[]})};
 const {GET}=moduleFixture('src/pages/admin/invitations.ts',['GET'],scope);
 const ctx={url:new URL('https://trymybuild.com/admin/invitations')};assert.equal((await GET(ctx)).status,401);role='member';assert.equal((await GET(ctx)).status,403);assert.equal(lookups,0);
 role='admin';const html=await(await GET(ctx)).text();assert.match(html,/Registered · needs to save/);assert.match(html,/App not saved/);assert.match(html,/Not published/);assert.match(html,/Delivery is not recorded here/);assert.doesNotMatch(html,/Awaiting creator|Email sent/);
 const detail=await(await GET({url:new URL('https://trymybuild.com/admin/invitations?id=invite')})).text();assert.match(detail,/step=save/);assert.match(detail,/Email delivery/);assert.match(detail,/Not recorded here/);
});
test('creator milestones show completed account and current save action without automatically claiming',()=>{
 const {creatorInvitationProgress}=moduleFixture('src/server/invitation-progress-view.ts',['creatorInvitationProgress'],{e,progressLabel});
 const html=creatorInvitationProgress(true,false,false,'es');assert.match(html,/aria-current="step"/);assert.match(html,/Cuenta/);assert.match(html,/Completado/);assert.match(html,/Guardar app/);assert.match(html,/Siguiente paso/);assert.match(html,/Publicar/);assert.doesNotMatch(html,/checked|form|submit/);
});

test('successful AuthKit callback uses recovery before final redirect without claiming or publishing',async()=>{
 const db=mockDatabase({listing_invitations:[base]});const {resumeInvitationDestination,pendingInvitations}=helpers();
 const values=new Map([['cw_auth_destination','/dashboard'],['cw_auth_state','state'],['cw_auth_verifier','verifier']]);
 const ctx={...context,url:new URL('https://trymybuild.com/auth/callback?code=code&state=state'),cookies:{get:k=>values.has(k)?{value:values.get(k)}:undefined,delete:k=>values.delete(k),set:(k,v)=>values.set(k,v)},redirect:(path,status)=>new Response(null,{status,headers:{location:path}})};
 const scope={URL,Date,console,Response,env:()=>'',signupSource:()=>null,takeAuthAttribution:()=>null,queueSignupMeasurement:()=>false,feedbackDestination,equalState:(a,b)=>a===b,authReady:()=>true,authMessage:()=>new Response('error',{status:400}),workos:()=>({userManagement:{authenticateWithCode:async()=>({user:identity,sealedSession:'fixture-session'})}}),databaseReady:()=>true,database:()=>db,ensureMember:async()=>({id:'member',created:false}),claimGuestComments:async()=>{},SESSION_COOKIE:'session',cookieOptions:()=>({}),validProof:()=>false,sendAccountSetupWelcome:async()=>{},setupLanguage,origin:()=>context.url.origin,resumeInvitationDestination,pendingInvitations};
 const {GET}=moduleFixture('src/pages/auth/callback.ts',['GET'],scope);const response=await GET(ctx);assert.equal(response.status,303);assert.equal(response.headers.get('location'),invitationSetupPath(token,'es',true));assert.equal(db.calls.filter(call=>['insert','update','rpc'].includes(call[1])).length,0);
});

test('already authenticated general sign-in also resumes the invitation',async()=>{
 const db=mockDatabase({listing_invitations:[base]});const {resumeInvitationDestination}=helpers();
 const scope={authReady:()=>true,feedbackDestination,currentUser:async()=>identity,databaseReady:()=>true,database:()=>db,resumeInvitationDestination};
 const {GET}=moduleFixture('src/pages/auth/sign-in.ts',['GET'],scope);
 const response=await GET({...context,url:new URL('https://trymybuild.com/auth/sign-in'),redirect:(path,status)=>new Response(null,{status,headers:{location:path}})});assert.equal(response.headers.get('location'),invitationSetupPath(token,'es',true));
});
