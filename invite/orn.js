/* Ornaments for invitation designs: top piece, divider, corner, ring. All drawn in currentColor. */
(function(){
const S=(vb,inner,cls)=>`<svg class="${cls||""}" viewBox="${vb}" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
const leaf=(x,y,s,r)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 0C-5 -7 -5 -17 0 -24 5 -17 5 -7 0 0Z" stroke-width="${1.1/s}"/><path d="M0 -2V-22" stroke-width="${.6/s}"/></g>`;
const rose=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})" stroke-width="${1.1/s}"><circle r="11"/><path d="M0 -7c5 0 8 3 7 8s-5 6-8 5-4-5-1-7 6-1 5 2-3 3-4 1"/><path d="M-9 -4c2-4 6-6 9-5M9 4c-1 4-5 7-9 6"/></g>`;
const bloom=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})" stroke-width="${1.1/s}">${[0,72,144,216,288].map(a=>`<ellipse cx="0" cy="-7" rx="4.2" ry="7" transform="rotate(${a})"/>`).join("")}<circle r="2.6" fill="currentColor"/></g>`;
const heart=(x,y,s,r)=>`<g transform="translate(${x} ${y}) rotate(${r||0}) scale(${s})" stroke-width="${1.2/s}"><path d="M0 4C-6 -1-8-4-6-7-4-10 0-9 0-6 0-9 4-10 6-7 8-4 6-1 0 4Z"/></g>`;
const star=(x,y,s,f)=>`<g transform="translate(${x} ${y}) scale(${s})" stroke-width="${1.1/s}" ${f?'fill="currentColor"':""}><path d="M0-8 2.2-2.4 8-2.4 3.4 1.2 5.2 7 0 3.6-5.2 7-3.4 1.2-8-2.4-2.2-2.4Z"/></g>`;
const spark=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})" stroke-width="${1.2/s}"><path d="M0-7V7M-7 0H7M-4-4 4 4M4-4-4 4"/></g>`;
const dot=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="currentColor" stroke="none"/>`;
const arc=t=>{const x=20+t*260;const y=96-Math.sin(Math.PI*t)*66;return [x,y];};
const ang=t=>{const dx=260,dy=-Math.cos(Math.PI*t)*66*Math.PI;return Math.atan2(dy,dx)*180/Math.PI;};
const arcPath=`<path d="M20 96C60 50 110 30 150 30 190 30 240 50 280 96" stroke-width="1"/><path d="M42 98C80 62 118 47 150 46 182 47 220 62 258 98" stroke-width=".6" opacity=".6"/>`;
function rnd(seed){let s=seed;return()=>{s=(s*9301+49297)%233280;return s/233280;};}
const T={
 floral:()=>arcPath+[.12,.24,.36,.64,.76,.88].map((t,i)=>{const[x,y]=arc(t);return leaf(x,y,.8,ang(t)+(i%2?60:-60)+ (t<.5?0:0));}).join("")+[.3,.7].map(t=>{const[x,y]=arc(t);return rose(x,y,.7)}).join("")+rose(150,30,1.05)+leaf(135,34,.7,-75)+leaf(165,34,.7,75),
 leaves:()=>arcPath+Array.from({length:14},(_,i)=>{const t=.06+i*.0677;const[x,y]=arc(t);return leaf(x,y,.62,ang(t)+(i%2?55:-125));}).join("")+leaf(150,30,.8,0),
 bloom:()=>arcPath+[.15,.38,.62,.85].map((t,i)=>{const[x,y]=arc(t);return bloom(x,y,i%3?0.75:0.9)+leaf(x+12,y+4,.5,70)+leaf(x-12,y+4,.5,-70)}).join("")+bloom(150,30,1.2),
 laurel:()=>{let s="";for(let i=0;i<9;i++){const t=.08+i*.045;const[x,y]=arc(t);s+=leaf(x,y,.62,ang(t)+65);const[x2,y2]=arc(1-t);s+=leaf(x2,y2,.62,-ang(t)-65+180+180);}return `<path d="M24 98C70 52 112 36 146 34M276 98C230 52 188 36 154 34" stroke-width="1"/>`+s+star(150,30,.9,1);},
 hearts:()=>arcPath+[.1,.25,.4,.6,.75,.9].map((t,i)=>{const[x,y]=arc(t);return heart(x,y,i%2?.8:1,ang(t))}).join("")+heart(150,30,1.6,0),
 stars:()=>{const r=rnd(7);let s="";for(let i=0;i<16;i++){const x=20+r()*260,y=20+r()*80;s+=i%3?star(x,y,.45+r()*.4,i%2):spark(x,y,.6);}return s+star(150,48,1.5,1);},
 confetti:()=>{const r=rnd(11);let s="";for(let i=0;i<34;i++){const x=10+r()*280,y=8+r()*96,k=i%4;s+=k===0?dot(x,y,1.6+r()*2):k===1?`<rect x="${x}" y="${y}" width="7" height="3" rx="1.2" fill="currentColor" stroke="none" transform="rotate(${r()*180} ${x} ${y})"/>`:k===2?`<path d="M${x} ${y}q4 -6 8 0t8 0" stroke-width="1.6"/>`:star(x,y,.5,1);}return s;},
 utensils:()=>arcPath+`<g transform="translate(150 52)" stroke-width="1.3"><g transform="rotate(-28)"><path d="M0-30V26"/><ellipse cx="0" cy="-36" rx="7" ry="11"/></g><g transform="rotate(28)"><path d="M0-26V26"/><path d="M-6-46V-30Q0-24 6-30V-46M0-46V-30"/></g><g transform="translate(0 -6)"><path d="M-3 32h6"/></g></g>`+[.15,.3,.7,.85].map(t=>{const[x,y]=arc(t);return bloom(x,y,.55)}).join(""),
 cap:()=>{const r=rnd(5);let s="";for(let i=0;i<10;i++){const x=20+r()*260,y=20+r()*70;if(Math.abs(x-150)<50)continue;s+=star(x,y,.45+r()*.35,i%2);}return s+`<g transform="translate(150 54)" stroke-width="1.6"><path d="M-40-6 0-22 40-6 0 10Z"/><path d="M-22 2V18Q0 30 22 18V2"/><path d="M40-6V14"/><circle cx="40" cy="17" r="3" fill="currentColor"/></g>`;},
 geo:()=>{let s=`<path d="M10 70H120M180 70H290" stroke-width="1"/><path d="M10 76H110M190 76H290" stroke-width=".6"/>`;for(let i=0;i<5;i++){const x=150+(i-2)*16;s+=`<path d="M${x} ${58-(i===2?10:0)}l${i===2?14:7} ${i===2?14:7}-${i===2?14:7} ${i===2?14:7}-${i===2?14:7}-${i===2?14:7}z" stroke-width="1.2" ${i===2?'fill="currentColor"':""}/>`;}return s;},
 deco:()=>{let s="";for(let i=0;i<=12;i++){const a=Math.PI+i*Math.PI/12;s+=`<path d="M150 96L${150+Math.cos(a)*70} ${96+Math.sin(a)*70}" stroke-width=".8"/>`;}return s+`<path d="M80 96A70 70 0 0 1 220 96" stroke-width="1.2"/><path d="M104 96A46 46 0 0 1 196 96" stroke-width="1"/><path d="M20 96H80M220 96H280M30 102H270" stroke-width="1"/><path d="M150 20l6 6-6 6-6-6z" fill="currentColor"/>`;},
 lines:()=>`<path d="M60 60H240" stroke-width="1"/>`
};
const DIV={
 floral:()=>`<path d="M4 10H44M76 10H116" stroke-width="1"/>`+rose(60,10,.55),
 leaves:()=>`<path d="M4 10H46M74 10H116" stroke-width="1"/>`+leaf(54,12,.45,-60)+leaf(66,12,.45,60),
 bloom:()=>`<path d="M4 10H46M74 10H116" stroke-width="1"/>`+bloom(60,10,.6),
 laurel:()=>`<path d="M4 10H46M74 10H116" stroke-width="1"/>`+star(60,10,.6,1),
 hearts:()=>`<path d="M4 10H46M74 10H116" stroke-width="1"/>`+heart(60,10,1,0),
 stars:()=>`<path d="M4 10H46M74 10H116" stroke-width="1"/>`+star(60,10,.7,1),
 confetti:()=>dot(40,10,2)+dot(52,10,2.6)+dot(60,10,3)+dot(68,10,2.6)+dot(80,10,2),
 utensils:()=>`<path d="M4 10H46M74 10H116" stroke-width="1"/>`+bloom(60,10,.55),
 cap:()=>`<path d="M4 10H46M74 10H116" stroke-width="1"/>`+star(60,10,.6,1),
 geo:()=>`<path d="M4 10H48M72 10H116" stroke-width="1"/><path d="M60 3l7 7-7 7-7-7z" fill="currentColor"/>`,
 deco:()=>`<path d="M4 10H48M72 10H116M14 14H48M72 14H106" stroke-width="1"/><path d="M60 3l7 7-7 7-7-7z" fill="currentColor"/>`,
 lines:()=>`<path d="M4 10H116" stroke-width="1"/>`
};
const CORNER={
 floral:()=>`<path d="M4 76C4 40 20 14 70 6" stroke-width="1"/>`+leaf(14,48,.6,30)+leaf(30,26,.6,60)+rose(52,12,.5)+leaf(10,66,.5,10),
 leaves:()=>`<path d="M4 76C4 40 20 14 70 6" stroke-width="1"/>`+leaf(8,60,.55,15)+leaf(14,42,.55,30)+leaf(24,28,.55,50)+leaf(40,16,.55,70)+leaf(58,9,.55,85),
 bloom:()=>`<path d="M4 76C4 40 20 14 70 6" stroke-width="1"/>`+bloom(16,40,.55)+leaf(34,20,.5,60)+leaf(8,62,.5,15),
 laurel:()=>`<path d="M4 76C4 40 20 14 70 6" stroke-width="1"/>`+leaf(8,58,.5,20)+leaf(15,40,.5,35)+leaf(27,25,.5,55)+leaf(45,13,.5,75),
 geo:()=>`<path d="M4 76V4H76M12 68V12H68" stroke-width="1"/><path d="M4 4l10 10" stroke-width="1"/>`,
 deco:()=>`<path d="M4 76V4H76M12 68V12H68M4 4l14 14" stroke-width="1"/><path d="M22 22l6 6-6 6-6-6z" fill="currentColor"/>`
};
function ring(key){const n=22,R=138;let s="";const k=key==="laurel"||key==="leaves"||key==="floral"?key:"leaves";
 for(let i=0;i<n;i++){const a=i/n*Math.PI*2;if(Math.abs(Math.sin(a/2))<.12)continue;const x=150+Math.sin(a)*R,y=150-Math.cos(a)*R;const deg=a*180/Math.PI+(i%2?40:-40);
   s+=(k==="floral"&&i%5===0)?rose(x,y,.55):leaf(x,y,.62,deg);}
 return S("0 0 300 300",`<circle cx="150" cy="150" r="${R}" stroke-width=".8" opacity=".6"/><circle cx="150" cy="150" r="${R-12}" stroke-width=".5" opacity=".5"/>`+s+(k==="floral"?rose(150,12,.9):star(150,12,.8,1)),"ring");}
const REAL=["floral","bloom","leaves"],FL=(k,p)=>p&&window.SL_FLORA&&REAL.includes(k);
window.SL_ORN={top:(k,p)=>FL(k,p)?SL_FLORA.top(k,p):S("0 0 300 110",(T[k]||T.floral)(),"otop"),div:(k,p)=>FL(k,p)?SL_FLORA.div(k,p):S("0 0 120 20",(DIV[k]||DIV.floral)(),"odiv"),
  corner:(k,p)=>FL(k,p)?SL_FLORA.corner(k,p):S("0 0 80 80",(CORNER[k]||CORNER.leaves)()),ring:(k,p)=>FL(k,p)?SL_FLORA.ring(k,p):ring(k)};
})();
