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
const CATS=["Concert","Music show","Comedy","Party","Festival","Conference","Seminar or workshop","Business event","Expo or market","Sports","Fashion show","Graduation","School event","Charity fundraiser","Kids event","Theatre","Other"];
function header(){return `<div class="top"><div class="in"><a class="brand" href="/"><img src="/img/icon-192.png" alt=""><div><b>Service<span>Link</span></b><small>EVENT TICKETS</small></div></a><div class="row"><a class="btn ghost sm" href="/events/">Events</a><a class="btn gold sm" href="/events/manage/">Sell tickets</a></div></div></div>`;}
function footer(){return `<div class="foot">Tickets are sold by each event organiser. Payments go directly to the organiser.<br>© 2026 ServiceLink Business Solutions · <a href="/#terms">Terms</a> · <a href="/#privacy">Privacy</a> · WhatsApp 076 492 2544</div>`;}
