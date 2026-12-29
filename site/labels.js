// Every bottle label is drawn here, onto the blank labels in the photos.
{
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const ink='#2b0b13',ctx=document.createElement('canvas').getContext('2d'),wide=(t,f)=>{ctx.font=f;return ctx.measureText(t).width/100||1};
// c is the lettering, leaf the leaf, a the A (same as the lettering unless given)
const logo=(c,leaf,box='',line,a)=>`<svg ${box} viewBox="${line?AV.line:AV.box}" aria-hidden="true"><path fill="${a||c}" d="${AV.a}"/><path fill="${leaf}" d="${AV.leaf}"/><path fill="${c}" d="${AV.aline}${line?AV.vitline:AV.vit}"/></svg>`;
const T=(x,y,s,t,k='')=>`<text x="${x}" y="${y}" font-size="${s}" ${k}>${esc(t)}</text>`;
const list=a=>a.length<2?a[0]||'':a.slice(0,-1).join(', ')+' and '+a[a.length-1];
let uid=0;
// x,y,w,h are the blank label's place in that photo's own units; o is {name, no, base, adds}
const label=(x,y,w,h,o,extra='')=>{
  const S=window.SITE,H=h/(w/100),b=S.bases.find(j=>j.id===o.base)||S.bases[0],A=(o.adds||[]).map(a=>S.adds.find(j=>j.id===a)).filter(Boolean);
  const name=(o.name||'').trim()||'You',n=Math.min(36,85/wide(name,'100px "Gloock"')),id='l'+(++uid),top=39,cut=H-86,line=T1=>Math.min(6,84/wide(T1,'500 100px "Instrument Sans"'));
  const open=!o.base,l1=open?'Your mix,':list(b.mix),l2=open?'worked out with Aline':A.length?'with '+list(A.map(a=>a.name.toLowerCase())):'';
  return `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 100 ${H}" preserveAspectRatio="none" ${extra}><clipPath id="${id}"><path d="M.5 ${top}H99.5V${cut}H.5Z"/></clipPath>`
    +logo(ink,'#6f9a2a','x="8" y="9" width="46" height="23" preserveAspectRatio="xMinYMin"',0,'#a81b3c')
    +`<g clip-path="url(#${id})"><rect y="${top}" width="100" height="${cut-top}" fill="${open?'#dccfbd':Art.BASE[b.id][1]}"/><image href="${open?'':Art.url(o)}" y="${top}" width="100" height="${cut-top}" preserveAspectRatio="xMidYMid slice"/></g>`
    +`<g fill="${ink}" font-family="Instrument Sans,sans-serif" font-weight="500">`+T(92,24.5,6.4,'No. '+(o.no||1),'text-anchor="end"')+T(8,cut+13,6.2,'Made for')
    +T(7.2,cut+18+n*.735,n,name,'font-family="Gloock,serif" font-weight="400" class="nm"')
    +T(8,l2?H-16.4:H-8.5,line(l1),l1)+(l2?T(8,H-8.5,line(l2),l2):'')+`</g></svg>`};
const ready=()=>Promise.allSettled(['40px "Gloock"','500 40px "Instrument Sans"'].map(f=>document.fonts.load(f)));
window.Labels={label,logo,esc,list,ready,
  // draws once the lettering arrives, and again if any of it shows up late, so names are always measured in the right font
  whenReady:draw=>{ready().then(draw);document.fonts.addEventListener('loadingdone',draw)}};
}
