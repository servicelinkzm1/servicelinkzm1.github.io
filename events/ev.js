/* ServiceLink event tickets: shared helpers */
const SB_URL="https://lhzqthvzsiiceipznaoc.supabase.co",SB_KEY="sb_publishable_bcaNthjP9jF_FcvK9RBlww__-72Xf80";
let sb=null;try{sb=window.supabase.createClient(SB_URL,SB_KEY,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:false}});}catch(e){}
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const kw=n=>{n=Number(n||0);return n===0?"Free":"K"+n.toLocaleString("en-US",{minimumFractionDigits:n%1?2:0,maximumFractionDigits:2});};
const TZ="Africa/Lusaka";
const fmtDate=d=>new Date(d).toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"long",year:"numeric",timeZone:TZ});
const fmtTime=d=>new Date(d).toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit",timeZone:TZ});
const fmtWhen=(a,b)=>fmtDate(a)+" · "+fmtTime(a)+(b?" – "+(new Date(b).toDateString()===new Date(a).toDateString()?fmtTime(b):fmtDate(b)+" "+fmtTime(b)):"");
const calBox=d=>{const x=new Date(d);return `<div class="cal"><i>${x.toLocaleDateString("en-GB",{month:"short",timeZone:TZ}).toUpperCase()}</i><b>${x.toLocaleDateString("en-GB",{day:"numeric",timeZone:TZ})}</b></div>`;};
function toast(t){const e=document.createElement("div");e.className="toast";e.textContent=t;document.body.appendChild(e);setTimeout(()=>e.remove(),3500);}
function errText(e){const m=(e&&e.message)||String(e||"");if(/Failed to fetch|NetworkError|network/i.test(m))return"No internet connection. Please try again.";if(/function .* does not exist|schema cache/i.test(m))return"Event tickets are being switched on. Please try again later.";return m.replace(/^.*?ERROR:\s*/,"");}
function busy(b,on,t){if(!b)return;if(on){b.dataset.t=b.innerHTML;b.disabled=true;b.textContent=t||"Please wait…";}else{b.disabled=false;if(b.dataset.t)b.innerHTML=b.dataset.t;}}
const waNum=p=>{let d=String(p||"").replace(/\D/g,"");if(d.startsWith("0"))d="260"+d.slice(1);if(d.length===9)d="260"+d;return d;};
const KINDS={event:"Event",trip:"Bus & travel",pass:"Pass or entry"};
const TRIP_CATS=["Intercity bus","Shuttle","Ferry or boat","Tour or excursion","Airport transfer","Other transport"];
const PASS_CATS=["Resort or lodge day pass","Swimming pool","Park or game reserve","Gym or sports club","Museum or attraction","Kids play area","Other entry"];
const DAYS=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
const lusakaToday=()=>new Date().toLocaleDateString("en-CA",{timeZone:TZ});
const fmtDay=d=>new Date(d+"T12:00:00").toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"long",year:"numeric"});
const runDaysText=r=>!r||!r.length||r.length===7?"Every day":r.length===5&&r.join()==="1,2,3,4,5"?"Monday to Friday":r.map(n=>DAYS[n-1]).join(", ");
const CATS=["Concert","Music show","Comedy","Party","Festival","Conference","Seminar or workshop","Business event","Expo or market","Sports","Fashion show","Graduation","School event","Charity fundraiser","Kids event","Theatre","Other"];
function header(){return `<div class="top"><div class="in"><a class="brand" href="/"><img src="/img/icon-192.png" alt=""><div><b>Service<span>Link</span></b><small>TICKETS</small></div></a><div class="row"><a class="btn ghost sm" href="/events/">Events</a><a class="btn ghost sm" href="/events/?k=trip">Bus & travel</a><a class="btn ghost sm" href="/events/?k=pass">Passes</a><a class="btn gold sm" href="/events/manage/">Sell tickets</a></div></div></div>`;}
function footer(){return `<div class="foot">Tickets are sold by each organiser or operator. Payments go directly to them.<br>© 2026 ServiceLink Business Solutions · <a href="/#terms">Terms</a> · <a href="/#privacy">Privacy</a> · WhatsApp 076 492 2544</div>`;}

/* resize a picture to at most 1400px on its longest side, as a JPEG under 2 MB */
async function posterJpeg(file){
  const img=await new Promise((ok,no)=>{const u=URL.createObjectURL(file),i=new Image();i.onload=()=>ok(i);i.onerror=()=>no(new Error("That picture could not be opened. Try a JPG or PNG."));i.src=u;});
  let max=1400,blob=null;
  for(let q=.86;q>=.5;q-=.12){const r=Math.min(1,max/Math.max(img.naturalWidth,img.naturalHeight));const c=document.createElement("canvas");
    c.width=Math.round(img.naturalWidth*r);c.height=Math.round(img.naturalHeight*r);const x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height);x.drawImage(img,0,0,c.width,c.height);
    blob=await new Promise(ok=>c.toBlob(ok,"image/jpeg",q));if(blob&&blob.size<1900000)return blob;max=Math.round(max*.85);}
  if(!blob)throw new Error("That picture could not be used.");return blob;}
