import test from 'node:test';
import assert from 'node:assert/strict';
import {invitationExpiresAt,invitationOpen,INVITATION_RENEWAL_MS} from '../src/server/listing-invitation.mjs';
import {moduleFixture} from '../scripts/workspace-fixtures.mjs';
const now=Date.now(),old=new Date(now-30*86400000).toISOString();
const expired=()=>({id:'invite',created_by:'admin',created_at:old,expires_at:new Date(now-86400000).toISOString(),lock_version:3,claimed_by:null,revoked_at:null});
test('renewal preserves creation history and caps validity at 14 days from explicit renewal',()=>{
 const row={...expired(),renewed_at:new Date(now).toISOString(),expires_at:new Date(now+60*86400000).toISOString()};
 assert.equal(invitationExpiresAt(row),now+INVITATION_RENEWAL_MS);
 assert.equal(invitationOpen(row,now+INVITATION_RENEWAL_MS-1),true);
 assert.equal(invitationOpen(row,now+INVITATION_RENEWAL_MS),false);
 assert.equal(invitationOpen({...row,revoked_at:old},now),false);
 assert.equal(invitationOpen({...row,claimed_by:'maker'},now),false);
 for(const renewed_at of ['invalid',new Date(now-40*86400000).toISOString()])assert.equal(invitationOpen({...row,renewed_at},now),false);
});
function fixture(record,options={}){
 let patch,writes=0;const filters=[];
 const q={select(){return q;},eq(k,v){filters.push([k,v]);return q;},is(k,v){filters.push([k,v]);return q;},update(value){patch=value;writes++;return q;},maybeSingle:async()=>({data:patch?(options.race?null:{id:'invite'}):record,error:null})};
 const scope={Date,Response,JSON,Number,INVITATION_RENEWAL_MS,invitationOpen,sameOrigin:()=>options.origin!==false,origin:()=> 'https://trymybuild.com',json:(b,s=200)=>Response.json(b,{status:s}),memberContext:async()=>({admin:options.admin!==false,user:{id:'founder',emailVerified:options.verified!==false},member:{id:'admin'},db:{from:()=>q}}),allowRequest:async()=>true,validId:()=>true};
 const POST=moduleFixture('src/pages/api/admin/listing-invitations.ts',['POST'],scope).POST;
 return {run:body=>POST({request:{text:async()=>JSON.stringify({id:'invite',action:'renew',version:3,...body})}}),state:()=>({patch,writes,filters})};
}
test('renewal endpoint changes only expiry, renewal timestamp and version behind founder/recipient-state guards',async()=>{
 const f=fixture(expired()),r=await f.run();assert.equal(r.status,200);
 const {patch,filters}=f.state();assert.deepEqual(Object.keys(patch).sort(),['expires_at','lock_version','renewed_at','updated_at']);
 assert.equal(Date.parse(patch.expires_at)-Date.parse(patch.renewed_at),14*86400000);assert.equal(patch.lock_version,4);
 assert.ok(filters.some(([k,v])=>k==='created_by'&&v==='admin'));assert.ok(filters.some(([k,v])=>k==='claimed_by'&&v===null));assert.ok(filters.some(([k,v])=>k==='revoked_at'&&v===null));assert.ok(filters.some(([k,v])=>k==='lock_version'&&v===3));
});
test('renewal refuses wrong origin, non-admin, unverified, missing, claimed, revoked, open and conflicting records',async()=>{
 for(const options of [{origin:false},{admin:false},{verified:false}]){const f=fixture(expired(),options);assert.equal((await f.run()).status,403);assert.equal(f.state().writes,0);}
 for(const row of [null,{...expired(),claimed_by:'maker'},{...expired(),revoked_at:old},{...expired(),created_at:new Date(now).toISOString(),expires_at:new Date(now+86400000).toISOString()}]){const f=fixture(row);assert.equal((await f.run()).status,409);assert.equal(f.state().writes,0);}
 assert.equal((await fixture(expired()).run({version:undefined})).status,400);
 assert.equal((await fixture(expired(),{race:true}).run()).status,409);
});
