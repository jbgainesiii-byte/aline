// The swirl on every label: one person's juice at the moment their finish is poured in.
// Same person, same mix and same number always gives the same picture; change any of them and it's a new one.
{
const V='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
const F=`precision highp float;
uniform vec2 R,S;uniform float T,K1,K2;uniform vec3 B[4],A[2],C[2];
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
vec3 pal(float v){v=clamp(v,0.,1.)*3.;return v<1.?mix(B[0],B[1],smoothstep(0.,1.,v)):v<2.?mix(B[1],B[2],smoothstep(0.,1.,v-1.)):mix(B[2],B[3],smoothstep(0.,1.,v-2.));}
vec2 flow(vec2 p){
  float a=1.;vec2 s=S*6.2831;
  for(int i=0;i<6;i++){float f=float(i);
    p+=vec2(sin(p.y*(1.15+f*.33)+s.x+f*1.7+T*(.21+f*.03)),cos(p.x*(1.05+f*.29)+s.y+f*2.3-T*(.17+f*.02)))*.62*a;
    p=mat2(.82,.57,-.57,.82)*p;a*=.8;}
  return p;}
// a poured ribbon: sharp on the side it's moving toward, soft on the side it came from
float ribbon(float x,float w){x=fract(x);return smoothstep(0.,.012,x)*(1.-smoothstep(w*.25,w,x));}
vec3 shade(vec2 q){
  vec2 z=flow(q);
  float v=.5+.5*sin(z.x*1.25+z.y*.7);
  float fold=.5+.5*sin(z.y*2.1-z.x*.6+1.3);
  vec3 c=pal(v*.72+fold*.28);
  c=mix(c,B[0],.55*ribbon(z.x*.36+z.y*.11+.15,.5));
  if(K1>0.){float r=ribbon(z.y*.31+z.x*.07+S.x,.16+K1*.5);c=mix(c,mix(A[0],C[0],smoothstep(.2,.95,fold)),r*.96);}
  if(K2>0.){float r=ribbon(z.x*.29-z.y*.09+S.y+.4,.13+K2*.45);c=mix(c,mix(A[1],C[1],smoothstep(.1,.9,v)),r*.96);}
  return c;}
void main(){
  vec2 q=(gl_FragCoord.xy-.5*R)/R.x*2.35+S*9.;
  vec3 c=vec3(0.);for(int i=0;i<2;i++)for(int j=0;j<2;j++)c+=shade(q+(vec2(float(i),float(j))-.5)*1.2/R.x)*.25;
  float e=.012;vec2 z=flow(q),zx=flow(q+vec2(e,0.)),zy=flow(q+vec2(0.,e));
  float H=sin(z.x*1.9+z.y),dx=(sin(zx.x*1.9+zx.y)-H)/e,dy=(sin(zy.x*1.9+zy.y)-H)/e;
  vec3 n=normalize(vec3(-dx,-dy,7.));float l=dot(n,normalize(vec3(-.55,.65,.75)));
  c*=.84+.3*l;c+=pow(max(l,0.),26.)*.13;
  c+=(h(gl_FragCoord.xy)-.5)*.022;
  gl_FragColor=vec4(c,1.);}`;
const rgb=x=>[1,3,5].map(i=>parseInt(x.slice(i,i+2),16)/255);
// deep, body, bright, glint for the four juices; body and glint for each finish
const BASE={beet:['#4b0319','#97093a','#d3174f','#ff7d95'],carrot:['#c23a05','#ee6208','#ff8f1f','#ffd27a'],kale:['#0c3a22','#26713a','#74ad38','#dbe873'],lemon:['#eca400','#ffc813','#ffe152','#fff7c9']};
const ADD={ginger:['#f0c765','#fff3c9'],lime:['#9fd01c','#eefb9a'],mint:['#35b88a','#c9f5dc'],turmeric:['#ee8a00','#ffc545'],pineapple:['#ffd21f','#fff3a0'],cayenne:['#d61c0c','#ff7a4d']};
let gl,U={},cv;
const boot=()=>{ if(cv)return !!gl;cv=document.createElement('canvas');
  gl=cv.getContext('webgl',{preserveDrawingBuffer:true,antialias:false});if(!gl)return false;
  const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));return o};
  const P=gl.createProgram();gl.attachShader(P,sh(gl.VERTEX_SHADER,V));gl.attachShader(P,sh(gl.FRAGMENT_SHADER,F));gl.linkProgram(P);
  if(!gl.getProgramParameter(P,gl.LINK_STATUS)){gl=null;return false}gl.useProgram(P);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  const a=gl.getAttribLocation(P,'p');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
  for(const n of['R','S','T','K1','K2','B','A','C'])U[n]=gl.getUniformLocation(P,n);return true};
const hash=s=>{let a=2166136261;for(const c of s){a^=c.codePointAt(0);a=Math.imul(a,16777619)}a^=a>>>13;a=Math.imul(a,0x5bd1e995);a^=a>>>15;return a>>>0};
const seed=o=>{const a=hash([(o.name||'').trim().toLowerCase(),o.base,...(o.adds||[]),o.no||1].join('|'));return[(a&65535)/65535,(a>>>16)/65535]};
// o: {name, base, adds, no}. Draws at time t and returns the shared canvas.
const paint=(o,w,h,t=0)=>{if(!boot())return null;
  if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}gl.viewport(0,0,w,h);
  const A=(o.adds||[]).filter(x=>ADD[x]),k=i=>A[i]?ADD[A[i]]:['#000000','#000000'];
  gl.uniform2f(U.R,w,h);gl.uniform2fv(U.S,seed(o));gl.uniform1f(U.T,t);gl.uniform1f(U.K1,A[0]?.34:0);gl.uniform1f(U.K2,A[1]?.3:0);
  gl.uniform3fv(U.B,(BASE[o.base]||BASE.beet).flatMap(rgb));gl.uniform3fv(U.A,[k(0)[0],k(1)[0]].flatMap(rgb));gl.uniform3fv(U.C,[k(0)[1],k(1)[1]].flatMap(rgb));
  gl.drawArrays(gl.TRIANGLES,0,3);return cv};
const cache=new Map;
const url=(o,w=400,h=500)=>{const k=[(o.name||'').trim().toLowerCase(),o.base,o.adds,o.no,w,h].join('|');let u=cache.get(k);
  if(!u){const c=paint(o,w,h);u=c?c.toDataURL('image/jpeg',.9):'';if(cache.size>90)cache.delete(cache.keys().next().value);cache.set(k,u)}return u};
// Keeps a canvas moving while it's on screen. Returns a function that takes the next mix.
const live=(el,o,speed=1)=>{const g=el.getContext('2d'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;let on=false,t=0,last=0,id=0;
  const size=()=>{const d=Math.min(devicePixelRatio||1,1.5),w=Math.min(900,Math.round(el.clientWidth*d))||300;el.width=w;el.height=Math.round(w*el.clientHeight/(el.clientWidth||1))||300};
  const frame=n=>{t+=Math.min(60,n-last)/1000*speed;last=n;const c=paint(o,el.width,el.height,t);if(c)g.drawImage(c,0,0);id=on&&!still?requestAnimationFrame(frame):0};
  const go=()=>{if(!id){last=performance.now();id=requestAnimationFrame(frame)}};
  new ResizeObserver(()=>{size();go()}).observe(el);new IntersectionObserver(([e])=>{on=e.isIntersecting;if(on)go()}).observe(el);
  return n=>{o=n;go()}};
window.Art={paint,url,live,BASE,ADD};
}
