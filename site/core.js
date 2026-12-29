// Shared by every page: small helpers, the matching that suggests a mix, and the way notes reach Aline.
{
const S=window.SITE,$=i=>document.getElementById(i),all=(s,r=document)=>[...r.querySelectorAll(s)],{esc,logo,list}=Labels;
const base=i=>S.bases.find(b=>b.id===i),add=i=>S.adds.find(a=>a.id===i);
const chips=(id,type,items,val,name=id)=>{const e=$(id);if(e)e.innerHTML=items.map(([v,t,c],i)=>`<label><input type="${type}" id="${id}-${i}" name="${name}" value="${esc(v)}"${[].concat(val||[]).includes(v)?' checked':''}><span>${c?`<i style="--c:${c}"></i>`:''}${esc(t||v)}</span></label>`).join('')};
const got=n=>all(`[name="${n}"]:checked`).map(e=>e.value),line=(k,v)=>v&&v.length?`${k}: ${Array.isArray(v)?v.join(', '):v}\n`:'';
const need=p=>{for(const[i,m]of p)if(!$(i).value.trim()){$('err').textContent=m;$(i).focus();return false}$('err').textContent='';return true};
const mixName=o=>!o.base?'Yours to work out with Aline':base(o.base).name+(o.adds?.length?' with '+list(o.adds.map(a=>add(a).name.toLowerCase())):'');

// ---- the matching. It runs behind the scenes and Aline always has the final say. ----
const WORDS={apple:'apples?',orange:'oranges?|citrus',beet:'beets?|beetroot',carrot:'carrots?',kale:'kale|leafy greens',cucumber:'cucumbers?',lemon:'lemons?|citrus',lime:'limes?|citrus',ginger:'ginger',mint:'mint',turmeric:'turmeric',pineapple:'pineapples?',cayenne:'cayenne|chil+i|hot pepper|peppers?|spicy|spice|heat'};
const IN={beet:['beet','apple'],carrot:['carrot','orange'],kale:['kale','apple','cucumber'],lemon:['lemon','apple']};
const LIKES={Sweet:{carrot:2,pineapple:2,why:'you like it sweet'},Tart:{lemon:2.2,lime:2,why:'you like it tart'},Earthy:{beet:3,turmeric:1.2,why:'you like it earthy'},Spicy:{ginger:2,cayenne:1.6,why:'you like some heat'},Green:{kale:3,mint:1.2,why:'you like it green'},Fruity:{carrot:1.4,pineapple:2.1,beet:.5,why:'you like it fruity'}};
const DAYS=[[/coffee|no sleep|tired|exhaust|rush|early|5 ?am|6 ?am|busy|chaos|running late/i,{lemon:1.4,ginger:1.5,why:'your mornings start fast'}],[/gym|run\b|running|work ?out|walk|yoga|bike/i,{beet:1.2,lime:1.2,why:'you start the day moving'}],[/slow|quiet|calm|\btea\b|peace|pray|read/i,{carrot:1.2,mint:1.6,why:'you like a quiet start'}],[/kids|school|children|baby|son|daughter/i,{carrot:1.5,pineapple:1.1,why:'you have a full house'}],[/night|late shift|third shift|overnight/i,{lemon:1.3,mint:1.2,why:'your morning is somebody else’s night'}]];
const NO=w=>new RegExp(`(?:hate|not?|without|allergic to|allergy|can(?:'|’)?t (?:have|stand|do|eat|drink)|don(?:'|’)?t (?:like|want|do)|skip|avoid)\\b(?:(?!\\bbut\\b|\\blove\\b|\\blike\\b)[^.,;!?])*?\\b(?:${w})\\b`,'i');
const HEALTH=[[/blood ?thinner|warfarin|coumadin|eliquis|xarelto/i,'Takes a blood thinner. No kale or turmeric until their doctor says it’s fine.'],[/medic|prescription|\bpills?\b|\bmeds?\b|statin|insulin/i,'Takes medicine. Have them check with their doctor before the first bottle.'],[/pregnan|expecting|nursing|breastfeed/i,'Pregnant or nursing. Fresh juice that isn’t pasteurized isn’t advised in pregnancy, so their doctor comes first.'],[/diabet|kidney|blood pressure|heart|condition|surgery|cancer|chemo/i,'Has a health condition. Their doctor should see the ingredients first.'],[/allerg/i,'Mentioned an allergy. Read the ingredients back to them on the call.']];
function suggest({day='',likes=[],avoid=''}){
  const out=new Set,sc={},why={},give=(m,k=1)=>{for(const i in m)if(i!=='why'){sc[i]=(sc[i]||0)+m[i]*k;if(!why[i]||m[i]*k>why[i][1])why[i]=[m.why,m[i]*k]}};
  for(const k in WORDS){const w=WORDS[k];if(new RegExp(`\\b(?:${w})\\b`,'i').test(avoid)||NO(w).test(day))out.add(k);else if(new RegExp(`\\b(?:${w})\\b`,'i').test(day))give({[k]:3,why:'you asked for it'})}
  const flags=HEALTH.filter(([r])=>r.test(avoid+' '+day)).map(f=>f[1]);if(HEALTH[0][0].test(avoid+' '+day)){out.add('kale');out.add('turmeric')}
  likes.forEach(l=>LIKES[l]&&give(LIKES[l]));DAYS.forEach(([r,m])=>r.test(day)&&give(m));
  const no={};S.bases.forEach(b=>{const x=IN[b.id].filter(i=>out.has(i));if(x.length)no[b.id]=x[0]});S.adds.forEach(a=>{if(out.has(a.id))no[a.id]=a.id});
  const rank=a=>a.filter(x=>!no[x.id]).sort((p,q)=>(sc[q.id]||0)-(sc[p.id]||0)),B=rank(S.bases)[0];
  if(!B)return{base:null,adds:[],no,flags,why:{}};
  const pair={beet:'ginger',carrot:'turmeric',kale:'lime',lemon:'mint'}[B.id],A=rank(S.adds);let adds=A.filter(a=>sc[a.id]>0).slice(0,2).map(a=>a.id);
  if(!adds.length&&A.length)adds=[(A.find(a=>a.id===pair)||A[0]).id];
  return{base:B.id,adds,no,flags,why:Object.fromEntries(Object.entries(why).map(([k,v])=>[k,v[0]]))}}

// How a customer's answer changes the next bottle. ok(id) says whether they can have it.
const drop=(a,...x)=>a.filter(i=>!x.includes(i)),put=(a,ok,...x)=>{const n=x.find(i=>ok(i)&&!a.includes(i));return n?[...a,n].slice(-2):a};
const MOVES={
  same:['Loved it',/(?!)/,p=>p],
  sweet:['Too sweet',/too sweet|less sweet|sharper|more sour|tarter/i,(p,ok)=>{const a=drop(p.adds,'pineapple');return a.includes('lime')&&p.base!=='lemon'&&ok('lemon')&&a.length===p.adds.length?{...p,base:'lemon'}:{...p,adds:put(a,ok,'lime','mint')}}],
  tart:['Too sharp',/too (?:sharp|sour|tart)|sweeter|less (?:sharp|sour|tart)/i,(p,ok)=>({...p,adds:put(drop(p.adds,'lime'),ok,'pineapple','mint')})],
  hot:['Too much heat',/too (?:hot|spicy|much (?:heat|ginger|spice))|milder|less (?:heat|spice|ginger)/i,(p,ok)=>({...p,adds:put(drop(p.adds,'cayenne','ginger','turmeric'),ok,'mint','pineapple')})],
  kick:['More kick',/more (?:kick|heat|ginger|spice)|spicier|hotter|stronger/i,(p,ok)=>{const h=p.adds.filter(a=>a==='ginger'||a==='cayenne');return h.length>1?p:{...p,adds:put(h.length?h:p.adds,ok,'ginger','cayenne')}}],
  new:['Try me on something new',/something new|different|switch|change it up|surprise/i,(p,ok)=>{const L=S.bases.filter(b=>ok(b.id));if(!L.length)return p;return{...p,base:L[(L.findIndex(b=>b.id===p.base)+1)%L.length].id}}]};
const hear=t=>Object.keys(MOVES).find(k=>MOVES[k][1].test(t))||'same';

// What this visitor told Aline, kept in their own browser so their juice page can show it.
const me=v=>{try{if(v===undefined)return JSON.parse(localStorage.getItem('av-me')||'null');localStorage.setItem('av-me',JSON.stringify(v))}catch{return null}};

// The note goes to Aline by text, email or a form service, whichever config.js has.
async function deliver(title,text,after=''){
  const box=$('note'),enc=encodeURIComponent(text);let sent=false;
  if(S.endpoint)try{sent=(await fetch(S.endpoint,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({subject:title,message:text})})).ok}catch{}
  const live=S.phone||S.email;
  box.innerHTML=`<h3>${sent?'Aline has it.':live?'One tap left.':'Here’s the note Aline will get.'}</h3><p>${sent?'She’ll reach out to you soon.':live?'Send this and Aline will get back to you.':'This is a preview of the site, so nothing was sent.'}</p><pre>${esc(text)}</pre><div>${!sent&&S.phone?`<a class="btn" href="sms:+${S.phone.length===10?'1':''}${esc(S.phone)}?&body=${enc}">Text it to Aline</a>`:''}${!sent&&S.email?`<a class="btn" href="mailto:${esc(S.email)}?subject=${encodeURIComponent(title)}&body=${enc}">Email it to Aline</a>`:''}${after}<button class="btn plain" type="button" id="copy">Copy it</button></div>`;
  $('copy').onclick=async e=>{try{await navigator.clipboard.writeText(text);e.target.textContent='Copied'}catch{e.target.textContent='Select the text to copy it'}};
  box.hidden=false;box.focus({preventScroll:true});box.scrollIntoView({block:'center'})}

// Speak instead of type, where the browser allows it.
async function mic(btn,field){
  let d=null;try{d=await window.claude?.use?.('dictation')}catch{}
  const R=!window.claude&&(window.SpeechRecognition||window.webkitSpeechRecognition);if(!d&&!R)return;
  btn.hidden=false;let on=false,rec;const put=t=>{field.value=(field.value.trim()+' '+t.trim()).trim();field.dispatchEvent(new Event('input',{bubbles:true}))},show=v=>{on=v;btn.setAttribute('aria-pressed',v);btn.querySelector('span').textContent=v?'Listening. Tap to stop':'Say it instead'};
  if(d){d.onFinal(({text})=>on&&put(text));d.onState(({state})=>state==='idle'&&on&&show(false))}
  btn.onclick=()=>{if(on){d?d.stop():rec.stop();show(false);return}show(true);
    if(d)d.start().catch(()=>show(false));else{rec=new R;rec.continuous=true;rec.onresult=e=>put(e.results[e.results.length-1][0].transcript);rec.onend=()=>show(false);rec.onerror=()=>show(false);try{rec.start()}catch{show(false)}}}}

all('[data-logo]').forEach(e=>e.innerHTML=logo('currentColor',e.dataset.logo||'#c3e05c','',e.dataset.line!==undefined));
window.Core={S,$,all,esc,logo,list,base,add,chips,got,line,need,mixName,suggest,me,deliver,mic,IN,MOVES,hear,makes:S.bases.length*(1+S.adds.length+S.adds.length*(S.adds.length-1)/2)};
}
