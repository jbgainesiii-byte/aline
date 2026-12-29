// The home page.
{
const{S,$,all,esc,base,add,chips,got,line,mixName,suggest,me,deliver,mic,makes}=Core,{label}=Labels,phone=matchMedia('(max-width:860px)'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;

// ---- a marked place for each photo of Aline that's still to come ----
const person='<svg viewBox="0 0 100 120" aria-hidden="true"><path d="M50 12c-13 0-21 10-21 24s8 27 21 27 21-13 21-27-8-24-21-24zM6 120c1-31 16-46 32-50 3 5 7 7 12 7s9-2 12-7c16 4 31 19 32 50z"/></svg>';
const spot=(title,note)=>`<div class="spot">${person}<p><b>${title}</b>${note}</p></div>`;

// ---- top of the page: her kitchen, with her standing in it ----
const scene=()=>{const p=phone.matches;$('scene').setAttribute('viewBox',p?'1010 20 1360 1510':'0 0 2720 1530');
  $('scene').innerHTML=`<image href="img/kitchen.webp" width="2720" height="1530"/><clipPath id="counter"><path d="M0 0H2720V1142H0Z"/></clipPath><g clip-path="url(#counter)">${S.portrait?`<image href="${esc(S.portrait)}" x="1240" y="210" width="900" height="950" preserveAspectRatio="xMidYMax meet"/>`
    :`<g class="aline-here"><path d="M1690 330c-92 0-150 74-150 176s60 196 150 196 150-94 150-196-58-176-150-176zM1360 1160c4-236 118-352 246-386 22 36 52 52 84 52s62-16 84-52c128 34 242 150 246 386z"/><text x="1690" y="960">Aline stands here</text><text x="1690" y="1012" class="s">Her photo goes in this spot</text></g>`}</g>`};
scene();phone.addEventListener('change',scene);

// ---- the conversation, and the bottle that fills as you talk ----
const st={step:0,name:'',day:'',likes:[],avoid:'',mix:null,own:null,done:false},SVG='http://www.w3.org/2000/svg';
const stage=$('stage');stage.innerHTML=`<defs><clipPath id="liquid"><path/></clipPath><clipPath id="glass"><path d="M1656 340H2024V551H1656ZM1656 551H1711V1200H1656ZM1971 551H2024V1200H1971ZM1662 1200H2018V1360H1662Z"/></clipPath></defs><g id="empty"></g><g id="full" clip-path="url(#liquid)"></g><g clip-path="url(#glass)"><path id="surface" fill="none" stroke-width="9"/></g><g id="lab"></g>`;
const frame=()=>stage.setAttribute('viewBox',phone.matches?'1345 110 1000 1280':'0 0 2720 1530');frame();phone.addEventListener('change',frame);
const pics={};let room='',lvl=0,to=0,run=0,near=false,tm=0;
const show=id=>{if(room===id)return;room=id;const small=phone.matches;
  [['empty',small?`${id}-es`:`${id}-e`],['full',small?`${id}-s`:id]].forEach(([g,f])=>{const k=g+id;if(!pics[k]){const i=document.createElementNS(SVG,'image');i.setAttribute('width',2720);i.setAttribute('height',1530);i.setAttribute('preserveAspectRatio','none');i.setAttribute('href',`img/${f}.webp`);$(g).append(i);pics[k]=i;i.getBoundingClientRect()}
    for(const n in pics)if(n.startsWith(g))pics[n].style.opacity=n===k?1:0});
  $('surface').setAttribute('stroke',Art.BASE[id][3]);$('talk').style.setProperty('--wall',base(id).wall);$('talk').classList.toggle('day',!!base(id).dark)};
const wave=()=>{const y=1385-lvl*1030,a=lvl>.02&&lvl<.985?5+Math.min(16,Math.abs(to-lvl)*90):0;let d='';for(let x=1652;x<=2028;x+=8)d+=`${x===1652?'M':'L'}${x} ${(y+Math.sin(x/62+tm*3.1)*a+Math.sin(x/29-tm*4.3)*a*.4).toFixed(1)}`;
  $('liquid').firstChild.setAttribute('d',d+'V1400H1652Z');$('surface').setAttribute('d',d);$('surface').style.opacity=lvl>.02&&lvl<.97?.75:0};
let last=0;const tick=n=>{const dt=Math.min(.05,(n-last)/1000);last=n;tm+=dt;lvl+=(to-lvl)*Math.min(1,dt*1.9);if(Math.abs(to-lvl)<.002)lvl=to;wave();run=near&&!(lvl===to&&(to===0||to===1))?requestAnimationFrame(tick):0};
const pour=v=>{to=v;if(still){lvl=v;wave();return}if(!run&&near){last=performance.now();run=requestAnimationFrame(tick)}else if(!near){lvl=v;wave()}};
new IntersectionObserver(([e])=>{near=e.isIntersecting;if(near)pour(to)}).observe($('talk'));

const mix=()=>st.own||st.mix||suggest(st);
const drawLabel=()=>{const m=mix(),s=st.step;$('lab').innerHTML=label(1711,551,260,649,{name:st.name,no:1,base:s>2||st.done?m.base:room,adds:s>2||st.done?m.adds:[]})};
const steps=all('.step');
function go(n,focus=true){st.step=n;st.done=false;steps.forEach((s,i)=>s.hidden=i!==n);$('q').hidden=false;$('result').hidden=true;$('prev').hidden=!n;$('next').textContent=n===3?'See my juice':'Next';
  pour([.12,.34,.58,.8][n]);drawLabel();if(focus){const f=steps[n].querySelector('input,textarea');f.focus({preventScroll:true})}save()}
const say=m=>[m.base&&[m.base,`${base(m.base).taste.toLowerCase()}`],...m.adds.map(a=>[a,add(a).taste])].filter(Boolean);
function result(focus=true){
  const m=mix(),n=st.name.trim();st.done=true;$('q').hidden=true;$('result').hidden=false;
  $('rh').textContent=m.base?`${n?n+', h':'H'}ere’s where Aline would start.`:`${n?n+', t':'T'}his one needs a talk with Aline.`;
  $('rp').textContent=m.base?`${mixName(m)}.`:'Every juice on her list has something you can’t have. She’ll make you one that works.';
  $('why').innerHTML=say(m).map(([i,t])=>{const w=(st.mix||suggest(st)).why[i],nm=(base(i)||add(i)).name,c=base(i)?Art.BASE[i][1]:Art.ADD[i][0];return`<li><i style="--c:${c}"></i><span><b>${nm}</b> ${esc(w&&!st.own?`because ${w}`:`for ${/^(a|an|real)\b/.test(t)?t:'something '+t}`)}</span></li>`}).join('');
  const f=(st.mix||suggest(st)).flags;$('flag').hidden=!f.length;$('flag').textContent=f.length?'Aline will ask about your health first. Please check with your doctor before your first bottle.':'';
  const no=(st.mix||suggest(st)).no;chips('pb','radio',S.bases.map(b=>[b.id,b.name,Art.BASE[b.id][1]]),m.base||'');chips('pa','checkbox',S.adds.map(a=>[a.id,a.name,Art.ADD[a.id][0]]),m.adds);
  all('#pb input,#pa input').forEach(i=>{if(no[i.value]){i.disabled=true;i.closest('label').title='You said you can’t have this'}});limit();$('change').hidden=!m.base;
  if(m.base){show(m.base);pour(1)}else pour(0);drawLabel();save();if(focus){$('result').focus({preventScroll:true});if(phone.matches)$('panel').scrollIntoView({block:'start',behavior:still?'auto':'smooth'})}}
const limit=()=>{const n=got('pa').length,no=(st.mix||{no:{}}).no;all('#pa input').forEach(i=>{if(!no[i.value])i.disabled=n>=2&&!i.checked})};
const save=()=>{window.claude?.hot?.snapshot?.(()=>({...st,reach:$('reach').value,zip:$('zip').value}))};
const read=()=>{st.name=$('name').value;st.day=$('day').value;st.avoid=$('avoid').value;st.likes=got('likes')};
const guess=()=>{read();st.own=null;st.mix=suggest(st);if(st.step>0&&st.mix.base)show(st.mix.base)};

chips('likes','checkbox',[['Sweet'],['Tart'],['Earthy'],['Spicy'],['Green','Fresh and green'],['Fruity']]);
chips('when','radio',[['Morning'],['Midday'],['Evening']]);chips('count','radio',[['3'],['5'],['7'],['Not sure yet']]);
$('q').addEventListener('input',()=>{guess();drawLabel();save()});
$('q').addEventListener('submit',e=>{e.preventDefault();guess();st.step<3?go(st.step+1):result()});
$('prev').onclick=()=>go(Math.max(0,st.step-1));
$('change').addEventListener('change',()=>{st.own={base:got('pb')[0],adds:got('pa').slice(0,2)};limit();const m=st.own;show(m.base);drawLabel();$('rp').textContent=mixName(m)+'.';$('why').innerHTML=say(m).map(([i,t])=>`<li><i style="--c:${base(i)?Art.BASE[i][1]:Art.ADD[i][0]}"></i><span><b>${(base(i)||add(i)).name}</b> ${esc(`for ${/^(a|an|real)\b/.test(t)?t:'something '+t}`)}</span></li>`).join('');save()});
$('again').onclick=()=>{me(null);$('q').reset();$('call').reset();$('note').hidden=true;$('call').hidden=false;st.own=st.mix=null;read();go(0)};
mic($('mic'),$('day'));
$('call').addEventListener('submit',e=>{e.preventDefault();const m=mix(),err=t=>{$('err').textContent=t};if(($('reach').value.match(/\d/g)||[]).length<10){err('Add your phone number so Aline can call you.');$('reach').focus();return}err('');
  me({name:st.name.trim()||'You',no:1,base:m.base,adds:m.adds,day:st.day,likes:st.likes,avoid:st.avoid,when:got('when')[0]||'',count:got('count')[0]||'',office,at:Date.now()});
  deliver('Someone wants to talk to you',`Hi Aline, it's ${st.name.trim()||'a new customer'}. Can you call me?\n\n`+line('Call me at',$('reach').value.trim())+line('Best time',got('when'))+line('My mornings',st.day.trim())+line('I like it',st.likes)+line('I can’t have',st.avoid.trim())+line('Suggested start',mixName(m))+line('Bottles a week',got('count'))+(office?'This is for my office.\n':'')+line('ZIP code',$('zip').value.trim()),m.base?'<a class="btn" href="juice.html">See my juice page</a>':'')});
let office=false;document.addEventListener('click',e=>{if(e.target.closest('[data-office]'))office=true});

// ---- meet Aline ----
if(S.video){$('film').innerHTML=`<video src="${esc(S.video)}"${S.poster?` poster="${esc(S.poster)}"`:''} playsinline preload="metadata" aria-label="Aline talking about her juice"></video><button class="play" type="button"><i></i>Hear it from Aline</button>`;
  const v=$('film').querySelector('video'),b=$('film').querySelector('button');b.onclick=()=>{v.controls=true;v.play().catch(()=>{});b.remove();v.focus()}}
else $('film').innerHTML='<img src="img/aline.webp" width="960" height="1190" alt="Aline holding one of her bottles behind a glass of fresh yellow juice" loading="lazy"><span class="play"><i></i>Aline’s video goes here</span>';

// ---- how it works ----
$('four').innerHTML=[[S.talking?`<img src="${esc(S.talking)}" alt="Aline on the phone with a customer" loading="lazy">`:spot('Aline on the phone','Photo to come'),'She calls you','Ten minutes, once. What you like, what you can’t have, how your mornings go.'],
 [S.pressing?`<img src="${esc(S.pressing)}" alt="Aline pressing juice" loading="lazy">`:'<img src="img/hands.webp" width="1100" height="1375" alt="Hands cutting a beet on a wooden board" loading="lazy">','She presses it','Fresh each week, then your finish goes into your bottle.'],
 ['<img src="img/porch.webp" width="1100" height="1375" alt="Three bottles of juice in a cooler bag on a front porch" loading="lazy"><svg id="porch" viewBox="0 0 600 750" aria-hidden="true"></svg>','It’s at your door','Cold, on the same day every week.'],
 ['<div class="chat"><p>Good morning Maya! How was No. 2?</p><p class="u">Loved it. Could it be a little sharper?</p><p>Say no more. Lime goes in No. 3.</p><small>Example</small></div>','She checks in','One text. Your next bottle changes with your answer.']]
 .map(([a,b,c])=>`<figure><div class="pic">${a}</div><figcaption><b>${b}</b>${c}</figcaption></figure>`).join('');

// ---- the juices ----
$('makes').textContent=makes;
$('bases').innerHTML=S.bases.map(b=>`<li><i style="background:linear-gradient(160deg,${Art.BASE[b.id][2]},${Art.BASE[b.id][0]})"></i><div><b>${b.name}</b>${b.taste}. ${Labels.list(b.mix)}.</div></li>`).join('');
$('adds').innerHTML=S.adds.map(a=>`<li><i style="background:linear-gradient(160deg,${Art.ADD[a.id][1]},${Art.ADD[a.id][0]})"></i><div><b>${a.name}</b>For ${a.taste}.</div></li>`).join('');
const P=(name,no,b,...adds)=>({name,no,base:b,adds}),ROW=[297,519.5,739.5,961,1182.5];
const people=[P('Maya',3,'beet','ginger','lime'),P('Andre',1,'carrot','turmeric','mint'),P('Priya',6,'kale','lime','pineapple'),P('Lena',4,'lemon','mint','cayenne'),P('Tom',2,'carrot','ginger','cayenne')];
const shelf=[P('Dana',5,'kale','mint'),P('Marcus',2,'carrot','turmeric','cayenne'),P('Priya',6,'beet','mint','lime'),P('Tom',2,'carrot','ginger','pineapple'),P('Keisha',9,'lemon','mint','ginger'),P('Lena',4,'carrot','lime'),P('Andre',1,'beet','turmeric','pineapple')];
const rest=()=>{$('rowlabels').innerHTML=people.map((o,i)=>label(ROW[i],432,121,294.5,o)).join('');
  $('fridgelabels').innerHTML=[236,408,578,746.5,916,1085.5,1255].map((x,i)=>label(x,374.5,109,246.5,shelf[i])).join('');
  $('flatlabel').innerHTML=label(556,611,390,827,people[0]);
  $('porch').innerHTML=[[188,287,49,1.6],[269,296,50,1.4],[353,308,53,1.2]].map(([x,y,w,r],i)=>`<clipPath id="p${i}"><path d="M${x} ${y}h${w}v${w*1.72}h${-w}z"/></clipPath><g transform="rotate(${r} ${x} ${y})" clip-path="url(#p${i})">${label(x,y,w,w*2.45,people[i])}</g>`).join('');
  $('cover').innerHTML=`<div><h3>The First Thing</h3><p>Morning juices from Aline’s kitchen</p></div>`};
Art.live($('screen'),people[0],1.1);Art.live($('last'),{name:'You',base:'beet',adds:['ginger','lime'],no:8},.7);Art.live($('cover').appendChild(document.createElement('canvas')),{name:'book',base:'carrot',adds:['pineapple','cayenne'],no:2},0);

// ---- the book ----
$('getbook').addEventListener('submit',async e=>{e.preventDefault();const v=$('mail').value.trim();if(!/^\S+@\S+\.\S+$/.test(v)){$('bookerr').textContent='Add your email so Aline can send it.';$('mail').focus();return}$('bookerr').textContent='';
  let ok=false;if(S.endpoint)try{ok=(await fetch(S.endpoint,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({subject:'Send me the book',email:v})})).ok}catch{}
  $('getbook').innerHTML=`<p class="done" role="status"><b>${ok?'It’s on its way.':'That’s how it will work.'}</b> ${ok?'You can start reading now.':'This is a preview, so nothing was sent and your email wasn’t saved. You can read the sample now.'}</p><a class="btn" href="book.html">Open the book</a>`});

// ---- customers' words. Samples show only until there are real ones or the site can reach Aline. ----
const real=S.reviews||[],live=S.phone||S.email||S.endpoint,R=real.length?real:live?[]:S.samples||[];
if(!R.length)$('reviews').hidden=true;
else{if(real.length)$('sampletag').remove();$('words').innerHTML=R.map(r=>`<figure>${real.length?'':'<span class="tag">Sample</span>'}<blockquote>${esc(r.words)}</blockquote><figcaption>${esc(r.name||'A customer')}${r.had?`<span>${esc(r.had)}</span>`:''}</figcaption></figure>`).join('')}
if(live)$('preview').remove();

// The pour only loads and plays when it's near the screen. The still behind it is its first frame, so the loop doesn't show.
const film=$('pour');if(!still){new IntersectionObserver(([e])=>{if(e.isIntersecting){if(!film.src)film.src='img/pour.mp4';film.play().catch(()=>{})}else film.pause()},{rootMargin:'300px'}).observe(film);
  film.ontimeupdate=()=>{if(film.duration-film.currentTime<.9){film.style.transition='opacity .7s';film.style.opacity=0}};
  film.onended=()=>{film.style.transition='none';film.currentTime=0;film.style.opacity=1;film.play().catch(()=>{})}}

const keep=()=>{const c=$('cover').querySelector('canvas');rest();if(c)$('cover').prepend(c)};
show('beet');keep();go(0,false);
Labels.whenReady(()=>{drawLabel();keep()});
const wake=d=>{if(!d||d.step===undefined)return;$('name').value=d.name;$('day').value=d.day;$('avoid').value=d.avoid;all('#likes input').forEach(i=>i.checked=d.likes.includes(i.value));$('reach').value=d.reach||'';$('zip').value=d.zip||'';st.step=d.step;guess();st.own=d.own;d.done?result(false):go(d.step,false)};
window.claude?.hot?.ready?.(wake);
}
