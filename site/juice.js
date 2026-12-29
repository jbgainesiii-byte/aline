// The page a bottle opens when it's scanned. Shows this visitor's own order if they made one on the site, otherwise Maya's sample.
{
const{S,$,esc,list,base,add,chips,got,line,mixName,suggest,me,deliver,MOVES}=Core,{label}=Labels,mine=me(),own=mine&&mine.base;
const o=own?mine:{name:'Maya',no:3,base:'beet',adds:['ginger','lime'],day:'',likes:['Earthy','Spicy'],avoid:'',past:[{no:1,base:'beet',adds:['ginger']},{no:2,base:'beet',adds:['ginger','pineapple']}],why:'You said No. 2 was a little sweet, so I took out the pineapple and squeezed in lime. The ginger stays, because you’d miss it.'};
const no=suggest({day:o.day,likes:o.likes,avoid:o.avoid}).no,ok=i=>!no[i],turn=Art.live($('art'),o,1.1);
$('no').textContent=`No. ${o.no}, made for`;$('who').textContent=o.name;$('mix').textContent=mixName(o)+'.';document.title=`${o.name}’s juice from Aline`;
$('in').innerHTML=base(o.base).mix.map((m,i)=>[m[0].toUpperCase()+m.slice(1),i?'':base(o.base).taste.toLowerCase(),Art.BASE[o.base][i?2:1]]).concat(o.adds.map(a=>[add(a).name,'for '+add(a).taste,Art.ADD[a][0]])).map(([a,b,c])=>`<li><i style="background:${c}"></i><b>${esc(a)}</b><span>${esc(b)}</span></li>`).join('');
const w=suggest(o).why;$('from').textContent=own?'Why this one':'From Aline';if(own)$('voice').hidden=true;else $('from').insertAdjacentHTML('beforeend',' <span class="tag">Example</span>');
$('why').textContent=o.why||`Aline would start you with ${base(o.base).name.toLowerCase()}${w[o.base]?` because ${w[o.base]}`:''}. ${o.adds.length?`The ${list(o.adds.map(a=>add(a).name.toLowerCase()))} ${o.adds.length>1?'are':'is'} there to finish it. `:''}She’ll settle it with you on the call.`;
chips('say','radio',Object.entries(MOVES).map(([k,v])=>[k,v[0]]),'same');
const names=a=>list(a.map(i=>(add(i)||base(i)).name.toLowerCase()));
let next;const plan=()=>{const k=got('say')[0],n=(MOVES[k]||MOVES.same)[2]({name:o.name,base:o.base,adds:[...o.adds],no:o.no+1},ok);next=n;
  const inn=n.adds.filter(a=>!o.adds.includes(a)),out=o.adds.filter(a=>!n.adds.includes(a)),nb=n.base!==o.base;
  $('nl').innerHTML=label(0,0,260,649,n);$('nn').textContent=`No. ${n.no}`;$('nm').textContent=mixName(n)+'.';
  $('nw').textContent=k==='same'||!inn.length&&!out.length&&!nb?(k==='same'?'Same again. She won’t touch a thing.':'Aline will work this one out with you.'):[nb&&`${base(n.base).name} instead of ${base(o.base).name.toLowerCase()}`,out.length&&`${names(out)} out`,inn.length&&`${names(inn)} in`].filter(Boolean).join(', ').replace(/^./,c=>c.toUpperCase())+'. Aline has the final say.';turn(k==='same'?o:n)};
$('say').addEventListener('change',plan);
const tell=skip=>{const k=got('say')[0];if(own)me({...mine,next:skip?null:{base:next.base,adds:next.adds,no:next.no},said:MOVES[k][0],more:$('more').value.trim(),skip:!!skip});
  deliver('How the juice was',skip?`Hi Aline, it's ${o.name}. Please skip me next week.`:`Hi Aline, it's ${o.name}. About No. ${o.no}: ${MOVES[k][0].toLowerCase()}.\n\n`+line(`No. ${next.no}`,mixName(next))+line('Also',$('more').value.trim()))};
$('send').onclick=()=>tell();$('skip').onclick=()=>tell(true);
const past=[...(o.past||[]),{no:o.no,base:o.base,adds:o.adds}];
if(past.length<2)$('past').hidden=true;
$('tag').textContent=own?'This is the juice you made on the site. Aline confirms it on your call.':'Maya is made up, to show how a customer’s page works.';
plan();
Labels.whenReady(()=>{plan();$('shelf').innerHTML=past.map(p=>`<figure><svg viewBox="0 0 260 649" aria-hidden="true">${label(0,0,260,649,{...p,name:o.name})}</svg><figcaption>No. ${p.no}<br>${esc(mixName(p))}</figcaption></figure>`).join('')});
}
