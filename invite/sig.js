/* ServiceLink Signature Collection: Botanical Luxe, Champagne Romance, Royal Affair, Modern Heirloom.
   Original artwork drawn in SVG (satin, gold line botanicals, baroque frames, wax seals, embossed monograms). */
(function(){
let N=0;const uid=()=>"g"+(++N)+Math.random().toString(36).slice(2,5);
const R=n=>Math.round(n*10)/10;
function hx(h){const n=parseInt(h.slice(1),16);return[n>>16&255,n>>8&255,n&255];}
function mix(a,b,t){const A=hx(a),B=hx(b);return "#"+A.map((v,i)=>Math.round(v*(1-t)+B[i]*t).toString(16).padStart(2,"0")).join("");}
const goldG=(id,c)=>`<linearGradient id="${id}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${mix(c[0],"#000000",.18)}"/><stop offset=".35" stop-color="${c[1]}"/><stop offset=".55" stop-color="${c[0]}"/><stop offset=".8" stop-color="${c[1]}"/><stop offset="1" stop-color="${mix(c[0],"#000000",.25)}"/></linearGradient>`;
const svg=(vb,body,cls,extra)=>`<svg class="${cls||""}" viewBox="${vb}" aria-hidden="true" ${extra||""}>${body}</svg>`;
const FP=()=>window.SL_FLORA&&window.SL_FLORA.parts;
const qpt=(a,c,b,t)=>[(1-t)*(1-t)*a[0]+2*(1-t)*t*c[0]+t*t*b[0],(1-t)*(1-t)*a[1]+2*(1-t)*t*c[1]+t*t*b[1]];
const qang=(a,c,b,t)=>Math.atan2(2*(1-t)*(c[1]-a[1])+2*t*(b[1]-c[1]),2*(1-t)*(c[0]-a[0])+2*t*(b[0]-c[0]))*180/Math.PI;

/* ---------- gold line botanicals ---------- */
function gleaf(id,x,y,s,r,fill){return `<g transform="translate(${R(x)} ${R(y)}) rotate(${R(r)}) scale(${R(s)})"><path d="M0 0C4 -5 11 -7 20 -5C13 0 6 3 0 0Z" fill="url(#${id}g)" fill-opacity="${fill==null?.22:fill}" stroke="url(#${id}g)" stroke-width="${R(.9/s)}"/><path d="M1 -.6Q10 -3.4 18 -5" fill="none" stroke="url(#${id}g)" stroke-width="${R(.5/s)}"/></g>`;}
function gbranch(id,a,c,b,n,s,w,fill){let g=`<path d="M${a[0]} ${a[1]}Q${c[0]} ${c[1]} ${b[0]} ${b[1]}" fill="none" stroke="url(#${id}g)" stroke-width="${w}" stroke-linecap="round"/>`;
  for(let i=1;i<=n;i++){const t=i/(n+1),[x,y]=qpt(a,c,b,t),an=qang(a,c,b,t),side=i%2?1:-1;g+=gleaf(id,x,y,s*(1-t*.45),an+side*48+(side<0?180:0)*0,fill);}
  const an=qang(a,c,b,1);g+=gleaf(id,b[0],b[1],s*.55,an,fill);return g;}
function gflower(id,x,y,s,r){let g="";for(let i=0;i<5;i++)g+=`<path d="M0 0C-6 -5 -6 -15 0 -19 6 -15 6 -5 0 0Z" transform="rotate(${i*72})" fill="url(#${id}g)" fill-opacity=".12" stroke="url(#${id}g)" stroke-width=".8"/>`;
  for(let i=0;i<8;i++)g+=`<circle cx="${R(Math.cos(i*.785)*4)}" cy="${R(Math.sin(i*.785)*4)}" r=".9" fill="url(#${id}g)"/>`;return `<g transform="translate(${R(x)} ${R(y)}) rotate(${r||0}) scale(${s})">${g}<circle r="1.6" fill="url(#${id}g)"/></g>`;}
const berries=(id,x,y,s)=>[[0,0],[4,-3],[-3,-5],[2,-8],[6,-9]].map(([a,b])=>`<circle cx="${R(x+a*s)}" cy="${R(y+b*s)}" r="${R(1.3*s)}" fill="url(#${id}g)"/>`).join("");

/* ---------- wax seal ---------- */
function seal(color,initials,size){const id=uid(),c=color,pts=[];for(let i=0;i<28;i++){const a=i/28*Math.PI*2,r=46+(i%2?3.2:0)+Math.sin(i*1.7)*1.6;pts.push([50+Math.cos(a)*r,50+Math.sin(a)*r]);}
  return svg("0 0 100 100",`<defs><radialGradient id="${id}r" cx="38%" cy="32%" r="75%"><stop offset="0" stop-color="${mix(c,"#ffffff",.32)}"/><stop offset=".55" stop-color="${c}"/><stop offset="1" stop-color="${mix(c,"#000000",.45)}"/></radialGradient>
    <filter id="${id}s" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="3" stdDeviation="3" flood-opacity=".35"/></filter></defs>
    <path d="M${pts.map(p=>R(p[0])+" "+R(p[1])).join("L")}Z" fill="url(#${id}r)" filter="url(#${id}s)"/>
    <circle cx="50" cy="50" r="33" fill="none" stroke="${mix(c,"#000000",.35)}" stroke-width="2.2" opacity=".55"/><circle cx="50" cy="50" r="33" fill="none" stroke="${mix(c,"#ffffff",.35)}" stroke-width=".8" opacity=".6" transform="translate(-.8 -.8)"/>
    <text x="50" y="58" text-anchor="middle" font-family="Pinyon Script,Great Vibes,cursive" font-size="26" fill="${mix(c,"#000000",.4)}">${initials}</text>
    <text x="49.2" y="57.2" text-anchor="middle" font-family="Pinyon Script,Great Vibes,cursive" font-size="26" fill="${mix(c,"#ffffff",.38)}" opacity=".75">${initials}</text>`,"sigseal-art",`width="${size||86}" height="${size||86}"`);}

/* ---------- satin ribbon ---------- */
function ribbon(c1,c2,pts,w){const id=uid();const P=[];
  const bez=(p0,p1,p2,p3,t)=>[0,1].map(k=>(1-t)**3*p0[k]+3*(1-t)**2*t*p1[k]+3*(1-t)*t*t*p2[k]+t**3*p3[k]);
  for(let s=0;s<pts.length-3;s+=3)for(let i=0;i<=24;i++)P.push(bez(pts[s],pts[s+1],pts[s+2],pts[s+3],i/24));
  const L=[],Rr=[];let segs=[],cur=[];
  for(let i=0;i<P.length;i++){const a=P[Math.max(0,i-1)],b=P[Math.min(P.length-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l;
    const tw=Math.cos(i/P.length*Math.PI*3.2),ww=w*(.18+.82*Math.abs(tw));L.push([P[i][0]+nx*ww,P[i][1]+ny*ww]);Rr.push([P[i][0]-nx*ww,P[i][1]-ny*ww]);
    cur.push(i);if(i>0&&Math.sign(tw)!==Math.sign(Math.cos((i-1)/P.length*Math.PI*3.2))){segs.push(cur);cur=[i];}}
  segs.push(cur);
  let g=`<defs><linearGradient id="${id}a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${mix(c1,"#000000",.25)}"/><stop offset=".4" stop-color="${mix(c1,"#ffffff",.22)}"/><stop offset=".55" stop-color="${c1}"/><stop offset="1" stop-color="${mix(c1,"#000000",.3)}"/></linearGradient>
    <linearGradient id="${id}b" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${mix(c2,"#000000",.35)}"/><stop offset=".5" stop-color="${mix(c2,"#000000",.1)}"/><stop offset="1" stop-color="${mix(c2,"#000000",.4)}"/></linearGradient>
    <filter id="${id}s"><feDropShadow dx="1" dy="3" stdDeviation="3" flood-opacity=".22"/></filter></defs><g filter="url(#${id}s)">`;
  segs.forEach((sg,k)=>{const a=sg.map(i=>L[i]),b=sg.map(i=>Rr[i]).reverse();g+=`<path d="M${a.concat(b).map(p=>R(p[0])+" "+R(p[1])).join("L")}Z" fill="url(#${id}${k%2?"b":"a"})"/>`;
    if(!(k%2))g+=`<path d="M${sg.map(i=>R((P[i][0]*2+L[i][0])/3)+" "+R((P[i][1]*2+L[i][1])/3)).join("L")}" fill="none" stroke="#fff" stroke-opacity=".38" stroke-width="1.4" stroke-linecap="round"/>`;});
  return g+"</g>";}

/* ---------- flat twisting satin ribbon ---------- */
const mixc=mix;
function satinRibbon(pts,w,col,tilt,opt){opt=opt||{};const P=[];
  const bez=(p0,p1,p2,p3,t)=>[0,1].map(k=>(1-t)**3*p0[k]+3*(1-t)**2*t*p1[k]+3*(1-t)*t*t*p2[k]+t**3*p3[k]);
  const segs=(pts.length-1)/3,N=70;
  for(let s=0;s<segs;s++)for(let i=(s?1:0);i<=N;i++)P.push(bez(pts[s*3],pts[s*3+1],pts[s*3+2],pts[s*3+3],i/N));
  const n=P.length,L=[],Rt=[],sh=[];
  for(let i=0;i<n;i++){const a=P[Math.max(0,i-1)],b=P[Math.min(n-1,i+1)];let dx=b[0]-a[0],dy=b[1]-a[1];const l=Math.hypot(dx,dy)||1;const nx=-dy/l,ny=dx/l;
    const th=tilt(i/(n-1));const c=Math.cos(th),half=w/2*Math.max(.06,Math.abs(c));
    // slight sideways offset when twisting gives the 3D feel
    const off=w*.18*Math.sin(th);
    L.push([P[i][0]+nx*(half+off),P[i][1]+ny*(half+off)]);Rt.push([P[i][0]-nx*(half-off),P[i][1]-ny*(half-off)]);
    const front=c>=0;const light=Math.max(0,Math.min(1,.5+.5*Math.sin(th+.6)));sh.push({front,light,c});}
  const base=col,dark=mixc(col,"#000000",.5),back=mixc(col,"#000000",.28),hi=mixc(col,"#ffffff",.55);
  let g="";
  for(let i=0;i<n-1;i++){const s=sh[i];let f=s.front?mixc(mixc(dark,base,.35+.65*s.light),hi,Math.pow(s.light,6)*.7):mixc(back,dark,1-s.light*.6);
    g+=`<path d="M${R(L[i][0])} ${R(L[i][1])}L${R(L[i+1][0])} ${R(L[i+1][1])}L${R(Rt[i+1][0])} ${R(Rt[i+1][1])}L${R(Rt[i][0])} ${R(Rt[i][1])}Z" fill="${f}" stroke="${f}" stroke-width=".6"/>`;}
  // soft satin sheen line along the front faces
  let line="";for(let i=0;i<n;i++){if(sh[i].front&&sh[i].light>.55){const m=[(L[i][0]*.62+Rt[i][0]*.38),(L[i][1]*.62+Rt[i][1]*.38)];line+=(line&&sh[i-1]&&sh[i-1].front&&sh[i-1].light>.55?"L":"M")+R(m[0])+" "+R(m[1]);}}
  // edges
  const edge=`<path d="M${L.map(p=>R(p[0])+" "+R(p[1])).join("L")}" fill="none" stroke="${dark}" stroke-opacity=".35" stroke-width=".7"/><path d="M${Rt.map(p=>R(p[0])+" "+R(p[1])).join("L")}" fill="none" stroke="${dark}" stroke-opacity=".35" stroke-width=".7"/>`;
  // V-cut tails at both ends, so the ribbon finishes neatly instead of stopping flat
  const vcut=(i,j)=>{const dx=P[i][0]-P[j][0],dy=P[i][1]-P[j][1],l=Math.hypot(dx,dy)||1,ex=dx/l*w*.55,ey=dy/l*w*.55;const s0=sh[i];
    const f=s0.front?mixc(dark,base,.35+.65*s0.light):mixc(back,dark,1-s0.light*.6);
    return `<path d="M${R(L[i][0])} ${R(L[i][1])}L${R(L[i][0]+ex)} ${R(L[i][1]+ey)}L${R(P[i][0]+ex*.15)} ${R(P[i][1]+ey*.15)}L${R(Rt[i][0]+ex)} ${R(Rt[i][1]+ey)}L${R(Rt[i][0])} ${R(Rt[i][1])}Z" fill="${f}" stroke="${f}" stroke-width=".6" stroke-linejoin="round"/>`;};
  if(opt.cut!==false)g=vcut(0,3)+g+vcut(n-1,n-4);
  return {body:g,sheen:line,edge,end:[P[n-1],L[n-1],Rt[n-1]]};}

/* ---------- baroque scroll ---------- */
function scroll(id){const S=`stroke="url(#${id}g)" fill="none" stroke-linecap="round"`;
  return `<path d="M4 118C4 60 20 22 60 10 82 4 104 6 118 4" ${S} stroke-width="2.4"/><path d="M12 118C12 70 26 34 62 20" ${S} stroke-width="1"/>
  <path d="M60 10C44 22 40 40 52 48 62 54 72 44 66 36 61 30 53 34 56 40" ${S} stroke-width="1.8"/>
  <path d="M10 64C22 52 40 54 44 66 47 76 38 82 31 77 26 73 29 66 35 68" ${S} stroke-width="1.8"/>
  <path d="M30 32C26 20 34 10 44 12M24 40C14 36 8 26 12 16" ${S} stroke-width="1.2"/>
  ${[[22,24,-40],[40,22,10],[16,44,-80],[74,14,20],[14,86,-95]].map(([x,y,r])=>`<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0 0C3 -6 10 -8 16 -6 10 -2 5 2 0 0Z" fill="url(#${id}g)" opacity=".85"/></g>`).join("")}
  <circle cx="30" cy="30" r="5" fill="url(#${id}j)" stroke="url(#${id}g)" stroke-width="1.2"/><circle cx="92" cy="8" r="2.6" fill="url(#${id}e)"/><circle cx="8" cy="92" r="2.6" fill="url(#${id}e)"/>
  ${[[52,48],[31,77]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.8" fill="url(#${id}g)"/>`).join("")}`;}
const jewels=id=>`<radialGradient id="${id}j" cx="35%" cy="30%" r="70%"><stop offset="0" stop-color="#F0A0AC"/><stop offset=".5" stop-color="#8E1B2C"/><stop offset="1" stop-color="#4A0812"/></radialGradient>
  <radialGradient id="${id}e" cx="35%" cy="30%" r="70%"><stop offset="0" stop-color="#9FE3BF"/><stop offset=".5" stop-color="#1F7A4F"/><stop offset="1" stop-color="#0B3B25"/></radialGradient>`;

/* ---------- backgrounds ---------- */
function bgSatin(c){const id=uid(),lt=mix(c.bg,"#ffffff",.75),dk=mix(c.bg,"#5a3b2e",.32);let g="";
  const folds=[[-60,120,180,40,260,300,520,180],[-80,360,120,260,300,520,520,420],[-40,620,160,520,320,760,520,660],[-90,880,100,780,280,980,520,900]];
  folds.forEach((f,i)=>{g+=`<path d="M${f[0]} ${f[1]}C${f[2]} ${f[3]} ${f[4]} ${f[5]} ${f[6]} ${f[7]}L${f[6]} ${f[7]+150}C${f[4]} ${f[5]+150} ${f[2]} ${f[3]+150} ${f[0]} ${f[1]+150}Z" fill="url(#${id}f)" opacity="${.95-i*.06}"/>`;});
  return svg("0 0 400 900",`<defs><linearGradient id="${id}f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${dk}" stop-opacity="0"/><stop offset=".35" stop-color="${dk}" stop-opacity=".55"/><stop offset=".5" stop-color="${lt}"/><stop offset=".62" stop-color="${lt}" stop-opacity=".7"/><stop offset=".85" stop-color="${dk}" stop-opacity=".45"/><stop offset="1" stop-color="${dk}" stop-opacity="0"/></linearGradient><filter id="${id}b"><feGaussianBlur stdDeviation="9"/></filter></defs><g filter="url(#${id}b)">${g}</g>`,"","preserveAspectRatio=\"xMidYMid slice\"");}
function bgSilk(c){const id=uid(),bg=c.bg,lt=mix(bg,"#ffffff",.7),dk=mix(bg,"#4a2a22",.28),dd=mix(bg,"#3a1e18",.42);
  // diagonal satin drapes: alternating soft highlight / shadow bands with curvy edges
  let g="";const bands=[[-.15,lt,.95,90],[.05,dk,.55,60],[.2,lt,.8,70],[.36,dd,.45,50],[.5,lt,.9,80],[.66,dk,.5,60],[.8,lt,.75,70],[.95,dd,.4,60]];
  bands.forEach(([p,col,op,wd],k)=>{const y=p*1000;g+=`<path d="M-200 ${y+300} C 0 ${y+180}, 150 ${y+260}, 260 ${y+120} S 520 ${y-40}, 640 ${y-150}" stroke="${col}" stroke-opacity="${op}" stroke-width="${wd}" fill="none" stroke-linecap="round"/>`;});
  return `<svg viewBox="0 0 400 900" preserveAspectRatio="xMidYMid slice"><defs>
   <filter id="${id}b" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="16"/></filter>
   <filter id="${id}n" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9 .02" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 .3  0 0 0 0 .2  0 0 0 0 .18  0 0 0 .09 0"/></filter>
   <filter id="${id}m" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".02 .9" numOctaves="2" seed="7"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .06 0"/></filter></defs>
   <rect width="400" height="900" fill="${bg}"/><g filter="url(#${id}b)">${g}</g><rect width="400" height="900" filter="url(#${id}n)"/><rect width="400" height="900" filter="url(#${id}m)"/></svg>`;}
function bgLight(c){const id=uid();let g="";
  [[40,-40,170,-40,30,900,-120,900],[230,-40,300,-40,200,900,110,900]].forEach(p=>{g+=`<path d="M${p[0]} ${p[1]}L${p[2]} ${p[3]}L${p[4]} ${p[5]}L${p[6]} ${p[7]}Z" fill="#fff" opacity=".55"/>`;});
  let lv="";for(let i=0;i<9;i++)lv+=`<path d="M0 0C14 -10 34 -12 52 -6C36 4 16 8 0 0Z" transform="translate(${30+i*9} ${60+i*16}) rotate(${-30+i*14})" fill="#4a4036"/>`;
  return svg("0 0 400 900",`<defs><filter id="${id}b"><feGaussianBlur stdDeviation="22"/></filter><filter id="${id}l"><feGaussianBlur stdDeviation="9"/></filter></defs><g filter="url(#${id}b)">${g}</g><g filter="url(#${id}l)" opacity=".07"><path d="M20 40Q60 200 110 260" stroke="#4a4036" stroke-width="5" fill="none"/>${lv}</g>`,"","preserveAspectRatio=\"xMidYMid slice\"");}
function bgLeaves(c){const id=uid(),lc=mix(c.bg,"#ffffff",.16);let g="";
  [[[-10,880],[60,560],[30,240]],[[410,40],[330,330],[380,640]],[[-20,300],[90,180],[150,-10]],[[420,900],[300,780],[250,600]]].forEach(([a,cc,b],k)=>{
    g+=`<path d="M${a[0]} ${a[1]}Q${cc[0]} ${cc[1]} ${b[0]} ${b[1]}" stroke="${lc}" stroke-width="2" fill="none"/>`;
    for(let i=1;i<=9;i++){const t=i/10,[x,y]=qpt(a,cc,b,t),an=qang(a,cc,b,t),sd=i%2?1:-1;g+=`<path d="M0 0C10 -14 30 -18 52 -12C34 2 16 8 0 0Z" transform="translate(${R(x)} ${R(y)}) rotate(${R(an+sd*50)}) scale(${R(1.1-t*.4)})" fill="${lc}" fill-opacity=".5" stroke="${lc}" stroke-width="1"/>`;}});
  return svg("0 0 400 900",`<defs><radialGradient id="${id}v" cx="50%" cy="40%" r="75%"><stop offset="0" stop-color="${mix(c.bg,"#ffffff",.07)}"/><stop offset="1" stop-color="${mix(c.bg,"#000000",.35)}"/></radialGradient></defs><rect width="400" height="900" fill="url(#${id}v)"/><g opacity=".35">${g}</g>`,"","preserveAspectRatio=\"xMidYMid slice\"");}
function bgDamask(c){const id=uid(),gc=c.accent;let m=`<path d="M30 6C22 16 22 26 30 30 38 26 38 16 30 6ZM30 30C20 34 12 44 18 52 24 46 28 40 30 30ZM30 30C40 34 48 44 42 52 36 46 32 40 30 30ZM30 30V56" stroke="${gc}" stroke-width=".8" fill="none"/>`;
  return svg("0 0 400 900",`<defs><pattern id="${id}p" width="60" height="64" patternUnits="userSpaceOnUse">${m}<g transform="translate(30 32)">${m.replace(/M30/g,"M0").replace(/C2|C3|C1|C4/g,x=>x)}</g></pattern><radialGradient id="${id}v" cx="50%" cy="35%" r="80%"><stop offset="0" stop-color="${mix(c.bg,"#ffffff",.08)}"/><stop offset="1" stop-color="${mix(c.bg,"#000000",.45)}"/></radialGradient></defs><rect width="400" height="900" fill="url(#${id}v)"/><rect width="400" height="900" fill="url(#${id}p)" opacity=".09"/>`,"","preserveAspectRatio=\"xMidYMid slice\"");}

function bgRegal(c){return svg("0 0 400 900",`<rect width="400" height="900" fill="${c.bg}"/>`,"","preserveAspectRatio=\"none\"");}
function bgPetal(c){const id=uid();return svg("0 0 400 900",`<defs><radialGradient id="${id}v" cx="50%" cy="35%" r="80%"><stop offset="0" stop-color="${mix(c.bg,"#ffffff",.35)}"/><stop offset="1" stop-color="${c.bg2}"/></radialGradient></defs><rect width="400" height="900" fill="url(#${id}v)"/>`,"","preserveAspectRatio=\"xMidYMid slice\"");}
/* ---------- pieces per design ---------- */
const GOLDC=c=>[c.accent,c.accent2];
const ART={
 botanical:{
  top:()=>"",
  corner:(d)=>{const id=uid();return svg("0 0 120 320",`<defs>${goldG(id,GOLDC(d.c))}</defs>${gbranch(id,[104,318],[118,170],[60,6],11,1.25,1.1)}${gbranch(id,[110,250],[80,200],[66,150],5,1,.8)}${gflower(id,64,22,1.1,10)}${gflower(id,82,150,.85,40)}${berries(id,96,92,1.4)}${berries(id,58,210,1.2)}`);},
  div:(d)=>{const id=uid();return svg("0 0 160 22",`<defs>${goldG(id,GOLDC(d.c))}</defs><path d="M6 11H62M98 11H154" stroke="url(#${id}g)" stroke-width=".8"/>${gleaf(id,80,11,.8,-160,.4)}${gleaf(id,80,11,.8,-20,.4)}<circle cx="80" cy="11" r="2" fill="url(#${id}g)"/>`,"odiv sig");},
  seal:(d,i)=>seal(mix(d.c.accent,"#000000",.08),i)},
 satin:{
  top:(d)=>{const id=uid();return svg("0 0 200 40",`<defs>${goldG(id,GOLDC(d.c))}</defs><path d="M20 20C50 20 70 8 100 8 130 8 150 20 180 20" stroke="url(#${id}g)" fill="none" stroke-width=".9"/><path d="M100 2L104 8 100 14 96 8Z" fill="url(#${id}g)"/>${gleaf(id,88,10,.6,190,.5)}${gleaf(id,112,10,.6,-10,.5)}`,"otop sig");},
  corner:(d)=>{const id=uid(),tw=(k,ph)=>t=>Math.sin(t*Math.PI*k+ph)*1.25;
    if(d.ribbon&&!d.custom){const tl=(a,ph)=>t=>a*Math.sin(t*Math.PI*2+ph)+(t>.78?(t-.78)/.22*1.45:0);
      const A=satinRibbon([[44,206],[52,170],[70,124],[110,88],[152,50],[214,24],[270,20],[316,20],[346,32],[366,48]],38,d.ribbon,tl(.45,.2));
      const B=satinRibbon([[50,150],[66,118],[104,80],[176,50]],17,d.ribbon2,t=>.5*Math.sin(t*Math.PI*1.5+1.2));
      const sh=x=>`<path d="${x.sheen}" fill="none" stroke="#fff" stroke-opacity=".65" stroke-width="2" stroke-linecap="round" filter="url(#${id}b)"/>`;
      return svg("0 0 330 196",`<defs><filter id="${id}s" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="1.5" dy="5" stdDeviation="4" flood-color="#5a3a2a" flood-opacity=".28"/></filter><filter id="${id}b"><feGaussianBlur stdDeviation=".8"/></filter></defs><g filter="url(#${id}s)">${B.body}${B.edge}${sh(B)}</g><g filter="url(#${id}s)">${A.body}${A.edge}${sh(A)}</g>`,"","overflow=\"visible\"");}
    const A=satinRibbon([[-30,150],[30,110],[70,60],[120,46],[170,32],[214,56],[204,92],[194,128],[146,122],[150,84],[154,48],[210,26],[260,28],[300,30],[330,48],[350,58]],24,(!d.custom&&d.ribbon)||d.c.accent,tw(2.2,.4));
    const B=satinRibbon([[-30,60],[20,62],[46,96],[60,128],[72,156],[110,170],[150,160]],16,(!d.custom&&d.ribbon2)||mix(d.c.accent2,"#ffffff",.25),tw(1.4,1.8));
    const sh=x=>`<path d="${x.sheen}" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="1.6" stroke-linecap="round" filter="url(#${id}b)"/>`;
    return svg("0 0 320 190",`<defs><filter id="${id}s" x="-20%" y="-20%" width="140%" height="160%"><feDropShadow dx="2" dy="6" stdDeviation="5" flood-color="#3a1418" flood-opacity=".3"/></filter><filter id="${id}b"><feGaussianBlur stdDeviation=".9"/></filter></defs><g filter="url(#${id}s)">${B.body}${B.edge}${sh(B)}</g><g filter="url(#${id}s)">${A.body}${A.edge}${sh(A)}</g>`);},
  flowers:(d)=>{const P=FP();if(!P)return "";const id=P.uid(),pal=P.palette(d.fl.p,d.fl.g),gid=uid();let g="";
    g+=P.leaf(id,40,110,1,250)+P.leaf(id,110,40,1,-20)+P.euca(id,30,150,.9,20,6)+P.leaf(id,140,92,.9,30);
    g+=P.rose(id,86,88,1.35,0,false)+P.rose(id,128,120,.95,40,true)+P.rose(id,52,128,.85,70,false)+P.bud(id,140,56,1,40)+P.breath(28,90,1.2)+P.breath(150,150,1);
    return `<svg viewBox="0 0 180 180" aria-hidden="true"><defs>${goldG(gid,GOLDC(d.c))}</defs>${P.defs(id,pal)}${gbranch(gid,[170,176],[120,150],[150,20],6,.8,.7)}${g}</svg>`;},
  div:(d)=>{const id=uid();return svg("0 0 160 20",`<defs>${goldG(id,GOLDC(d.c))}</defs><path d="M10 10H68M92 10H150" stroke="url(#${id}g)" stroke-width=".8"/><path d="M80 4L84 10 80 16 76 10Z" fill="url(#${id}g)"/><circle cx="70" cy="10" r="1.3" fill="url(#${id}g)"/><circle cx="90" cy="10" r="1.3" fill="url(#${id}g)"/>`,"odiv sig");},
  seal:(d,i)=>seal(d.c.accent,i,78)},
 royal:{
  top:(d)=>{const id=uid();const half=`<path d="M100 54C86 54 74 44 60 44 44 44 36 56 24 56M100 54C90 38 74 30 58 34M60 44C56 34 62 26 70 28 76 30 74 38 68 37" stroke="url(#${id}g)" fill="none" stroke-width="1.6" stroke-linecap="round"/>${[[40,48,200],[78,40,170],[30,54,190]].map(([x,y,r])=>`<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0 0C3 -6 10 -8 16 -6 10 -2 5 2 0 0Z" fill="url(#${id}g)"/></g>`).join("")}`;
    return svg("0 0 200 70",`<defs>${goldG(id,GOLDC(d.c))}${jewels(id)}</defs>${half}<g transform="translate(200 0) scale(-1 1)">${half}</g><path d="M100 10C108 22 108 34 100 44 92 34 92 22 100 10Z" fill="url(#${id}g)" opacity=".9"/><circle cx="100" cy="54" r="6" fill="url(#${id}j)" stroke="url(#${id}g)" stroke-width="1.4"/><circle cx="84" cy="58" r="2.2" fill="url(#${id}e)"/><circle cx="116" cy="58" r="2.2" fill="url(#${id}e)"/>`,"otop sig");},
  corner:(d)=>{const id=uid();return svg("0 0 120 120",`<defs>${goldG(id,GOLDC(d.c))}${jewels(id)}</defs>${scroll(id)}`);},
  div:(d)=>{const id=uid();return svg("0 0 160 22",`<defs>${goldG(id,GOLDC(d.c))}${jewels(id)}</defs><path d="M8 11H64M96 11H152" stroke="url(#${id}g)" stroke-width="1"/><path d="M64 11C70 4 76 4 80 11 84 4 90 4 96 11 90 18 84 18 80 11 76 18 70 18 64 11Z" fill="none" stroke="url(#${id}g)" stroke-width="1"/><circle cx="80" cy="11" r="3" fill="url(#${id}j)"/>`,"odiv sig");},
  seal:(d,i)=>seal(d.custom?mix(d.c.accent,"#000000",.42):"#7E1A2A",i,90)},
 regal:{
  top:()=>"",corner:()=>"",
  div:(d)=>{const id=uid();return svg("0 0 200 18",`<defs>${goldG(id,[d.c.accent2,mix(d.c.accent2,"#ffffff",.35)])}</defs><path d="M10 9H84M116 9H190" stroke="url(#${id}g)" stroke-width=".9"/><path d="M100 1C103 5 103 8 100 12 97 8 97 5 100 1ZM100 12C95 9 90 10 88 13 93 12 97 13 100 12ZM100 12C105 9 110 10 112 13 107 12 103 13 100 12Z" fill="url(#${id}g)"/><circle cx="100" cy="15" r="1.6" fill="url(#${id}g)"/>`,"odiv sig");},
  seal:(d,i)=>d.art==="mauve"?seal(d.custom?mix(d.c.paper,"#000000",.15):"#7B3F3C",i,96):""},
 petal:{
  top:()=>"",
  corner:(d)=>`<img class="pt pt-tl" src="/invite/art/${d.art}_tl.webp?v=${d.art==="lily"?10:6}" alt=""><img class="pt pt-br" src="/invite/art/${d.art}_br.webp?v=${d.art==="lily"?10:6}" alt="">`,
  div:(d)=>{const id=uid();return svg("0 0 160 16",`<defs>${goldG(id,[d.c.accent2,mix(d.c.accent2,"#ffffff",.35)])}</defs><path d="M14 8H70M90 8H146" stroke="url(#${id}g)" stroke-width=".8"/><path d="M80 1.5L82 6 86.5 8 82 10 80 14.5 78 10 73.5 8 78 6Z" fill="url(#${id}g)"/>`,"odiv sig");},
  seal:()=>""},
 heirloom:{
  top:()=>"",
  corner:(d)=>{const P=FP();if(!P)return "";const id=P.uid(),pal=P.palette("#FBF9F4","#B9B2A3"),gid=uid();let g="";
    g+=P.euca(id,30,150,.9,10,7)+P.euca(id,50,160,.8,-20,6)+P.leaf(id,40,120,.9,250)+P.peony(id,44,112,1.05,0,true)+P.breath(70,70,1.3)+P.breath(20,60,1.1)+P.breath(80,40,1);
    return `<svg viewBox="0 0 120 170" aria-hidden="true"><defs>${goldG(gid,GOLDC(d.c))}</defs>${P.defs(id,pal)}${gbranch(gid,[10,168],[30,90],[90,10],8,.8,.7,.1)}${g}</svg>`;},
  div:(d)=>{const id=uid();return svg("0 0 160 14",`<defs>${goldG(id,GOLDC(d.c))}</defs><path d="M40 7H74M86 7H120" stroke="url(#${id}g)" stroke-width=".7"/><circle cx="80" cy="7" r="1.6" fill="url(#${id}g)"/>`,"odiv sig");},
  seal:(d,i)=>seal(d.custom?mix(d.c.accent,"#ffffff",.55):"#E9E3D8",i,74)}
};
const BG={regal:bgRegal,petal:bgPetal,botanical:bgLeaves,satin:bgSilk,royal:bgDamask,heirloom:bgLight};

/* hook into the shared ornament API */
const O=window.SL_ORN;let CURD=null;
["top","div","corner","ring"].forEach(f=>{const old=O[f];O[f]=(k,p)=>{const a=ART[String(k||"").replace(/^sig-/,"")];if(a&&CURD&&/^sig-/.test(k))return f==="ring"?"":(a[f]?a[f](CURD):"");return old(k,p);};});

function apply(d){CURD=d.sig?d:null;document.body.dataset.pt=d.art||"";let el=document.getElementById("sigbg");
  if(!d.sig){if(el)el.remove();return;}
  if(!el){el=document.createElement("div");el.id="sigbg";el.setAttribute("aria-hidden","true");document.body.prepend(el);}
  el.innerHTML=(d.ribbon&&!d.custom?bgPetal:BG[d.sig])(d.c);}
function extras(d,ev,initials){if(!d||!d.sig)return "";const a=ART[d.sig];
  const A=String(ev.a||"").trim()[0]||"",B=String(ev.b||"").trim()[0]||"";
  return `${d.sig==="heirloom"?`<div class="mono" aria-hidden="true"><span>${A}</span>${B?`<span>${B}</span>`:""}</div>`:""}`;}
function sealHtml(d,initials){if(!d||!d.sig)return "";return `<div class="sigseal">${ART[d.sig].seal(d,initials)}</div>`;}

const css=`
#sigbg{position:fixed;inset:0;z-index:-1;pointer-events:none}#sigbg svg{width:100%;height:100%;display:block}
body.sig{background-image:none}
.mono,.sigfl,.sigseal{display:none}
.sigseal{text-align:center;margin:22px auto 0}.sigseal svg{display:inline-block}
.sig .names .amp{text-transform:none;letter-spacing:0}
/* Botanical Luxe */
.L-botanical .card{border-radius:4px;padding:64px 40px 40px;box-shadow:0 40px 70px -30px rgba(0,0,0,.6)}
.L-botanical .card::before,.L-botanical .card::after{content:"";position:absolute;pointer-events:none;border:1px solid var(--ac)}
.L-botanical .card::before{inset:12px}.L-botanical .card::after{inset:17px;opacity:.45}
.L-botanical .hero .otop{position:absolute;top:-6px;left:-8px;width:262px;max-width:none;margin:0;z-index:1}
.L-botanical .oc.tr{display:block;top:150px;right:-2px;width:96px;height:256px;transform:none}
.L-botanical .oc.bl{display:none;bottom:-6px;left:-4px;width:86px;height:230px;transform:scaleX(-1) rotate(180deg)}
.L-botanical .names{font-size:58px;line-height:1.02}.L-botanical .names .amp{font-size:24px;margin:4px 0}
.L-botanical .panel{background:transparent;border-radius:2px}
.L-botanical .rsvp{border-radius:2px}.L-botanical .rsvp .sprig{display:none}
.L-botanical .sigseal{display:block}
.L-botanical .lockcard{padding-top:56px}.L-botanical .lockcard .otop{position:absolute;top:-4px;left:-6px;width:230px;max-width:none;margin:0}
/* Champagne Romance */
.L-satin .card{border-radius:210px 210px 18px 18px;padding:168px 28px 40px;background:color-mix(in srgb,var(--paper) 94%,transparent);box-shadow:0 40px 70px -34px rgba(90,40,40,.45)}
.L-satin .card::before,.L-satin .card::after{content:"";position:absolute;pointer-events:none;border:1.5px solid var(--ac);border-radius:198px 198px 10px 10px}
.L-satin .card::before{inset:12px}.L-satin .card::after{inset:19px;border-width:1px;border-color:var(--ac2);opacity:.45;border-radius:191px 191px 6px 6px}
.L-satin{overflow-x:hidden}.L-satin .card{overflow:visible}.L-satin .oc.tl{display:block;top:-4px;left:-36px;width:330px;height:196px;transform:none;z-index:2}
.L-satin .sigfl{display:none;position:absolute;right:-34px;bottom:-26px;width:200px;pointer-events:none;z-index:2}
.L-satin .hero .otop{width:150px;margin:0 auto 10px}
.L-satin .names{font-size:60px;line-height:1.05}.L-satin .names .amp{font-size:28px}
.L-satin .panel{background:color-mix(in srgb,var(--paper) 80%,var(--ac2) 6%);border-radius:14px}
.L-satin .rsvp .sprig{display:none}.L-satin .card{padding-bottom:44px}
.L-satin .sigseal{display:block;position:relative;z-index:3}
.L-satin .lockcard{padding-top:110px}
/* Royal Affair */
.L-royal .card{border-radius:6px;padding:104px 30px 52px;background:radial-gradient(ellipse at 50% 0,color-mix(in srgb,var(--paper) 80%,#2b6b52),var(--paper) 60%);box-shadow:0 40px 80px -30px rgba(0,0,0,.75)}
.L-royal .card::before,.L-royal .card::after{content:"";position:absolute;pointer-events:none}
.L-royal .card::before{inset:12px;border:2px solid transparent;border-image:linear-gradient(135deg,var(--ac),var(--ac2),var(--ac),var(--ac2),var(--ac)) 1}
.L-royal .card::after{inset:20px;border:1px solid var(--ac);opacity:.55}
.L-royal .oc{display:block;width:110px;height:110px;z-index:1}
.L-royal .oc.tl{top:10px;left:10px}.L-royal .oc.tr{top:10px;right:10px;transform:scaleX(-1)}.L-royal .oc.bl{bottom:10px;left:10px;transform:scaleY(-1)}.L-royal .oc.br{bottom:10px;right:10px;transform:scale(-1,-1)}
.L-royal .hero .otop{width:200px;margin:0 auto 14px}
.L-royal .names{font-size:38px;text-transform:uppercase;letter-spacing:.14em;line-height:1.2}.L-royal .names .amp{font-family:var(--fh);font-size:26px;text-transform:none}
.L-royal .eyebrow{letter-spacing:.36em}
.L-royal .panel,.L-royal .rsvp{border-radius:2px;border-color:var(--ac);background:color-mix(in srgb,var(--paper) 88%,#000)}
.L-royal .rsvp .sprig{display:none}
.L-royal .sigseal{display:block}.L-royal .btn-gold{color:#1d1406}
.L-royal .lockcard{padding-top:100px}
/* Royal Affair framed collection */
.L-regal .card{border-radius:0;box-shadow:0 30px 60px -30px rgba(0,0,0,.55);background-color:var(--paper);background-repeat:no-repeat,no-repeat,repeat-y;background-size:100% auto,100% auto,100% auto;background-position:top center,bottom center,top center;overflow:visible;min-height:auto;height:auto}
.L-regal .card::before,.L-regal .card::after,.L-regal .oc,.L-regal .sprig,.L-regal .hero .otop,.L-regal .sigseal{display:none}
.L-regal .names{font-size:36px;text-transform:uppercase;letter-spacing:.12em;line-height:1.2}.L-regal .names .amp{font-family:var(--fh);font-style:italic;text-transform:none;letter-spacing:0;font-size:26px;color:var(--ac2)}
.L-regal .eyebrow{letter-spacing:.3em}
.L-regal .panel,.L-regal .rsvp{border-radius:4px;border-color:color-mix(in srgb,var(--ac2) 70%,transparent);background:color-mix(in srgb,var(--paper) 92%,var(--ac2) 8%)}
.L-regal.dark .btn-gold{color:#1d1406}
body.L-regal[data-pt=midnight] .card{background-image:url(/invite/art/r_midnight_top.webp?v=3),url(/invite/art/r_midnight_bot.webp?v=3),url(/invite/art/r_midnight_mid.webp?v=3);padding:23.6% 12.5% 36.7%;aspect-ratio:1024/796}
body.L-regal[data-pt=midnight] .hero{padding-left:16.6%;padding-right:16.6%}
body.L-regal[data-pt=crimson] .card{background-image:url(/invite/art/r_crimson_top.webp?v=3),url(/invite/art/r_crimson_bot.webp?v=3),url(/invite/art/r_crimson_mid.webp?v=3);padding:28.8% 15.0% 36.1%;aspect-ratio:1024/976}
body.L-regal[data-pt=crimson] .hero{padding-left:6.3%;padding-right:6.3%}
body.L-regal[data-pt=palace] .card{background-image:url(/invite/art/r_palace_top.webp?v=3),url(/invite/art/r_palace_bot.webp?v=3),url(/invite/art/r_palace_mid.webp?v=3);padding:24.9% 18.4% 37.7%;aspect-ratio:1024/966}
body.L-regal[data-pt=palace] .hero{padding-left:11.5%;padding-right:11.5%}
body.L-regal[data-pt=powder] .card{background-image:url(/invite/art/r_powder_top.webp?v=3),url(/invite/art/r_powder_bot.webp?v=3),url(/invite/art/r_powder_mid.webp?v=3);padding:36.1% 16.2% 36.9%;aspect-ratio:1024/846}
body.L-regal[data-pt=powder] .hero{padding-left:0%;padding-right:0%}
body.L-regal[data-pt=silver] .card{background-image:url(/invite/art/r_silver_top.webp?v=3),url(/invite/art/r_silver_bot.webp?v=3),url(/invite/art/r_silver_mid.webp?v=3);padding:35.2% 18.0% 33.2%;aspect-ratio:1024/1006}
body.L-regal[data-pt=silver] .hero{padding-left:5.4%;padding-right:5.4%}
body.L-regal[data-pt=arch] .card{background-image:url(/invite/art/r_arch_top.webp?v=3),url(/invite/art/r_arch_bot.webp?v=3),url(/invite/art/r_arch_mid.webp?v=3);padding:19.5% 13.0% 38.0%;aspect-ratio:1024/706}
body.L-regal[data-pt=arch] .hero{padding-left:18.0%;padding-right:18.0%}
body.L-regal[data-pt=oval] .card{background-image:url(/invite/art/r_oval_top.webp?v=3),url(/invite/art/r_oval_bot.webp?v=3),url(/invite/art/r_oval_mid.webp?v=3);padding:21.0% 11.0% 36.0%;aspect-ratio:1024/1436}
body.L-regal[data-pt=oval] .hero{padding-left:14.0%;padding-right:14.0%}
body.L-regal[data-pt=marble] .card{background-image:url(/invite/art/r_marble_top.webp?v=3),url(/invite/art/r_marble_bot.webp?v=3),url(/invite/art/r_marble_mid.webp?v=3);padding:17.0% 12.0% 24.0%;aspect-ratio:1024/1156}
body.L-regal[data-pt=marble] .hero{padding-left:0%;padding-right:0%}
body.L-regal[data-pt=emerald] .card{background-image:url(/invite/art/r_emerald_top.svg?v=3),url(/invite/art/r_emerald_bot.svg?v=3),url(/invite/art/r_emerald_mid.svg?v=3);padding:30.0% 12.0% 40.0%;aspect-ratio:1024/1360}
body.L-regal[data-pt=emerald] .hero{padding-left:8.0%;padding-right:8.0%}
body.L-regal[data-pt=mauve] .card{background-image:url(/invite/art/r_mauve_top.svg?v=5),url(/invite/art/r_mauve_bot.svg?v=6),url(/invite/art/r_mauve_mid.svg?v=5);background-repeat:no-repeat;background-size:100% auto,100% auto,100% 100%;padding:22.0% 13.0% 30.0%;aspect-ratio:1024/920}
body.L-regal[data-pt=mauve] .hero{padding-left:6.0%;padding-right:6.0%}
body.L-regal[data-pt=romance] .card{background-image:url(/invite/art/r_romance_top.webp?v=3),url(/invite/art/r_romance_bot.webp?v=3),url(/invite/art/r_romance_mid.webp?v=3);padding:34% 13% 26%;aspect-ratio:1024/920}
body.L-regal[data-pt=romance] .hero{padding-left:0;padding-right:0}
body.L-regal[data-pt=arch] .names,body.L-regal[data-pt=oval] .names{font-size:40px;letter-spacing:.03em;font-weight:500}
body.L-regal[data-pt=arch] .eyebrow,body.L-regal[data-pt=oval] .eyebrow,body.L-regal[data-pt=marble] .eyebrow{color:var(--ac2)}
body.L-regal[data-pt=marble] .names,body.L-regal[data-pt=romance] .names,body.L-regal[data-pt=emerald] .names,body.L-regal[data-pt=mauve] .names{text-transform:none;letter-spacing:0;font-size:56px;line-height:1.05}
body.L-regal[data-pt=mauve] .sigseal{display:block;position:relative;margin:26px -40px 0;padding:18px 0;background:linear-gradient(180deg,transparent 41%,#B79A84 41%,#EAD6C4 47%,#C9AE98 53%,#9C7E6A 59%,transparent 59%)}
body.L-regal[data-pt=mauve] .sigseal svg{position:relative;filter:drop-shadow(0 6px 8px rgba(30,8,8,.45))}
body.L-regal[data-pt=pearl] .card{background-image:url(/invite/art/c_pearl_top.webp?v=2),url(/invite/art/c_pearl_bot.webp?v=2),url(/invite/art/c_pearl_mid.webp?v=2);padding:41% 9% 15%;aspect-ratio:941/567}
body.L-regal[data-pt=pearl] .hero{padding-left:0;padding-right:0}
body.L-regal[data-pt=jewel] .card{background-image:url(/invite/art/c_jewel_top.webp?v=2),url(/invite/art/c_jewel_bot.webp?v=2),url(/invite/art/c_jewel_mid.webp?v=2);padding:22% 9% 60%;aspect-ratio:941/784}
body.L-regal[data-pt=jewel] .hero{padding-left:0;padding-right:0}
body.L-regal[data-pt=knot] .card{background-image:url(/invite/art/c_knot_top.webp?v=2),url(/invite/art/c_knot_bot.webp?v=2),url(/invite/art/c_knot_mid.webp?v=2);padding:50% 9% 14%;aspect-ratio:941/585}
body.L-regal[data-pt=knot] .hero{padding-left:0;padding-right:0}
body.L-regal[data-pt=gold] .card{background-image:url(/invite/art/c_gold_top.webp?v=2),url(/invite/art/c_gold_bot.webp?v=2),url(/invite/art/c_gold_mid.webp?v=2);padding:32% 13% 34%;aspect-ratio:941/1261}
body.L-regal[data-pt=gold] .hero{padding-left:0;padding-right:0}
body.L-regal[data-pt=silk] .card{background-image:url(/invite/art/c_silk_top.webp?v=2),url(/invite/art/c_silk_bot.webp?v=2),url(/invite/art/c_silk_mid.webp?v=2);padding:25% 13% 30%;aspect-ratio:941/847}
body.L-regal[data-pt=silk] .hero{padding-left:0;padding-right:0}
body.L-regal[data-pt=drape] .card{background-image:url(/invite/art/c_drape_top.webp?v=2),url(/invite/art/c_drape_bot.webp?v=2),url(/invite/art/c_drape_mid.webp?v=2);padding:40% 14% 44%;aspect-ratio:720/840}
body.L-regal[data-pt=drape] .hero{padding-left:0;padding-right:0}
body.L-regal[data-pt=knot] .names,body.L-regal[data-pt=gold] .names{text-transform:none;letter-spacing:0;font-size:58px;line-height:1.05}
body.L-regal[data-pt=silk] .names{font-style:italic;letter-spacing:.08em}
body.L-regal[data-pt=pearl] .names,body.L-regal[data-pt=jewel] .names{letter-spacing:.14em;font-weight:500}
/* Botanical Luxe painted collection */
.L-petal .card{border-radius:6px;padding:150px 30px 220px;background:var(--paper);box-shadow:0 30px 60px -34px rgba(70,50,40,.35);overflow:hidden}
.L-petal .card::before,.L-petal .card::after{content:"";position:absolute;pointer-events:none;border:1px solid var(--ac2)}
.L-petal .card::before{inset:12px;border-radius:4px}.L-petal .card::after{inset:17px;opacity:.5;border-radius:3px}
.L-petal .oc{display:block;width:auto;height:auto;z-index:2}.L-petal .oc .pt{display:block;height:auto}
.L-petal .oc.tr,.L-petal .oc.bl,.L-petal .sprig{display:none}
.L-petal .oc.tl{top:0;left:0;z-index:0}.L-petal .oc.tl .pt-br{display:none}.L-petal .oc.tl .pt-tl{width:265px;max-width:72vw}
.L-petal .oc.br{bottom:0;right:0;z-index:0}.L-petal .oc.br .pt-tl{display:none}.L-petal .oc.br .pt-br{height:220px;width:auto;max-width:48vw;object-fit:contain;object-position:right bottom}
body.L-petal[data-pt=magnolia] .oc.tl .pt-tl{width:290px}
body.L-petal[data-pt=burgundy] .oc.tl .pt-tl{width:205px}body.L-petal[data-pt=burgundy] .card:not(.lockcard){padding-top:180px}body.L-petal[data-pt=lily] .oc.tl .pt-tl{width:230px}body.L-petal[data-pt=lily] .oc.tl::before,body.L-petal[data-pt=lily] .oc.br::before{content:"";position:absolute;inset:0;background:var(--paper);pointer-events:none}body.L-petal[data-pt=lily] .oc.tl::before{-webkit-mask:url(/invite/art/lily_tl_mask.png?v=2) left top/100% 100% no-repeat;mask:url(/invite/art/lily_tl_mask.png?v=2) left top/100% 100% no-repeat}body.L-petal[data-pt=lily] .oc.br::before{-webkit-mask:url(/invite/art/lily_br_mask.png?v=2) right bottom/contain no-repeat;mask:url(/invite/art/lily_br_mask.png?v=2) right bottom/contain no-repeat}body.L-petal[data-pt=lily] .oc .pt{position:relative}body.L-petal[data-pt=blush] .oc.tl .pt-tl{width:250px}
.L-petal .hero .otop{display:none}
.L-petal .names{font-size:60px;line-height:1.04}.L-petal .names .amp{font-size:24px;margin:2px 0}
body.L-petal[data-pt=terracotta] .names,body.L-petal[data-pt=burgundy] .names{font-size:38px;text-transform:uppercase;letter-spacing:.06em;line-height:1.18}
body.L-petal[data-pt=burgundy] .names{letter-spacing:.12em}
body.L-petal[data-pt=terracotta] .names .amp,body.L-petal[data-pt=burgundy] .names .amp{font-family:var(--fh);text-transform:none;letter-spacing:0;font-size:24px}
.L-petal .eyebrow{letter-spacing:.28em}
.L-petal .panel{background:color-mix(in srgb,var(--paper) 86%,var(--ac2) 14%);border:1px solid color-mix(in srgb,var(--ac2) 70%,transparent);border-radius:16px}
.L-petal .rsvp{border-radius:16px;background:none}
.L-petal .btn-gold,.L-petal .btn.primary{border-radius:999px}
.L-petal .lockcard{padding-top:150px}.L-petal .lockcard .oc.br{display:none}
.thumb.L-petal .card{padding-top:130px}
/* Modern Heirloom */
.L-heirloom .card{border-radius:240px 240px 16px 16px;padding:58px 30px 42px;box-shadow:0 30px 60px -36px rgba(60,50,40,.35)}
.L-heirloom .card::before{content:"";position:absolute;inset:14px;border:1px solid color-mix(in srgb,var(--ac) 45%,#d9d2c6);border-radius:228px 228px 10px 10px;pointer-events:none}
.L-heirloom .mono{display:block;position:relative;height:176px;width:190px;margin:4px auto 6px;font-family:"Cormorant Garamond",Georgia,serif;font-weight:500;font-size:150px;line-height:1;color:var(--paper);
  text-shadow:-1px -1px 0 #fff,1.5px 1.5px 1px rgba(80,70,55,.28),3px 4px 8px rgba(80,70,55,.18)}
.L-heirloom .mono span{position:absolute;top:0;left:8px}.L-heirloom .mono span+span{left:auto;right:8px;top:22px}.L-heirloom .mono{margin-bottom:26px!important}
.L-heirloom .oc.bl{display:none;bottom:-6px;left:-8px;width:120px;height:170px;transform:none;opacity:.95}
.L-heirloom .oc.tr{display:none;top:120px;right:-4px;width:80px;height:113px;transform:scaleX(-1);opacity:.8}
.L-heirloom .names{font-size:38px;text-transform:uppercase;letter-spacing:.2em;color:var(--ink);line-height:1.25}
.L-heirloom .names .amp{font-family:"Pinyon Script",cursive;font-style:normal;font-size:30px;color:var(--ac);letter-spacing:0}
.L-heirloom .panel{background:none;border:0;border-top:1px solid var(--line);border-radius:0}
.L-heirloom .rsvp{border-radius:4px;background:none}.L-heirloom .rsvp .sprig{display:none}
.L-heirloom .sigseal{display:block}
.L-heirloom .lockcard .oc{display:none}
.L-royal:not(.custom) .seal{background:radial-gradient(circle at 35% 30%,#C24A5C,#7E1A2A 60%,#3E0812)}.L-royal .seal span{color:#F3DCC0}
.L-heirloom .lockcard{border-radius:240px 240px 16px 16px;padding-top:70px}
`;
const st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
window.SL_SIG={apply,extras,seal:sealHtml,_rib:ribbon};
})();
