import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
import {moduleFixture} from '../scripts/workspace-fixtures.mjs';
import * as attribution from '../src/server/analytics-attribution.mjs';
import {feedbackDestination} from '../src/server/feedback-policy.mjs';
const secret='only-for-tests-a-secret-longer-than-32-characters';
const now=Date.now();
const chalk={source:'ig',medium:'paid_social',campaign:'trymybuild_video_test_20261021',content:'chalkboard',at:now};
const query='?utm_source=ig&utm_medium=paid_social&utm_campaign=trymybuild_video_test_20261021&utm_content=chalkboard&email=private@example.com&fbclid=secret';
function context(initial={}) {
 const values=new Map(Object.entries(initial)),writes=[];
 return {values,writes,url:new URL('https://trymybuild.com/auth/callback'),cookies:{get:name=>values.has(name)?{value:values.get(name)}:undefined,set(name,value,options){values.set(name,value);writes.push({name,value,options});},delete:name=>values.delete(name)},redirect:(path,status)=>new Response(null,{status,headers:{location:path}})};
}
function consented(value=chalk){return context({cw_analytics_consent:'granted',cw_analytics_attribution:encodeURIComponent(JSON.stringify(value))});}
test('closed campaign vocabulary excludes identity and rejects mixed, stale and future values',()=>{
 assert.deepEqual(attribution.approvedAttribution({...chalk,email:'secret',url:'private'},now),chalk);
 for(const value of [{...chalk,content:'private@example.com'},{...chalk,source:'facebook'},{...chalk,at:now-attribution.attributionLifetime},{...chalk,at:now+1},{...chalk,source:'youtube'}])assert.equal(attribution.approvedAttribution(value,now),null);
});
test('consented labels survive auth with a signed, short-lived cookie; withdrawal and tampering reject',()=>{
 const c=consented();attribution.captureAuthAttribution(c,secret,now);
 assert.deepEqual(attribution.takeAuthAttribution(c,secret,now+1),chalk);assert.equal(c.values.has('cw_auth_analytics'),false);
 for(const mode of ['tamper','withdraw','expire']){
  const c=consented();attribution.captureAuthAttribution(c,secret,now);
  if(mode==='tamper')c.values.set('cw_auth_analytics',c.values.get('cw_auth_analytics')+'x');
  if(mode==='withdraw')c.values.delete('cw_analytics_consent');
  assert.equal(attribution.takeAuthAttribution(c,secret,mode==='expire'?now+600000:now+1),null);
 }
 const c2=context();attribution.captureAuthAttribution(c2,secret,now);assert.equal(c2.values.has('cw_auth_analytics'),false);
});
test('only a newly created account gets a receipt; receipt binds user, expires and is consumed',()=>{
 const c=consented();
 assert.equal(attribution.queueSignupMeasurement(c,'u1',false,chalk,secret,now),undefined);assert.equal(c.values.has('cw_signup_measurement'),false);
 assert.equal(attribution.queueSignupMeasurement(c,'u1',true,chalk,secret,now,'/dashboard?listing=private'),true);
 const proof=c.values.get('cw_signup_measurement');assert.ok(c.writes.at(-1).options.httpOnly);assert.ok(c.writes.at(-1).options.secure);
 assert.equal(attribution.takeSignupMeasurement(c,'u2',secret,now+1),null);
 c.values.set('cw_signup_measurement',proof);const result=attribution.takeSignupMeasurement(c,'u1',secret,now+1);
 assert.deepEqual(result.attribution,chalk);assert.equal(result.destination,'/dashboard?listing=private');assert.ok(result.nonce);
 assert.equal(attribution.takeSignupMeasurement(c,'u1',secret,now+2),null);
 c.values.set('cw_signup_measurement',proof);assert.equal(attribution.takeSignupMeasurement(c,'u1',secret,now+600000),null);
 c.values.set('cw_signup_measurement',proof);c.values.delete('cw_analytics_consent');assert.equal(attribution.takeSignupMeasurement(c,'u1',secret,now+1),null);
});
test('existing members and concurrent account insert retries are never marked as created',async()=>{
 for(const mode of ['existing','new','race']){
  const member={id:'member',account_status:'active',system_role:'member'};
  const db={from(table){let inserting=false;const q={select:()=>q,eq:()=>q,maybeSingle:async()=>({data:mode==='existing'||(inserting&&mode==='new')?member:null,error:null}),upsert:()=>{inserting=true;return q;},single:async()=>({data:member,error:null}),then:resolve=>Promise.resolve({error:null}).then(resolve)};return q;}};
  const {ensureMember}=moduleFixture('src/server/database.ts',['ensureMember'],{createClient:()=>db,env:()=>'',isFounder:()=>false});
  assert.equal((await ensureMember({id:'u1'})).created,mode==='new');
 }
});
test('callback counts only verified successful new accounts; failed auth and existing sign-ins do not count',async()=>{
 for(const mode of ['new','existing','unverified','failure']){
  const c=consented();attribution.captureAuthAttribution(c,secret);
  c.values.set('cw_auth_state','valid-state');c.values.set('cw_auth_verifier','verifier');
  c.url=new URL('https://trymybuild.com/auth/callback?code=good&state=valid-state');c.request=new Request(c.url);
  const user={id:'u1',emailVerified:mode!=='unverified'};
  const scope={...attribution,Date,URL,env:()=>secret,feedbackDestination:()=>'/dashboard',equalState:(a,b)=>a===b,authReady:()=>true,authMessage:(_,status=503)=>new Response('Unavailable',{status}),databaseReady:()=>true,database:()=>({}),workos:()=>({userManagement:{authenticateWithCode:async()=>{if(mode==='failure')throw Error('fail');return{user,sealedSession:'session'};}}}),ensureMember:async()=>({id:'member',created:mode==='new'}),claimGuestComments:async()=>{},SESSION_COOKIE:'cw_session',cookieOptions:()=>({}),validProof:()=>false,setupLanguage:()=> 'en',origin:()=>c.url.origin,sendAccountSetupWelcome:async()=>{},console};
  const {GET}=moduleFixture('src/pages/auth/callback.ts',['GET'],scope);const response=await GET(c);
  assert.equal(c.values.has('cw_signup_measurement'),mode==='new');
  assert.equal(response.headers.get('location'),mode==='new'?'/auth/analytics-complete':mode==='existing'?'/dashboard':null);
 }
});
test('completion receipt renders only a neutral measurement page, is single-use, and safely preserves destination',async()=>{
 const c=consented();attribution.queueSignupMeasurement(c,'u1',true,chalk,secret,Date.now(),'/dashboard?view=creator');
 const {GET}=moduleFixture('src/pages/auth/analytics-complete.ts',['GET'],{currentUser:async()=>({id:'u1'}),env:()=>secret,takeSignupMeasurement:attribution.takeSignupMeasurement,feedbackDestination,htmlEscape:s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;'),Response,JSON});
 const response=await GET(c),html=await response.text();assert.match(html,/id="analytics-signup"/);assert.match(html,/Your account is ready/);assert.doesNotMatch(html,/u1|sealedSession|workos_user_id/);assert.equal(response.headers.get('cache-control'),'private, no-store');
 assert.equal((await GET(c)).headers.get('location'),'/');
});
function browser({consent='granted',search=query,path='/',local=new Map(),completion=null,referrer='https://unassuming-pencil-60.authkit.app/private?email=secret'}={}){
 if(consent!==null)local.set('cw-analytics-consent',consent);
 let time=now,interval=null;const requests=[],scripts=[],listeners=new Map(),elements=[],cookies=new Map(),redirects=[];
 const storage={getItem:k=>local.get(k)||null,setItem:(k,v)=>local.set(k,v),removeItem:k=>local.delete(k)};
 const document={visibilityState:'visible',referrer,querySelector:s=>s==='#analytics-signup'&&completion?{textContent:JSON.stringify(completion)}:null,addEventListener:(name,fn)=>{const all=listeners.get(name)||[];all.push(fn);listeners.set(name,all);},createElement:tag=>{const e={tag,setAttribute(){},addEventListener(name,fn){this[name]=fn;},append(){},remove(){}};elements.push(e);return e;},head:{append:e=>scripts.push(e)},body:{append(){}}};
 Object.defineProperty(document,'cookie',{get:()=>[...cookies].map(([k,v])=>k+'='+v).join('; '),set:value=>{const [pair,...attrs]=value.split(';'),[k,...v]=pair.split('=');if(attrs.some(a=>a.trim()==='Max-Age=0'))cookies.delete(k);else cookies.set(k,v.join('='));}});
 class FakeDate extends Date { static now(){return time;} }
 const c={Date:FakeDate,URL,URLSearchParams,localStorage:storage,location:{pathname:path,origin:'https://trymybuild.com',protocol:'https:',hostname:'trymybuild.com',search,replace:href=>redirects.push(href)},document,setInterval:fn=>(interval=fn,1),clearInterval:()=>{interval=null;},setTimeout(){},fetch:async(url,options)=>{requests.push([url,options]);return{json:async()=>({measurementId:'G-TEST'})};}};
 c.window=c;vm.runInNewContext(readFileSync(new URL('../analytics.js',import.meta.url),'utf8'),c);
 const settle=()=>new Promise(resolve=>setImmediate(resolve));
 return{c,local,cookies,elements,requests,scripts,redirects,settle,calls:()=>Array.from(c.dataLayer||[],v=>Array.from(v)),tick(seconds){for(let i=0;i<seconds;i++){time+=1000;interval?.();}},visibility(value){document.visibilityState=value;for(const fn of listeners.get('visibilitychange')||[])fn();},settings(){for(const fn of listeners.get('click')||[])fn({target:{closest:s=>s==='[data-analytics-settings]'?{}:null}});}};
}
test('unknown/denied consent writes no campaign labels, loads no Google and records no events',async()=>{
 for(const consent of [null,'denied']){const b=browser({consent});await b.settle();assert.equal(b.scripts.length,0);assert.equal(b.calls().length,0);assert.equal(b.local.has('cw-analytics-attribution'),false);assert.equal(b.cookies.has('cw_analytics_attribution'),false);}
});
test('consented landing survives untagged navigation and auth return without private URLs or login referrals',async()=>{
 const b=browser();await b.settle();assert.ok(b.cookies.has('cw_analytics_attribution'));assert.equal(b.calls().filter(c=>c[1]==='ad_landing').length,1);
 const next=browser({search:'',local:b.local});await next.settle();const config=next.calls().find(c=>c[0]==='config')[2];assert.equal(config.campaign_content,'chalkboard');assert.equal(config.page_referrer,'');assert.equal(config.ignore_referrer,true);assert.equal(next.calls().filter(c=>c[1]==='ad_landing').length,0);
 assert.doesNotMatch(JSON.stringify([...b.calls(),...next.calls()]),/private@example|fbclid|secret|authkit\.app/);
 const unknown=browser({search:query.replace('chalkboard','unknown'),local:b.local});await unknown.settle();assert.equal(unknown.calls().find(c=>c[0]==='config')[2].campaign_content,undefined);
});
test('engagement requires ten active visible seconds and emits once; hidden time is excluded',async()=>{
 const b=browser();await b.settle();b.tick(5);b.visibility('hidden');b.tick(30);b.visibility('visible');b.tick(4);assert.equal(b.calls().filter(c=>c[1]==='engaged_visit').length,0);b.tick(1);b.tick(20);assert.equal(b.calls().filter(c=>c[1]==='engaged_visit').length,1);
});
test('withdrawal clears optional attribution, stops events, and removes protected receipts',async()=>{
 const b=browser();await b.settle();b.settings();const panel=b.elements.find(e=>e.className==='analytics-choice');panel.click({target:{closest:()=>({dataset:{consent:'denied'}})}});const count=b.calls().length;b.tick(20);assert.equal(b.calls().length,count);assert.equal(b.cookies.has('cw_analytics_attribution'),false);assert.equal(b.local.has('cw-analytics-attribution'),false);assert.ok(b.requests.some(([u,o])=>u==='/api/analytics-consent'&&o.method==='DELETE'));assert.equal(b.c['ga-disable-G-TEST'],true);
});
test('new-account completion queues one attributed signup without nonce, identity or private destination in GA',async()=>{
 const completion={attribution:chalk,nonce:'receipt-test',destination:'/dashboard?private=secret'};
 const b=browser({search:'',path:'/auth/analytics-complete',completion});await b.settle();const signup=b.calls().filter(c=>c[1]==='sign_up');assert.equal(signup.length,1);assert.equal(signup[0][2].campaign_content,'chalkboard');assert.equal(signup[0][2].method,'authkit');assert.equal(b.calls().filter(c=>c[1]==='page_view').length,0);assert.doesNotMatch(JSON.stringify(b.calls()),/receipt-test|dashboard|private=|secret/);
 const repeat=browser({search:'',path:'/auth/analytics-complete',completion,local:b.local});await repeat.settle();assert.equal(repeat.calls().filter(c=>c[1]==='sign_up').length,0);assert.deepEqual(repeat.redirects,['/dashboard?private=secret']);
 const denied=browser({consent:'denied',search:'',path:'/auth/analytics-complete',completion});await denied.settle();assert.equal(denied.scripts.length,0);assert.equal(denied.calls().length,0);
});
test('private dashboards never load Google Analytics or record private activity',async()=>{
 const b=browser({path:'/dashboard/messages',search:'?thread=private',completion:null});await b.settle();assert.equal(b.scripts.length,0);assert.equal(b.calls().length,0);assert.equal(b.requests.length,0);
});

test('new consent remembers only the first allowed source label and withdrawal clears it', async () => {
 for (const [search,referrer,expected] of [
  ['','https://www.google.com/search?q=private','Google'],
  ['?utm_source=reddit','https://example.com/','Reddit'],
  ['?utm_source=secret@example.com','','Other tagged link'],
  ['','https://unlisted.example/private','Other referring site'],
  ['','','Direct or unreported']
 ]) {
  const b=browser({consent:null,search,referrer,path:'/article'});
  assert.equal(b.cookies.has('cw_signup_source'),false);
  const panel=b.elements.find(e=>e.className==='analytics-choice');
  panel.click({target:{closest:()=>({dataset:{consent:'granted'}})}});
  const stored=b.cookies.get('cw_signup_source');
  assert.equal(decodeURIComponent(stored),expected);
  assert.equal(attribution.signupSource(context({cw_signup_source:stored,cw_analytics_consent:'granted'})),expected);
  assert.equal(attribution.signupSource(context({cw_signup_source:stored})),null);
  b.c.document.referrer='https://facebook.com';
  panel.click({target:{closest:()=>({dataset:{consent:'granted'}})}});
  assert.equal(b.cookies.get('cw_signup_source'),stored);
  panel.click({target:{closest:()=>({dataset:{consent:'denied'}})}});
  assert.equal(b.cookies.has('cw_signup_source'),false);
  assert.equal(b.scripts.length,0);
 }
 assert.equal(attribution.signupSource(context({cw_signup_source:'some@example.com',cw_analytics_consent:'granted'})),null);
});
