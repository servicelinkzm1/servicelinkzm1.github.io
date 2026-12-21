/* ServiceLink visitor counter: no cookies, no IP addresses. A random visit number lives only until the tab is closed. */
(function(){
  var U="https://lhzqthvzsiiceipznaoc.supabase.co/rest/v1/rpc/track_visit",K="sb_publishable_bcaNthjP9jF_FcvK9RBlww__-72Xf80";
  var ua=navigator.userAgent||"";
  if(/bot|crawl|spider|slurp|lighthouse|headless|preview|facebookexternalhit|whatsapp\//i.test(ua))return;
  try{if(localStorage.getItem("sl_notrack")==="1")return;}catch(e){}
  function ss(k,v){try{if(v===undefined)return sessionStorage.getItem(k);sessionStorage.setItem(k,v);}catch(e){return null;}}
  var sid=ss("sl_vs");if(!sid){sid=Math.random().toString(36).slice(2,10)+Date.now().toString(36);ss("sl_vs",sid);}
  function source(){
    var s=ss("sl_vsrc");if(s)return s;
    var q;try{q=new URLSearchParams(location.search);}catch(e){q=null;}
    var u=q?(q.get("utm_source")||q.get("ref")||"").toLowerCase():"";
    var h="";try{h=document.referrer?new URL(document.referrer).hostname.replace(/^www\./,""):"";}catch(e){}
    if(h===location.hostname.replace(/^www\./,""))h="";
    var t=u||(q&&q.has("fbclid")?"facebook":"")||h||"direct";
    var M=[[/whatsapp|wa\.me/,"whatsapp"],[/facebook|fb\.|^fb$|messenger/,"facebook"],[/instagram|^ig$/,"instagram"],[/tiktok/,"tiktok"],[/google/,"google"],[/bing/,"bing"],[/linkedin|lnkd/,"linkedin"],[/^t\.co$|twitter|^x\.com$/,"x (twitter)"],[/yahoo/,"yahoo"]];
    for(var i=0;i<M.length;i++)if(M[i][0].test(t)){t=M[i][1];break;}
    ss("sl_vsrc",t);return t;
  }
  function page(){
    var p=location.pathname.replace(/index\.html$/,"");
    if(p==="/"){var h=(location.hash||"").slice(1).split(/[?&\/]/)[0];p="/#"+(h||"home");}
    return p.slice(0,80);
  }
  var dev=/iPad|Tablet/i.test(ua)?"tablet":(/Mobi|Android|iPhone/i.test(ua)?"phone":"computer");
  var last="";
  window.slTrack=function(){
    try{if(localStorage.getItem("sl_notrack")==="1")return;}catch(e){}
    var p=page();if(p===last)return;last=p;
    try{fetch(U,{method:"POST",keepalive:true,headers:{"apikey":K,"Authorization":"Bearer "+K,"Content-Type":"application/json"},
      body:JSON.stringify({p_path:p,p_src:source(),p_sid:sid,p_dev:dev})}).catch(function(){});}catch(e){}
  };
  window.slTrack();
  window.addEventListener("hashchange",function(){setTimeout(window.slTrack,50);});
})();
