import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {createHash} from 'node:crypto';
import {deliverEnquiry} from '../../src/lib/enquiryDelivery.ts';
import {setMeasurementPreference, recordSuccessfulInquiry} from '../../src/lib/googleAds.ts';
const sent=[], store=new Map(), scripts=[];
const context = vm.createContext({
  ContentService:{MimeType:{JSON:'json'},createTextOutput:s=>({setMimeType(){return JSON.parse(s)}})},
  Utilities:{DigestAlgorithm:{SHA_256:'sha256'},computeDigest:(_,s)=>Array.from(createHash('sha256').update(s).digest()),formatDate:()=> '20270101'},
  PropertiesService:{getScriptProperties:()=>({getProperties:()=>Object.fromEntries(store),getProperty:k=>store.get(k),deleteProperty:k=>store.delete(k),setProperties:obj=>Object.entries(obj).forEach(([k,v])=>store.set(k,v))})},
  LockService:{getScriptLock:()=>({tryLock:()=>true,releaseLock(){}})},MailApp:{getRemainingDailyQuota:()=>100,sendEmail:m=>sent.push(m)},
});
vm.runInContext(readFileSync(new URL('./Code.gs',import.meta.url),'utf8'),context);
const endpoint='https://script.google.com/macros/s/mock/exec';
const data=new FormData();
const values={inquiry_id:'INQ-01234567-0123-0123-0123-0123456789ab',service_id:'not_sure',full_name:'Test Inquiry',email:'test@example.invalid',current_location:'melbourne',work_rights:'prefer_to_discuss',privacy_consent:'yes',website_language:'en'};
for(const [k,v] of Object.entries(values))data.set(k,v);
const fakeFetch=async(_url,options)=>{
  const p={}; for(const [k,v] of options.body) (p[k]??=[]).push(v);
  const result=context.doPost({parameters:p,postData:{type:'application/x-www-form-urlencoded;charset=UTF-8',length:options.body.toString().length}});
  return {ok:true,redirected:true,url:'https://script.googleusercontent.com/macros/echo',headers:new Headers({'content-type':'application/json'}),status:200,json:async()=>result};
};
const storage=new Map(); globalThis.window={localStorage:{getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v)}};globalThis.document={createElement:()=>({}),head:{appendChild:s=>scripts.push(s)}};
setMeasurementPreference('granted'); await deliverEnquiry(endpoint,data,fakeFetch);recordSuccessfulInquiry(values.inquiry_id);
assert.equal(sent.length,1);assert.equal(sent[0].to,'hello@aspencareer.com');assert.equal(sent[0].replyTo,'test@example.invalid');
let events=()=>window.dataLayer.map(x=>Array.from(x)).filter(x=>x[0]==='event');assert.equal(events().length,1);assert.deepEqual(events()[0],['event','conversion',{send_to:'AW-18665537136/9mjvCKuZq9gdEPD8tcRF',transaction_id:values.inquiry_id}]);
await deliverEnquiry(endpoint,data,fakeFetch);assert.equal(sent.length,1);
for(const [field,value] of [['email','not-email'],['privacy_consent','no'],['website_url','bot']]){const invalid=new FormData();for(const [k,v] of data)invalid.append(k,v);invalid.set(field,value);await assert.rejects(deliverEnquiry(endpoint,invalid,fakeFetch));}
assert.equal(sent.length,1);assert.equal(events().length,1);
await assert.rejects(deliverEnquiry(endpoint,data,async()=>({ok:true,redirected:true,url:'https://accounts.google.com/signin',headers:new Headers({'content-type':'text/html'}),status:200})));
await assert.rejects(deliverEnquiry(endpoint,data,async()=>({ok:true,redirected:false,url:endpoint,headers:new Headers({'content-type':'application/json'}),status:200,json:async()=>({ok:true,inquiry_id:'wrong'})})));
setMeasurementPreference('denied');recordSuccessfulInquiry(values.inquiry_id);assert.equal(events().length,1);
const attach=new FormData();attach.append('resume',new Blob(['x']),'test.pdf');await assert.rejects(deliverEnquiry(endpoint,attach,fakeFetch));
console.log('PASS: simulated frontend/backend handoff; fixed recipient, valid acknowledgement, malformed input, spam trap, replay deduplication, consent, and conversion event. No real emails sent.');
