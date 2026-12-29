// The free book. This page is the look inside, and printing it (6 by 8 inches) makes the PDF.
{
const{S,$,all,esc,logo}=Core;
// Sample recipes, to show the book. Aline swaps in her own.
const R=[
 {d:'Monday',b:'beet',a:['ginger'],t:'Beet, apple and ginger',n:'Start the week loud.',i:['1 medium beet','2 apples','1 inch of ginger','½ lemon'],m:'about 11 ounces',s:'Peel the beet if you want it less earthy. Leave the skin on if you don’t.'},
 {d:'Tuesday',b:'carrot',a:['turmeric'],t:'Carrot, orange and turmeric',n:'It tastes like the sun came up on purpose.',i:['4 carrots','2 oranges, peeled','1 inch of turmeric','A pinch of black pepper'],m:'about 9 ounces',s:'Turmeric stains. Rinse the board before you drink, not after.'},
 {d:'Wednesday',b:'kale',a:['lime'],t:'Kale, green apple and lime',n:'The green one for people who don’t like the green one.',i:['3 kale leaves','2 green apples','½ cucumber','½ lime'],m:'about 12 ounces',s:'Roll the kale around the apple before it goes in. You lose less of it.'},
 {d:'Thursday',b:'lemon',a:['mint'],t:'Lemon, apple and mint',n:'Lemonade that got up early.',i:['3 apples','1 lemon, peeled','8 mint leaves'],m:'about 13 ounces',s:'Tear the mint first. You’ll smell the difference.'},
 {d:'Friday',b:'carrot',a:['pineapple','ginger'],t:'Carrot, pineapple and ginger',n:'Friday already.',i:['3 carrots','1½ cups of pineapple','1 orange, peeled','½ inch of ginger'],m:'about 9 ounces',s:'Freeze what’s left of the pineapple. It works next week too.'},
 {d:'Saturday',b:'beet',a:['lime','mint'],t:'Beet, orange and lime',n:'For a morning with nowhere to be.',i:['1 medium beet','2 oranges, peeled','1 lime, peeled','4 mint leaves'],m:'about 8 ounces',s:'Pour it over ice and take it outside.'},
 {d:'Sunday',b:'kale',a:['pineapple','mint'],t:'Pineapple, cucumber and kale',n:'Slow down. Share this one.',i:['2 cups of pineapple','½ cucumber','3 kale leaves','6 mint leaves'],m:'about 9 ounces',s:'Double it if somebody else is awake.'}];
const art=(name,b,a,no)=>`<img class="bleed" alt="" src="${Art.url({name,base:b,adds:a,no},900,1200)}">${name==='book'?'':'<i class="sh"></i>'}`,pg=(c,h)=>`<section class="pg ${c}"><div>${h}</div></section>`,li=a=>`<ul>${a.map(x=>`<li>${x}</li>`).join('')}</ul>`;
const draw=()=>{const P=[
 pg('cover',`${art('book','carrot',['pineapple','cayenne'],2)}<h1>The First Thing</h1><p>Morning juices from Aline’s kitchen</p><span class="mark">${logo('#2b0b13','#2b0b13')}</span>`),
 pg('letter',`<h2>Good morning.</h2><p class="slot"><b>Aline’s letter goes here.</b>One page, in her words. Why she started, what she makes first, and who she makes it for.</p>`),
 pg('yellow',`<h2 class="huge">What you have first is the first message you send your body.</h2><p>So make it something you picked.</p>`),
 pg('',`<h2>No juicer? Use a blender.</h2><ol><li><b>Wash everything</b> under running water, even what you’re going to peel.</li><li><b>Cut it small</b> and take out the pits, seeds and any bruised parts.</li><li><b>Blend it</b> with half a cup of cold water until it’s smooth.</li><li><b>Strain it</b> through a clean cloth or a fine strainer, and squeeze.</li></ol><p>With a juicer, skip the water and put the soft things in before the hard ones.</p>`),
 pg('list',`<h2>One trip for the whole week.</h2><div class="cols">${li(['2 medium beets','7 carrots','5 apples','2 green apples','5 oranges','2 lemons','2 limes'])}${li(['1 large pineapple','1 cucumber','1 bunch of kale','1 bunch of mint','1 piece of ginger','1 piece of turmeric','Black pepper'])}</div><p>Buy it Sunday. Wash it when you’re ready to use it.</p>`),
 ...R.flatMap((r,i)=>[pg('day',`${art(r.d,r.b,r.a,i+3)}<h2>${r.d}</h2>`),pg('recipe',`<h2>${r.t}</h2><p class="big">${r.n}</p>${li(r.i)}<p>Juice it all together, stir, and drink it right away. Makes ${r.m}.</p><p class="tip"><b>Try this</b>${r.s}</p><p class="tag">Sample recipe</p>`)]),
 pg('own',`<h2>Now make your own.</h2><p>Pick one juice. Finish it with one or two.</p><div class="mixes"><ul>${S.bases.map(b=>`<li><i style="background:linear-gradient(160deg,${Art.BASE[b.id][2]},${Art.BASE[b.id][0]})"></i>${b.name}</li>`).join('')}</ul><ul>${S.adds.map(a=>`<li><i style="background:linear-gradient(160deg,${Art.ADD[a.id][1]},${Art.ADD[a.id][0]})"></i>${a.name}</li>`).join('')}</ul></div><p class="blank"><span>I’m calling mine</span></p>`),
 pg('',`<h2>Keep it safe.</h2>${li(['Wash your hands, your board and your produce.','Drink it right after you make it, or keep it in the fridge and finish it that day.','Fresh juice isn’t pasteurized. If you’re pregnant, older, or have a weak immune system, or it’s for a young child, ask a doctor first.','Kale is high in vitamin K. If you take a blood thinner, ask your doctor before you drink it.'])}<p>Juice is food, not medicine.</p>`),
 pg('end',`${art('You','beet',['ginger','lime'],8)}<h2>Or let Aline make it.</h2><p>She’ll call you, learn what you like, and bring it to your door every week in metro Detroit.</p><span class="mark">${logo('#fffaf0','#fffaf0')}</span>`)];
 const x=$('pages').scrollLeft;$('pages').innerHTML=P.join('');$('pages').scrollLeft=x;total=P.length;at()};
let total=0;const box=$('pages'),pgs=()=>all('.pg',box),now=()=>{const m=box.scrollLeft+box.clientWidth/2;let k=0,d=1e9;pgs().forEach((p,i)=>{const e=Math.abs(p.offsetLeft+p.offsetWidth/2-m);if(e<d){d=e;k=i}});return k};
const at=()=>{const k=now();$('where').textContent=`${k+1} of ${total}`;$('prev').disabled=k===0;$('next').disabled=k===total-1},
 go=d=>{if(!total)return;const p=pgs()[Math.max(0,Math.min(total-1,now()+d))];box.scrollTo({left:p.offsetLeft+p.offsetWidth/2-box.clientWidth/2,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})};
$('prev').onclick=()=>go(-1);$('next').onclick=()=>go(1);box.addEventListener('scroll',()=>requestAnimationFrame(at),{passive:true});box.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();go(d)}};
$('get').href=S.book;
$('get').onclick=async e=>{if(!window.claude?.use)return;e.preventDefault();const b=e.currentTarget,say=t=>{b.textContent=t;setTimeout(()=>b.textContent='Download it free',3500)};let d=null;try{d=await window.claude.use('downloads')}catch{}
  if(!d){say('Read it here for now');return}try{await d.save({filename:'The-First-Thing.pdf',data:await(await fetch(S.book)).blob()});say('Saved')}catch{say('Not saved. Tap to try again')}};
Labels.whenReady(draw);
}
