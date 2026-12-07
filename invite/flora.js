/* Realistic, painted-style flowers for invitation designs (filled petals, shading, soft watercolour edges). */
(function(){
let N=0;
const uid=()=>"f"+(++N)+Math.random().toString(36).slice(2,6);
function hx(h){const n=parseInt(h.slice(1),16);return[n>>16&255,n>>8&255,n&255];}
function mix(a,b,t){const A=hx(a),B=hx(b);return "#"+A.map((v,i)=>Math.round(v*(1-t)+B[i]*t).toString(16).padStart(2,"0")).join("");}
function defs(id,P){
  return `<defs>
  <radialGradient id="${id}p" cx="50%" cy="85%" r="85%"><stop offset="0" stop-color="${P.d}"/><stop offset=".55" stop-color="${P.m}"/><stop offset="1" stop-color="${P.l}"/></radialGradient>
  <radialGradient id="${id}q" cx="50%" cy="50%" r="60%"><stop offset="0" stop-color="${P.dd}"/><stop offset="1" stop-color="${P.m}"/></radialGradient>
  <radialGradient id="${id}w" cx="50%" cy="80%" r="90%"><stop offset="0" stop-color="${P.w2}"/><stop offset="1" stop-color="${P.w1}"/></radialGradient>
  <linearGradient id="${id}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${P.g1}"/><stop offset="1" stop-color="${P.g2}"/></linearGradient>
  <linearGradient id="${id}e" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${P.e1}"/><stop offset="1" stop-color="${P.e2}"/></linearGradient>
  <filter id="${id}f" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".06" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="2.2"/><feGaussianBlur stdDeviation=".25"/></filter>
  <filter id="${id}s" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="1.2" stdDeviation="1.2" flood-color="#000" flood-opacity=".18"/></filter>
  </defs>`;}
function palette(pet,leaf){
  const p=pet||"#E8A3A9",g=leaf||"#6F8F5E";
  return {l:mix(p,"#ffffff",.55),m:p,d:mix(p,"#000000",.18),dd:mix(p,"#000000",.38),w1:"#FFFDF8",w2:mix(p,"#ffffff",.75),
    g1:mix(g,"#ffffff",.25),g2:mix(g,"#000000",.2),e1:mix("#9DB5A6","#ffffff",.15),e2:"#6E8F84"};}
const R=(n)=>Math.round(n*100)/100;
function rose(id,x,y,s,rot,white){
  const P=white?`url(#${id}w)`:`url(#${id}p)`,Q=white?`url(#${id}w)`:`url(#${id}q)`,edge=white?"#e4d8c8":"rgba(90,30,30,.18)",hi="rgba(255,255,255,.55)";let g="";
  const pet=(a,w,h,off,fill)=>`<g transform="rotate(${a}) translate(0 ${-off})"><path d="M0 2C${-w} 0 ${-w*1.25} ${-h*.55} ${-w*.75} ${-h*.9} ${-w*.35} ${-h*1.12} ${w*.35} ${-h*1.12} ${w*.75} ${-h*.9} ${w*1.25} ${-h*.55} ${w} 0 0 2Z" fill="${fill}" stroke="${edge}" stroke-width=".5"/><path d="M${-w*.6} ${-h*.92}C${-w*.2} ${-h*1.05} ${w*.2} ${-h*1.05} ${w*.6} ${-h*.92}" stroke="${hi}" stroke-width=".9" fill="none"/></g>`;
  for(let i=0;i<5;i++)g+=pet(i*72+rot,11,20,4,P);
  for(let i=0;i<5;i++)g+=pet(i*72+rot+36,9,15,2,P);
  g+=`<circle r="10" fill="${Q}"/>`;
  for(let i=0;i<4;i++){g+=`<path d="M-9 1A9 9 0 0 1 9 1C5 -3 -5 -3 -9 1Z" transform="rotate(${i*90+rot+20}) translate(0 ${-1-i*.6}) scale(${1-i*.17})" fill="${P}" stroke="${edge}" stroke-width=".5"/>`;}
  g+=`<path d="M-3 0C-3 -3 1 -4 2.5 -1.5 3.5 .5 1.5 2.5 -.5 2" fill="none" stroke="${white?"#c6b49e":"rgba(80,20,20,.35)"}" stroke-width="1.1" stroke-linecap="round"/>`;
  return `<g transform="translate(${R(x)} ${R(y)}) scale(${R(s)})" filter="url(#${id}s)"><g filter="url(#${id}f)">${g}</g></g>`;}
function peony(id,x,y,s,rot,white){
  const P=white?`url(#${id}w)`:`url(#${id}p)`;let g="";
  for(let ring=0;ring<3;ring++){const n=[9,7,5][ring],len=[24,17,11][ring];
    for(let i=0;i<n;i++){const a=i*360/n+rot+ring*17;const w=len*.55;
      g+=`<path d="M0 0C${-w} ${-len*.3} ${-w} ${-len*.9} ${-w*.4} ${-len} ${-w*.15} ${-len*1.08} ${w*.15} ${-len*.92} ${w*.4} ${-len*1.02} ${w} ${-len*.88} ${w} ${-len*.3} 0 0Z" transform="rotate(${a})" fill="${P}" stroke="${white?"#e8ded2":"rgba(0,0,0,.07)"}" stroke-width=".4"/>`;}}
  g+=`<circle r="5" fill="${white?"#E9D9A6":`url(#${id}q)`}"/>`;
  for(let i=0;i<10;i++){const a=i*36;g+=`<circle cx="${R(Math.sin(a*Math.PI/180)*3.5)}" cy="${R(-Math.cos(a*Math.PI/180)*3.5)}" r=".9" fill="${white?"#C9A54A":"rgba(0,0,0,.25)"}"/>`;}
  return `<g transform="translate(${R(x)} ${R(y)}) scale(${R(s)})" filter="url(#${id}s)"><g filter="url(#${id}f)">${g}</g></g>`;}
function bud(id,x,y,s,rot){return `<g transform="translate(${R(x)} ${R(y)}) rotate(${R(rot)}) scale(${R(s)})" filter="url(#${id}f)"><path d="M0 0C-5 -4 -5 -12 0 -16 5 -12 5 -4 0 0Z" fill="url(#${id}p)"/><path d="M0 2C-4 0 -6 -5 -4 -8M0 2C4 0 6 -5 4 -8" stroke="url(#${id}g)" stroke-width="1.6" fill="none"/></g>`;}
function leaf(id,x,y,s,rot){return `<g transform="translate(${R(x)} ${R(y)}) rotate(${R(rot)}) scale(${R(s)})" filter="url(#${id}f)"><path d="M0 0C-9 -7 -11 -22 -2 -37 C6 -26 9 -10 0 0Z" fill="url(#${id}g)"/><path d="M0 0C3 -10 2 -25 -2 -37 C6 -26 9 -10 0 0Z" fill="rgba(0,0,0,.12)"/><path d="M0 -1C1.5 -12 1 -25 -2 -35" stroke="rgba(255,255,255,.5)" stroke-width=".7" fill="none"/></g>`;}
function euca(id,x,y,s,rot,n){let g=`<path d="M0 0C2 -20 -2 -40 1 -${n*11}" stroke="#7C8F7F" stroke-width="1" fill="none"/>`;
  for(let i=1;i<=n;i++){const yy=-i*11,side=i%2?1:-1,r=5.5-i*.25;g+=`<ellipse cx="${side*6}" cy="${yy}" rx="${R(r)}" ry="${R(r*.85)}" fill="url(#${id}e)" opacity=".95"/>`;}
  return `<g transform="translate(${R(x)} ${R(y)}) rotate(${R(rot)}) scale(${R(s)})" filter="url(#${id}f)">${g}</g>`;}
function breath(x,y,s){let g="";const pts=[[0,0],[4,-5],[-4,-6],[7,2],[-6,3],[1,-10],[9,-8],[-9,-9]];for(const[a,b]of pts)g+=`<circle cx="${a}" cy="${b}" r="1.6" fill="#ffffff" stroke="#e5ddd2" stroke-width=".4"/>`;
  return `<g transform="translate(${R(x)} ${R(y)}) scale(${R(s)})">${g}</g>`;}
/* compositions */
function top(kind,pal){const id=uid(),P=palette(pal.p,pal.g);let g="";
  const arc=t=>[20+t*260,96-Math.sin(Math.PI*t)*58];
  if(kind==="leaves"){
    for(let i=0;i<9;i++){const t=.05+i*.1125,[x,y]=arc(t);g+=euca(id,x,y+6,.85,(t-.5)*120,5);}
    for(let i=0;i<8;i++){const t=.1+i*.115,[x,y]=arc(t);g+=leaf(id,x,y,.7,(t-.5)*150+(i%2?40:-40));}
    g+=rose(id,150,42,.75,10,true)+breath(118,48,.9)+breath(184,48,.9);
  }else{
    const pk=kind==="bloom";
    for(let i=0;i<10;i++){const t=.04+i*.103,[x,y]=arc(t);g+=leaf(id,x,y+4,.72,(t-.5)*150+(i%2?50:-50));}
    g+=euca(id,62,82,.8,-55,5)+euca(id,238,82,.8,55,5);
    g+=bud(id,44,78,.9,-60)+bud(id,256,78,.9,60);
    g+=breath(90,52,.9)+breath(210,52,.9)+breath(150,14,.7);
    g+=(pk?peony:rose)(id,98,52,.82,20,!pk)+(pk?peony:rose)(id,202,52,.82,-20,!pk);
    g+=(pk?peony:rose)(id,150,40,1.08,0,false);
    g+=rose(id,124,56,.55,40,false)+rose(id,176,56,.55,-40,false);
  }
  return `<svg class="otop real" viewBox="0 0 300 110" aria-hidden="true">${defs(id,P)}${g}</svg>`;}
function corner(kind,pal){const id=uid(),P=palette(pal.p,pal.g);let g="";
  g+=leaf(id,8,70,.7,20)+leaf(id,20,42,.65,45)+leaf(id,44,18,.6,70)+euca(id,10,78,.6,25,5)+euca(id,6,40,.55,60,4);
  g+=(kind==="bloom"?peony:rose)(id,24,24,.62,0,false)+rose(id,46,34,.4,30,kind!=="bloom")+breath(52,12,.7)+bud(id,62,10,.6,70);
  return `<svg viewBox="0 0 80 80" aria-hidden="true">${defs(id,P)}${g}</svg>`;}
function div(kind,pal){const id=uid(),P=palette(pal.p,pal.g);
  return `<svg class="odiv real" viewBox="0 0 120 20" aria-hidden="true">${defs(id,P)}<path d="M4 10H40M80 10H116" stroke="${pal.line||"#c9b48a"}" stroke-width=".8"/>${leaf(id,50,12,.3,-70)+leaf(id,70,12,.3,70)}${(kind==="bloom"?peony:rose)(id,60,10,.32,0,false)}</svg>`;}
function ring(kind,pal){const id=uid(),P=palette(pal.p,pal.g),Rr=132;let g=`<circle cx="150" cy="150" r="${Rr}" fill="none" stroke="${pal.line||"#c9b48a"}" stroke-width=".7" opacity=".6"/>`;
  for(let i=0;i<30;i++){const a=i/30*Math.PI*2;const x=150+Math.sin(a)*Rr,y=150-Math.cos(a)*Rr,deg=a*180/Math.PI;
    if(a>Math.PI*.15&&a<Math.PI*.85)continue;
    g+=i%3===0?euca(id,x,y,.6,deg+70,4):leaf(id,x,y,.55,deg+(i%2?60:120));}
  const fl=kind==="bloom"?peony:rose;
  g+=fl(id,150+Math.sin(Math.PI*1.25)*Rr,150-Math.cos(Math.PI*1.25)*Rr,.95,0,false)+rose(id,150+Math.sin(Math.PI*1.13)*Rr,150-Math.cos(Math.PI*1.13)*Rr,.6,20,true)+rose(id,150+Math.sin(Math.PI*1.38)*Rr,150-Math.cos(Math.PI*1.38)*Rr,.55,-30,false);
  g+=fl(id,150+Math.sin(Math.PI*1.92)*Rr,150-Math.cos(Math.PI*1.92)*Rr,.7,10,kind!=="bloom")+breath(150+Math.sin(Math.PI*1.05)*Rr,150-Math.cos(Math.PI*1.05)*Rr,1)+bud(id,150+Math.sin(Math.PI*1.82)*Rr,150-Math.cos(Math.PI*1.82)*Rr,.8,40);
  return `<svg class="ring real" viewBox="0 0 300 300" aria-hidden="true">${defs(id,P)}${g}</svg>`;}
window.SL_FLORA={top,corner,div,ring,mix,parts:{uid,defs,palette,rose,peony,bud,leaf,euca,breath}};
})();
