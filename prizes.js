/* ============================================================
   ADD SUPPORT — Prize capsules (gashapon) + collector book
   200 code-drawn, gently animated characters.
   Used by student.html (real prizes) and index.html (test mode).
   ============================================================ */
(function(){
'use strict';
const TAU=Math.PI*2, INK='#2b2118', LW=2.6;
const h2r=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
const r2h=(r,g,b)=>'#'+[r,g,b].map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
const mix=(a,b,t)=>{const x=h2r(a),y=h2r(b);return r2h(x[0]+(y[0]-x[0])*t,x[1]+(y[1]-x[1])*t,x[2]+(y[2]-x[2])*t)};
const dk=(c,t=.22)=>mix(c,'#2b1d1a',t), lt=(c,t=.35)=>mix(c,'#ffffff',t);
function hash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
function rng(seed){let s=seed||1;return()=>(s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296;}
const f1=n=>Math.round(n*10)/10;
const st=(fill,w=LW)=>`fill="${fill}" stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const ln=(w=LW,c=INK)=>`fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
const pts2d=p=>'M'+p.map(q=>f1(q[0])+' '+f1(q[1])).join('L')+'Z';
function roundPoly(P,r){ // rounded polygon path
  let d=''; const n=P.length;
  for(let i=0;i<n;i++){ const a=P[(i-1+n)%n],b=P[i],c=P[(i+1)%n];
    const v1=[a[0]-b[0],a[1]-b[1]],v2=[c[0]-b[0],c[1]-b[1]]; const l1=Math.hypot(...v1),l2=Math.hypot(...v2); const rr=Math.min(r,l1/2,l2/2);
    const p1=[b[0]+v1[0]/l1*rr,b[1]+v1[1]/l1*rr], p2=[b[0]+v2[0]/l2*rr,b[1]+v2[1]/l2*rr];
    d+=(i?'L':'M')+f1(p1[0])+' '+f1(p1[1])+'Q'+f1(b[0])+' '+f1(b[1])+' '+f1(p2[0])+' '+f1(p2[1]); }
  return d+'Z';
}

/* ---------- body shapes (centre x = 60) ---------- */
const SH={
  round:{rx:30,ry:28,cy:70}, tall:{rx:24,ry:33,cy:68}, wide:{rx:36,ry:24,cy:74},
  egg:{rx:28,ry:32,cy:68,k:.16}, pear:{rx:30,ry:31,cy:69,k:.3}, blob:{rx:31,ry:28,cy:71},
  squircle:{rx:30,ry:28,cy:70}, box:{rx:28,ry:26,cy:70}, tv:{rx:33,ry:24,cy:72}, pill:{rx:22,ry:32,cy:68},
  drop:{rx:28,ry:32,cy:70,fy:.2}, star:{rx:36,ry:36,cy:68,fy:.0}, cloud:{rx:36,ry:24,cy:72}, spiky:{rx:28,ry:28,cy:70},
  flower:{rx:32,ry:32,cy:68}, dome:{rx:32,ry:26,cy:64,fy:-.25,my:.08}, tri:{rx:32,ry:30,cy:72,fy:.2,my:.48},
  fish:{rx:34,ry:22,cy:70}, gem:{rx:28,ry:30,cy:70,fy:.05}, cup:{rx:24,ry:30,cy:72}, small:{rx:22,ry:21,cy:76}
};
function bodyPath(b,seed){
  const s=SH[b]||SH.round, cx=60, cy=s.cy, rx=s.rx, ry=s.ry, N=84, P=[];
  const polar=f=>{ for(let i=0;i<N;i++){ const t=i/N*TAU; const r=f(t); P.push([cx+rx*Math.cos(t)*r,cy+ry*Math.sin(t)*r]); } return pts2d(P); };
  switch(b){
    case 'egg': case 'pear': for(let i=0;i<N;i++){const t=i/N*TAU;P.push([cx+rx*Math.cos(t)*(1+s.k*Math.sin(t)),cy+ry*Math.sin(t)]);} return pts2d(P);
    case 'blob': { const R=rng(seed),p1=R()*TAU,p2=R()*TAU; return polar(t=>1+.045*Math.sin(3*t+p1)+.03*Math.sin(5*t+p2)); }
    case 'squircle': for(let i=0;i<N;i++){const t=i/N*TAU,c=Math.cos(t),sn=Math.sin(t);P.push([cx+rx*Math.sign(c)*Math.pow(Math.abs(c),.55),cy+ry*Math.sign(sn)*Math.pow(Math.abs(sn),.55)]);} return pts2d(P);
    case 'box': case 'tv': case 'pill': { const r=b==='pill'?rx:b==='tv'?8:9; return `M${cx-rx+r} ${cy-ry}H${cx+rx-r}A${r} ${r} 0 0 1 ${cx+rx} ${cy-ry+r}V${cy+ry-r}A${r} ${r} 0 0 1 ${cx+rx-r} ${cy+ry}H${cx-rx+r}A${r} ${r} 0 0 1 ${cx-rx} ${cy+ry-r}V${cy-ry+r}A${r} ${r} 0 0 1 ${cx-rx+r} ${cy-ry}Z`; }
    case 'drop': for(let i=0;i<N;i++){const t=i/N*TAU;P.push([cx+rx/.77*Math.sin(t)*Math.pow(Math.abs(Math.sin(t/2)),1.1),cy+ry*.15-ry*1.08*Math.cos(t)]);} return pts2d(P);
    case 'star': return polar(t=>.78+.22*Math.cos(5*(t+Math.PI/2)));
    case 'cloud': return polar(t=>.86+.16*Math.abs(Math.cos(3.5*t)));
    case 'spiky': return polar(t=>{const f=(14*t/TAU)%1;return .84+.2*(1-Math.abs(f*2-1));});
    case 'flower': return polar(t=>.8+.2*Math.abs(Math.cos(3*t)));
    case 'dome': { for(let i=0;i<=40;i++){const t=Math.PI+i/40*Math.PI;P.push([cx+rx*Math.cos(t),cy+ry*Math.sin(t)]);} for(let i=0;i<=24;i++){const x=cx+rx-i/24*2*rx;P.push([x,cy+10+3*Math.sin(i/24*TAU*3)]);} return pts2d(P); }
    case 'tri': return roundPoly([[cx,cy-ry],[cx+rx,cy+ry*.85],[cx-rx,cy+ry*.85]],14);
    case 'gem': return roundPoly([[cx-rx*.55,cy-ry],[cx+rx*.55,cy-ry],[cx+rx,cy-ry*.35],[cx,cy+ry],[cx-rx,cy-ry*.35]],5);
    case 'cup': return roundPoly([[cx-rx,cy-ry],[cx+rx,cy-ry],[cx+rx*.78,cy+ry],[cx-rx*.78,cy+ry]],7);
    default: return polar(()=>1);
  }
}

/* ---------- parts ---------- */
// geometry helper: point on body ellipse at angle (deg, 0 = right, -90 = top)
function G(b){ const s=SH[b]||SH.round; return {cx:60,cy:s.cy,rx:s.rx,ry:s.ry,top:s.cy-s.ry,bot:s.cy+s.ry,
  ey:s.cy+s.ry*(s.fy!==undefined?s.fy:-.18), my:s.cy+s.ry*(s.my!==undefined?s.my:.22), gx:Math.max(9,s.rx*.38),
  at:(deg,k=1)=>{const t=deg*Math.PI/180;return [60+s.rx*k*Math.cos(t),s.cy+s.ry*k*Math.sin(t)];}}; }
const sym=(fn)=>fn(-1)+fn(1);
const TO=(x,y)=>`style="transform-origin:${f1(x)}px ${f1(y)}px"`;

function backParts(p,g){
  const c=p.c,c2=p.c2,o=[]; const X=p.x;
  if(X.has('aura')) o.push(`<circle class="pz-glow" cx="60" cy="${g.cy}" r="${Math.max(g.rx,g.ry)+18}" fill="${lt(c2,.4)}" opacity=".55"/>`);
  if(X.has('mushstem')) o.push(`<path d="M50 ${g.cy+4}Q47 ${g.cy+34} 52 ${g.cy+36}H68Q73 ${g.cy+34} 70 ${g.cy+4}Z" ${st('#F4EBD4')}/>`);
  if(X.has('rays')) { let r=''; for(let i=0;i<12;i++){const a=i/12*TAU;const R1=g.rx+6,R2=g.rx+(i%2?16:22);r+=`<path d="M${f1(60+Math.cos(a-.12)*R1)} ${f1(g.cy+Math.sin(a-.12)*R1)}L${f1(60+Math.cos(a)*R2)} ${f1(g.cy+Math.sin(a)*R2)}L${f1(60+Math.cos(a+.12)*R1)} ${f1(g.cy+Math.sin(a+.12)*R1)}Z" ${st(c2,2)}/>`;} o.push(`<g class="pz-spinS" ${TO(60,g.cy)}>${r}</g>`); }
  if(X.has('ring')) o.push(`<ellipse cx="60" cy="${g.cy}" rx="${g.rx+20}" ry="9" ${ln(5,INK)} transform="rotate(-14 60 ${g.cy})"/><ellipse cx="60" cy="${g.cy}" rx="${g.rx+20}" ry="9" ${ln(3,c2)} transform="rotate(-14 60 ${g.cy})"/>`);
  if(X.has('petals')) { let r=''; for(let i=0;i<8;i++){const a=i/8*TAU; const px=60+Math.cos(a)*(g.rx+4), py=g.cy+Math.sin(a)*(g.ry+4); r+=`<ellipse cx="${f1(px)}" cy="${f1(py)}" rx="11" ry="7" transform="rotate(${f1(a*180/Math.PI)} ${f1(px)} ${f1(py)})" ${st(c2,2.2)}/>`;} o.push(`<g class="pz-spinS" ${TO(60,g.cy)}>${r}</g>`); }
  if(X.has('mane')) { let r=''; for(let i=0;i<14;i++){const a=i/14*TAU; r+=`<circle cx="${f1(60+Math.cos(a)*(g.rx+3))}" cy="${f1(g.cy-4+Math.sin(a)*(g.ry+1))}" r="9" ${st(c2,2.2)}/>`;} o.push(r); }
  if(X.has('quills')) { let r=''; for(let i=0;i<11;i++){const a=(-170+i*16)*Math.PI/180; const [x1,y1]=[60+Math.cos(a)*g.rx*.8,g.cy+Math.sin(a)*g.ry*.8],[x2,y2]=[60+Math.cos(a)*(g.rx+12),g.cy+Math.sin(a)*(g.ry+12)]; r+=`<path d="M${f1(x1-Math.sin(a)*6)} ${f1(y1+Math.cos(a)*6)}L${f1(x2)} ${f1(y2)}L${f1(x1+Math.sin(a)*6)} ${f1(y1-Math.cos(a)*6)}Z" ${st(c2,2)}/>`;} o.push(r); }
  if(X.has('frill')) o.push(`<path d="${pts2d(Array.from({length:40},(_,i)=>{const t=Math.PI*1.08+i/39*Math.PI*.84;const r=g.rx+14+3*Math.cos(t*9);return [60+Math.cos(t)*r,g.cy-6+Math.sin(t)*r*.9];}).concat([[60+g.rx*.6,g.cy],[60-g.rx*.6,g.cy]]))}" ${st(c2)}/>`);
  if(X.has('plates')) { let r=''; for(let i=0;i<5;i++){const a=(-150+i*30)*Math.PI/180; const bx=60+Math.cos(a)*g.rx*.9,by=g.cy+Math.sin(a)*g.ry*.9,tx=60+Math.cos(a)*(g.rx+14),ty=g.cy+Math.sin(a)*(g.ry+14); r+=`<path d="${roundPoly([[bx-Math.sin(a)*8,by+Math.cos(a)*8],[tx,ty],[bx+Math.sin(a)*8,by-Math.cos(a)*8]],3)}" ${st(c2,2.2)}/>`;} o.push(r); }
  if(X.has('spikesback')) { let r=''; for(let i=0;i<6;i++){const a=(-160+i*24)*Math.PI/180; const bx=60+Math.cos(a)*g.rx*.95,by=g.cy+Math.sin(a)*g.ry*.95,tx=60+Math.cos(a)*(g.rx+9),ty=g.cy+Math.sin(a)*(g.ry+9); r+=`<path d="M${f1(bx-Math.sin(a)*5)} ${f1(by+Math.cos(a)*5)}L${f1(tx)} ${f1(ty)}L${f1(bx+Math.sin(a)*5)} ${f1(by-Math.cos(a)*5)}Z" ${st(c2,2)}/>`;} o.push(r); }
  if(X.has('cape')) o.push(`<path class="pz-wag" ${TO(60,g.top+10)} d="M${60-g.rx*.7} ${g.top+12}Q60 ${g.top+6} ${60+g.rx*.7} ${g.top+12}L${60+g.rx+10} ${g.bot+4}Q60 ${g.bot+12} ${60-g.rx-10} ${g.bot+4}Z" ${st(c2)}/>`);
  if(X.has('jetpack')) o.push(sym(s=>`<rect x="${s<0?60-g.rx-8:60+g.rx-6}" y="${g.cy-14}" width="14" height="26" rx="6" ${st('#b9c2cc')}/><path class="pz-glow" d="M${s<0?60-g.rx-4:60+g.rx-2} ${g.cy+12}l3 12l3-12z" fill="#F6A33B" stroke="${INK}" stroke-width="1.6"/>`));
  
  if(X.has('rocketfins')) o.push(sym(s=>`<path d="M${60+s*g.rx*.85} ${g.bot-22}L${60+s*(g.rx+12)} ${g.bot+4}L${60+s*g.rx*.6} ${g.bot-4}Z" ${st(c2)}/>`));
  if(X.has('shell')) o.push(`<circle cx="${60+g.rx*.45}" cy="${g.cy-g.ry*.35}" r="${g.ry*.95}" ${st(c2)}/><path d="M${60+g.rx*.45} ${g.cy-g.ry*.35}m-3 0a3 3 0 1 1 6 0a7 7 0 1 1 -14 0a11 11 0 1 1 22 0a15 15 0 1 1 -30 0" ${ln(2.2)}/>`);
  const tail=[...X].find(x=>x.startsWith('tail-'));
  if(tail){ const tx=60+g.rx*.8, ty=g.cy+g.ry*.4; let d='';
    if(tail==='tail-long') d=`<path d="M${tx-4} ${ty}Q${tx+26} ${ty+6} ${tx+20} ${ty-22}Q${tx+18} ${ty-30} ${tx+24} ${ty-32}" ${ln(6,INK)}/><path d="M${tx-4} ${ty}Q${tx+26} ${ty+6} ${tx+20} ${ty-22}Q${tx+18} ${ty-30} ${tx+24} ${ty-32}" ${ln(3,c)}/>`;
    if(tail==='tail-fluffy') d=`<path d="M${tx-6} ${ty+2}C${tx+10} ${ty+10} ${tx+32} ${ty-4} ${tx+24} ${ty-30}C${tx+14} ${ty-26} ${tx+4} ${ty-10} ${tx-6} ${ty-8}Z" ${st(c)}/><path d="M${tx+24} ${ty-30}C${tx+18} ${ty-26} ${tx+16} ${ty-20} ${tx+20} ${ty-16}C${tx+26} ${ty-18} ${tx+27} ${ty-24} ${tx+24} ${ty-30}Z" fill="${c2}"/>`;
    if(tail==='tail-curly') d=`<path d="M${tx} ${ty-4}c8 -2 12 4 8 8c-4 4 -9 0 -6 -4c2 -3 7 -2 9 0" ${ln(3,INK)}/>`;
    if(tail==='tail-dino') d=`<path d="M${tx-8} ${ty-10}Q${tx+18} ${ty-4} ${tx+30} ${ty+14}Q${tx+12} ${ty+12} ${tx-6} ${ty+10}Z" ${st(c)}/>`;
    if(tail==='tail-fish') d=`<path d="M${60+g.rx-6} ${g.cy}L${60+g.rx+18} ${g.cy-16}Q${60+g.rx+12} ${g.cy} ${60+g.rx+18} ${g.cy+16}Z" ${st(c2)}/>`;
    if(tail==='tail-bolt') d=`<path d="M${tx-4} ${ty-4}l14 -6l-4 8l14 -4l-18 14l4 -8l-10 2z" ${st('#F7D046',2)}/>`;
    if(tail==='tail-ring') d=`<path d="M${tx-4} ${ty}Q${tx+26} ${ty+6} ${tx+20} ${ty-24}" ${ln(9,INK)}/><path d="M${tx-4} ${ty}Q${tx+26} ${ty+6} ${tx+20} ${ty-24}" ${ln(5,c)} stroke-dasharray="5 5"/><path d="M${tx-4} ${ty}Q${tx+26} ${ty+6} ${tx+20} ${ty-24}" ${ln(5,c2)} stroke-dasharray="5 5" stroke-dashoffset="5"/>`;
    if(tail==='tail-rainbow') d=['#E56B6F','#F6A33B','#F7D046','#7FB77E','#6FA8DC','#9B87C9'].map((col,i)=>`<path d="M${60-g.rx+4} ${g.cy+2+i*3.4}Q${60-g.rx-20} ${g.cy+i*3.4} ${60-g.rx-34} ${g.cy+14+i*3.4}" ${ln(3.6,col)}/>`).join('');
    o.push(`<g class="pz-wag" ${TO(tx-4,ty)}>${d}</g>`); }
  const wing=[...X].find(x=>x.startsWith('wings-'));
  if(wing){ const wy=g.cy-g.ry*.2; o.push(sym(s=>{ const bx=60+s*g.rx*.75; let d='';
      if(wing==='wings-bird') d=`<path d="M${bx} ${wy}Q${bx+s*30} ${wy-18} ${bx+s*28} ${wy+8}Q${bx+s*18} ${wy+16} ${bx} ${wy+12}Z" ${st(p.c2)}/>`;
      if(wing==='wings-bat') d=`<path d="M${bx} ${wy-4}L${bx+s*30} ${wy-14}L${bx+s*26} ${wy+4}L${bx+s*20} ${wy}L${bx+s*16} ${wy+10}L${bx+s*10} ${wy+6}L${bx} ${wy+12}Z" ${st(p.c2)}/>`;
      if(wing==='wings-bug') d=`<ellipse cx="${bx+s*14}" cy="${wy-12}" rx="16" ry="9" transform="rotate(${s*-30} ${bx+s*14} ${wy-12})" fill="rgba(220,240,255,.7)" stroke="${INK}" stroke-width="2"/>`;
      if(wing==='wings-butterfly') d=`<path d="M${bx} ${wy}C${bx+s*14} ${wy-34} ${bx+s*40} ${wy-26} ${bx+s*30} ${wy}C${bx+s*40} ${wy+16} ${bx+s*20} ${wy+28} ${bx} ${wy+8}Z" ${st(p.c2)}/><circle cx="${bx+s*22}" cy="${wy-10}" r="5" fill="${lt(p.c2,.5)}" stroke="${INK}" stroke-width="1.6"/>`;
      return `<g class="pz-flap" style="transform-origin:${f1(bx)}px ${f1(wy+4)}px;--s:${s}">${d}</g>`; })); }
  if(X.has('fins')) o.push(sym(s=>`<path class="pz-flap" style="transform-origin:${f1(60+s*g.rx*.8)}px ${g.cy+4}px" d="M${60+s*g.rx*.85} ${g.cy}Q${60+s*(g.rx+16)} ${g.cy+4} ${60+s*(g.rx+8)} ${g.cy+16}Q${60+s*g.rx*.9} ${g.cy+12} ${60+s*g.rx*.8} ${g.cy+10}Z" ${st(p.c2)}/>`));
  if(X.has('gills')) o.push(sym(s=>[0,1,2].map(i=>`<path d="M${60+s*g.rx*.8} ${g.cy-10+i*8}q${s*14} ${-6+i*2} ${s*20} ${-10+i*6}" ${ln(5,INK)}/><path d="M${60+s*g.rx*.8} ${g.cy-10+i*8}q${s*14} ${-6+i*2} ${s*20} ${-10+i*6}" ${ln(2.6,p.c2)}/>`).join('')));
  return o.join('');
}

function topBack(p,g){
  const c=p.c,c2=p.c2,o=[];
  p.t.forEach(t=>{
    const [lx,ly]=g.at(-125,.92),[rx,ry]=g.at(-55,.92);
    const pair=fn=>fn(lx,ly,-1)+fn(rx,ry,1);
    if(t==='cat') o.push(pair((x,y,s)=>`<path d="${roundPoly([[x-s*10,y+6],[x+s*3,y-20],[x+s*14,y+2]],3)}" ${st(c)}/><path d="M${x-s*4} ${y+1}L${x+s*3} ${y-11}L${x+s*8} ${y}Z" fill="${c2}"/>`));
    if(t==='fox') o.push(pair((x,y,s)=>`<path d="${roundPoly([[x-s*12,y+8],[x+s*2,y-26],[x+s*16,y+4]],3)}" ${st(c)}/><path d="M${x-s*5} ${y+2}L${x+s*2} ${y-15}L${x+s*9} ${y+1}Z" fill="${c2}"/>`));
    if(t==='bear') o.push(pair((x,y,s)=>`<circle cx="${x}" cy="${y}" r="10" ${st(c)}/><circle cx="${x}" cy="${y+1}" r="5" fill="${c2}"/>`));
    if(t==='mouse') o.push(pair((x,y,s)=>`<circle cx="${x-s*4}" cy="${y-2}" r="15" ${st(c)}/><circle cx="${x-s*4}" cy="${y-1}" r="9" fill="${c2}"/>`));
    if(t==='bunny') o.push(pair((x,y,s)=>`<g class="pz-wob" style="transform-origin:${f1(x)}px ${f1(y+8)}px"><ellipse cx="${x+s*2}" cy="${y-18}" rx="8" ry="22" transform="rotate(${s*10} ${x} ${y})" ${st(c)}/><ellipse cx="${x+s*2}" cy="${y-17}" rx="4" ry="15" transform="rotate(${s*10} ${x} ${y})" fill="${c2}"/></g>`));
    if(t==='floppy') o.push(sym(s=>{const [x,y]=g.at(s<0?-150:-30,.95);return `<g class="pz-wob" style="transform-origin:${f1(x)}px ${f1(y)}px"><path d="M${x} ${y-6}Q${x+s*18} ${y-6} ${x+s*16} ${y+22}Q${x+s*6} ${y+26} ${x-s*2} ${y+8}Z" ${st(c2)}/></g>`;}));
    if(t==='sideears') o.push(sym(s=>{const x=60+s*g.rx*.9,y=g.cy-g.ry*.3;return `<path d="M${x} ${y-6}L${x+s*20} ${y-14}L${x} ${y+8}Z" ${st(c)}/>`;}));
    if(t==='horns') o.push(pair((x,y,s)=>`<path d="M${x-s*5} ${y+4}Q${x-s*2} ${y-16} ${x+s*10} ${y-20}Q${x+s*3} ${y-8} ${x+s*7} ${y+4}Z" ${st('#F1E4C3')}/>`));
    if(t==='horn1') o.push(`<path d="M53 ${g.top+6}L60 ${g.top-24}L67 ${g.top+6}Z" ${st('#F7D98B')}/><path d="M55 ${g.top-2}l9 -3M57 ${g.top-10}l6 -2" ${ln(1.6)}/>`);
    if(t==='antenna') o.push(`<g class="pz-wob" style="transform-origin:60px ${g.top+4}px"><path d="M60 ${g.top+4}V${g.top-16}" ${ln()}/><circle cx="60" cy="${g.top-20}" r="5.5" ${st(c2)}/></g>`);
    if(t==='antennae') o.push(sym(s=>`<g class="pz-wob" style="transform-origin:${60+s*8}px ${g.top+4}px"><path d="M${60+s*8} ${g.top+4}L${60+s*16} ${g.top-16}" ${ln()}/><circle cx="${60+s*16}" cy="${g.top-19}" r="4.5" ${st(c2)}/></g>`));
    if(t==='bugant') o.push(sym(s=>`<g class="pz-wob" style="transform-origin:${60+s*8}px ${g.top+4}px"><path d="M${60+s*8} ${g.top+4}Q${60+s*10} ${g.top-14} ${60+s*20} ${g.top-16}q${s*5} 0 ${s*4} 4q${-s} 3 ${-s*4} 1" ${ln()}/></g>`));
    if(t==='fin') o.push(`<path d="M48 ${g.top+6}Q58 ${g.top-20} 74 ${g.top-14}Q68 ${g.top-2} 72 ${g.top+6}Z" ${st(c2)}/>`);
    if(t==='sprout') o.push(`<g class="pz-wob" style="transform-origin:60px ${g.top+2}px"><path d="M60 ${g.top+2}V${g.top-12}" ${ln(2.4)}/><path d="M60 ${g.top-10}Q48 ${g.top-24} 44 ${g.top-12}Q52 ${g.top-6} 60 ${g.top-10}ZM60 ${g.top-12}Q72 ${g.top-26} 76 ${g.top-14}Q68 ${g.top-8} 60 ${g.top-12}Z" ${st('#7FB77E',2)}/></g>`);
    if(t==='stem') o.push(`<path d="M60 ${g.top+4}Q58 ${g.top-8} 62 ${g.top-14}" ${ln(4,'#7a5232')}/><path d="M61 ${g.top-8}Q74 ${g.top-20} 82 ${g.top-8}Q72 ${g.top-2} 61 ${g.top-8}Z" ${st('#7FB77E',2)}/>`);
    if(t==='leaf') o.push(`<path class="pz-wob" style="transform-origin:58px ${g.top+4}px" d="M58 ${g.top+4}Q44 ${g.top-16} 62 ${g.top-24}Q74 ${g.top-8} 58 ${g.top+4}Z" ${st('#7FB77E',2.2)}/><path d="M58 ${g.top+2}Q60 ${g.top-10} 62 ${g.top-20}" ${ln(1.6)}/>`);
    if(t==='tuft') o.push(`<path class="pz-wob" style="transform-origin:60px ${g.top+2}px" d="M60 ${g.top+2}Q54 ${g.top-12} 50 ${g.top-14}M60 ${g.top+2}Q60 ${g.top-14} 62 ${g.top-18}M60 ${g.top+2}Q66 ${g.top-10} 72 ${g.top-12}" ${ln(2.6)}/>`);
    if(t==='crest') o.push(`<path class="pz-wob" style="transform-origin:58px ${g.top+4}px" d="M52 ${g.top+6}Q46 ${g.top-14} 58 ${g.top-18}Q56 ${g.top-8} 62 ${g.top-4}Q66 ${g.top-16} 74 ${g.top-12}Q68 ${g.top} 66 ${g.top+6}Z" ${st(c2,2.2)}/>`);
    if(t==='spikes') o.push(`<path d="M${60-g.rx*.55} ${g.top+8}L${60-g.rx*.4} ${g.top-10}L${60-g.rx*.15} ${g.top+3}L60 ${g.top-14}L${60+g.rx*.15} ${g.top+3}L${60+g.rx*.4} ${g.top-10}L${60+g.rx*.55} ${g.top+8}Z" ${st(c2,2.2)}/>`);
    if(t==='lure') o.push(`<path d="M58 ${g.top+4}Q56 ${g.top-20} 76 ${g.top-22}" ${ln(2.4)}/><circle class="pz-glow" cx="78" cy="${g.top-18}" r="6" fill="#FCE38A" stroke="${INK}" stroke-width="2"/>`);
    if(t==='dish') o.push(`<path d="M60 ${g.top+2}V${g.top-8}" ${ln()}/><g class="pz-wob" style="transform-origin:60px ${g.top-8}px"><path d="M46 ${g.top-18}Q60 ${g.top-2} 74 ${g.top-18}Z" ${st('#C9D3DC')}/><circle cx="60" cy="${g.top-16}" r="2.5" fill="${INK}"/></g>`);
    if(t==='bolt') o.push(`<path class="pz-glow" d="M62 ${g.top+2}l-8 -12h6l-3 -10l10 13h-6z" ${st('#F7D046',2)}/>`);
  });
  return o.join('');
}
function topFront(p,g){
  const c2=p.c2,o=[];
  p.t.forEach(t=>{
    const y=g.top;
    if(t==='crown') o.push(`<path d="M45 ${y+4}L44 ${y-14}L52 ${y-6}L60 ${y-18}L68 ${y-6}L76 ${y-14}L75 ${y+4}Z" ${st('#F4C542',2.4)}/><circle cx="60" cy="${y-4}" r="2.6" fill="#E56B6F"/>`);
    if(t==='party') o.push(`<path d="M50 ${y+4}L62 ${y-24}L72 ${y+4}Z" ${st(c2,2.4)}/><circle cx="62" cy="${y-25}" r="4" ${st('#F7D046',2)}/><path d="M55 ${y-6}l12 4M58 ${y-14}l7 3" ${ln(2,'#fff')}/>`);
    if(t==='beanie') o.push(`<path d="M${60-g.rx*.75} ${y+10}Q60 ${y-22} ${60+g.rx*.75} ${y+10}Z" ${st(c2,2.4)}/><rect x="${60-g.rx*.8}" y="${y+5}" width="${g.rx*1.6}" height="9" rx="4.5" ${st(lt(c2,.3),2.4)}/><circle cx="60" cy="${y-9}" r="5" ${st('#fff',2)}/>`);
    if(t==='cap') o.push(`<path d="M${60-g.rx*.7} ${y+10}Q60 ${y-16} ${60+g.rx*.7} ${y+10}Z" ${st(c2,2.4)}/><path d="M${60+g.rx*.4} ${y+8}Q${60+g.rx+12} ${y+6} ${60+g.rx+12} ${y+12}L${60+g.rx*.4} ${y+12}Z" ${st(c2,2.4)}/>`);
    if(t==='tophat') o.push(`<rect x="45" y="${y-2}" width="30" height="6" rx="3" ${st('#3b3540',2.4)}/><rect x="50" y="${y-24}" width="20" height="23" rx="2" ${st('#3b3540',2.4)}/><rect x="50" y="${y-8}" width="20" height="5" fill="${c2}"/>`);
    if(t==='chef') o.push(`<path d="M48 ${y+6}V${y-6}A8 8 0 0 1 52 ${y-20}A9 9 0 0 1 68 ${y-20}A8 8 0 0 1 72 ${y-6}V${y+6}Z" ${st('#ffffff',2.4)}/>`);
    if(t==='flower') o.push(`<g class="pz-spinS" style="transform-origin:${60+g.rx*.45}px ${y+4}px">${[0,1,2,3,4].map(i=>{const a=i/5*TAU;return `<circle cx="${f1(60+g.rx*.45+Math.cos(a)*5.5)}" cy="${f1(y+4+Math.sin(a)*5.5)}" r="4.5" ${st(c2,1.8)}/>`;}).join('')}</g><circle cx="${60+g.rx*.45}" cy="${y+4}" r="3.5" fill="#F7D046" stroke="${INK}" stroke-width="1.8"/>`);
    if(t==='bow') o.push(`<path d="M${60+g.rx*.4} ${y+6}l-11 -7v14zM${60+g.rx*.4} ${y+6}l11 -7v14z" ${st(c2,2.2)}/><circle cx="${60+g.rx*.4}" cy="${y+6}" r="3" ${st(c2,2)}/>`);
    if(t==='headphones') o.push(`<path d="M${60-g.rx-2} ${g.ey+4}Q${60-g.rx} ${y-10} 60 ${y-10}Q${60+g.rx} ${y-10} ${60+g.rx+2} ${g.ey+4}" ${ln(4.5,INK)}/><path d="M${60-g.rx-2} ${g.ey+4}Q${60-g.rx} ${y-10} 60 ${y-10}Q${60+g.rx} ${y-10} ${60+g.rx+2} ${g.ey+4}" ${ln(2,c2)}/>`+sym(s=>`<rect x="${s<0?60-g.rx-8:60+g.rx-2}" y="${g.ey-6}" width="10" height="17" rx="5" ${st(c2,2.2)}/>`));
    if(t==='propeller') o.push(`<path d="M60 ${y+2}V${y-8}" ${ln()}/><g class="pz-prop" style="transform-origin:60px ${y-9}px"><path d="M60 ${y-9}Q48 ${y-16} 42 ${y-9}Q48 ${y-4} 60 ${y-9}Q72 ${y-14} 78 ${y-9}Q72 ${y-4} 60 ${y-9}Z" ${st(c2,2)}/></g><circle cx="60" cy="${y-9}" r="2.5" fill="${INK}"/>`);
    if(t==='helmet') o.push(`<ellipse cx="60" cy="${g.cy-4}" rx="${g.rx+9}" ry="${g.ry+9}" fill="rgba(200,230,255,.28)" stroke="${INK}" stroke-width="2.4"/><path d="M${60-g.rx*.6} ${g.cy-g.ry*.75}Q${60-g.rx*.3} ${g.top-4} ${60} ${g.top-6}" ${ln(3,'rgba(255,255,255,.8)')}/>`);
  });
  return o.join('');
}

/* ---------- face ---------- */
function eyes(p,g){
  const e=p.e, y=g.ey, gx=g.gx, c2=p.c2;
  const pr=(fn)=>fn(60-gx,-1)+fn(60+gx,1);
  const hl=(x,yy,r)=>`<circle cx="${f1(x+r*.35)}" cy="${f1(yy-r*.4)}" r="${f1(r*.35)}" fill="#fff"/>`;
  const blink=s=>`<g class="pz-blink">${s}</g>`;
  switch(e){
    case 'dot': return blink(pr(x=>`<circle cx="${x}" cy="${y}" r="3.6" fill="${INK}"/>`+hl(x,y,3.6)));
    case 'big': return blink(pr(x=>`<circle cx="${x}" cy="${y}" r="8" ${st('#fff',2.2)}/><circle cx="${x+1}" cy="${y+1}" r="4.6" fill="${INK}"/>`+hl(x+1,y+1,4.6)));
    case 'shiny': return blink(pr(x=>`<ellipse cx="${x}" cy="${y}" rx="7.5" ry="9.5" fill="${INK}"/><ellipse cx="${x}" cy="${y+2.5}" rx="5" ry="5.5" fill="${c2}"/><circle cx="${x+2.4}" cy="${y-3.5}" r="2.8" fill="#fff"/><circle cx="${x-2.6}" cy="${y+4}" r="1.3" fill="#fff"/>`));
    case 'sleepy': return pr(x=>`<path d="M${x-5} ${y}Q${x} ${y+4} ${x+5} ${y}" ${ln(2.6)}/>`);
    case 'happy': return pr(x=>`<path d="M${x-5} ${y+2}Q${x} ${y-5} ${x+5} ${y+2}" ${ln(2.8)}/>`);
    case 'wink': return `<g class="pz-blink"><circle cx="${60-gx}" cy="${y}" r="3.8" fill="${INK}"/>${hl(60-gx,y,3.8)}</g><path d="M${60+gx-5} ${y+2}Q${60+gx} ${y-5} ${60+gx+5} ${y+2}" ${ln(2.8)}/>`;
    case 'one': return blink(`<circle cx="60" cy="${y}" r="12" ${st('#fff',2.4)}/><circle cx="61" cy="${y+1}" r="7" fill="${c2==='#ffffff'?INK:dk(c2,.35)}"/><circle cx="61" cy="${y+1}" r="3.6" fill="${INK}"/>`+hl(61,y+1,6));
    case 'three': return blink([[-gx*1.15,2],[0,-5],[gx*1.15,2]].map(([dx,dy])=>`<circle cx="${60+dx}" cy="${y+dy}" r="6" ${st('#fff',2)}/><circle cx="${60+dx+1}" cy="${y+dy+1}" r="3.2" fill="${INK}"/>`).join(''));
    case 'star': return pr(x=>`<path d="${pts2d(Array.from({length:10},(_,i)=>{const a=-Math.PI/2+i*Math.PI/5,r=i%2?3:7.5;return [x+Math.cos(a)*r,y+Math.sin(a)*r];}))}" ${st('#F7D046',1.8)}/>`);
    case 'glasses': return blink(pr(x=>`<circle cx="${x}" cy="${y}" r="3.6" fill="${INK}"/>`+hl(x,y,3.6)))+pr(x=>`<circle cx="${x}" cy="${y}" r="8.5" ${ln(2.4)}/>`)+`<path d="M${60-gx+8.5} ${y}H${60+gx-8.5}" ${ln(2.4)}/>`;
    case 'shades': return `<path d="M${60-gx-10} ${y-5}H${60+gx+10}L${60+gx+8} ${y+3}Q${60+gx} ${y+8} ${60+gx-7} ${y+3}L${60+gx-9} ${y-1}H${60-gx+9}L${60-gx+7} ${y+3}Q${60-gx} ${y+8} ${60-gx-8} ${y+3}Z" fill="${INK}"/><path d="M${60-gx-4} ${y-2}l4 0" ${ln(1.6,'#fff')}/>`;
    case 'visor': return `<rect x="${60-gx-11}" y="${y-7}" width="${gx*2+22}" height="14" rx="7" ${st(INK,2.2)}/><rect class="pz-scan" x="${60-gx-9}" y="${y-4}" width="12" height="8" rx="4" fill="${c2}"/>`;
    case 'screen': return `<g class="pz-blink">${pr(x=>`<rect x="${x-5}" y="${y-6}" width="10" height="12" rx="3" fill="${c2}" stroke="${INK}" stroke-width="2"/>`)}</g>`;
    case 'stalks': return pr((x,s)=>`<g class="pz-wob" style="transform-origin:${x}px ${g.top+6}px"><path d="M${x} ${g.top+6}L${x+s*6} ${g.top-14}" ${ln()}/><circle cx="${x+s*6}" cy="${g.top-19}" r="7" ${st('#fff',2.2)}/><circle cx="${x+s*6+1}" cy="${g.top-18}" r="3.6" fill="${INK}"/></g>`);
    case 'panda': return pr(x=>`<ellipse cx="${x}" cy="${y+1}" rx="7" ry="8.5" fill="${INK}" transform="rotate(${x<60?20:-20} ${x} ${y})"/><circle cx="${x}" cy="${y}" r="3" fill="#fff"/>`);
    default: return '';
  }
}
function mouth(p,g){
  const m=p.m, y=g.my, mc=p.mc||'#F2A33B';
  switch(m){
    case 'smile': return `<path d="M54 ${y}Q60 ${y+6} 66 ${y}" ${ln(2.6)}/>`;
    case 'open': return `<path d="M53 ${y-1}Q60 ${y-2} 67 ${y-1}Q66 ${y+10} 60 ${y+10}Q54 ${y+10} 53 ${y-1}Z" ${st('#9c3b3b',2.2)}/><path d="M56 ${y+7}Q60 ${y+4} 64 ${y+7}Q62 ${y+10} 60 ${y+10}Q58 ${y+10} 56 ${y+7}Z" fill="#E98A8A"/>`;
    case 'grin': return `<path d="M50 ${y-2}H70Q69 ${y+11} 60 ${y+11}Q51 ${y+11} 50 ${y-2}Z" ${st('#9c3b3b',2.2)}/><path d="M51 ${y-1}H69V${y+3}H51Z" fill="#fff"/>`;
    case 'cat': return `<path d="M60 ${y-3}v3M53 ${y}q3.5 4 7 0q3.5 4 7 0" ${ln(2.4)}/><path d="M57.5 ${y-5}h5l-2.5 2.8z" fill="${INK}"/>`;
    case 'o': return `<ellipse cx="60" cy="${y+2}" rx="3.6" ry="4.4" ${st('#9c3b3b',2.2)}/>`;
    case 'fang': return `<path d="M53 ${y}Q60 ${y+6} 67 ${y}" ${ln(2.6)}/><path d="M55.5 ${y+2.2}l1.8 4l1.6 -3.4M61 ${y+2.6}l1.6 3.4l1.8 -4" ${st('#fff',1.6)}/>`;
    case 'teeth': return `<rect x="51" y="${y-2}" width="18" height="8" rx="4" ${st('#fff',2.2)}/><path d="M57 ${y-2}v8M63 ${y-2}v8" ${ln(1.6)}/>`;
    case 'tongue': return `<path d="M54 ${y}Q60 ${y+6} 66 ${y}" ${ln(2.6)}/><path d="M59 ${y+3.4}q0 6 3 6t3 -6" ${st('#E98A8A',2)}/>`;
    case 'beak': return `<path d="${roundPoly([[53,y-3],[67,y-3],[60,y+8]],2.5)}" ${st(mc,2.2)}/>`;
    case 'longbeak': return `<path d="M56 ${y-4}L64 ${y-4}L61 ${y+22}Z" ${st(mc,2.2)}/>`;
    case 'bill': return `<ellipse cx="60" cy="${y+1}" rx="10" ry="5.5" ${st(mc,2.2)}/><path d="M51 ${y+1}h18" ${ln(1.6)}/>`;
    case 'snout': return `<ellipse cx="60" cy="${y}" rx="9" ry="6.5" ${st(lt(p.c,.35),2.2)}/><circle cx="57" cy="${y}" r="1.6" fill="${INK}"/><circle cx="63" cy="${y}" r="1.6" fill="${INK}"/><path d="M56 ${y+9}Q60 ${y+12} 64 ${y+9}" ${ln(2.2)}/>`;
    case 'nose': return `<ellipse cx="60" cy="${y-3}" rx="4" ry="3" fill="${INK}"/><path d="M60 ${y}v2M55 ${y+2}q2.5 3 5 0q2.5 3 5 0" ${ln(2.2)}/>`;
    case 'grill': return `<rect x="50" y="${y-3}" width="20" height="9" rx="2.5" ${st('#3b3540',2.2)}/><path d="M55 ${y-3}v9M60 ${y-3}v9M65 ${y-3}v9" ${ln(1.6,'#9aa4ae')}/>`;
    case 'zig': return `<path d="M51 ${y}l3 3l3 -3l3 3l3 -3l3 3l3 -3" ${ln(2.4)}/>`;
    case 'flat': return `<path d="M55 ${y+1}H65" ${ln(2.6)}/>`;
    default: return '';
  }
}

/* ---------- front extras ---------- */
function clipped(p,g,R){ // patterns drawn inside the body
  const X=p.x,c=p.c,c2=p.c2,o=[];
  if(X.has('belly')) o.push(`<ellipse cx="60" cy="${g.cy+g.ry*.45}" rx="${g.rx*.62}" ry="${g.ry*.55}" fill="${c2}"/>`);
  if(X.has('spots')) for(let i=0;i<7;i++){ o.push(`<circle cx="${f1(60+(R()-.5)*g.rx*1.7)}" cy="${f1(g.cy+(R()-.3)*g.ry*1.5)}" r="${f1(2.5+R()*4)}" fill="${dk(c,.18)}" opacity=".8"/>`); }
  if(X.has('stripes')) for(let i=-1;i<=1;i++) o.push(`<path d="M${60+i*g.rx*.42-4} ${g.top-2}Q${60+i*g.rx*.42+5} ${g.cy-g.ry*.6} ${60+i*g.rx*.42-2} ${g.cy-g.ry*.35}" ${ln(4.5,dk(c,.3))}/>`);
  if(X.has('bands')) for(let i=0;i<3;i++) o.push(`<rect x="${60-g.rx-4}" y="${f1(g.cy-g.ry*.15+i*g.ry*.42)}" width="${g.rx*2+8}" height="${f1(g.ry*.2)}" fill="${c2}"/>`);
  if(X.has('hex')) { for(let i=0;i<3;i++) for(let j=0;j<2;j++){const x=60+(i-1)*15,y=g.cy+g.ry*.15+j*13+(i%2?6:0); o.push(`<path d="${roundPoly(Array.from({length:6},(_,k)=>[x+Math.cos(k*TAU/6)*7,y+Math.sin(k*TAU/6)*7]),2)}" fill="${dk(c,.12)}" stroke="${dk(c,.4)}" stroke-width="1.5"/>`);} }
  if(X.has('mask')) o.push(`<path d="M${60-g.rx} ${g.ey-6}Q60 ${g.ey-12} ${60+g.rx} ${g.ey-6}L${60+g.rx} ${g.ey+8}Q60 ${g.ey+4} ${60-g.rx} ${g.ey+8}Z" fill="${c2}"/>`);
  if(X.has('icing')) o.push(`<path d="M0 0H120V${g.cy-g.ry*.2}${Array.from({length:8},(_,i)=>`Q${f1(120-i*15-7.5)} ${f1(g.cy+(i%2?12:2))} ${f1(120-(i+1)*15)} ${f1(g.cy-g.ry*.2)}`).join('')}Z" fill="${c2}" stroke="${INK}" stroke-width="2.2"/>`);
  if(X.has('sprinkles')) for(let i=0;i<12;i++){ const x=60+(R()-.5)*g.rx*1.5,y=g.cy-g.ry*.75+R()*g.ry*.7,a=R()*180; o.push(`<rect x="${f1(x)}" y="${f1(y)}" width="5" height="2" rx="1" fill="${['#E56B6F','#6FA8DC','#F7D046','#7FB77E','#fff'][i%5]}" transform="rotate(${f1(a)} ${f1(x)} ${f1(y)})"/>`); }
  if(X.has('seeds')) for(let i=0;i<10;i++) o.push(`<ellipse cx="${f1(60+(R()-.5)*g.rx*1.5)}" cy="${f1(g.cy+(R()-.2)*g.ry*1.3)}" rx="1.4" ry="2.4" fill="#F7E39A"/>`);
  if(X.has('kiwi')) { o.push(`<ellipse cx="60" cy="${g.cy}" rx="${g.rx*.82}" ry="${g.ry*.82}" fill="#9BC53D"/><ellipse cx="60" cy="${g.cy}" rx="${g.rx*.3}" ry="${g.ry*.32}" fill="#F3F0C8"/>`); for(let i=0;i<14;i++){const a=i/14*TAU;o.push(`<ellipse cx="${f1(60+Math.cos(a)*g.rx*.42)}" cy="${f1(g.cy+Math.sin(a)*g.ry*.44)}" rx="1.3" ry="2.2" transform="rotate(${f1(a*57.3+90)} ${f1(60+Math.cos(a)*g.rx*.42)} ${f1(g.cy+Math.sin(a)*g.ry*.44)})" fill="${INK}"/>`);} }
  if(X.has('nori')) o.push(`<rect x="${60-g.rx*.55}" y="${g.cy+g.ry*.35}" width="${g.rx*1.1}" height="${g.ry}" fill="#2f3b33"/>`);
  if(X.has('stack')) for(let i=1;i<=3;i++) o.push(`<path d="M0 ${f1(g.cy-g.ry+i*g.ry*.5)}Q60 ${f1(g.cy-g.ry+i*g.ry*.5+6)} 120 ${f1(g.cy-g.ry+i*g.ry*.5)}" ${ln(2.2,dk(c,.35))}/>`);
  if(X.has('craters')) [[-.4,-.3,6],[.35,.1,4.5],[-.1,.45,5]].forEach(([dx,dy,r])=>o.push(`<circle cx="${f1(60+dx*g.rx)}" cy="${f1(g.cy+dy*g.ry)}" r="${r}" fill="${dk(c,.15)}" stroke="${dk(c,.35)}" stroke-width="1.5"/>`));
  if(X.has('cracks')) o.push(`<path d="M${60-g.rx} ${g.cy+4}l8 -6l7 7l8 -7l7 7l8 -7l7 7l8 -7l7 7" ${ln(2.2)}/>`);
  if(X.has('boba')) for(let i=0;i<9;i++) o.push(`<circle cx="${f1(60+(i%3-1)*12+(i>5?4:0))}" cy="${f1(g.bot-6-Math.floor(i/3)*8)}" r="3.6" fill="#3d2a22"/>`);
  if(X.has('panel')) o.push(`<rect x="${60-g.rx*.5}" y="${g.cy+g.ry*.2}" width="${g.rx}" height="${g.ry*.6}" rx="3" fill="${dk(c,.15)}" stroke="${INK}" stroke-width="2"/><circle class="pz-glow" cx="${60-g.rx*.25}" cy="${g.cy+g.ry*.5}" r="3" fill="#E56B6F"/><circle class="pz-glow2" cx="${60}" cy="${g.cy+g.ry*.5}" r="3" fill="#F7D046"/><circle class="pz-glow" cx="${60+g.rx*.25}" cy="${g.cy+g.ry*.5}" r="3" fill="#7FB77E"/>`);
  if(X.has('glow')) o.push(`<ellipse class="pz-glow" cx="60" cy="${g.bot}" rx="${g.rx*.8}" ry="${g.ry*.45}" fill="#FCE38A"/>`);
  return o.join('');
}
function frontParts(p,g,R){
  const X=p.x,c=p.c,c2=p.c2,o=[];
  if(X.has('flame')) o.push(`<g class="pz-flame" style="transform-origin:60px ${g.bot}px"><path d="M49 ${g.bot-3}Q60 ${g.bot+30} 71 ${g.bot-3}Z" fill="#F6A33B" stroke="${INK}" stroke-width="2.2"/><path d="M54 ${g.bot-1}Q60 ${g.bot+16} 66 ${g.bot-1}Z" fill="#FCE38A"/></g>`);
  if(X.has('cheeks')) o.push(sym(s=>`<ellipse cx="${60+s*(g.gx+7)}" cy="${g.ey+8}" rx="4.5" ry="2.8" fill="#F29C9C" opacity=".7"/>`));
  if(X.has('freckles')) o.push(sym(s=>`<circle cx="${60+s*(g.gx+4)}" cy="${g.ey+8}" r="1" fill="${dk(c,.5)}"/><circle cx="${60+s*(g.gx+8)}" cy="${g.ey+7}" r="1" fill="${dk(c,.5)}"/><circle cx="${60+s*(g.gx+6)}" cy="${g.ey+10.5}" r="1" fill="${dk(c,.5)}"/>`));
  if(X.has('whiskers')) o.push(sym(s=>`<path d="M${60+s*12} ${g.my-2}l${s*14} -3M${60+s*12} ${g.my+1}l${s*14} 2" ${ln(1.6)}/>`));
  if(X.has('gem')) o.push(`<path d="M60 ${g.ey-16}l5 5l-5 6l-5 -6z" ${st('#7FD1E8',1.8)}/>`);
  if(X.has('heart')) o.push(`<path class="pz-beat" style="transform-origin:60px ${g.cy+g.ry*.45}px" d="M60 ${g.cy+g.ry*.6}c-8 -6 -9 -12 -4 -13c2 0 4 2 4 3c0 -1 2 -3 4 -3c5 1 4 7 -4 13z" ${st('#E56B6F',2)}/>`);
  if(X.has('bolts')) o.push(sym(s=>`<circle cx="${60+s*(g.rx+1)}" cy="${g.cy}" r="4.5" ${st('#b9c2cc',2.2)}/>`));
  if(X.has('scarf')) o.push(`<path d="M${60-g.rx*.85} ${g.my+8}Q60 ${g.my+16} ${60+g.rx*.85} ${g.my+8}L${60+g.rx*.85} ${g.my+15}Q60 ${g.my+23} ${60-g.rx*.85} ${g.my+15}Z" ${st(c2,2.2)}/><path d="M${60+g.rx*.4} ${g.my+16}l3 16h8l-3 -16z" ${st(c2,2.2)}/>`);
  if(X.has('bowtie')) o.push(`<path d="M60 ${g.my+13}l-9 -5v10zM60 ${g.my+13}l9 -5v10z" ${st(c2,2)}/><circle cx="60" cy="${g.my+13}" r="2.4" ${st(c2,1.8)}/>`);
  if(X.has('arms')) o.push(sym(s=>`<g class="pz-wave${s>0?'R':''}" style="transform-origin:${60+s*g.rx*.9}px ${g.cy+4}px"><path d="M${60+s*g.rx*.9} ${g.cy+2}q${s*10} 2 ${s*13} 10" ${ln(8,INK)}/><path d="M${60+s*g.rx*.9} ${g.cy+2}q${s*10} 2 ${s*13} 10" ${ln(4.6,X.has('armsdark')?dk(c,.25):c)}/></g>`));
  if(X.has('claws')) o.push(sym(s=>`<g class="pz-wave${s>0?'R':''}" style="transform-origin:${60+s*g.rx*.9}px ${g.cy}px"><path d="M${60+s*g.rx*.9} ${g.cy}q${s*8} -4 ${s*12} -12" ${ln(4,INK)}/><path d="M${60+s*(g.rx+10)} ${g.cy-12}a7 7 0 1 1 ${s*0.1} 0l${-s*4} 4z" ${st(c,2.2)}/></g>`));
  if(X.has('feet')) o.push(sym(s=>`<ellipse cx="${60+s*g.rx*.45}" cy="${g.bot}" rx="8" ry="4.5" ${st(X.has('feetdark')?dk(c,.25):(p.mc&&X.has('feetbeak')?p.mc:c),2.2)}/>`));
  if(X.has('legs6')) o.push(sym(s=>[0,1,2].map(i=>`<path d="M${60+s*g.rx*.6} ${g.cy+g.ry*.4+i*4}l${s*10} ${4+i*2}l${s*2} 6" ${ln(2.4)}/>`).join('')));
  if(X.has('tentacles')) o.push(`<g class="pz-sway">${[-3,-1,1,3].map(i=>`<path d="M${60+i*g.rx*.22} ${g.bot-6}q${-4} 10 ${2} 18q4 6 -2 10" ${ln(6,INK)}/><path d="M${60+i*g.rx*.22} ${g.bot-6}q${-4} 10 ${2} 18q4 6 -2 10" ${ln(3.2,c)}/>`).join('')}</g>`);
  if(X.has('wheel')) o.push(`<circle cx="60" cy="${g.bot+8}" r="9" ${st('#4a4550',2.4)}/><circle class="pz-spinS" style="transform-origin:60px ${g.bot+8}px" cx="60" cy="${g.bot+8}" r="3" fill="#b9c2cc"/><path class="pz-spin" style="transform-origin:60px ${g.bot+8}px" d="M60 ${g.bot+2}v12M54 ${g.bot+8}h12" ${ln(1.8,'#b9c2cc')}/>`);
  if(X.has('tracks')) o.push(`<rect x="${60-g.rx*.9}" y="${g.bot-2}" width="${g.rx*1.8}" height="12" rx="6" ${st('#4a4550',2.4)}/>`+[0,1,2,3].map(i=>`<circle cx="${f1(60-g.rx*.6+i*g.rx*.4)}" cy="${g.bot+4}" r="2.6" fill="#b9c2cc"/>`).join(''));
  if(X.has('cone')) o.push(`<path d="M${60-g.rx*.75} ${g.cy+g.ry*.55}L60 ${g.bot+30}L${60+g.rx*.75} ${g.cy+g.ry*.55}Z" ${st('#E3B26A',2.4)}/><path d="M${60-g.rx*.4} ${g.cy+g.ry*.75}l${g.rx*.6} 16M${60+g.rx*.4} ${g.cy+g.ry*.75}l${-g.rx*.6} 16" ${ln(1.6,'#b07c3c')}/>`);
  if(X.has('straw')) o.push(`<path d="M66 ${g.top+4}L74 ${g.top-20}" ${ln(7,INK)}/><path d="M66 ${g.top+4}L74 ${g.top-20}" ${ln(4,c2)}/>`);
  if(X.has('lid')) o.push(`<rect x="${60-g.rx-3}" y="${g.top-4}" width="${g.rx*2+6}" height="8" rx="4" ${st(lt(c,.6),2.2)}/>`);
  if(X.has('rain')) o.push(`<g class="pz-rain">${[-14,0,14].map((dx,i)=>`<path d="M${60+dx} ${g.bot+6+i%2*4}q-3 5 0 7q3 -2 0 -7z" ${st('#6FA8DC',1.6)}/>`).join('')}</g>`);
  if(X.has('zz')) o.push(`<g class="pz-zz"><text x="${60+g.rx}" y="${g.top+4}" font-size="11" font-weight="700" fill="${INK}" font-family="system-ui">z</text><text x="${60+g.rx+8}" y="${g.top-5}" font-size="8" font-weight="700" fill="${INK}" font-family="system-ui">z</text></g>`);
  if(X.has('bubbles')) o.push(`<g class="pz-bub"><circle cx="${60+g.rx+4}" cy="${g.top}" r="3.5" ${ln(1.6)}/><circle cx="${60+g.rx+10}" cy="${g.top-9}" r="2.3" ${ln(1.4)}/></g>`);
  return o.join('');
}

/* ---------- assemble ---------- */
const RAR=[
  {k:'common',   n:'Common',    c:'#7FA88B', w:58},
  {k:'rare',     n:'Rare',      c:'#5B8FD1', w:27},
  {k:'epic',     n:'Epic',      c:'#8E6FC9', w:12},
  {k:'legendary',n:'Legendary', c:'#D9A21E', w:3}
];
const CATS=['Animal Pals','NZ Natives','Ocean Friends','Monster Mates','Space Aliens','Robots','Dinos & Dragons','Bug Buddies','Snack Squad','Sky & Nature'];
const ANIMS=['bob','float','wiggle','squish','hop','sway'];
let clipN=0;
function svg(p,opt={}){
  const g=G(p.b), R=rng(hash(p.id)), id='pzc'+(++clipN), body=bodyPath(p.b,hash(p.id));
  const delay=-(hash(p.id+'d')%3000)/1000;
  let sp='';
  if(p.r>=1 && !opt.plain){ const n=p.r+1; for(let i=0;i<n;i++){ const a=i/n*TAU+R(); const x=60+Math.cos(a)*(g.rx+16), y=g.cy+Math.sin(a)*(g.ry+14); const s=p.r===3?6:4.5;
    sp+=`<path class="pz-tw" style="animation-delay:${f1(-i*.6)}s;transform-origin:${f1(x)}px ${f1(y)}px" d="M${f1(x)} ${f1(y-s)}Q${f1(x)} ${f1(y)} ${f1(x+s)} ${f1(y)}Q${f1(x)} ${f1(y)} ${f1(x)} ${f1(y+s)}Q${f1(x)} ${f1(y)} ${f1(x-s)} ${f1(y)}Q${f1(x)} ${f1(y)} ${f1(x)} ${f1(y-s)}Z" fill="${RAR[p.r].c}"/>`; } }
  const shadow=`<ellipse cx="60" cy="${Math.min(118,g.bot+(p.x.has('cone')?30:p.x.has('tentacles')?26:p.x.has('wheel')||p.x.has('tracks')?17:6))}" rx="${g.rx*.8}" ry="4" fill="rgba(43,33,24,.12)" class="pz-shad"/>`;
  const inner = backParts(p,g)+topBack(p,g)
    + `<path d="${body}" fill="${p.c}"/>`
    + `<clipPath id="${id}"><path d="${body}"/></clipPath><g clip-path="url(#${id})">${clipped(p,g,R)}<path d="${body}" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="5" transform="translate(-3 -3)"/></g>`
    + `<path d="${body}" fill="none" stroke="${INK}" stroke-width="${LW}" stroke-linejoin="round"/>`
    + (p.b==='tv'?`<rect x="${60-g.rx+6}" y="${g.top+5}" width="${g.rx*2-12}" height="${g.ry*1.25}" rx="6" fill="${dk(p.c,.45)}" stroke="${INK}" stroke-width="2"/>`:'')
    + frontParts(p,g,R)+`<g class="pz-face">${eyes(p,g)}${mouth(p,g)}</g>`+topFront(p,g);
  const sz=opt.size||120;
  return `<svg class="pz ${opt.still?'pz-still':''}" viewBox="-14 -14 148 148" width="${sz}" height="${sz}" aria-label="${p.n}" style="--d:${delay}s">${shadow}${sp}<g class="pz-a pz-${p.a}">${inner}</g></svg>`;
}
const CSS=`
.pz{overflow:visible;display:block}
.pz *{transform-box:view-box}
.pz-a{transform-origin:60px 100px;animation-delay:var(--d)}
.pz-bob{animation:pzBob 2.2s ease-in-out infinite var(--d)}
.pz-float{animation:pzFloat 3.4s ease-in-out infinite var(--d)}
.pz-wiggle{animation:pzWig 1.8s ease-in-out infinite var(--d)}
.pz-squish{animation:pzSq 1.6s ease-in-out infinite var(--d)}
.pz-hop{animation:pzHop 2.4s ease-in-out infinite var(--d)}
.pz-sway{animation:pzSway 3s ease-in-out infinite var(--d)}
.pz-a.pz-sway{transform-origin:60px 110px}
.pz-blink{transform-origin:60px 55px;transform-box:fill-box;transform-origin:center;animation:pzBlink 4.5s infinite var(--d)}
.pz-wob{animation:pzWob 2s ease-in-out infinite var(--d)}
.pz-wag{animation:pzWag 1.6s ease-in-out infinite var(--d)}
.pz-flap{animation:pzFlap .9s ease-in-out infinite var(--d)}
.pz-prop{animation:pzProp .35s linear infinite}
.pz-spinS{animation:pzSpin 14s linear infinite}
.pz-spin{animation:pzSpin 1.2s linear infinite}
.pz-flame{animation:pzFlame .3s ease-in-out infinite alternate}
.pz-glow{animation:pzGlow 1.8s ease-in-out infinite var(--d)}
.pz-glow2{animation:pzGlow 1.8s ease-in-out infinite;animation-delay:-.9s}
.pz-tw{animation:pzTw 1.8s ease-in-out infinite}
.pz-beat{animation:pzBeat 1.2s ease-in-out infinite}
.pz-scan{animation:pzScan 2.2s ease-in-out infinite alternate}
.pz-waveR{animation:pzWave 2.6s ease-in-out infinite var(--d)}
.pz-rain{animation:pzRain 1.2s linear infinite}
.pz-zz,.pz-bub{animation:pzZz 2.6s ease-in-out infinite}
.pz-still *,.pz-still{animation:none!important}
@keyframes pzBob{50%{transform:translateY(-4px)}}
@keyframes pzFloat{0%,100%{transform:translateY(0) rotate(-2deg)}50%{transform:translateY(-7px) rotate(2deg)}}
@keyframes pzWig{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}}
@keyframes pzSq{0%,100%{transform:scale(1,1)}50%{transform:scale(1.06,.93)}}
@keyframes pzHop{0%,60%,100%{transform:translateY(0) scale(1,1)}70%{transform:translateY(0) scale(1.08,.9)}82%{transform:translateY(-12px) scale(.96,1.05)}92%{transform:translateY(0) scale(1.05,.95)}}
@keyframes pzSway{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}
@keyframes pzBlink{0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.1)}}
@keyframes pzWob{0%,100%{transform:rotate(-8deg)}50%{transform:rotate(8deg)}}
@keyframes pzWag{0%,100%{transform:rotate(-10deg)}50%{transform:rotate(10deg)}}
@keyframes pzFlap{0%,100%{transform:rotate(0)}50%{transform:rotate(calc(var(--s,1) * -18deg))}}
@keyframes pzProp{0%{transform:scaleX(1)}50%{transform:scaleX(.15)}100%{transform:scaleX(1)}}
@keyframes pzSpin{to{transform:rotate(360deg)}}
@keyframes pzFlame{to{transform:scaleY(1.25)}}
@keyframes pzGlow{0%,100%{opacity:1}50%{opacity:.45}}
@keyframes pzTw{0%,100%{transform:scale(.4);opacity:.3}50%{transform:scale(1.15);opacity:1}}
@keyframes pzBeat{0%,100%{transform:scale(1)}20%{transform:scale(1.18)}40%{transform:scale(1)}}
@keyframes pzScan{to{transform:translateX(26px)}}
@keyframes pzWave{0%,70%,100%{transform:rotate(0)}80%{transform:rotate(-25deg)}90%{transform:rotate(5deg)}}
@keyframes pzRain{0%{transform:translateY(-3px);opacity:0}30%{opacity:1}100%{transform:translateY(7px);opacity:0}}
@keyframes pzZz{0%,100%{transform:translateY(0);opacity:.4}50%{transform:translateY(-5px);opacity:1}}
@media (prefers-reduced-motion:reduce){.pz *,.pz{animation:none!important}}
`;

/* ---------- the 200 prizes ----------
   per category: items 1–11 Common, 12–16 Rare, 17–19 Epic, 20 Legendary
   [name, body, colour, colour2, eyes, mouth, top, extras, anim, description, beak colour] */
const DATA=[];
const L=(k,rows)=>rows.forEach((r,i)=>DATA.push({k,r:i<11?0:i<16?1:i<19?2:3,row:r}));

L(0,[ // Animal Pals
['Biscuit','round','#E3A462','#F7DDB4','big','cat','cat','belly feet tail-long cheeks whiskers','bob','A cosy cat who always finds the sunniest spot.'],
['Waffles','round','#C98B5A','#F2D3AE','dot','nose','floppy','belly feet tail-curly cheeks','hop','A happy pup who wags at everyone.'],
['Pudding','egg','#F6F1E7','#F7B9C4','dot','cat','bunny','belly feet cheeks','hop','A bouncy bunny who loves carrot crunching.'],
['Hazelnut','small','#B9875C','#EED9BB','big','smile','mouse','belly feet tail-long whiskers','bob','A tiny mouse with very big ears.'],
['Bramble','round','#9B6A43','#D9B48C','dot','nose','bear','belly feet arms','squish','A gentle bear who gives the best hugs.'],
['Pippin','egg','#E58A4B','#FFFFFF','dot','nose','fox','belly feet tail-fluffy','sway','A clever fox who never forgets the way home.'],
['Mochi','round','#FFFFFF','#2F2F35','panda','smile','bear','feet feetdark arms armsdark','squish','A panda who munches bamboo all afternoon.'],
['Truffle','round','#F4AFC0','#E98BA5','dot','snout','cat','feet tail-curly cheeks','bob','A pig who loves rolling in the mud.'],
['Nutmeg','tall','#B97B4E','#EBCB9E','big','teeth','cat','belly feet tail-fluffy','hop','A squirrel who hides acorns everywhere.'],
['Bandit','round','#8F96A0','#3E3F47','big','nose','cat','mask feet tail-ring whiskers','wiggle','A raccoon who is very curious about bins.'],
['Hoot','egg','#9C7B5B','#E6D2B5','big','beak','tuft','belly wings-bird feet feetbeak','sway','An owl who stays up late reading.','#E8A23C'],
['Sheldon','round','#7FB77E','#C6A36B','dot','smile','','hex feet','bob','A turtle who takes his time and enjoys the view.'],
['Quill','round','#A9845E','#6E5038','dot','nose','','quills feet cheeks','squish','A hedgehog who rolls into a ball when shy.'],
['Leo','round','#E9B44C','#C9792E','dot','cat','bear','mane feet tail-long whiskers','wiggle','A lion with a kind heart and a mighty mane.'],
['Ziggy','tall','#F4F1EA','#2E2E33','dot','nose','horns','stripes feet','hop','A zebra whose stripes are all her own.'],
['Paddles','wide','#9A7A5A','#C9B08F','dot','bill','','feet feetbeak tail-fish','sway','A platypus who is good at many things.','#4E4A4C'],
['Snowball','round','#FFFFFF','#CFE3F2','shiny','cat','fox','tail-fluffy feet scarf cheeks','float','An arctic fox who loves snowy mornings.'],
['Kozy','egg','#A7A9AE','#5C5E66','sleepy','nose','bear','belly arms zz','sway','A koala who naps for most of the day.'],
['Ember','tall','#D9663B','#FFFFFF','shiny','cat','fox','belly tail-fluffy scarf feet','float','A red panda with the fluffiest tail around.'],
['Majesty','round','#F2D27A','#F7A8C4','shiny','cat','horn1 crown','mane feet aura cheeks','float','A golden lion-unicorn. Very rare and very kind.']
]);
L(1,[ // NZ Natives
['Kiwi Kev','egg','#8B6B4A','#A88660','dot','longbeak','','feet feetdark','bob','A kiwi who searches for worms at night.','#E8C27A'],
['Tūī Tia','egg','#2F4A5C','#FFFFFF','dot','beak','','wings-bird feet feetdark','sway','A tūī who sings two songs at once.','#2b2118'],
['Kea Koa','egg','#6E8B3D','#E07B39','big','beak','','wings-bird feet feetdark','wiggle','A cheeky kea who loves shiny things.','#4a4045'],
['Pūkeko Pai','egg','#3E5C9A','#E64C3C','big','beak','','feet','hop','A pūkeko with very long red feet.','#E64C3C'],
['Kererū Kaha','pear','#5E7F6A','#FFFFFF','dot','beak','','belly wings-bird feet','float','A big wood pigeon with a white apron.','#D94E4E'],
['Ruru Roa','egg','#8C6A48','#D9BE97','big','beak','tuft','belly wings-bird','sway','A morepork who calls "more-pork!" at night.','#E8C27A'],
['Pīwakawaka','small','#6B5A4C','#F2C68A','dot','beak','tuft','belly tail-fish wings-bird','hop','A fantail who follows you along the track.','#2b2118'],
['Kororā','egg','#5A7FA6','#FFFFFF','dot','beak','','belly feet fins','wiggle','A little blue penguin, the smallest penguin of all.','#3b3540'],
['Tuatara Tama','wide','#7C8F5A','#B5C08A','big','smile','spikes','spots feet tail-dino','sway','A tuatara with a third eye on top of its head.'],
['Wētā Wiki','tall','#8F5A35','#C98A55','dot','flat','bugant','bands legs6','wiggle','A wētā who is big, spiky and harmless.'],
['Tuna','fish','#6E7B5A','#9EAA80','dot','smile','','tail-fish','sway','A longfin eel who lives in quiet streams.'],
['Kākāpō Kiri','pear','#8FB25A','#C9D98B','big','beak','','spots feet','squish','A kākāpō, a parrot who cannot fly but can climb.','#E8D9B0'],
['Takahē Tahi','round','#3F6FA0','#5E9E72','big','beak','','wings-bird feet','bob','A takahē. People once thought it was gone forever!','#E64C3C'],
['Kōtare','egg','#3A8FA8','#F2D7A0','dot','longbeak','','belly wings-bird','float','A kingfisher who dives in with a splash.','#2b2118'],
['Hoiho','egg','#5C6670','#FFFFFF','shiny','beak','','belly feet fins','wiggle','A yellow-eyed penguin from the southern coast.','#D9663B'],
['Rāpoka','wide','#8B7660','#B3A089','big','nose','','whiskers fins','sway','A sea lion who naps on warm sand.'],
['Pou the Glowworm','pill','#E9E3C8','#A8F0C8','dot','smile','','glow bubbles','float','A Waitomo glowworm who lights up the caves.'],
['Hector','fish','#9BA6B0','#3E4650','big','smile','fin','tail-fish fins','float','A Hector\'s dolphin, one of the rarest in the world.'],
['Tohorā','wide','#4E6E8E','#CFE0EC','dot','smile','','belly tail-fish bubbles','sway','A friendly whale who sings to the ocean.'],
['Kahu Kōura','egg','#E8B940','#F7E7A6','shiny','beak','crown','belly wings-bird feet feetbeak aura','float','A golden kiwi king. The rarest bird in the land!','#F2D7A0']
]);
L(2,[ // Ocean Friends
['Inky','dome','#C96FA5','#F2B8D8','big','smile','','tentacles spots','float','An octopus who can juggle eight things at once.'],
['Jelly','dome','#9EC8E8','#E3F1FB','dot','o','','tentacles cheeks','float','A jellyfish who drifts wherever the tide goes.'],
['Puff','spiky','#F2C25B','#FBE7A8','big','o','','fins cheeks','squish','A pufferfish who puffs up when surprised.'],
['Pinch','wide','#E3684B','#F7A68E','stalks','smile','','claws legs6','wiggle','A crab who walks sideways everywhere.'],
['Bubbles','fish','#F29B54','#FFFFFF','big','o','fin','bands tail-fish fins bubbles','sway','A clownfish who loves hiding in seaweed.'],
['Starla','star','#F2A07B','#FAD1BC','dot','smile','','spots cheeks','wiggle','A starfish who waves with all five arms.'],
['Clamity','wide','#B7A6D6','#F4F0FA','sleepy','smile','','stack cheeks','squish','A clam who keeps a secret pearl.'],
['Squidge','tall','#E58FA0','#F9D1D9','big','o','fin','tentacles','float','A squid who is a bit shy.'],
['Rayna','wide','#8BA5B8','#D8E3EA','dot','smile','','tail-long fins spots','float','A stingray who glides like a kite.'],
['Urchy','spiky','#7E5C9E','#B9A2D2','dot','smile','','','squish','A sea urchin who is spiky but friendly.'],
['Salty','fish','#6FA8DC','#CFE6F7','dot','smile','fin','tail-fish fins bubbles','sway','A little fish with big dreams.'],
['Finn','fish','#8A9AA8','#E8EEF2','big','teeth','fin','belly tail-fish fins','sway','A baby shark who only eats sea grapes.'],
['Axel','round','#F7B8C8','#E8708F','big','smile','','gills feet tail-fish cheeks','bob','An axolotl who is always smiling.'],
['Lumi','round','#3E4A6B','#FCE38A','big','teeth','lure','fins','float','An anglerfish with her own night light.'],
['Shelly','round','#7FB77E','#C6A36B','big','smile','','hex fins','float','A sea turtle who has swum around the world.'],
['Nori','wide','#CFE0EC','#FFFFFF','dot','smile','horn1','fins tail-fish','float','A narwhal who says the horn is really a tooth.'],
['Coralie','flower','#F28C8C','#FBC7A6','shiny','smile','','petals spots','sway','A coral friend who is home to many fish.'],
['Pearl','round','#F3EEF7','#D9C7EC','shiny','smile','','aura cheeks','float','A shining pearl who appears once in a blue moon.'],
['Krakie','dome','#5E8F7E','#A9D3C3','one','grin','','tentacles spots','float','A giant squid from the deepest deep.'],
['Neptuna','fish','#3FA7B5','#F4C542','shiny','smile','crown','tail-fish fins aura','float','The queen of the reef. Shimmering and rare!']
]);
L(3,[ // Monster Mates
['Fuzzle','blob','#8FC7A2','#C9E8D3','big','fang','horns','belly feet','squish','A fuzzy monster who is scared of the dark.'],
['Grumbo','squircle','#9A82C9','#C8B8EA','one','teeth','horns','feet spots','bob','A one-eyed monster who loves knock-knock jokes.'],
['Blibby','drop','#7FC8E3','#C3E6F3','big','tongue','','feet cheeks','hop','A blue slime who leaves sparkly trails.'],
['Snorkel','round','#E7A55B','#F5D3A6','three','grin','bear','feet belly','wiggle','A three-eyed monster who sees everything.'],
['Mopsy','cloud','#F2EAD8','#D9CDB4','dot','smile','','feet cheeks','squish','A cloud-fluff monster who is very ticklish.'],
['Zib','pill','#E86F7F','#F7B5BE','big','zig','antennae','feet arms','hop','A wiggly monster who can\'t sit still.'],
['Bongo','wide','#6B9E7A','#A6CDB2','big','teeth','horns','spots feet arms','squish','A big friendly monster who plays the drums.'],
['Lumpkin','pear','#E8964A','#F6C48E','dot','fang','sprout','feet','bob','A pumpkin-coloured monster who loves soup.'],
['Wibble','blob','#B5D96B','#DDEDB0','stalks','smile','','spots feet','wiggle','A jelly monster who wobbles when happy.'],
['Gloop','drop','#9F8FD6','#D1C8F0','sleepy','o','','bubbles','float','A purple goo monster who needs lots of naps.'],
['Snaggle','round','#5E8FB5','#A9C9E0','big','fang','tuft','belly feet arms','hop','A monster who has one wobbly tooth.'],
['Furbert','round','#D17B9E','#EDB6CC','glasses','smile','bear','belly feet','bob','A monster who reads three books a week.'],
['Krunch','box','#7E8C5A','#B3BE8C','big','teeth','horns','spots feet','squish','A monster who loves crunchy cereal.'],
['Yetty','tall','#F4F7FA','#BFD9EC','dot','grin','horns','feet arms cheeks','squish','A snow monster who makes the best snow angels.'],
['Noodle','pill','#F2CB5B','#FAE6A8','three','tongue','antenna','arms feet','sway','A long monster who gives long hugs.'],
['Mumbles','spiky','#4F6A8A','#8FA8C4','one','smile','','feet','wiggle','A spiky monster who is soft on the inside.'],
['Shimmer','blob','#C6A6E8','#F2E3FF','shiny','smile','horns','aura spots feet','float','A glittery monster who glows in the moonlight.'],
['Blorp','drop','#5ECB9E','#B8EDD6','one','grin','antenna','bubbles feet','hop','A bubbly monster who burps rainbows.'],
['Thunderpaws','round','#4E5C7A','#F7D046','big','fang','horns','tail-bolt feet belly','wiggle','A stormy monster who is actually a big softie.'],
['King Fluff','cloud','#F7E3A2','#F4C542','shiny','grin','crown','aura feet cheeks','float','The fluffiest monster of all. Legend says he sneezes glitter.']
]);
L(4,[ // Space Aliens
['Zorp','egg','#8BD17C','#C8EDBF','big','smile','antennae','feet','float','An alien who came to Earth for the ice cream.'],
['Glim','drop','#7FD1E8','#D2F0F8','one','o','antenna','feet','float','An alien who speaks in beeps and boops.'],
['Blip','pill','#C99BE8','#E8D4F7','three','smile','sideears','feet arms','hop','An alien with three eyes and five toes.'],
['Quazz','round','#F28CB4','#F9CCDD','stalks','grin','','feet cheeks','wiggle','An alien whose eyes can look around corners.'],
['Nebbo','tall','#6E8BD8','#B9C8F0','big','flat','antenna','arms feet','sway','An alien who is learning Earth dances.'],
['Fizz','spiky','#B5E36B','#E0F5B8','one','smile','','feet','squish','A tiny alien from a fizzy planet.'],
['Orbit','round','#9EA8F0','#D4D9FA','big','o','','ring feet','float','An alien who lives on a ringed planet.'],
['Splink','blob','#5ECBC0','#B5EDE7','stalks','tongue','','spots feet','bob','An alien who collects Earth rocks.'],
['Wubzy','squircle','#F2A65B','#F9D6AE','three','grin','antennae','feet','hop','An alien who has never seen rain before.'],
['Pixel','box','#7FB77E','#CDE7CC','screen','flat','antenna','feet','bob','An alien whose face is a little screen.'],
['Voom','egg','#E86F7F','#F7C1C8','big','smile','helmet','jetpack','float','An alien astronaut on a picnic trip.'],
['Gazoo','tall','#9EE87C','#D4F7C4','big','o','antennae helmet','arms','float','An alien in a bubble helmet who waves hello.'],
['Twinklet','star','#F7D046','#FCEBA6','big','smile','','cheeks','float','A star alien who grants small wishes.'],
['Moonbeam','round','#D8DCE6','#F4F6FA','sleepy','smile','','craters','float','An alien who lives on the dark side of the moon.'],
['Zoomie','egg','#6FD1D8','#C2EEF1','shiny','grin','antenna','jetpack feet','float','The fastest alien in the galaxy.'],
['Cosmo','round','#4C4F8F','#9EA4E8','star','smile','','ring spots','float','An alien whose spots are tiny galaxies.'],
['Saturnia','round','#E8B4D8','#F7C46B','shiny','smile','antennae','ring aura','float','A planet princess with a sparkly ring.'],
['Glorbax','blob','#7EE0A8','#C4F2D8','three','fang','horns','tentacles','float','A giant alien who is gentle as a kitten.'],
['Starhopper','pill','#9B87C9','#F7D046','shiny','grin','antennae','jetpack arms feet','hop','An alien explorer who has visited 1,000 planets.'],
['Galaxia','egg','#2F3A6B','#F4C542','shiny','smile','crown','spots aura ring','float','The ruler of the stars. Hardly anyone has seen her!']
]);
L(5,[ // Robots
['Bolt','box','#B9C2CC','#7FD1E8','screen','grill','antenna','bolts feet arms','bob','A helpful robot who tidies up after everyone.'],
['Clunk','box','#E3A462','#FCE38A','big','grill','bolt','bolts tracks','wiggle','A clunky robot who is very strong.'],
['Beep','tv','#7FB77E','#B8F0C0','screen','flat','antenna','arms feet','bob','A TV robot who shows cartoons on his face.'],
['Sprocket','round','#9AA8B8','#F7D046','visor','grill','antenna','wheel','sway','A robot who rolls around on one wheel.'],
['Gizmo','box','#E86F7F','#7FD1E8','big','grill','propeller','bolts arms','float','A flying robot with a spinning hat.'],
['Rivet','pill','#6FA8DC','#FCE38A','screen','smile','antennae','panel feet arms','hop','A robot who loves lights and buttons.'],
['Toaster','box','#C9CED6','#F2A33B','dot','smile','','panel feet','bob','A toaster robot who makes perfect toast.'],
['Dot-Bot','round','#F2CB5B','#7FD1E8','screen','o','antenna','wheel','sway','A round robot who rolls everywhere.'],
['Tinker','tall','#8E86BE','#B8F0C0','visor','flat','dish','bolts feet arms','bob','A robot who listens to radio from space.'],
['Chip','small','#7FC8E3','#FCE38A','screen','smile','antenna','feet','hop','A tiny robot who fits in your pocket.'],
['Cog','box','#A88B6A','#F7D046','big','teeth','','bolts tracks','wiggle','A robot made from old clock parts.'],
['Zappy','box','#4E5C7A','#7FD1E8','visor','grill','bolt','panel arms tracks','bob','A robot powered by lightning.'],
['Whirr','pill','#F2F4F7','#7FD1E8','screen','smile','propeller','arms','float','A helicopter robot who delivers letters.'],
['Mecha-Kitty','box','#E3A462','#B8F0C0','screen','cat','cat','bolts feet tail-long','bob','A robot cat who purrs with a gentle hum.'],
['Gearbear','round','#8F96A0','#F2A33B','big','grill','bear','panel arms feet','squish','A robot bear who gives warm hugs.'],
['Rover','wide','#E8964A','#7FD1E8','visor','flat','dish','tracks bolts','sway','A Mars rover robot who loves exploring.'],
['Astro-Bot','tall','#FFFFFF','#7FD1E8','visor','smile','antennae helmet','jetpack arms','float','A robot astronaut who has walked on the Moon.'],
['Titan','box','#5C6F8A','#F7D046','screen','grill','horns','panel bolts arms tracks','bob','A giant robot with a gentle heart.'],
['Disco-Bot','tv','#C99BE8','#F28CB4','shades','grin','antenna','arms feet','wiggle','A party robot with the best dance moves.'],
['Omega Prime','box','#E6C25B','#7FD1E8','visor','grill','crown','panel bolts arms jetpack aura','float','A golden robot from the future. Only one exists!']
]);
L(6,[ // Dinos & Dragons
['Rexy','round','#7FB77E','#C6E3A8','big','teeth','','belly feet tail-dino arms','hop','A T-rex who wishes his arms were longer.'],
['Trixie','wide','#E3A462','#F7D3A6','big','smile','horns','frill feet tail-dino','sway','A triceratops with three proud horns.'],
['Steggy','round','#6FA8A0','#E8964A','dot','smile','','plates feet tail-dino','bob','A stegosaurus with plates down her back.'],
['Bronty','tall','#8EA6C8','#C8D7EA','dot','smile','','belly feet tail-dino','sway','A brontosaurus who eats treetop leaves.'],
['Ankylo','wide','#A89272','#D6C6A6','dot','flat','','hex spikesback feet tail-dino','squish','An ankylosaurus with armour like a tank.'],
['Ptera','egg','#D98B6E','#F2C3AC','big','longbeak','crest','wings-bat feet','float','A pteranodon who glides on the wind.','#E8C27A'],
['Spino','tall','#5E8F7E','#E8964A','big','teeth','fin','feet tail-dino','sway','A spinosaurus who loves fishing.'],
['Raptor','egg','#B5A06B','#E3D3A6','big','teeth','crest','stripes feet tail-dino arms','hop','A speedy raptor who wins every race.'],
['Pachy','round','#A7889E','#D9C3D2','dot','smile','','feet tail-dino spots','bob','A dinosaur with a very strong head.'],
['Dino Egg','egg','#F4EBD4','#BFD9A8','big','smile','','spots cracks','wiggle','A dino egg that is just about to hatch!'],
['Diplo','tall','#B7C96B','#E1EAAE','dot','smile','','spots feet tail-dino','sway','A diplodocus with a tail like a whip.'],
['Paras','egg','#C98AD6','#F2C8F7','big','o','crest','belly feet tail-dino','sway','A dinosaur whose crest plays music.'],
['Ember Drake','round','#E06A4E','#F7C46B','big','fang','horns','wings-bat belly feet tail-dino','float','A little dragon who toasts marshmallows.'],
['Frosty Drake','round','#A9D6EE','#FFFFFF','big','smile','horns','wings-bat belly feet tail-dino','float','An ice dragon who makes snow days.'],
['Leafwing','round','#7FB77E','#F7D046','big','smile','leaf','wings-butterfly feet tail-dino','float','A forest dragon who helps plants grow.'],
['Sparky','round','#F2CB5B','#4E5C7A','shiny','grin','horns','wings-bat feet tail-bolt','float','A storm dragon who crackles with energy.'],
['Rainbow Drake','round','#B9A2E8','#F7D046','shiny','smile','horns','wings-butterfly tail-rainbow belly feet','float','A dragon who paints rainbows in the sky.'],
['Phoenix','egg','#E8763E','#F7D046','shiny','beak','crest','wings-bird tail-fluffy aura','float','A fire bird who shines like the sunrise.','#F7D046'],
['Seadrake','fish','#3FA7B5','#B8F0E8','shiny','smile','horns','fins tail-fish spots','float','A sea dragon who guards sunken treasure.'],
['Aurum','round','#E8C04A','#FFF2B8','shiny','grin','crown horns','wings-bat belly feet tail-dino aura','float','The golden dragon. The rarest of all dragons!']
]);
L(7,[ // Bug Buddies
['Dotty','round','#E64C3C','#2F2F35','big','smile','bugant','spots legs6','bob','A ladybug who brings good luck.'],
['Buzz','egg','#F2C230','#2F2F35','big','smile','bugant','bands wings-bug legs6','float','A bee who works hard making honey.'],
['Flutter','small','#9B87C9','#F7B8C8','dot','smile','bugant','wings-butterfly','float','A butterfly who loves flower gardens.'],
['Beetlejoy','round','#3E8F7E','#7FD1C0','dot','smile','bugant','stripes legs6','bob','A shiny beetle who sparkles in the sun.'],
['Slowpoke','round','#C9B58A','#E8A26B','stalks','smile','','shell','sway','A snail who takes her house everywhere.'],
['Wiggles','pill','#9BD06B','#D4EDB0','big','smile','bugant','bands feet','sway','A caterpillar who will be a butterfly one day.'],
['Antony','egg','#A0583A','#D08A66','dot','smile','bugant','legs6','hop','An ant who can carry ten times his weight.'],
['Glimmer','egg','#5E6B8F','#FCE38A','big','smile','bugant','glow wings-bug','float','A firefly who lights up summer nights.'],
['Darter','tall','#3FA7B5','#B8F0E8','big','smile','','wings-bug bands','float','A dragonfly who zips over ponds.'],
['Mothy','round','#D8C8A8','#F2E8D2','sleepy','smile','bugant','wings-butterfly','float','A fluffy moth who loves lamplight.'],
['Chirp','egg','#7FA84A','#C2DB8A','big','smile','bugant','legs6','hop','A cricket who plays music at night.'],
['Webster','round','#6E5A8F','#B9A6D6','three','smile','','legs6 spots','bob','A spider who weaves beautiful webs.'],
['Inchy','pill','#B5D96B','#E1F0B6','dot','smile','','bands','sway','A worm who loves the garden soil.'],
['Mantis','tall','#8BC34A','#C5E1A5','big','flat','bugant','claws','sway','A praying mantis who is very patient.'],
['Herc','round','#5C4033','#A98A6A','big','smile','horn1','legs6 stripes','bob','A Hercules beetle with a mighty horn.'],
['Queenie','egg','#F2C230','#2F2F35','big','smile','crown','bands wings-bug legs6','float','The queen bee, busy running the hive.'],
['Monarch','small','#F29B30','#2F2F35','shiny','smile','bugant','wings-butterfly','float','A monarch butterfly who flies very far.'],
['Jewel Beetle','gem','#3FB59E','#B8F0E0','shiny','smile','bugant','legs6','bob','A beetle that shines like a gemstone.'],
['Luna Moth','small','#BCE8B0','#7FD1C0','shiny','smile','bugant','wings-butterfly aura','float','A pale green moth who comes out under the moon.'],
['Goldwing','small','#F4C542','#FFF2B8','shiny','smile','crown bugant','wings-butterfly aura','float','A butterfly with golden wings. Super rare!']
]);
L(8,[ // Snack Squad
['Toasty','squircle','#E3B26A','#F7DDB0','dot','smile','','cheeks','bob','A slice of toast who is always warm and friendly.'],
['Sprinkles','round','#E8B47A','#F7A8C4','big','smile','','icing sprinkles','bob','A donut who is sweet all the way through.'],
['Onigiri','tri','#FFFFFF','#2F3B33','dot','smile','','nori cheeks','hop','A rice ball who is ready for lunchtime.'],
['Cuppy','cup','#F2A8C4','#F7EFE3','big','smile','','icing sprinkles','bob','A cupcake who is always party ready.'],
['Scoop','round','#F7C6D9','#FFFFFF','dot','tongue','','cone cheeks','bob','An ice cream who never melts.'],
['Pepperoni','tri','#F2C25B','#E06A4E','big','grin','','spots','wiggle','A pizza slice who loves sharing.'],
['Avo','egg','#9BC53D','#F3E7A5','dot','smile','','belly','bob','An avocado with a big heart (and a big seed).'],
['Berry','drop','#E64C3C','#7FB77E','dot','smile','leaf','seeds cheeks','hop','A strawberry who is sweet and juicy.'],
['Kiwifruit','round','#8B6B4A','#9BC53D','dot','smile','','kiwi','bob','A kiwifruit, green and fuzzy, from Aotearoa.'],
['Dumpling','wide','#F7EFE3','#E8D8C3','happy','smile','','cheeks stack','squish','A dumpling who is soft and squishy.'],
['Cookie','round','#D9A066','#6B4A35','dot','smile','','spots cheeks','wiggle','A choc-chip cookie who loves milk.'],
['Pav','wide','#FFFAF0','#E64C3C','happy','smile','','spots','squish','A pavlova topped with fruit. A Kiwi favourite!'],
['Bobo','cup','#E8D4B8','#F2A8C4','dot','smile','','boba straw lid','bob','A bubble tea with chewy pearls.'],
['Pancakes','wide','#E8B47A','#F7D046','dot','smile','','stack cheeks','squish','A pancake stack with syrup on top.'],
['Melon','tri','#F28C8C','#7FB77E','big','smile','','seeds','wiggle','A watermelon slice for hot summer days.'],
['Sushi Sam','pill','#FFFFFF','#F29B54','dot','smile','','nori','bob','A sushi roll who rolls with it.'],
['Pineapple Pete','egg','#F2C230','#7FB77E','shades','grin','leaf','hex','wiggle','A cool pineapple with his own sunglasses.'],
['Choco','squircle','#7A4E35','#A6735A','big','smile','','stack cheeks','bob','A chocolate block who melts hearts.'],
['Hokey Pokey','round','#F7EFD6','#E3A040','shiny','tongue','','cone spots aura','bob','A hokey pokey ice cream. The best flavour ever!'],
['Golden Pie','wide','#E8C04A','#FFF2B8','shiny','grin','crown','stack aura cheeks','squish','The golden mince pie. Worth its weight in gold!']
]);
L(9,[ // Sky & Nature
['Sunny','round','#F7D046','#F6A33B','happy','smile','','rays cheeks','float','A sun who brings warm, happy days.'],
['Luna','round','#E8E6DA','#F4F2EA','sleepy','smile','','craters zz','float','A sleepy moon who lights up the night.'],
['Twinkle','star','#F7D046','#FCEBA6','dot','smile','','cheeks','float','A little star who shines brightly.'],
['Puffy','cloud','#FFFFFF','#E3EDF5','dot','smile','','cheeks','float','A fluffy cloud who drifts lazily.'],
['Drizzle','cloud','#B9C6D2','#E3EDF5','sleepy','o','','rain','float','A rain cloud who waters the gardens.'],
['Droplet','drop','#6FA8DC','#C3DDF2','big','smile','','cheeks','bob','A raindrop who loves puddle splashing.'],
['Flake','spiky','#DCEBF7','#FFFFFF','dot','smile','','cheeks','float','A snowflake who is one of a kind.'],
['Acorn','egg','#B07C4A','#7A5232','dot','smile','beanie','','bob','An acorn who will grow into a mighty tree.'],
['Cactus Jack','pill','#7FB77E','#E8708F','dot','smile','flower','spots','sway','A cactus who is prickly but kind.'],
['Daisy','flower','#FFFFFF','#F7D046','dot','smile','','petals','sway','A daisy who turns to face the sun.'],
['Rocky','blob','#A7A9AE','#C9CBD0','dot','flat','','spots','bob','A pebble who has been to the beach and back.'],
['Flash','tall','#F7D046','#FCE38A','big','grin','','tail-bolt','wiggle','A lightning bolt who is full of energy.'],
['Comet','round','#7FD1E8','#FFFFFF','shiny','smile','','tail-rainbow','float','A comet who zooms across the sky.'],
['Rainbow','cloud','#FFFFFF','#F28CB4','happy','smile','','tail-rainbow cheeks','float','A cloud who appears after the rain.'],
['Crystal','gem','#9FD8E8','#D8F2F8','big','smile','','aura','float','A crystal who sparkles in the light.'],
['Mushy','dome','#E06A4E','#FFFFFF','dot','smile','','mushstem spots','bob','A mushroom who loves damp forests.'],
['Rocket','pill','#F2F4F7','#E64C3C','big','smile','','rocketfins flame bands','float','A rocket ready to blast off to the stars.'],
['Planetta','round','#E8964A','#F7D3A6','big','smile','','ring craters','float','A ringed planet who spins very slowly.'],
['Aurora','cloud','#9EE8C8','#C99BE8','shiny','smile','','tail-rainbow aura','float','The southern lights, dancing in the sky.'],
['Sol Supreme','round','#F4C542','#F28C3B','shiny','grin','crown','rays aura cheeks','float','The great golden sun. The rarest prize of all!']
]);

/* ---------- list + picking ---------- */
const LIST=DATA.map((d,i)=>{ const [n,b,c,c2,e,m,t,x,a,desc,mc]=d.row; const tt=t?t.split(' '):[], xx=new Set(x?x.split(' '):[]);
  return {id:'p'+String(i+1).padStart(3,'0'),n,k:d.k,r:d.r,b,c,c2,e,m,mc,t:tt,x:xx,a,d:desc,cat:CATS[d.k],rar:RAR[d.r]}; });
const BY=Object.fromEntries(LIST.map(p=>[p.id,p]));
function roll(owned){
  const have=new Set(owned||[]); let x=Math.random()*100, r=0;
  for(let i=0;i<RAR.length;i++){ if(x<RAR[i].w){ r=i; break; } x-=RAR[i].w; }
  let pool=LIST.filter(p=>p.r===r && !have.has(p.id));
  if(!pool.length) pool=LIST.filter(p=>!have.has(p.id)&&p.r<=r);
  if(!pool.length) pool=LIST.filter(p=>p.r===r);
  return pool[Math.floor(Math.random()*pool.length)].id;
}
let cssDone=false;
function ensureCSS(){ if(cssDone) return; cssDone=true; const s=document.createElement('style'); s.textContent=CSS+UICSS; document.head.appendChild(s); }
const el=(h)=>{ const d=document.createElement('div'); d.innerHTML=h.trim(); return d.firstChild; };
const escH=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let AC=null;
function tone(f,d=.08,type='triangle',v=.12,when=0){ try{ AC=AC||new (window.AudioContext||window.webkitAudioContext)(); const t=AC.currentTime+when, o=AC.createOscillator(), g=AC.createGain(); o.type=type; o.frequency.value=f; g.gain.setValueAtTime(v,t); g.gain.exponentialRampToValueAtTime(.001,t+d); o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t+d+.02); }catch(e){} }
const fmtDate=t=>new Date(t).toLocaleDateString('en-NZ',{weekday:'long',day:'numeric',month:'long',year:'numeric'});

/* ---------- capsule ---------- */
const CAPC=['#7FA88B','#5B8FD1','#8E6FC9','#E3B23C'];
function capsuleSVG(col,size,cls=''){
  return `<svg class="pzcap ${cls}" viewBox="0 0 100 100" width="${size}" height="${size}">
  <g class="pzcap-bot"><path d="M8 50a42 42 0 0 0 84 0Z" fill="rgba(255,255,255,.85)" stroke="${INK}" stroke-width="3.5"/><ellipse cx="50" cy="66" rx="18" ry="8" fill="rgba(43,33,24,.06)"/></g>
  <g class="pzcap-top"><path d="M8 50a42 42 0 0 1 84 0Z" fill="${col}" stroke="${INK}" stroke-width="3.5"/><path d="M22 36a30 30 0 0 1 22 -20" fill="none" stroke="rgba(255,255,255,.7)" stroke-width="5" stroke-linecap="round"/></g>
  <rect x="6" y="47" width="88" height="6" rx="3" fill="${dk(col,.25)}" stroke="${INK}" stroke-width="2.5"/></svg>`;
}
function machineSVG(){
  const R=rng(7); let caps='';
  const spots=[[110,190],[150,198],[190,192],[226,178],[92,160],[130,165],[172,168],[210,150],[118,132],[158,138],[196,122],[140,104],[178,96],[100,110],[230,140],[160,72]];
  spots.forEach(([x,y],i)=>{ const col=['#E56B6F','#6FA8DC','#F7D046','#7FB77E','#C99BE8','#F2A33B','#5ECBC0','#F28CB4'][i%8];
    caps+=`<g class="pzm-c" style="animation-delay:${-(i*.13).toFixed(2)}s;transform-origin:${x}px ${y}px"><g transform="translate(${x-20} ${y-20}) rotate(${Math.floor(R()*360)} 20 20)"><path d="M3 20a17 17 0 0 1 34 0Z" fill="${col}" stroke="${INK}" stroke-width="2.4"/><path d="M3 20a17 17 0 0 0 34 0Z" fill="#fff" stroke="${INK}" stroke-width="2.4"/></g></g>`; });
  return `<svg class="pzm" viewBox="0 0 320 470" width="320" height="470">
   <ellipse cx="160" cy="456" rx="130" ry="10" fill="rgba(43,33,24,.12)"/>
   <rect x="138" y="20" width="44" height="22" rx="8" fill="#E56B6F" stroke="${INK}" stroke-width="4"/>
   <path d="M44 236 Q40 236 40 244 V440 Q40 450 50 450 H270 Q280 450 280 440 V244 Q280 236 276 236Z" fill="#E56B6F" stroke="${INK}" stroke-width="4"/>
   <rect x="54" y="250" width="212" height="22" rx="11" fill="#F7D046" stroke="${INK}" stroke-width="3"/>
   <text x="160" y="266" text-anchor="middle" font-size="14" font-weight="800" fill="${INK}" font-family="Lexend,system-ui,sans-serif" letter-spacing="3">PRIZE CAPSULES</text>
   <circle cx="160" cy="140" r="108" fill="rgba(214,236,246,.55)" stroke="${INK}" stroke-width="4"/>
   <g class="pzm-caps">${caps}</g>
   <path d="M82 72 A96 96 0 0 1 132 42" fill="none" stroke="rgba(255,255,255,.9)" stroke-width="9" stroke-linecap="round"/>
   <path d="M52 232 H268 L276 244 H44Z" fill="#C9545A" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
   <rect x="114" y="376" width="92" height="56" rx="14" fill="#2b2118"/>
   <rect x="120" y="380" width="80" height="16" rx="6" fill="#4a3a30"/>
   <g class="pzm-handle" style="transform-origin:160px 318px">
     <circle cx="160" cy="318" r="40" fill="#F3EFE7" stroke="${INK}" stroke-width="4"/>
     <rect x="118" y="308" width="84" height="20" rx="10" fill="#F7D046" stroke="${INK}" stroke-width="4"/>
     <circle cx="160" cy="318" r="9" fill="#E56B6F" stroke="${INK}" stroke-width="3"/>
   </g>
   <g class="pzm-hint"><path d="M214 290 A58 58 0 0 1 214 346" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round" stroke-dasharray="2 9"/><path d="M206 344 L216 352 L222 340" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g>
  </svg>`;
}

/* ---------- gashapon machine ---------- */
function openGacha(opt={}){
  ensureCSS();
  const sounds=opt.sounds!==false, owned=opt.owned||[];
  const ov=el(`<div class="pzov pzg">
    <button class="pzx" aria-label="Close">✕</button>
    ${opt.test?'<div class="pztest">🧪 Test mode — this prize won\'t be saved to a student</div>':''}
    <div class="pzg-head"><h1>${escH(opt.title||'Prize time! 🎉')}</h1><p class="pzg-sub">${escH(opt.sub||'You stayed on green all day. Turn the handle!')}</p></div>
    <div class="pzg-stage">${machineSVG()}<div class="pzg-tray"></div></div>
    <div class="pzg-open"><div class="pzg-burst"></div><div class="pzg-confetti"></div><div class="pzg-capbig"></div><div class="pzg-prize"></div><div class="pzg-card"></div></div>
  </div>`);
  document.body.appendChild(ov);
  requestAnimationFrame(()=>ov.classList.add('on'));
  const svgM=ov.querySelector('.pzm'), handle=ov.querySelector('.pzm-handle'), sub=ov.querySelector('.pzg-sub');
  let angle=0, turned=0, phase='turn', last=null, startPt=null, won=null, lastTick=0;
  const close=()=>{ window.removeEventListener('pointermove',move); window.removeEventListener('pointerup',up); ov.classList.remove('on'); setTimeout(()=>ov.remove(),250); if(opt.onClose) opt.onClose(won); };
  ov.querySelector('.pzx').onclick=()=>{ if(phase==='turn'||phase==='done'||confirm('Close the prize machine? Your prize is already saved.')) close(); };
  const centre=()=>{ const r=svgM.getBoundingClientRect(); return [r.left+r.width*160/320, r.top+r.height*318/470]; };
  const setA=a=>{ handle.style.transform=`rotate(${a}deg)`; };
  const tick=()=>{ if(turned-lastTick>=40){ lastTick=turned; if(sounds) tone(900+Math.random()*200,.04,'square',.05); svgM.classList.add('shake'); clearTimeout(svgM._t); svgM._t=setTimeout(()=>svgM.classList.remove('shake'),300); } };
  handle.style.cursor='grab';
  const down=e=>{ if(phase!=='turn') return; e.preventDefault(); const [cx,cy]=centre(); last=Math.atan2(e.clientY-cy,e.clientX-cx); startPt=[e.clientX,e.clientY]; ov.querySelector('.pzm-hint').style.display='none'; handle.setPointerCapture&&handle.setPointerCapture(e.pointerId); };
  const move=e=>{ if(last===null||phase!=='turn') return; const [cx,cy]=centre(); const a=Math.atan2(e.clientY-cy,e.clientX-cx); let d=a-last; if(d>Math.PI) d-=TAU; if(d<-Math.PI) d+=TAU; last=a; const deg=d*180/Math.PI; angle+=deg; turned+=Math.abs(deg); setA(angle); tick(); if(turned>=330) release(); };
  const up=e=>{ if(last===null) return; const moved=startPt?Math.hypot(e.clientX-startPt[0],e.clientY-startPt[1]):0; last=null; if(phase==='turn' && moved<8) autoTurn(); };
  handle.addEventListener('pointerdown',down); window.addEventListener('pointermove',move); window.addEventListener('pointerup',up);
  function autoTurn(){ phase='auto'; ov.querySelector('.pzm-hint').style.display='none'; const start=angle, t0=performance.now(); const step=t=>{ const k=Math.min(1,(t-t0)/1300); const e2=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2; const a=start+360*e2; turned+=Math.abs(a-angle); angle=a; setA(angle); tick(); if(k<1) requestAnimationFrame(step); else { phase='turn'; release(); } }; requestAnimationFrame(step); }
  function release(){
    if(phase==='drop'||won) return; phase='drop'; last=null;
    won = opt.pick ? opt.pick() : roll(owned);
    if(opt.onWin) opt.onWin(won);               // saved straight away (no re-rolls by closing)
    const p=BY[won]; sub.textContent='Here it comes…';
    if(sounds){ tone(500,.08); tone(380,.12,'triangle',.12,.12); }
    const tray=ov.querySelector('.pzg-tray');
    tray.innerHTML=`<button class="pzg-drop" aria-label="Open the capsule">${capsuleSVG(CAPC[p.r],96)}</button>`;
    const b=tray.firstChild; b.classList.add('falling');
    setTimeout(()=>{ if(sounds) tone(220,.1,'sine',.18); sub.textContent='Tap the capsule to open it!'; phase='tap'; b.classList.add('ready'); },900);
    b.onclick=()=>{ if(phase==='tap') openCap(p); };
  }
  function openCap(p){
    phase='open'; const box=ov.querySelector('.pzg-open'); box.classList.add('on');
    ov.querySelector('.pzg-tray').innerHTML='';
    const cb=ov.querySelector('.pzg-capbig'); cb.innerHTML=capsuleSVG(CAPC[p.r],220,'shakeit');
    sub.textContent='';
    if(sounds){ [0,.35,.7].forEach(w=>tone(300+w*200,.08,'triangle',.1,w)); }
    setTimeout(()=>{ cb.firstChild.classList.add('split'); if(sounds){ [523,659,784,1046].forEach((f,i)=>tone(f,.25,'triangle',.12,i*.08)); }
      box.querySelector('.pzg-burst').style.background=`repeating-conic-gradient(${lt(p.rar.c,.55)} 0 10deg, transparent 10deg 20deg)`; box.classList.add('burst');
      let cf=''; for(let i=0;i<40;i++){ cf+=`<i style="left:${50+(Math.random()-.5)*10}%;--dx:${((Math.random()-.5)*700).toFixed(0)}px;--dy:${(-200-Math.random()*300).toFixed(0)}px;--r:${(Math.random()*720).toFixed(0)}deg;background:${['#E56B6F','#6FA8DC','#F7D046','#7FB77E','#C99BE8','#F2A33B'][i%6]};animation-delay:${(Math.random()*.15).toFixed(2)}s"></i>`; } box.querySelector('.pzg-confetti').innerHTML=cf;
      const isNew=!owned.includes(p.id), n=owned.filter(x=>x===p.id).length+1;
      box.querySelector('.pzg-prize').innerHTML=svg(p,{size:280});
      box.querySelector('.pzg-card').innerHTML=`<div class="pzr" style="background:${p.rar.c}">${p.rar.n}${isNew?' · NEW!':''}</div><h2>${escH(p.n)}</h2><div class="pzcat">${escH(p.cat)}</div><p>${escH(p.d)}</p>${isNew?'':`<p class="pzdup">You have ${n} of these now!</p>`}<button class="pzbtn">📖 Put it in my book</button>`;
      box.querySelector('.pzbtn').onclick=()=>{ phase='done'; close(); if(opt.onDone) opt.onDone(p.id); };
      setTimeout(()=>box.classList.add('reveal'),250);
    },1500);
  }
  return {close};
}

/* ---------- collector book ---------- */
function openBook(opt={}){
  ensureCSS();
  const prizes=(opt.prizes||[]).slice().sort((a,b)=>a.t-b.t);
  const notes=Object.assign({},opt.notes||{});
  const uniq={}; prizes.forEach(x=>{ if(!BY[x.id]) return; (uniq[x.id]=uniq[x.id]||{id:x.id,first:x.t,last:x.t,dates:[]}); uniq[x.id].dates.push(x.t); uniq[x.id].last=x.t; });
  const ownedIds=Object.keys(uniq);
  let order=(opt.order||[]).filter(id=>uniq[id]); ownedIds.sort((a,b)=>uniq[a].first-uniq[b].first).forEach(id=>{ if(!order.includes(id)) order.push(id); });
  const S={sort:opt.sort||'mine', missing:false, move:false, sel:null, page:0, per:20};
  const ov=el(`<div class="pzov pzb">
    <button class="pzx" aria-label="Close">✕</button>
    ${opt.test?'<div class="pztest">🧪 Test mode</div>':''}
    <div class="pzb-head"><div><h1>📖 ${escH(opt.title||'My Collection')}</h1><div class="pzb-count"></div></div>
      <div class="pzb-ctl"><label>Order <select class="pzb-sort"><option value="mine">My order</option><option value="new">Newest first</option><option value="old">Oldest first</option><option value="az">A – Z</option><option value="rar">Rarest first</option><option value="cat">By group</option></select></label>
      ${opt.readonly?'':'<button class="pzb-btn pzb-move">↔️ Move</button><button class="pzb-btn pzb-miss">🔍 Show missing</button>'}${opt.extra?`<button class="pzb-btn pzb-extra">${escH(opt.extra.label)}</button>`:''}</div></div>
    <div class="pzb-tip"></div>
    <div class="pzb-page"></div>
    <div class="pzb-foot"><button class="pzb-nav pzb-prev">‹</button><div class="pzb-dots"></div><button class="pzb-nav pzb-next">›</button></div>
    <div class="pzb-focus"></div>
  </div>`);
  document.body.appendChild(ov); requestAnimationFrame(()=>ov.classList.add('on'));
  const Q=c=>ov.querySelector(c);
  Q('.pzx').onclick=()=>{ ov.classList.remove('on'); setTimeout(()=>ov.remove(),250); if(opt.onClose) opt.onClose(); };
  Q('.pzb-sort').value=S.sort;
  Q('.pzb-sort').onchange=e=>{ S.sort=e.target.value; S.move=false; S.sel=null; S.page=0; draw(); };
  if(opt.extra) Q('.pzb-extra').onclick=()=>{ if(opt.extra.fn()) Q('.pzx').click(); };
  if(opt.readonly){ const d=document.createElement('i'); d.className='pzb-move'; const m=document.createElement('i'); m.className='pzb-miss'; d.hidden=m.hidden=true; Q('.pzb-ctl').append(d,m); }
  Q('.pzb-move').onclick=()=>{ if(S.sort!=='mine'||S.missing){ S.sort='mine'; S.missing=false; Q('.pzb-sort').value='mine'; } S.move=!S.move; S.sel=null; draw(); };
  Q('.pzb-miss').onclick=()=>{ S.missing=!S.missing; S.move=false; S.page=0; draw(); };
  Q('.pzb-prev').onclick=()=>{ if(S.page>0){ S.page--; draw(-1); } };
  Q('.pzb-next').onclick=()=>{ if(S.page<pages()-1){ S.page++; draw(1); } };
  let sx=null; Q('.pzb-page').addEventListener('pointerdown',e=>{ sx=e.clientX; });
  Q('.pzb-page').addEventListener('pointerup',e=>{ if(sx!==null && Math.abs(e.clientX-sx)>70){ e.clientX<sx?Q('.pzb-next').click():Q('.pzb-prev').click(); } sx=null; });
  function items(){
    if(S.missing) return LIST.map(p=>p.id).sort((a,b)=>BY[a].k-BY[b].k||BY[a].r-BY[b].r);
    const ids=order.slice();
    if(S.sort==='new') ids.sort((a,b)=>uniq[b].last-uniq[a].last);
    if(S.sort==='old') ids.sort((a,b)=>uniq[a].first-uniq[b].first);
    if(S.sort==='az') ids.sort((a,b)=>BY[a].n.localeCompare(BY[b].n));
    if(S.sort==='rar') ids.sort((a,b)=>BY[b].r-BY[a].r||BY[a].n.localeCompare(BY[b].n));
    if(S.sort==='cat') ids.sort((a,b)=>BY[a].k-BY[b].k||BY[b].r-BY[a].r);
    return ids;
  }
  const pages=()=>Math.max(1,Math.ceil(items().length/S.per));
  function draw(dir=0){
    const list=items(); S.page=Math.min(S.page,pages()-1);
    const found=ownedIds.length, total=prizes.length;
    Q('.pzb-count').innerHTML=opt.readonly?`${LIST.length} prizes · 10 groups · Common, Rare, Epic and Legendary`:`<b>${found}</b> of ${LIST.length} found${total>found?` · ${total} capsules opened`:''}`+`<span class="pzb-bar"><i style="width:${found/LIST.length*100}%"></i></span>`;
    Q('.pzb-move').classList.toggle('on',S.move); Q('.pzb-miss').classList.toggle('on',S.missing);
    Q('.pzb-tip').textContent = S.move ? (S.sel?`Now tap where ${BY[S.sel].n} should go (you can turn the page first).`:'Tap a prize to pick it up, then tap another to swap places.') : (!found&&!S.missing ? 'Your book is empty for now. Stay on green all day to win your first capsule!' : '');
    const slice=list.slice(S.page*S.per,(S.page+1)*S.per);
    const pg=Q('.pzb-page');
    pg.innerHTML=slice.map(id=>{ const p=BY[id], have=!!uniq[id];
      if(!have) return `<div class="pzb-cell miss" style="--rc:${p.rar.c}"><div class="pzb-sil">${svg(p,{size:96,still:true,plain:true})}</div><span>???</span></div>`;
      const n=uniq[id].dates.length;
      return `<button class="pzb-cell ${S.sel===id?'sel':''}" data-id="${id}" style="--rc:${p.rar.c}">${n>1?`<b class="pzb-n">×${n}</b>`:''}${notes[id]?'<b class="pzb-note">✏️</b>':''}${svg(p,{size:104})}<span>${escH(p.n)}</span></button>`; }).join('')
      + Array.from({length:Math.max(0,S.per-slice.length)},()=>`<div class="pzb-cell empty"></div>`).join('');
    if(dir){ pg.classList.remove('flipL','flipR'); void pg.offsetWidth; pg.classList.add(dir>0?'flipR':'flipL'); }
    const np=pages(); Q('.pzb-dots').innerHTML=np>1?Array.from({length:np},(_,i)=>`<i class="${i===S.page?'on':''}" data-p="${i}"></i>`).join('')+`<span>Page ${S.page+1} of ${np}</span>`:'';
    Q('.pzb-prev').disabled=S.page===0; Q('.pzb-next').disabled=S.page>=np-1;
  }
  Q('.pzb-dots').onclick=e=>{ const i=e.target.dataset.p; if(i!==undefined){ const d=+i-S.page; S.page=+i; draw(d); } };
  Q('.pzb-page').onclick=e=>{ const c=e.target.closest('.pzb-cell[data-id]'); if(!c) return; const id=c.dataset.id;
    if(S.move){ if(!S.sel){ S.sel=id; } else if(S.sel===id){ S.sel=null; } else { const i=order.indexOf(S.sel), j=order.indexOf(id); [order[i],order[j]]=[order[j],order[i]]; S.sel=null; if(opt.onOrder) opt.onOrder(order.slice()); if(opt.sounds!==false) tone(660,.06); } draw(); return; }
    focus(id); };
  let noteT=null;
  function focus(id){
    const list=items().filter(x=>uniq[x]), idx=list.indexOf(id), p=BY[id], u=uniq[id];
    const f=Q('.pzb-focus'); f.classList.add('on');
    f.innerHTML=`<div class="pzf-card" style="--rc:${p.rar.c}">
      <button class="pzx pzf-x" aria-label="Back">✕</button>
      <button class="pzb-nav pzf-prev" ${idx<=0?'disabled':''}>‹</button>
      <div class="pzf-art">${svg(p,{size:300})}</div>
      <div class="pzf-info"><div class="pzr" style="background:${p.rar.c}">${p.rar.n}</div><h2>${escH(p.n)}</h2><div class="pzcat">${escH(p.cat)} · #${p.id.slice(1)}</div><p>${escH(p.d)}</p>
        ${opt.readonly?'':`<div class="pzf-dates"><b>${u.dates.length>1?`Found ${u.dates.length} times`:'Found on'}</b>${u.dates.slice(-4).reverse().map(t=>`<div>🟢 ${fmtDate(t)}</div>`).join('')}</div>`}
        ${opt.onNote?`<label class="pzf-lbl">What made that day great?</label><textarea class="pzf-note" rows="3" placeholder="I remember…">${escH(notes[id]||'')}</textarea>`:(notes[id]?`<div class="pzf-lbl">Their note</div><p class="pzf-saved">${escH(notes[id])}</p>`:'')}
      </div>
      <button class="pzb-nav pzf-next" ${idx>=list.length-1?'disabled':''}>›</button></div>`;
    f.querySelector('.pzf-x').onclick=()=>{ f.classList.remove('on'); draw(); };
    f.onclick=e=>{ if(e.target===f){ f.classList.remove('on'); draw(); } };
    f.querySelector('.pzf-prev').onclick=()=>idx>0&&focus(list[idx-1]);
    f.querySelector('.pzf-next').onclick=()=>idx<list.length-1&&focus(list[idx+1]);
    const ta=f.querySelector('.pzf-note'); if(ta) ta.oninput=()=>{ notes[id]=ta.value; clearTimeout(noteT); noteT=setTimeout(()=>opt.onNote(id,ta.value),600); };
  }
  draw();
  if(opt.focus && uniq[opt.focus]) focus(opt.focus);
  return {close:()=>Q('.pzx').click()};
}

/* ---------- UI styles ---------- */
const UICSS=`
.pzov{position:fixed;inset:0;z-index:300;background:#F3EFE7;font-family:Lexend,system-ui,sans-serif;color:#23313F;opacity:0;transition:opacity .25s;overflow:hidden;-webkit-user-select:none;user-select:none}
.pzov.on{opacity:1}
.pzx{position:absolute;top:calc(16px + env(safe-area-inset-top));right:18px;width:58px;height:58px;border-radius:50%;background:#fff;border:0;box-shadow:0 4px 14px rgba(35,49,63,.12);font-size:26px;cursor:pointer;z-index:5;color:#23313F}
.pztest{position:absolute;top:14px;left:50%;transform:translateX(-50%);background:#FFF4D6;border:2px dashed #D9A21E;padding:6px 14px;border-radius:999px;font-size:14px;z-index:4;white-space:nowrap}
.pzg{background:radial-gradient(circle at 50% 40%,#FBF8F1,#EFE7D8)}
.pzg-head{text-align:center;padding-top:34px}
.pztest~.pzg-head{padding-top:62px}
.pzg-head h1{margin:0;font-size:38px}
.pzg-sub{margin:6px 0 0;font-size:22px;color:#6B7785;min-height:30px}
.pzg-stage{position:relative;width:320px;margin:6px auto 0;height:calc(100vh - 170px);max-height:520px;display:flex;flex-direction:column;align-items:center}
.pzm{height:100%;width:auto;max-width:100%;overflow:visible}
.pzm-handle{transform-box:view-box}
.pzm-c{transform-box:view-box}
.pzm.shake .pzm-c{animation:pzJig .3s ease-in-out}
@keyframes pzJig{25%{transform:translate(2px,-3px) rotate(6deg)}75%{transform:translate(-2px,1px) rotate(-6deg)}}
.pzm-hint{animation:pzHint 1.4s ease-in-out infinite}
@keyframes pzHint{50%{opacity:.25}}
.pzg-tray{position:absolute;left:50%;bottom:6%;transform:translateX(-50%);width:110px;height:110px;display:flex;align-items:flex-end;justify-content:center}
.pzg-drop{background:none;border:0;padding:0;cursor:pointer}
.pzg-drop.falling{animation:pzFall .9s cubic-bezier(.3,0,.5,1) both}
.pzg-drop.ready{animation:pzReady 1.1s ease-in-out infinite}
@keyframes pzFall{0%{transform:translateY(-120px) scale(.5);opacity:0}55%{transform:translateY(10px) scale(1);opacity:1}72%{transform:translateY(-22px)}86%{transform:translateY(4px)}100%{transform:translateY(0)}}
@keyframes pzReady{0%,100%{transform:translateY(0) rotate(0)}30%{transform:translateY(-6px) rotate(-6deg)}60%{transform:translateY(0) rotate(5deg)}}
.pzg-open{position:absolute;inset:0;display:none;align-items:center;justify-content:center;background:rgba(243,239,231,.92)}
.pzg-open.on{display:flex}
.pzg-burst{position:absolute;width:900px;height:900px;border-radius:50%;opacity:0;transform:scale(.2);transition:opacity .5s,transform .8s;-webkit-mask:radial-gradient(circle,#000 0,#000 30%,transparent 65%);mask:radial-gradient(circle,#000 0,#000 30%,transparent 65%)}
.pzg-open.burst .pzg-burst{opacity:.8;transform:scale(1);animation:pzSpin 18s linear infinite}
.pzg-confetti{position:absolute;inset:0;pointer-events:none}
.pzg-confetti i{position:absolute;top:50%;width:10px;height:14px;border-radius:2px;opacity:0;animation:pzConf 1.8s ease-out forwards}
@keyframes pzConf{0%{opacity:1;transform:translate(0,0) rotate(0)}100%{opacity:0;transform:translate(var(--dx),calc(var(--dy) + 600px)) rotate(var(--r))}}
.pzg-capbig{position:absolute}
.pzcap .pzcap-top,.pzcap .pzcap-bot{transition:transform .6s cubic-bezier(.3,1.4,.6,1),opacity .6s;transform-box:view-box;transform-origin:50px 50px}
.pzcap.shakeit{animation:pzShake 1.5s ease-in-out}
@keyframes pzShake{0%{transform:scale(.6)}15%{transform:scale(1)}25%,45%,65%{transform:rotate(-12deg)}35%,55%,75%{transform:rotate(12deg)}85%{transform:rotate(0) scale(1.08)}100%{transform:scale(1)}}
.pzcap.split .pzcap-top{transform:translate(-30px,-80px) rotate(-40deg);opacity:0}
.pzcap.split .pzcap-bot{transform:translate(30px,80px) rotate(30deg);opacity:0}
.pzcap.split rect{opacity:0;transition:opacity .2s}
.pzg-prize{position:relative;transform:scale(0);transition:transform .7s cubic-bezier(.3,1.6,.5,1)}
.pzg-open.reveal .pzg-prize{transform:scale(1)}
.pzg-card{position:relative;max-width:360px;margin-left:24px;background:#fff;border-radius:22px;padding:22px 24px;box-shadow:0 10px 30px rgba(35,49,63,.12);opacity:0;transform:translateY(20px);transition:all .5s .35s}
.pzg-open.reveal .pzg-card{opacity:1;transform:none}
.pzg-card h2,.pzf-info h2{margin:10px 0 2px;font-size:34px}
.pzg-card p,.pzf-info p{font-size:19px;line-height:1.45;margin:10px 0}
.pzr{display:inline-block;color:#fff;font-weight:700;font-size:14px;padding:4px 12px;border-radius:999px;letter-spacing:.03em}
.pzcat{color:#6B7785;font-size:15px}
.pzdup{color:#4E8F93;font-weight:600}
.pzbtn{margin-top:8px;width:100%;padding:16px;font:inherit;font-size:20px;font-weight:600;border:0;border-radius:16px;background:#4E8F93;color:#fff;cursor:pointer}
@media (max-width:820px),(max-aspect-ratio:1/1){.pzg-open{flex-direction:column}.pzg-card{margin:12px 0 0}}
.pzb{display:flex;flex-direction:column;padding:20px 26px 14px}
.pzb-head{display:flex;align-items:flex-end;gap:16px;flex-wrap:wrap;padding-right:70px}
.pzb-head h1{margin:0;font-size:32px}
.pzb-count{color:#6B7785;font-size:16px;margin-top:4px;display:flex;align-items:center;gap:10px}
.pzb-bar{display:inline-block;width:160px;height:10px;background:#E4DED2;border-radius:6px;overflow:hidden}
.pzb-bar i{display:block;height:100%;background:linear-gradient(90deg,#7FA88B,#4E8F93)}
.pzb-ctl{margin-left:auto;display:flex;gap:10px;align-items:center;flex-wrap:wrap}
.pzb-ctl label{font-size:15px;color:#6B7785;display:flex;align-items:center;gap:8px}
.pzb-ctl select{font:inherit;font-size:16px;padding:9px 12px;border-radius:12px;border:2px solid #E4DED2;background:#fff;color:#23313F}
.pzb-btn{font:inherit;font-size:16px;padding:9px 14px;border-radius:12px;border:2px solid #E4DED2;background:#fff;cursor:pointer;color:#23313F}
.pzb-btn.on{background:#23313F;color:#fff;border-color:#23313F}
.pzb-tip{min-height:24px;margin:8px 0 4px;color:#4E8F93;font-size:17px;font-weight:500}
.pzb-page{flex:1;display:grid;grid-template-columns:repeat(5,1fr);grid-template-rows:repeat(4,1fr);gap:12px;min-height:0;background:#FBF8F1;border-radius:22px;padding:14px;box-shadow:inset 0 0 0 2px #E8E0D0,0 6px 18px rgba(35,49,63,.06)}
.pzb-page.flipR{animation:pzFlipR .35s ease-out}.pzb-page.flipL{animation:pzFlipL .35s ease-out}
@keyframes pzFlipR{from{opacity:0;transform:translateX(40px)}}@keyframes pzFlipL{from{opacity:0;transform:translateX(-40px)}}
.pzb-cell{position:relative;background:#fff;border:0;border-radius:16px;box-shadow:inset 0 0 0 3px var(--rc,#E4DED2);display:flex;flex-direction:column;align-items:center;justify-content:center;font:inherit;font-size:15px;font-weight:600;color:#23313F;cursor:pointer;min-height:0;overflow:hidden;padding:4px}
.pzb-cell .pz{max-height:calc(100% - 22px);width:auto;height:auto;flex:1;min-height:0}
.pzb-cell span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}
.pzb-cell.sel{box-shadow:inset 0 0 0 4px #23313F;transform:scale(1.05);background:#F2EEF9}
.pzb-cell.empty{background:transparent;box-shadow:inset 0 0 0 2px dashed #E4DED2;box-shadow:none;border:2px dashed #E8E0D0;cursor:default}
.pzb-cell.miss{background:#F6F1E7;box-shadow:inset 0 0 0 2px #E4DED2;cursor:default;color:#B5ADA0}
.pzb-sil{flex:1;min-height:0;display:flex;align-items:center;filter:brightness(0) opacity(.12)}
.pzb-sil .pz{max-height:100%}
.pzb-n{position:absolute;top:6px;right:8px;background:#4E8F93;color:#fff;font-size:12px;border-radius:999px;padding:2px 7px}
.pzb-note{position:absolute;top:6px;left:8px;font-size:13px}
.pzb-foot{display:flex;align-items:center;justify-content:center;gap:16px;padding-top:10px}
.pzb-nav{width:64px;height:52px;border-radius:16px;border:0;background:#fff;box-shadow:0 3px 10px rgba(35,49,63,.1);font-size:34px;line-height:1;cursor:pointer;color:#23313F}
.pzb-nav:disabled{opacity:.3}
.pzb-dots{display:flex;gap:7px;align-items:center;font-size:14px;color:#6B7785}
.pzb-dots i{width:12px;height:12px;border-radius:50%;background:#D9D2C4;cursor:pointer}
.pzb-dots i.on{background:#4E8F93}
.pzb-dots span{margin-left:8px}
.pzb-focus{position:absolute;inset:0;background:rgba(243,239,231,.96);display:none;align-items:center;justify-content:center;z-index:6;padding:20px}
.pzb-focus.on{display:flex;animation:pzFade .25s}
@keyframes pzFade{from{opacity:0}}
.pzf-card{position:relative;display:flex;align-items:center;gap:14px;background:#fff;border-radius:26px;padding:26px;box-shadow:0 0 0 4px var(--rc),0 14px 40px rgba(35,49,63,.14);max-width:980px;width:100%;max-height:100%;overflow:auto}
.pzf-x{top:12px;right:12px;width:50px;height:50px;font-size:22px;box-shadow:none;background:#F3EFE7}
.pzf-art{flex:none;background:radial-gradient(circle,#FBF8F1 40%,transparent 70%);border-radius:50%}
.pzf-info{flex:1;min-width:0;padding-right:30px}
.pzf-dates{background:#F3EFE7;border-radius:14px;padding:10px 14px;font-size:15px;line-height:1.7;margin:8px 0}
.pzf-lbl{display:block;font-weight:600;margin:12px 0 6px;font-size:16px}
.pzf-note{width:100%;box-sizing:border-box;font:inherit;font-size:17px;padding:10px 12px;border-radius:12px;border:2px solid #E4DED2;resize:vertical;-webkit-user-select:text;user-select:text}
.pzf-saved{background:#F3EFE7;border-radius:12px;padding:8px 12px;font-size:16px!important}
@media (max-width:820px){.pzb-page{grid-template-columns:repeat(4,1fr);grid-template-rows:none;overflow:auto}.pzf-card{flex-direction:column}.pzf-info{padding:0}}
`;

window.PZ={LIST,BY,CATS,RAR,svg,roll,openGacha,openBook,capsuleSVG};
})();
