// Local test fixtures only. The production build does not copy this file.
import {readFileSync} from 'node:fs';
import {stripTypeScriptTypes} from 'node:module';
import vm from 'node:vm';
import '../project-view.js';
import '../project-media.js';
import {randomUUID} from 'node:crypto';
import {socialCopy,socialImageUrl,socialPageUrl} from '../src/server/social-share.mjs';
import * as policy from '../src/server/feedback-policy.mjs';
import {sessionLabel,signInDescription} from '../src/server/account-security.mjs';
import {setupLanguage,invitationSetupPath,publishSetupPath} from '../src/server/setup-language.mjs';
import {invitationOpen} from '../src/server/listing-invitation.mjs';
import {profileCompletion,projectCompletion} from '../src/server/setup-completion.mjs';
export const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
export function moduleFixture(path,names,scope){
 const source=read(path).replace(/^import .*;\n/gm,'').replace(/^export \{.*\};\n/gm,'').replaceAll('export ','');
 return vm.runInNewContext(stripTypeScriptTypes('(function(){'+source+';return {'+names.join(',')+'};})()'),scope);
}
export function mockDatabase(tables,rpcs={}){
 const calls=[];
 return {calls,from(table){let rows=[...(tables[table]||[])],range=null,head=false;const q={select(fields,options={}){head=!!options.head;calls.push([table,'select',fields]);return q;},eq(k,v){calls.push([table,'eq',k,v]);rows=rows.filter(r=>r[k]===v);return q;},neq(k,v){rows=rows.filter(r=>r[k]!==v);return q;},is(k,v){rows=rows.filter(r=>r[k]===v);return q;},in(k,v){rows=rows.filter(r=>v.includes(r[k]));return q;},lte(k,v){rows=rows.filter(r=>r[k]<=v);return q;},order(){return q;},limit(n){range=[0,n];return q;},range(a,b){range=[a,b+1];return q;},maybeSingle:async()=>({data:rows[0]||null,error:null}),single:async()=>({data:rows[0]||null,error:null}),then(resolve){return Promise.resolve({data:head?null:range?rows.slice(...range):rows,count:rows.length,error:null}).then(resolve);}};return q;},async rpc(name,args){calls.push([name,args]);return {data:rpcs[name]?.(args)||[],error:null};}};
}
export function workspaceFixtures(){
 const e=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const owner='22222222-2222-4222-8222-222222222222',author='33333333-3333-4333-8333-333333333333',id='11111111-1111-4111-8111-111111111111',now='2026-09-12T16:00:00Z';
 const samples=[['Grocery planner','Plan the week with your whole family'],['Trip notebook','Keep reservations, packing notes, and daily plans together'],['Shared family calendar','Coordinate school, work, and family events in one place'],['Long project name','Check how longer app names fit inside compact cards'],['Weather notes','Record local conditions and compare changing patterns'],['Reading list','Keep the books you want to read organized']];
 const projects=samples.map(([title,headline],i)=>({id:randomUUID(),slug:'sample-'+i,title,owner_user_id:owner,visibility:'public',category:'Family life',listing_status:['published','draft','in_review'][i%3],price_label:'Free + paid options',preview_public_url:i%2?'':'/assets/previews/stackscout.png',preview_path:'',is_studio:false,published_at:i%3===0?now:null,lock_version:0,updated_at:now,summary:headline,headline,help_text:headline,first_try:'Try the main task and note what feels unclear',saved_projects:[{count:3+i}],project_experiences:[{count:i}],creator_feedback:[{count:2}]}));
 projects.push({...projects[0],slug:'sample-guest',id:randomUUID(),title:'Daily sketchbook',headline:'Capture one small drawing idea each day',summary:'Capture one small drawing idea each day',help_text:'Build a simple daily creative habit',first_try:'Add today’s sketch idea',owner_user_id:author});
 const feedback={id,project_slug:'sample-0',author_user_id:author,helpful:'somewhat',price:'free',attempt:'completed',focus:'ease',visibility:'private',moderation_status:'pending',message:'I tried adding a grocery list but could not find the save button.',created_at:now};
 const sampleComments=['The weekly layout was clear, but I missed the save action on my first try.','I understood the trip sections quickly. A packing-list shortcut would help.','The shared calendar made conflicts easy to spot.','The longer app name still felt readable on the card.','Comparing yesterday with today was the most useful part.','I would like a faster way to mark a book as finished.'];
 const tables={projects,creator_feedback:[feedback],profiles:[{user_id:owner,slug:'sample-creator',display_name:'Sample Creator',is_public:true,identity_label:'Building useful everyday tools',bio:'Local visual test profile.',avatar_path:'/assets/avatars/sun.svg',website:''},{user_id:author,slug:'sample-reviewer',display_name:'Sample Reviewer',is_public:true}],saved_projects:[{user_id:owner,project_slug:'sample-guest',created_at:now}],notifications:[],support_cases:[],feedback_replies:[],feedback_qualifications:[{feedback_id:id,status:'qualified',reason:'Original firsthand review'}],feedback_ratings:[],project_experiences:sampleComments.map((response,i)=>({id:randomUUID(),project_slug:'sample-'+i,author_user_id:author,response,moderation_status:i%2?'published':'pending',created_at:new Date(Date.parse(now)-i*86400000).toISOString()})),account_deletion_requests:[]};
 const db=mockDatabase(tables,{cw_badge_progress:()=>[{reviews:2,creators:1,has_published:true,ownership_confirmed:false,verified:false,case_id:null}],cw_project_unread:()=>projects.map(p=>({slug:p.slug,unread_count:2})),cw_combined_inbox:args=>{const row={id,project_slug:'sample-0',kind:'project',title:'Grocery planner',counterpart:'Sample Reviewer',last_message:feedback.message,last_at:now,unread:true,total_count:1},term=String(args.p_project||'').toLowerCase();return args.p_kind==='direct'||args.p_unread&&!row.unread||term&&!`${row.title} ${row.counterpart}`.toLowerCase().includes(term)?[]:[row];}});
 const user={id:'fixture-user',firstName:'Sample',email:'sample@example.invalid',emailVerified:true},member={id:owner};
 const scope={CWProjectView:globalThis.CWProjectView,setupLanguage,invitationSetupPath,publishSetupPath,invitationOpen,signedInvitation:id=>id+'.'+'a'.repeat(64),...policy,socialCopy,socialImageUrl,socialPageUrl,e,Response,URL,URLSearchParams,Date,randomUUID,console,sessionLabel,signInDescription,profileCompletion,projectCompletion,memberContext:async()=>({user,member,db,admin:true}),currentUser:async()=>user,ensureMember:async()=>member,database:()=>db,databaseReady:()=>true,env:()=>'',isFounder:()=>true,adminUser:async()=>user,creditSummary:async()=>({balance:12}),accountSession:async()=>({user,sessionId:'fixture-session',authenticationMethod:'GoogleOAuth'}),validProof:()=>false,workos:()=>({userManagement:{listSessions:async()=>({autoPagination:async()=>[1,2].map(i=>({id:i===1?'fixture-session':'other',userId:user.id,status:'active',authMethod:'GoogleOAuth',createdAt:now,userAgent:'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/153.0.0.0 Safari/537.36'}))})}})};
 Object.assign(scope,moduleFixture('src/server/feedback-ui.ts',['surface','adminSurface','signals','feedbackCard','pages','pageNumber','signIn','unavailable'],scope));
 Object.assign(scope,moduleFixture('src/server/project-requests.ts',['activeFeedbackRequest','requestState','feedbackRequestAction','trialBrief'],scope));
 Object.assign(scope,moduleFixture('src/server/direct-messages.ts',['directComposer','directThread','directConversation'],scope));
 Object.assign(scope,moduleFixture('src/server/dashboard-cards.ts',['OWNED_CARD_FIELDS','shortStatus','miniPreview','projectActions','ownedProjectCard','overviewProjectCard','performancePanel','replyComposer','savedReviewComposer'],scope));
 Object.assign(scope,moduleFixture('src/server/verification.ts',['verificationProgress','verificationCard','verificationSummaryCard'],scope));
 Object.assign(scope,moduleFixture('src/server/quick-feedback-view.ts',['quickFeedbackPanel'],scope));
 Object.assign(scope,moduleFixture('src/server/pending-invitations.ts',['pendingInvitations','pendingInvitationNotice'],scope));
 Object.assign(scope,moduleFixture('src/server/workspace.ts',['workspace','notice','empty'],scope));
 Object.assign(scope,moduleFixture('src/server/conversation.ts',['conversation'],scope));
 Object.assign(scope,moduleFixture('src/server/credit-rules.ts',['creditRules','creditSummaryCopy'],scope));
  Object.assign(scope,moduleFixture('src/server/maker-exchange-view.ts',['exchangeStatus','exchangeJoinForm','exchangeHowItWorks'],scope));
 Object.assign(scope,moduleFixture('src/server/community-map.ts',['communityMap'],scope));
 Object.assign(scope,moduleFixture('src/server/credit-explainer.ts',['creditExplainer'],scope));
 Object.assign(scope,moduleFixture('src/server/public-comment-ui.ts',['publicCommentComposer','projectFeedbackActions'],scope));
 Object.assign(scope,moduleFixture('src/server/catalog-db.ts',['toClientProject'],scope));
 Object.assign(scope,moduleFixture('src/server/project-detail-ui.ts',['projectDetailTitle','projectDetailContent','projectConversation','projectTheme'],scope));
 Object.assign(scope,moduleFixture('src/server/project-ui.ts',['projectCard','discoveryCard','publicActions'],scope));
 scope.creditSummary=async()=>({balance:12,slots:3,used:2,eligible:7,towardNext:2,verification:{earned:18,hasPublished:true,verified:false,caseId:null,eligible:false},projects,requests:[],qualifications:[]});
 scope.feedbackQueue=async()=>[];
 tables.users=[{id:owner,account_status:'active'},{id:author,account_status:'active'}];
 scope.STUDIO={slug:'creatorworks-studio',name:'TryMyBuild Studio'};
 Object.assign(scope,moduleFixture('src/server/invitation-progress-view.ts',['creatorInvitationProgress'],scope));
 Object.assign(scope,moduleFixture('src/server/public-profile.ts',['publicProfile'],scope));
 scope.listPublished=async()=>projects.filter(p=>p.listing_status==='published').map(p=>({...p,name:p.title,preview:p.preview_public_url||'/assets/previews/stackscout.png',url:'https://example.invalid',stage:'New',price:'Free',saveCount:6,reviewCount:3,recentCommentCount:3,presentation:{headline:p.headline,help:p.help_text,firstTry:p.first_try},creator:{name:'Sample Creator',slug:'sample-creator',initials:'SC',label:'Local sample creator',verified:false}}));
 scope.invitationImageUrl=(p,base)=>new URL('/assets/previews/stackscout.png',base).href;
 scope.getPublishedProject=async slug=>(await scope.listPublished()).find(p=>p.slug===slug)||null;
 scope.origin=context=>context.url.origin;
 scope.getProjectRow=async slug=>projects.find(p=>p.slug===slug);
 const routes={};
 for(const [path,file,name='GET'] of [['/dashboard','src/server/dashboard-projects.ts','projectDashboard'],['/dashboard/overview','src/pages/dashboard/[section].ts'],['/dashboard/messages','src/pages/dashboard/messages.ts'],['/dashboard/profile','src/pages/dashboard/profile.ts'],['/dashboard/security','src/pages/dashboard/security.ts'],['/dashboard/project','src/pages/dashboard/project.ts'],['/admin','src/pages/admin/index.ts'],['/admin/project','src/pages/admin/project.ts'],['/dashboard/thread/'+id,'src/pages/dashboard/thread/[id].ts']])routes[path]=moduleFixture(file,[name],scope)[name];
 routes['/dashboard/exchange']=moduleFixture('src/pages/dashboard/exchange.ts',['GET'],scope).GET;
 routes['/api/suggested-testers']=async()=>Response.json({testers:[{slug:'sample-reviewer',name:'Sample Reviewer',label:'Building a daily creative tool',bio:'Ready to exchange practical feedback.',avatar:'',project:{slug:'sample-guest',title:'Daily sketchbook',category:'Productivity'}}]});
 routes['/dashboard/community']=moduleFixture('src/pages/dashboard/community.ts',['GET'],scope).GET;
 routes['/people/sample-creator']=moduleFixture('src/server/profile-view.ts',['profileView'],scope).profileView;
 routes['/projects/sample-0']=moduleFixture('src/pages/projects/[slug].ts',['GET'],scope).GET;
 routes['/tell/sample-0']=moduleFixture('src/pages/tell/[slug].ts',['GET'],scope).GET;
 return {scope,tables,db,id,owner,author,routes};
}
export function adminPeopleFixture(){
 const f=workspaceFixtures();
 const profiles=Array.from({length:15},(_,i)=>({user_id:`member-${i}`,display_name:i===3?'A creator with a longer public name':`Sample Member ${i+1}`,verified:i===2,users:{account_status:i===1?'suspended':'active',workos_user_id:i===0?'fixture-user':`user-${i}`,system_role:i===4?'admin':'member'}}));
 const projects=[{owner_user_id:'member-2',slug:'member-app',title:'Member app',summary:'A submitted app to inspect.',external_url:'https://example.invalid/member-app',preview_public_url:'/assets/previews/stackscout.png',listing_status:'in_review',ownership_status:'confirmed',updated_at:'2026-10-22T12:00:00Z'}],feedback_qualifications=[{user_id:'member-2',status:'qualified'}];
 const db=mockDatabase({profiles,projects,feedback_qualifications});
 const scope={...f.scope,...moduleFixture('src/server/feedback-ui.ts',['adminNavigation'],f.scope),memberContext:async()=>({user:{id:'fixture-user'},db,admin:true})};
 return {GET:moduleFixture('src/pages/admin/workspace.ts',['GET'],scope).GET,profiles,projects};
}
