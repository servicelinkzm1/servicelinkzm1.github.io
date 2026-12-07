/* ServiceLink invitation designs. Shared by the invitation page and the main website. */
(function(){
const F={pinyon:["Pinyon Script","cursive"],vibes:["Great Vibes","cursive"],paris:["Parisienne","cursive"],allura:["Allura","cursive"],dancing:["Dancing Script","cursive"],
  corm:["Cormorant Garamond","Georgia,serif"],play:["Playfair Display","Georgia,serif"],cinzel:["Cinzel","Georgia,serif"],dmserif:["DM Serif Display","Georgia,serif"],
  abril:["Abril Fatface","Georgia,serif"],italiana:["Italiana","Georgia,serif"],marcellus:["Marcellus","Georgia,serif"],
  jost:["Jost","system-ui,sans-serif"],mont:["Montserrat","system-ui,sans-serif"],poppins:["Poppins","system-ui,sans-serif"],bebas:["Bebas Neue","Impact,sans-serif"]};
const GF={pinyon:"Pinyon+Script",vibes:"Great+Vibes",paris:"Parisienne",allura:"Allura",dancing:"Dancing+Script:wght@500;700",corm:"Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400",
  play:"Playfair+Display:ital,wght@0,400;0,600;0,700;1,400",cinzel:"Cinzel:wght@400;600",dmserif:"DM+Serif+Display:ital@0;1",abril:"Abril+Fatface",italiana:"Italiana",marcellus:"Marcellus",
  jost:"Jost:wght@300;400;500;600",mont:"Montserrat:wght@300;400;500;600;700",poppins:"Poppins:wght@300;400;500;600;700",bebas:"Bebas+Neue"};
const d=(id,name,layout,orn,f,c,x)=>Object.assign({id,cat:{w:"wedding",k:"kitchen",g:"graduation",o:"other"}[id[0]],name,layout,orn,f,c},x||{});
const P=(bg,bg2,paper,ink,muted,accent,accent2,band,onband)=>({bg,bg2,paper,ink,muted,accent,accent2,band:band||accent,onband:onband||"#FFFFFF"});
const D=[
 d("w11","Botanical Luxe","botanical","sig-botanical",["pinyon","corm","jost"],P("#0F3A2C","#0A2B20","#FBF8F1","#2F3A30","#7C8476","#A8833A","#E2C77E"),{gold:1,sig:"botanical",and:1,fl:{p:"#FBF7EE",g:"#5E7B5A"}}),
 d("w15","Botanical Luxe · Blush Blossom","petal","sig-petal",["pinyon","corm","jost"],P("#F1E2D6","#E8D3C4","#FDF2E8","#5A3A33","#8E7068","#B9705A","#D4AE78"),{sig:"petal",art:"blush",and:1,also:["kitchen"]}),
 d("w16","Botanical Luxe · Magnolia Sage","petal","sig-petal",["pinyon","corm","jost"],P("#E7E5D8","#DCDACB","#FAF4ED","#3A3F33","#767B6C","#5E7B45","#C9A86A"),{sig:"petal",art:"magnolia",and:1,also:["kitchen"]}),
 d("w17","Botanical Luxe · Terracotta Bloom","petal","sig-petal",["cinzel","corm","jost"],P("#EADCCD","#E0CFBD","#F5EBE1","#4A2A1E","#86685A","#9A4326","#C9A25E"),{sig:"petal",art:"terracotta",caps:1,and:1,also:["kitchen"]}),
 d("w18","Botanical Luxe · Burgundy Peony","petal","sig-petal",["cinzel","corm","jost"],P("#EBE0D9","#E1D3CB","#F7EFEA","#4A1C22","#866A6A","#6E1A24","#C9A25E"),{sig:"petal",art:"burgundy",caps:1,and:1,also:["kitchen"]}),
 d("w19","Botanical Luxe · White Lily","petal","sig-petal",["pinyon","corm","jost"],P("#E4E6E2","#D8DBD6","#F8F8F6","#3A3D38","#7A7E77","#5F6B58","#B9BDB4"),{sig:"petal",art:"lily",and:1,also:["kitchen"]}),
 d("w12","Champagne Romance","satin","sig-satin",["vibes","corm","jost"],P("#EBD7CB","#E2C8BA","#FFF9F5","#4A2A2E","#8E6F70","#8A2E3E","#D3A39B"),{sig:"satin",and:1,fl:{p:"#E9B3AE",g:"#8C9A78"}}),
 d("w13","Royal Affair","royal","sig-royal",["cinzel","corm","jost"],P("#0B241C","#061710","#10302A","#F1E6CC","#BFB08C","#C9A24E","#F2D98C","#10302A","#F1E6CC"),{dark:1,gold:1,sig:"royal",and:1}),
 d("w20","Royal Affair · Midnight Gold","regal","sig-regal",["cinzel","corm","jost"],P("#030C1C","#020812","#061120","#EFE3C6","#B8AA88","#D2AE5E","#EED79A"),{dark:1,gold:1,sig:"regal",art:"midnight",and:1}),
 d("w21","Royal Affair · Crimson Velvet","regal","sig-regal",["cinzel","corm","jost"],P("#4E0A10","#36070B","#F9EBD5","#4A1418","#8A6A5A","#7A1A22","#C9A25E"),{sig:"regal",art:"crimson",and:1}),
 d("w22","Royal Affair · Navy Palace","regal","sig-regal",["cinzel","corm","jost"],P("#071A33","#041224","#FBF1DF","#1D2B48","#7C7466","#1F2E52","#C9A45C"),{sig:"regal",art:"palace",and:1}),
 d("w23","Royal Affair · Powder Blue","regal","sig-regal",["cinzel","corm","jost"],P("#879BA6","#768B97","#F5EDE2","#3E4A56","#7D8790","#4E6274","#AEB8BF"),{sig:"regal",art:"powder",and:1}),
 d("w24","Royal Affair · Silver Crest","regal","sig-regal",["cinzel","corm","jost"],P("#272624","#1B1A19","#EFE5D6","#2E2C29","#7C776E","#3A3733","#A9A49A"),{sig:"regal",art:"silver",and:1}),
 d("w14","Modern Heirloom","heirloom","sig-heirloom",["italiana","corm","jost"],P("#F3EFE9","#E8E2D8","#FFFFFF","#2B2A28","#8A847B","#B49A63","#DCC79A"),{sig:"heirloom",and:1}),
 d("w25","Modern Heirloom · Ivory Arch","regal","sig-regal",["corm","corm","jost"],P("#F5E7D7","#EBDCC8","#FAF0E2","#3B2A1A","#8A7560","#3E2A18","#C2963A"),{sig:"regal",art:"arch",and:1}),
 d("w26","Modern Heirloom · Gilded Oval","regal","sig-regal",["corm","corm","jost"],P("#E9D3B6","#DFC6A4","#FCEEDC","#3B2A1A","#8A7560","#3E2A18","#C2963A"),{sig:"regal",art:"oval",and:1}),
 d("w27","Modern Heirloom · Gold Marble","regal","sig-regal",["pinyon","corm","jost"],P("#F4E5D8","#EAD8C8","#FBEFE4","#3B2A1A","#8A7560","#4A3020","#C2963A"),{sig:"regal",art:"marble",and:1}),
 d("w28","Modern Heirloom · Emerald Silk","regal","sig-regal",["pinyon","corm","jost"],P("#0A2A1E","#061C14","#0E3426","#F1E4C4","#BBAF8C","#D8B867","#F0D892"),{dark:1,gold:1,sig:"regal",art:"emerald",and:1}),
 d("w29","Modern Heirloom · Mauve Seal","regal","sig-regal",["pinyon","corm","jost"],P("#4E2B2A","#3A1F1E","#6F403E","#F4E4D4","#D4B8A6","#F1DCC8","#D9B99A"),{dark:1,sig:"regal",art:"mauve",and:1}),
 d("w01","Champagne Arch","arch","floral",["pinyon","corm","jost"],P("#F6EFE7","#EFE3D6","#FFFDF9","#4A3D32","#8A7967","#B48A3C","#D9BC7C"),{gold:1,fl:{p:"#EBC9B8",g:"#8FA38A"},old:1}),
 d("w02","Sage Garden","frame","leaves",["vibes","corm","jost"],P("#E9EEE6","#DCE5D6","#FCFDFB","#34402F","#6F7C68","#6F8A63","#A9BC9E"),{fl:{p:"#F3EEE6",g:"#7E9970"},old:1}),
 d("w03","Royal Navy","band","floral",["pinyon","play","jost"],P("#13284D","#0B1A36","#FFFDF9","#22304A","#7C7466","#B48A3C","#E2C98F","#13284D","#E2C98F"),{gold:1,fl:{p:"#F2D7D3",g:"#7F9A86"},old:1}),
 d("w04","Modern Monochrome","minimal","lines",["italiana","play","mont"],P("#FFFFFF","#F2F2F2","#FFFFFF","#111111","#6B6B6B","#111111","#555555"),{old:1}),
 d("w05","Blush Wreath","wreath","floral",["paris","corm","jost"],P("#F7EBE8","#EFD9D4","#FFFBFA","#4B3735","#8C7470","#C07F7A","#E8B7A8"),{fl:{p:"#E9A9A6",g:"#7E9A78"},old:1}),
 d("w06","Love Flight","ticket","hearts",["allura","mont","mont"],P("#F4E9DF","#EADBCC","#FFFAF4","#3A2A22","#8A7466","#C2673F","#E3A07A"),{old:1}),
 d("w07","Bold Romance","poster","hearts",["dmserif","dmserif","jost"],P("#F3E6DA","#EAD7C6","#FBF4EC","#3B0F17","#7B5A5E","#7A1F2B","#B8485A","#7A1F2B","#FBF4EC"),{old:1}),
 d("w08","Gatsby Gold","deco","deco",["cinzel","cinzel","jost"],P("#0D0D0D","#000000","#151515","#F2E6C9","#B9A77F","#C9A45C","#EBD08F"),{dark:1,gold:1,old:1}),
 d("w09","Love Letter","letter","floral",["allura","corm","jost"],P("#EDE3D3","#E2D4BE","#FBF6EC","#3D2E22","#8A7766","#8E2F35","#B5545A"),{fl:{p:"#9E2F3A",g:"#5E7A55"},old:1}),
 d("w10","Lavender Dusk","stack","leaves",["vibes","corm","mont"],P("#E9E4F2","#D9D0EA","#FFFFFF","#3A3350","#7D7692","#7E6BA8","#B5A8D6","#6E5C99","#FFFFFF"),{fl:{p:"#B9A6DA",g:"#7F9A86"},old:1}),
 d("k01","Peach Blossom","arch","bloom",["paris","corm","jost"],P("#FCEDE5","#F8DCCD","#FFFBF8","#5A3A2E","#9A7768","#D96E52","#F2B49B"),{fl:{p:"#F4A98C",g:"#7D9B6C"}}),
 d("k02","Mint Tea","frame","leaves",["vibes","play","jost"],P("#E5F3EE","#D2EBE2","#FBFEFD","#24453C","#5F7F75","#2F8F73","#C9A45C"),{fl:{p:"#F6D7DF",g:"#4F8F75"}}),
 d("k03","Chitenge Pop","band","geo",["dmserif","play","poppins"],P("#FFF4E6","#FFE8CC","#FFFFFF","#3D1A2B","#7E5B67","#D6336C","#F59F00","#D6336C","#FFFFFF"),{pattern:1}),
 d("k04","Terracotta","minimal","leaves",["italiana","corm","mont"],P("#F3E4D7","#EAD3C0","#F3E4D7","#5C2E1E","#9A6C58","#B5552F","#D99470"),{fl:{p:"#D98A65",g:"#7B8B5E"}}),
 d("k05","Lemon Bloom","wreath","bloom",["paris","corm","jost"],P("#FFF9E0","#FDF0B8","#FFFFFF","#4A4220","#8A8050","#C99700","#F2D263"),{fl:{p:"#F5D04E",g:"#6F8F4E"}}),
 d("k06","Kitchen Pass","ticket","utensils",["dmserif","poppins","poppins"],P("#E3F4F4","#CDEBEB","#FFFFFF","#0F3B3B","#4E7A7A","#0E8C8C","#F5B700")),
 d("k07","Pink Party","poster","confetti",["abril","poppins","poppins"],P("#FFE3EC","#FFD0DF","#FFF6F9","#5A0E2C","#9B4C6A","#E8336C","#FF8FAB","#E8336C","#FFFFFF")),
 d("k08","Emerald Glam","deco","deco",["cinzel","cinzel","jost"],P("#0B2E24","#06211A","#0F3A2E","#F3E9D2","#B9AE8F","#D4AF37","#F0D77B"),{dark:1,gold:1}),
 d("k09","Recipe Card","letter","utensils",["dancing","corm","poppins"],P("#C9A67A","#B8946A","#FFFDF6","#3E2F23","#8A7766","#C0392B","#E07A5F"),{lines:1}),
 d("k10","Purple Reign","stack","bloom",["vibes","play","poppins"],P("#F1E8F7","#E4D3EF","#FFFFFF","#3B1F4F","#7F6A8E","#7B2D8E","#D4AF37","#6A1B7E","#F3D98B"),{fl:{p:"#9C4FB8",g:"#6E8F6A"}}),
 d("g01","Navy Honours","arch","laurel",["play","corm","jost"],P("#13284D","#0B1A36","#FFFDF9","#22304A","#7C7466","#B48A3C","#E2C98F"),{gold:1}),
 d("g02","Classic Diploma","frame","laurel",["cinzel","corm","jost"],P("#EFE8DA","#E3D8C2","#FFFCF5","#3B1E1E","#7A6560","#7A1F2B","#C9A45C")),
 d("g03","Green & Gold","band","laurel",["play","play","mont"],P("#E8F0EA","#D5E4D9","#FFFFFF","#16382A","#5D7A6B","#1E5E3F","#D4AF37","#1E5E3F","#F0D77B")),
 d("g04","Clean Slate","minimal","lines",["bebas","play","mont"],P("#FFFFFF","#F1F5F9","#FFFFFF","#0F172A","#64748B","#2563EB","#93C5FD")),
 d("g05","Laurel Crown","wreath","laurel",["cinzel","corm","jost"],P("#F5EFE2","#EAE0CA","#FFFDF8","#3E3420","#857A62","#A8842C","#D9BC7C"),{gold:1}),
 d("g06","Grad Pass","ticket","cap",["bebas","mont","mont"],P("#161616","#000000","#FFFFFF","#111111","#5A5A5A","#FF7A00","#FFB366")),
 d("g07","Class Of","poster","cap",["abril","mont","mont"],P("#FFD60A","#FFC300","#FFF8D6","#111111","#5B5200","#111111","#FFD60A","#111111","#FFD60A")),
 d("g08","Black Tie Grad","deco","laurel",["cinzel","cinzel","jost"],P("#0A0A0A","#000000","#131313","#EEE6D2","#B3A88E","#C9A45C","#EBD08F"),{dark:1,gold:1}),
 d("g09","Proud Parents","letter","laurel",["allura","corm","jost"],P("#E6E9F0","#D6DBE6","#FFFFFF","#1F2A44","#6B7387","#1F3A6E","#C9A45C")),
 d("g10","Sky High","stack","stars",["play","play","poppins"],P("#E3F1FB","#CFE6F7","#FFFFFF","#0E2A47","#5C7690","#1C7ED6","#74C0FC","#1C7ED6","#FFFFFF")),
 d("o01","Silver Jubilee","arch","leaves",["vibes","corm","jost"],P("#EEF0F3","#E1E5EA","#FFFFFF","#2E3440","#77808F","#7D879A","#C3CAD5"),{fl:{p:"#FFFFFF",g:"#8FA0A0"}}),
 d("o02","Ruby Celebration","frame","floral",["pinyon","corm","jost"],P("#F5E6E8","#ECD3D7","#FFFBFB","#4A1520","#8A6168","#9B1B30","#C9A45C"),{fl:{p:"#B3243A",g:"#5E7A55"}}),
 d("o03","Corporate Navy","band","geo",["mont","mont","mont"],P("#EEF2F7","#DFE6EF","#FFFFFF","#0F1E36","#5E6B80","#0F3D73","#17A2B8","#0F3D73","#FFFFFF")),
 d("o04","Executive","minimal","geo",["marcellus","marcellus","mont"],P("#F4F2EF","#E9E5E0","#F4F2EF","#222222","#6E6A66","#A85A33","#D69A72")),
 d("o05","Golden Years","wreath","leaves",["vibes","corm","jost"],P("#FBF4E4","#F3E6C6","#FFFFFF","#4A3B1E","#8A7A58","#B08226","#E3C26F"),{gold:1,fl:{p:"#F2C96B",g:"#7D8F5A"}}),
 d("o06","VIP Pass","ticket","stars",["bebas","mont","mont"],P("#1A0F1F","#0E0711","#FFFFFF","#1A0F1F","#6A5A70","#D6336C","#FF8FB1")),
 d("o07","Celebrate","poster","confetti",["abril","poppins","poppins"],P("#E0F7F5","#C9EFEB","#FFFFFF","#0B3B3A","#4F7A78","#FF6B5A","#FFD166","#12B5A6","#FFFFFF")),
 d("o08","Midnight Gala","deco","deco",["cinzel","cinzel","jost"],P("#140B26","#0B0618","#1C1233","#EFE6FA","#B5A8CC","#D4AF37","#F0D77B"),{dark:1,gold:1}),
 d("o09","Thank-You Note","letter","leaves",["allura","corm","jost"],P("#E4ECE4","#D3DFD3","#FFFFFF","#2F3B2F","#6D7B6D","#5E7D5E","#A3B89A"),{fl:{p:"#F0E6D8",g:"#6F8D6A"}}),
 d("o10","Sunset Soirée","stack","bloom",["paris","play","poppins"],P("#FFF1E6","#FFE0C7","#FFFFFF","#4A2511","#8E6450","#E8590C","#FAB005","#E8590C","#FFFFFF"),{fl:{p:"#F59A52",g:"#6F8F4E"}})
];
const CATS={wedding:"Wedding",kitchen:"Kitchen party & showers",graduation:"Graduation",other:"Other events"};
function catFor(type){const t=String(type||"").toLowerCase();if(/wedding|engagement/.test(t))return "wedding";if(/kitchen|shower|bridal/.test(t))return "kitchen";if(/graduat/.test(t))return "graduation";return "other";}
const LEGACY={champagne:"w01",navy:"w03",sage:"w02",blush:"w05"};
function get(id,theme){return D.find(x=>x.id===id)||D.find(x=>x.id===LEGACY[theme])||D[0];}
function fontsUrl(dz){const ks=[...new Set(dz.f)];return "https://fonts.googleapis.com/css2?"+ks.map(k=>"family="+GF[k]).join("&")+"&display=swap";}
window.SL_DESIGNS={list:D,cats:CATS,catFor,get,fonts:F,fontsUrl};
})();
