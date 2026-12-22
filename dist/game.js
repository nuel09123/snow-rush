(()=>{var ix=Object.defineProperty;var sx=(n,e,t)=>e in n?ix(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var Ma=(n,e,t)=>sx(n,typeof e!="symbol"?e+"":e,t);var Vi=[["endless","Endless","Stay ahead of the avalanche. Go as far as you can.","Distance"],["trial","Time Trial","Race the same 1,000 m course. A missed cliff jump adds 3 seconds.","Fastest time"],["style","Freestyle","Score as many trick points as you can in a 90-second terrain park.","Top score"],["free","Free Ride","Explore without a chase. Pause and select End ride whenever you like.","Longest ride"],["hard","Hardcore","One crash ends your run. No shields or Turbo protection.","Distance"]],hi=n=>Vi.find(e=>e[0]===n)||Vi[0];function fo(n){let e=Math.round(n*100);return Math.floor(e/6e3)+":"+String(Math.floor(e/100)%60).padStart(2,"0")+"."+String(e%100).padStart(2,"0")}var js=(n,e)=>n==="trial"?fo(e):e.toLocaleString("en-US")+(n==="style"?" pts":" m"),Yd=n=>n==="endless"?"snowRush3DDistance":"snowRush.record."+n,ql={};function ba(n){try{return Number(localStorage.getItem(Yd(n)))||ql[n]||0}catch{return ql[n]||0}}function Zd(n){let e=n.discipline,t=ba(e),i=e==="trial"?Math.round((n.start+n.penalty)*100)/100:e==="style"?n.score:Math.floor(n.progress),r=n.practice<0&&(e!=="trial"||n.result==="finish")&&(e!=="style"||n.result==="time")&&i>0&&(!t||(e==="trial"?i<t:i>t));if(r){ql[e]=i;try{localStorage.setItem(Yd(e),String(i))}catch{}}return{value:i,prior:t,record:r,best:r?i:t}}function Kd(n,e){if(n.discipline==="hard"&&(n.impact||n.missed)?n.result="crash":n.discipline==="trial"&&n.progress>=1e3?(n.progress=1e3,n.result="finish"):n.discipline==="style"&&n.start>=90-1e-7&&(n.start=90,n.result="time"),n.result){n.rear=0,e("complete",n.result);return}n.chase&&n.gap<=0&&e("end")}var Ut=n=>document.getElementById(n);function Jd({home:n,onOpen:e,motionPref:t,preferences:i}){let s="endless",r={endless:"M12 12C9 7 7 6 5 7C1 8 1 16 5 17C11 19 13 5 19 7C23 8 23 16 19 17C17 18 15 17 12 12Z",trial:"M9 2h6m-3 0v3m6 2 2-2m-8 8 4-4M12 5a8 8 0 1 0 .01 0",style:"M12 2l2.9 6.6L22 10l-5.2 4.8 1 7.2L12 18l-6 4 1-7.2L2 10l7-1.4Z",free:"M1 20 8 7l3 4 4-8 8 17ZM6 11l3 2 2-2m1-2 3 3 3-3",hard:"M12 2 3 5v6q0 6 9 11 9-5 9-11V5ZM12 7v5m0 4v.2",athlete:"M12 3a4 4 0 1 0 .01 0M4 21v-2a8 6 0 0 1 16 0v2z",helmet:"M3 15V11a9 9 0 0 1 18 1h-8l-2 8H6ZM6 11h3m-1 4v1",lens:"M2 7q9-3 20 0l-1 9q-3 4-7-1l-2-2-3 3q-4 3-6 0ZM6 10l2-1m8 0 3 1",glove:"M7 20q-5-7-5-10t4-1l1 2V5q2-4 3 0v4-6q2-3 3 0v6-4q2-3 3 0v5-3q3-3 3 0v7l-2 6zm0-3h10",pack:"M5 21V9a7 5 0 0 1 14 0v12ZM9 5V2h6v3M8 20v-7h8v7M9 9h6",dye:"M12 2Q5 10 5 14a7 7 0 1 0 14 0Q19 10 12 2ZM9 14q0 3 3 3",trail:"M7 3q7 3 0 9t0 9M16 3q7 3 0 9t0 9",cheer:"M3 5l6 8v8m6 0v-8l6-8M12 4a3 3 0 1 0 .01 0"};function o(g){return'<svg viewBox="0 0 24 24" aria-hidden="true"><path class="stroke" d="'+r[g]+'"/></svg>'}function a(){let[g,x,,m]=hi(s),p=ba(g);Ut("modeName").textContent=x,Ut("modeGlyph").innerHTML=o(g),Ut("pickMode").setAttribute("aria-label","Game mode, "+x),Ut("bestLabel").textContent=g==="endless"?"Personal best":m,Ut("best").textContent=!p&&g==="trial"?"\u2014":js(g,p),Ut("fullRun").textContent="Start "+(g==="endless"?"full run":x)}function c(){n(),Ut("pickMode").focus({preventScroll:!0})}for(let[g,x,m]of Vi){let p=document.createElement("button");p.dataset.mode=g,p.innerHTML=o(g)+"<span><b>"+x+"</b><small>"+m+"</small></span><strong></strong>",p.onclick=()=>{s=g,c()},Ut("modeList").append(p)}Ut("pickMode").onclick=()=>{e(),Ut("hud").hidden=Ut("home").hidden=!0,Ut("modes").hidden=!1;for(let g of Ut("modeList").children){let x=g.dataset.mode,m=ba(x);g.setAttribute("aria-pressed",String(x===s)),g.lastChild.textContent=m?js(x,m):"\u2014",x===s&&g.focus({preventScroll:!0})}},Ut("backModes").onclick=c,Ut("modes").onclick=g=>{g.target===Ut("modes")&&c()};function l(g){let x=Vi.findIndex(([m])=>m===s);s=Vi[(x+g+Vi.length)%Vi.length][0],a(),t.matches||Ut("pickMode").animate([{opacity:.38,translate:g*7+"px 0"},{opacity:1,translate:"0 0"}],{duration:175,easing:"ease-out"})}Ut("prevMode").onclick=()=>l(-1),Ut("nextMode").onclick=()=>l(1);let u=Ut("settingsPanel"),h=!t.matches;try{localStorage.snowRushMenuSnow!=null&&(h=localStorage.snowRushMenuSnow==="true")}catch{}function f(){document.body.classList.toggle("snowOn",h);let g={...i(),snow:h};for(let x of u.querySelectorAll("[data-pref]")){let m=g[x.dataset.pref];x.setAttribute("aria-pressed",String(m)),x.querySelector("b").textContent=m?"On":"Off"}}for(let g of u.querySelectorAll("[data-pref]"))g.onclick=()=>{if(g.dataset.pref==="snow"){h=!h;try{localStorage.snowRushMenuSnow=h}catch{}}else Ut(g.dataset.pref).click();f()};Ut("settingsBtn").onclick=()=>{f(),u.showModal()},u.onclick=g=>{if(g.target!==u)return;let x=u.getBoundingClientRect();(g.clientX<x.left||g.clientX>x.right||g.clientY<x.top||g.clientY>x.bottom)&&u.close()},f();let d=document.querySelector(".snowfall");for(let g=0;g<56;g++){let x=document.createElement("i"),m=g*73%101/101;x.style.cssText="--x:"+g*77.41%116+"%;--size:"+(1+m*m*3.3)+"px;--ice:"+(.22+m*.52)+";--fall:"+(17-10*m)+"s;--start:-"+g*47.39%35+"s",d.append(x)}return{get selectedMode(){return s},settingsPanel:u,showMode:a,cycleMode:l,closeModes:c}}var Yl=["Common","Rare","Epic","Legendary"],po=[["athlete","Skier",["Kai \xB7 Male","Mira \xB7 Female"],["#ff6636","#44ddd2"],[0,0]],["helmet","Helmet",["Original","Alpine white","Patrol","Dragon"],["","#f4f8ff","#ff4917","#773eea"],[0,1,2,3]],["lens","Goggles",["Amber","Glacier","Rose gold","Plasma"],["#f99b1a","#17dfff","#ff466e","#9150ff"],[0,1,2,3]],["glove","Gloves",["Carbon","Polar","Inferno","Volt"],["#243348","#ecf6ff","#ff411c","#adff17"],[0,1,2,3]],["pack","Backpack",["Original","None","Rescue","Summit","Sprint","Jetpack","Orbit"],["","#39485f","#f74020","#bc8051","#c2eb19","#30eadd","#b637ff"],[0,0,1,1,2,3,3]],["dye","Jacket",["Original","Arctic","Coral","Lagoon","Cobalt","Iris","Lime","Solar","Midnight"],["","#effaff","#fc224e","#00e4c0","#2465fc","#b843fc","#a9ff09","#ffaf0b","#19263e"],[0,0,1,1,1,2,2,3,0]],["trail","Ski trail",["Powder","Blue ice","Wildfire","Aurora","Stardust"],["#e9f6ff","#00baff","#ff4c19","#01ebbf","#ffb319"],[0,1,2,2,3]],["cheer","Celebration",["Victory","Fist pump","Wings","Salute"],["#f9fafc","#35dbff","#bf91ff","#ffcc4d"],[0,1,2,3]]],rx=["Aurum","Riptide","Pulse"],ox=["#ffb226","#03efc5","#ff2473"],Zl={helmet:[180,115,145],lens:[115,75,90],glove:[95,55,70],pack:[210,145,165]};for(let[n,,e,t,i]of po)Zl[n]&&(e.push(...rx),t.push(...ox),i.push(3,1,2));var ax=Object.fromEntries(po.map(n=>[n[0],n])),mo=(n,e)=>e?ax[n][3][e]:"";function $s(n={}){return Object.fromEntries(po.map(([e,,t])=>{let i=n?.[e];return[e,Number.isInteger(i)&&i>=0&&i<t.length?i:0]}))}function jd(){try{return $s(JSON.parse(localStorage.getItem("snowRush.look.v1")))}catch{return $s()}}var Ss=n=>n.tier??Yl[n.price>=600?3:n.price>=300?2:n.price>0?1:0];function ws(n,e,t){return n===3?Math.sin(e*1.65+t*.87)>.05?"#00ecc3":"#9235ff":n===4?Math.sin(e*4.2)>.36?"#ffe296":"#ff9400":mo("trail",n)}var Gi=[{id:"bara",type:"outfit",name:"Ember",price:0,description:"A bright alpine shell with charcoal panels."},{id:"arktik",type:"outfit",name:"Frost",price:140,description:"A knitted cap and a fleece-lined collar."},{id:"obsidian",type:"outfit",name:"Obsidian",price:270,description:"Dark shoulder guards and a gold-edged cape."},{id:"santa",type:"outfit",name:"Santa",price:450,description:"A scarlet coat, white trim and a pom-pom hat."},{id:"street",type:"outfit",name:"Street",price:190,description:"A heather gray hoodie with loose blue jeans."},{id:"flannel",type:"outfit",name:"Lumberjack",price:330,description:"A plaid jacket, trapper hat and canvas pack."},{id:"racer",type:"outfit",name:"Volt",price:390,description:"Lime shoulder pads and a racing pack."},{id:"cosmic",type:"outfit",name:"Nebula",price:540,description:"A violet shell and a ringed planet backpack."},{id:"tux",type:"outfit",name:"Tuxedo",price:480,description:"A tailored tailcoat, red bow tie and top hat."},{id:"alien",type:"outfit",name:"Alien",price:900,description:"A lime alien mask and a twin jet pack."},{id:"pirate",type:"outfit",name:"Pirate",price:750,description:"A feathered tricorn and a gold-trimmed coat."},{id:"panda",type:"outfit",name:"Red Panda",price:620,description:"A red panda hood and a fluffy ringed tail."},{id:"glacier",type:"ski",name:"Glacier",price:0,description:"Long alpine skis with rounded blue tips."},{id:"inferno",type:"ski",name:"Inferno",price:90,description:"Flame graphics on pointed racing skis."},{id:"aurora",type:"ski",name:"Aurora",price:155,description:"Broad twin tips with a violet crescent."},{id:"candy",type:"ski",name:"Candy Cane",price:195,description:"Short, round twin tips in peppermint stripes."},{id:"timber",type:"ski",name:"Timber",price:240,description:"Square walnut tails with brass inlays."},{id:"tidal",type:"ski",name:"Tidal",price:280,description:"Blue powder skis with a deep swallowtail."},{id:"volt",type:"ski",name:"Voltage",price:340,description:"Fins and sharp lime lightning bolts."},{id:"nova",type:"ski",name:"Supernova",price:420,description:"Pink starbursts on flared, split tails."},{id:"cutlass",type:"ski",name:"Cutlass",price:490,description:"Curved blades with brass rails and ruby inlays."},{id:"manta",type:"ski",name:"Manta",price:700,description:"Swept wings and twin turquoise tail fins."},{id:"paws",type:"ski",name:"Paw Print",price:380,description:"Short, paw-shaped skis with amber pads."},{id:"valkyrie",type:"ski",name:"Valkyrie",price:590,description:"Ivory tips and raised golden feathers."},{id:"none",type:"skill",name:"No skill",price:0,description:"Start with only your gear."},{id:"magnet",type:"skill",name:"Magnet",price:20,description:"Pull in nearby coins for the first 15 seconds of every run."},{id:"perisai",type:"skill",name:"Shield",price:35,description:"Block the first collision of each run."},{id:"turbo",type:"skill",name:"Turbo",price:50,description:"Start each run with a full Turbo meter."}],cx=po.flatMap(([n,e,t,i,s])=>t.map((r,o)=>{let a=Zl[n],c=a?o-t.length+a.length:-1,l={athlete:"Choose your skier. Your gear stays on.",helmet:o?"Replaces the costume headpiece.":"Use the headpiece that comes with your outfit.",lens:o?"A mirrored lens replaces a closed costume mask.":"Keep the original goggles or costume mask.",glove:"A matching pair for both hands.",pack:o===0?"Use the pack that comes with your outfit.":o===1?"Remove the backpack.":"Turn the skier to see the pack from the side.",dye:o?"Change the jacket color. Keep your gear.":"Restore the original fabric colors.",trail:"Leave two tracks behind your skis.",cheer:"Celebrate after a big combo or a timed finish."}[n];return{id:n+"-"+o,type:n,name:r,index:o,label:e,description:l,tone:i[o],tier:Yl[s[o]],price:c<0?0:a[c]}})),jl=[...Gi,...cx],$d=new Map(jl.map(n=>[n.id,n])),Qd=[["Basecamp","bara","glacier",0,0,0,0],["Whiteout","arktik","aurora",0,1,1,2],["Aurum","obsidian","valkyrie",4,4,4,7],["North Pole","santa","candy",0,2,1,2],["Riptide","street","tidal",5,5,5,8],["Timberline","flannel","timber",0,0,2,3],["Circuit","racer","volt",2,1,3,4],["Pulse","cosmic","nova",6,6,6,9],["Gala","tux","inferno",0,3,1,1],["Invasion","alien","manta",0,0,3,5],["Black Flag","pirate","cutlass",0,4,0,3],["Wildwood","panda","paws",0,0,2,1]].map(([n,e,t,i,s,r,o],a)=>{let c=[e,t,"helmet-"+i,"lens-"+s,"glove-"+r,"pack-"+o].map(u=>$d.get(u)),l=c.reduce((u,h)=>u+h.price,0);return{id:"set-"+e,type:"set",name:n,index:a,pieces:c,price:l,tier:Ss({price:l}),description:c.map(u=>u.name).join(" \xB7 ")}}),Qs=[...Qd,...jl],$l=new Map(Qs.map(n=>[n.id,n])),Ql="snowRush.wallet.v1",Kl=Gi.filter(n=>n.price===0);function lx(n){let e;try{e=JSON.parse(n)}catch{}let t=Number.isSafeInteger(e?.balance)&&e.balance>=0?e.balance:0,i=new Set(Array.isArray(e?.owned)?e.owned:[]),s=jl.filter(a=>a.price===0?!a.label:i.has(a.id)).map(a=>a.id),r={};for(let{id:a,type:c}of Kl){let l=e?.equipped?.[c];r[c]=s.includes(l)&&$l.get(l)?.type===c?l:a}let o=e?.look?$s(e.look):jd();for(let a of Object.keys(o)){let c=a+"-"+o[a];$d.get(c).price&&!s.includes(c)&&(o[a]=0)}return{balance:t,owned:s,equipped:r,look:o}}var kt={balance:0,owned:Kl.map(n=>n.id),equipped:Object.fromEntries(Kl.map(n=>[n.type,n.id]))},ri=$s(),Hi=!0,Jl;function er(){if(Hi)try{let n=localStorage.getItem(Ql);if(n!==Jl){let{look:e,...t}=lx(n);Object.assign(kt,t),ri=e,Jl=n}}catch{Hi=!1}}function ep(){if(Hi)try{let n=JSON.stringify({...kt,look:ri});localStorage.setItem(Ql,n),Jl=n}catch{Hi=!1}}er();globalThis.addEventListener?.("storage",n=>{(n.key===Ql||n.key===null)&&er()});function tp(n){return!Number.isSafeInteger(n)||n<=0||(er(),!Number.isSafeInteger(kt.balance+n))?!1:(kt.balance+=n,ep(),!0)}function En(n){return n.pieces?n.pieces.every(En):n.price===0||kt.owned.includes(n.id)}function As(n){return n.pieces?n.pieces.reduce((e,t)=>e+As(t),0):En(n)?0:n.price}function go(n){return n.pieces?!ri.dye&&n.pieces.every(go):n.label?ri[n.type]===n.index:kt.equipped[n.type]===n.id}function eu(n){let e={...kt.equipped,look:{...ri}};if(!n)return e;n.pieces&&(e.look.dye=0);for(let t of n.pieces||[n])t.label?e.look[t.type]=t.index:e[t.type]=t.id;return e}function tu(n){let{look:e,...t}=eu(n);return ri=e,kt.equipped=t,ep(),!0}function np(n){er();let e=$l.get(n);return!!e&&En(e)&&tu(e)}function ip(n,e){er();let t=$l.get(n);if(!t||En(t))return!1;let i=As(t);if(kt.balance<i||e!==void 0&&i!==e)return!1;kt.balance-=i;for(let s of t.pieces||[t])En(s)||kt.owned.push(s.id);return tu(t)}function sp(){er(),ri=$s(),tu(Qd[0])}var lt=n=>document.getElementById(n);function rp({screen:n,renderer:e,home:t,switchMenu:i,ambience:s,render:r,enableAudio:o,chime:a,touchButton:c}){function l(R){return'<svg aria-hidden="true"><use href="#'+R+'"/></svg>'}function u(R){let{id:H,type:F}=R;if(F==="trail"){let Y=["#d6e9ff","#1ec5ff","#ff5819","#01ebb4","#ffce37"][R.index];return'<svg class="art" viewBox="0 0 60 60" aria-hidden="true"><path stroke="'+Y+'" fill="none" stroke-width="5" stroke-linecap="round" d="M8 53C55 34 -6 24 34 7"/><path stroke="'+(R.index===3?"#bd8aff":Y)+'" fill="none" stroke-width="5" stroke-linecap="round" d="M25 53C72 34 11 24 51 7"/></svg>'}if(F==="pack"&&R.index<2)return'<svg class="art empty" viewBox="0 0 24 24" aria-hidden="true"><path class="stroke" d="'+(R.index?"M4 4l16 16 M12 2a10 10 0 1 0 .01 0":"M5 21V9a7 5 0 0 1 14 0v12ZM9 5V2h6v3M8 20v-7h8v7M9 9h6")+'"/></svg>';let B=["set","helmet","lens","glove","pack","athlete","cheer","dye"].indexOf(F);if(B>=0){let Y='<i aria-hidden="true" class="art accessory" style="background-position:'+R.index*100/11+"% "+B*100/7+'%"></i>';return B===0?'<span class="art combo">'+Y+u(R.pieces[1])+"</span>":Y}return F!=="skill"?'<i aria-hidden="true" class="art model" style="background-position:'+Gi.filter(le=>le.type===F).findIndex(le=>le.id===H)*100/11+"% "+(F==="ski"?20:0)+'%"></i>':'<svg class="art" viewBox="0 0 60 60" aria-hidden="true">'+{none:'<circle cx="30" cy="30" r="20" fill="none" stroke="#aac3d9" stroke-width="4"/><path d="m16 16 28 28" stroke="#aac3d9" stroke-width="4"/>',magnet:'<g transform="rotate(35 30 30)" fill="none" stroke-width="12"><path d="M13 7v24a17 17 0 0 0 34 0V7" stroke="#ff4b26"/><path d="M13 7v12M47 7v12" stroke="#f5fbff"/></g>',perisai:'<path fill="#1eaced" stroke="#9df4ff" stroke-width="4" d="M30 4 8 12V24Q8 43 30 56 52 43 52 24V12Z"/><path stroke="#fff" stroke-width="5" d="m18 26 9 9 14-15" fill="none"/>',turbo:'<use width="58" height="58" fill="#ffce58" href="#bolt"/>'}[H]+"</svg>"}let h=[["kit","My kit"],["set","Sets"],["outfit","Outfits"],["ski","Skis"],["gear","Gear",["helmet","lens","glove","pack"]],["style","Style",["athlete","dye","trail","cheer"]],["skill","Skills"]],f={set:"Set",outfit:"Outfit",ski:"Skis",helmet:"Helmet",lens:"Goggles",glove:"Gloves",pack:"Backpack",athlete:"Skier",dye:"Color",trail:"Trail",cheer:"Celebration",skill:"Skill"},d={helmet:"Helmets",lens:"Goggles",glove:"Gloves",pack:"Packs",athlete:"Skier",dye:"Colors",trail:"Trails",cheer:"Celebrations"},g={gear:"helmet",style:"athlete"},x=R=>Qs.find(H=>H.type===R&&go(H)),m=!1,p="set",b=null,v=.51,_=null,A=0,S=null,T=new Map;function E(R,H,F){let B=document.createElement("button");B.dataset.type=H,B.textContent=F,B.onclick=()=>w(g[H]||H),lt(R).append(B)}for(let[R,H,F]of h)if(E("categories",R,H),F)for(let B of F)E("subtabs",B,d[B]);for(let R of Qs){let H=document.createElement("button");H.className="item",H.dataset.id=R.id,R.type!=="skill"&&R.type!=="athlete"&&(H.dataset.tier=Ss(R),H.title=R.name+" \xB7 "+Ss(R)),H.innerHTML=u(R)+"<span>"+R.name+'</span><span class="status"></span>',H.onclick=()=>{b=R,p==="athlete"&&(v=R.index?.93:.36),k()},lt("items").append(H),T.set(R,H)}let y=new Map;for(let[R,H]of Object.entries(f)){let F=document.createElement("button");F.className="item kitCard",F.dataset.slot=R,F.onclick=()=>w(R),lt("items").append(F),y.set(R,F)}function M(R){let H=n()==="shop";m=R,i("shop"),s(),lt("storeTitle").textContent=R?"Locker":"Shop",lt("shop").setAttribute("aria-label",lt("storeTitle").textContent),H?k():(S=null,w(R?"kit":"set"))}function w(R,H,F=null){R==="set"&&S&&(H=S),S=F,lt("done").textContent=F?"Back to set":"Done",p=R;let[B,,W]=h.find(([Y,,le])=>Y===R||le?.includes(R));W&&(g[B]=R),b=H||x(R)||Qs.find(Y=>Y.type===R),v={ski:.98,glove:.66,pack:Math.PI-.24,trail:Math.PI-.28,lens:.27,helmet:.69}[R]??.43,_=null;for(let Y of lt("categories").children)Y.setAttribute("aria-pressed",String(Y.dataset.type===B));for(let Y of lt("subtabs").children)Y.hidden=!W?.includes(Y.dataset.type),Y.setAttribute("aria-pressed",String(R===Y.dataset.type));lt("subtabs").hidden=!W,lt("rack").scrollTop=0,k()}function L(R,H){let F=eu(b);R.preview({...F,focus:p},v,p==="ski",H)}function P(R){let H=lt("kitParts");if(H.replaceChildren(),H.hidden=!R?.pieces,lt("progress").textContent="",!!R?.pieces){lt("progress").textContent=R.pieces.filter(En).length+"/6 owned";for(let F of R.pieces){let B=document.createElement("button"),W=f[F.type]+" \xB7 "+F.name;B.title=W,B.dataset.piece=F.id;let Y=En(F)?"Owned":As(F)+" coins";B.setAttribute("aria-label",W+" \xB7 "+Y),B.innerHTML=u(F)+"<em>"+f[F.type]+"</em><span>"+F.name+"</span><small>"+(En(F)?l("check"):l("coin")+As(F))+"</small>",B.onclick=()=>{w(F.type,F,R),T.get(F).focus({preventScroll:!0})},c(B),H.append(B)}}}function k(R=""){let H=p==="kit",F=p==="set",B=lt("purchase");lt("coins").textContent=kt.balance,lt("storage").hidden=Hi,lt("stock").dataset.category=p,lt("stock").classList.toggle("locker",m),lt("items").dataset.category=p,lt("feedback").textContent=R,lt("feedback").hidden=!R;let W=Qs.filter(Y=>H?Y.type==="set":Y.type===p);lt("collected").textContent=W.filter(En).length+" / "+W.length+(H?" sets owned":" owned");for(let[Y,le]of T){if(le.hidden=Y.type!==p,le.hidden)continue;let xe=En(Y),G=go(Y);le.setAttribute("aria-pressed",String(Y===b));let se=le.lastElementChild;se.className="status "+(G?"active":xe?"":"price"),se.innerHTML=G?l("check")+"Equipped":xe?"Owned":l("coin")+As(Y)}for(let[Y,le]of y){if(le.hidden=!H,!H)continue;let xe=x(Y),G=xe?u(Y==="dye"&&!xe.index?x("outfit"):xe):'<svg class="art empty"><use href="#jacket"/></svg>';le.innerHTML=G+"<span>"+f[Y]+"</span><b>"+(xe?.name||"Custom")+"</b>",le.title="Change "+f[Y].toLowerCase()}if(P(b),B.hidden=!b,lt("resetLook").hidden=!H,H)lt("description").textContent="Select a slot to change it. Equip a set or mix individual pieces.";else{let Y=go(b),le=En(b);A=As(b);let xe=A-kt.balance,G=p==="skill"||p==="athlete"?"":'<strong data-tier="'+Ss(b)+'">'+Ss(b)+"</strong>";lt("description").innerHTML=G+(F?"<b>"+b.name+"</b>":b.description),B.disabled=Y||!le&&!m&&xe>0,B.innerHTML=Y?l("check")+"Equipped":le?F?"Equip set":"Equip":m?"View in Shop "+l("bag"):xe>0?"Need "+xe+" more "+(xe===1?"coin":"coins"):"Buy & equip "+l("coin")+A}r()}lt("purchase").onclick=()=>{if(!b)return;let R=En(b);if(m&&!R){M(!1);return}let H=R?np(b.id):ip(b.id,A);H&&(o(),a()),k(H?b.name+(R?" equipped.":" purchased and equipped."):"Balance updated. Check the price and try again.")},lt("tab-lock").onclick=()=>M(!0),lt("endShop").onclick=lt("tab-store").onclick=()=>M(!1),lt("done").onclick=()=>S?w("set"):t(),lt("resetLook").onclick=()=>{sp(),k("Default gear restored. Your purchases are safe.")},lt("rotateL").onclick=()=>{v-=e().lite?Math.PI:Math.PI/4,r()},lt("rotateR").onclick=()=>{v+=e().lite?Math.PI:Math.PI/4,r()};function V(R){R.addEventListener("pointerdown",H=>{n()!=="shop"||_||(_={x:H.clientX,id:H.pointerId,a:v},R.setPointerCapture(H.pointerId))}),R.addEventListener("pointermove",H=>{n()!=="shop"||H.pointerId!==_?.id||(v=_.a+(H.clientX-_.x)*.013,r())}),R.addEventListener("lostpointercapture",()=>_=null)}return window.addEventListener("storage",()=>{n()==="shop"&&k(),n()==="home"&&(lt("coins").textContent=kt.balance)}),{get inLocker(){return m},get category(){return p},wireShop:V,drawShop:L,rotate(R){v+=R,r()}}}var yo=Math.ceil(8.8),_o=.0093,op=[[82,.003],[104,.015]],ap=n=>op.reduce((e,[t,i])=>e+i*Math.max(0,n-t)**2,0),nu=op.map(([n,e],t)=>`float bend${t}=max(0.,ahead-${n}.);${t?"dropY+=":"float dropY="}${e}*bend${t}*bend${t};`).join(`
`);function xo(n,e,t){let i=Math.min(1,Math.max(0,(t-n)/(e-n)));return i*i*(3-2*i)}var fi=n=>1-xo(68,154,n);function cp(n,e,t){let i=e?0:1-xo(14,27,n),s=t?1:1-xo(e?13:30,e?26:49,n);return[i,s]}function Mn(n,e=!1){e&&(n.transparent=!0,n.forceSinglePass=!0);let t=n.onBeforeCompile,i=n.customProgramCacheKey();return n.customProgramCacheKey=()=>i+" downhill "+e,n.onBeforeCompile=function(s,r){t.call(this,s,r);let o=e?`varying vec2 treeBand;
`:"";s.vertexShader=o+(e?`attribute vec2 lodBand;
`:"")+s.vertexShader.replace("#include <project_vertex>",`
   #include <project_vertex>
   float ahead=-dot(viewMatrix[2].xyz,mvPosition.xyz);
   ${nu}
   mvPosition.xyz-=viewMatrix[1].xyz*dropY;
   gl_Position=projectionMatrix*mvPosition;
   ${e?"treeBand=lodBand;":""}`),e&&(s.fragmentShader=o+s.fragmentShader.replace("#include <opaque_fragment>",`
   #include <opaque_fragment>
   gl_FragColor.a=treeBand.y-treeBand.x;`))},n}var Wi=[["Aruna Peak",0],["Pine Hollow",500],["Alpine Village",1500],["Crystal Caves",2500],["Timber Gorge",3500],["Aurora Ridge",5e3]],Ft=n=>n<400?0:n<1200?1:n<2e3?2:n<2800?3:n<4e3?4:5,lp=n=>Wi[n][1]/1.25,Nt=n=>n>=2800&&n<4e3&&(n-2800)%240<144,iu=78;function up(n,e,t){let i=n.forks[0];if(!i)return;let s=n.d-i.d;if(s<0)return;if(s>iu+10){n.forks.shift();return}if(i.side||(i.side=Math.abs(n.u)>.6?Math.sign(n.u):Math.abs(e)>.35?Math.sign(e):-i.expert,n.runs[i.side===i.expert?1:0]++),s>=iu)return;let r=Math.min(1,s/12,(iu-s)/9),o=r*r*(3-2*r)*2.34;n.u*i.side<o&&(n.u=i.side*o,n.offsetV*i.side<0&&(n.offsetV=0)),s<14&&n.u*i.side<4.48&&Math.abs(e)<.18&&(n.u+=i.side*(4.48-n.u*i.side)*(1-Math.exp(-t*3.7)))}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var ux=0,hp=1,hx=2;var k0=1,rf=2,_i=3,Bn=0,bn=1,bt=2,es=0,ts=1,fp=2,dp=3,pp=4,fx=5,Ds=100,dx=101,px=102,mx=103,gx=104,xx=200,yx=201,_x=202,vx=203,zu=204,Vu=205,Mx=206,bx=207,Sx=208,wx=209,Ax=210,Tx=211,Ex=212,Rx=213,Cx=214,Hu=0,Gu=1,Wu=2,Tr=3,Xu=4,qu=5,Yu=6,Zu=7,qc=0,Ix=1,Px=2,ns=0,Lx=1,Dx=2,Ux=3,Nx=4,kx=5,Fx=6,Ox=7,mp="attached",Bx="detached",F0=300,Er=301,Rr=302,Ku=303,Ju=304,Yc=306,Qn=1e3,Mi=1001,zo=1002,rn=1003,of=1004;var vr=1005;var Vt=1006,Do=1007;var nn=1008,O0=1008,wi=1009,B0=1010,z0=1011,Vo=1012,af=1013,Ns=1014,$n=1015,ea=1016,cf=1017,lf=1018,Cr=1020,V0=35902,H0=1021,G0=1022,sn=1023,W0=1024,X0=1025,Sr=1026,Ir=1027,uf=1028,hf=1029,q0=1030,ff=1031;var df=1033,nc=33776,ic=33777,sc=33778,rc=33779,ju=35840,$u=35841,Qu=35842,eh=35843,th=36196,nh=37492,ih=37496,sh=37808,rh=37809,oh=37810,ah=37811,ch=37812,lh=37813,uh=37814,hh=37815,fh=37816,dh=37817,ph=37818,mh=37819,gh=37820,xh=37821,oc=36492,yh=36494,_h=36495,Y0=36283,vh=36284,Mh=36285,bh=36286;var Pr=2300,Lr=2301,su=2302,gp=2400,xp=2401,yp=2402,zx=2500;var Z0=0,Zc=1,ta=2,Vx=3200,Hx=3201;var Kc=0,Gx=1,ji="",_t="srgb",cn="srgb-linear",Jc="linear",Mt="srgb";var tr=7680;var _p=519,Wx=512,Xx=513,qx=514,K0=515,Yx=516,Zx=517,Kx=518,Jx=519,Sh=35044,Dn=35048;var vp="300 es",bi=2e3,ac=2001,is=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Mp=1234567,Uo=Math.PI/180,Dr=180/Math.PI;function On(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]+"-"+en[e&255]+en[e>>8&255]+"-"+en[e>>16&15|64]+en[e>>24&255]+"-"+en[t&63|128]+en[t>>8&255]+"-"+en[t>>16&255]+en[t>>24&255]+en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]).toLowerCase()}function qt(n,e,t){return Math.max(e,Math.min(t,n))}function pf(n,e){return(n%e+e)%e}function jx(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function $x(n,e,t){return n!==e?(t-n)/(e-n):0}function No(n,e,t){return(1-t)*n+t*e}function Qx(n,e,t,i){return No(n,e,1-Math.exp(-t*i))}function e1(n,e=1){return e-Math.abs(pf(n,e*2)-e)}function t1(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function n1(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function i1(n,e){return n+Math.floor(Math.random()*(e-n+1))}function s1(n,e){return n+Math.random()*(e-n)}function r1(n){return n*(.5-Math.random())}function o1(n){n!==void 0&&(Mp=n);let e=Mp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function a1(n){return n*Uo}function c1(n){return n*Dr}function l1(n){return(n&n-1)===0&&n!==0}function u1(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function h1(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function f1(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+i)/2),u=o((e+i)/2),h=r((e-i)/2),f=o((e-i)/2),d=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":n.set(a*u,c*h,c*f,a*l);break;case"YZY":n.set(c*f,a*u,c*h,a*l);break;case"ZXZ":n.set(c*h,c*f,a*u,a*l);break;case"XZX":n.set(a*u,c*g,c*d,a*l);break;case"YXY":n.set(c*d,a*u,c*g,a*l);break;case"ZYZ":n.set(c*g,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function jn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function yt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var hs={DEG2RAD:Uo,RAD2DEG:Dr,generateUUID:On,clamp:qt,euclideanModulo:pf,mapLinear:jx,inverseLerp:$x,lerp:No,damp:Qx,pingpong:e1,smoothstep:t1,smootherstep:n1,randInt:i1,randFloat:s1,randFloatSpread:r1,seededRandom:o1,degToRad:a1,radToDeg:c1,isPowerOfTwo:l1,ceilPowerOfTwo:u1,floorPowerOfTwo:h1,setQuaternionFromProperEuler:f1,normalize:yt,denormalize:jn},_e=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(qt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Je=class n{constructor(e,t,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],h=i[7],f=i[2],d=i[5],g=i[8],x=s[0],m=s[3],p=s[6],b=s[1],v=s[4],_=s[7],A=s[2],S=s[5],T=s[8];return r[0]=o*x+a*b+c*A,r[3]=o*m+a*v+c*S,r[6]=o*p+a*_+c*T,r[1]=l*x+u*b+h*A,r[4]=l*m+u*v+h*S,r[7]=l*p+u*_+h*T,r[2]=f*x+d*b+g*A,r[5]=f*m+d*v+g*S,r[8]=f*p+d*_+g*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-i*r*u+i*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,f=a*c-u*r,d=l*r-o*c,g=t*h+i*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=h*x,e[1]=(s*l-u*i)*x,e[2]=(a*i-s*o)*x,e[3]=f*x,e[4]=(u*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(i*c-l*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ru.makeScale(e,t)),this}rotate(e){return this.premultiply(ru.makeRotation(-e)),this}translate(e,t){return this.premultiply(ru.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ru=new Je;function J0(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ho(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function d1(){let n=Ho("canvas");return n.style.display="block",n}var bp={};function Po(n){n in bp||(bp[n]=!0,console.warn(n))}function p1(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function m1(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function g1(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var at={enabled:!0,workingColorSpace:cn,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Mt&&(n.r=Si(n.r),n.g=Si(n.g),n.b=Si(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Mt&&(n.r=wr(n.r),n.g=wr(n.g),n.b=wr(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===ji?Jc:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Si(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function wr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Sp=[.64,.33,.3,.6,.15,.06],wp=[.2126,.7152,.0722],Ap=[.3127,.329],Tp=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ep=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);at.define({[cn]:{primaries:Sp,whitePoint:Ap,transfer:Jc,toXYZ:Tp,fromXYZ:Ep,luminanceCoefficients:wp,workingColorSpaceConfig:{unpackColorSpace:_t},outputColorSpaceConfig:{drawingBufferColorSpace:_t}},[_t]:{primaries:Sp,whitePoint:Ap,transfer:Mt,toXYZ:Tp,fromXYZ:Ep,luminanceCoefficients:wp,outputColorSpaceConfig:{drawingBufferColorSpace:_t}}});var nr,wh=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{nr===void 0&&(nr=Ho("canvas")),nr.width=e.width,nr.height=e.height;let i=nr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=nr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ho("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Si(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Si(t[i]/255)*255):t[i]=Si(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},x1=0,cc=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:x1++}),this.uuid=On(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ou(s[o].image)):r.push(ou(s[o]))}else r=ou(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function ou(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?wh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var y1=0,Yt=class n extends is{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Mi,s=Mi,r=Vt,o=nn,a=sn,c=wi,l=n.DEFAULT_ANISOTROPY,u=ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:y1++}),this.uuid=On(),this.name="",this.source=new cc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new _e(0,0),this.repeat=new _e(1,1),this.center=new _e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==F0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Qn:e.x=e.x-Math.floor(e.x);break;case Mi:e.x=e.x<0?0:1;break;case zo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Qn:e.y=e.y-Math.floor(e.y);break;case Mi:e.y=e.y<0?0:1;break;case zo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=F0;Yt.DEFAULT_ANISOTROPY=1;var dt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,_=(d+1)/2,A=(p+1)/2,S=(u+f)/4,T=(h+x)/4,E=(g+m)/4;return v>_&&v>A?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=S/i,r=T/i):_>A?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=S/s,r=E/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=T/r,s=E/r),this.set(i,s,r,t),this}let b=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(h-x)/b,this.z=(f-u)/b,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ah=class extends is{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Yt(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new cc(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ai=class extends Ah{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},lc=class extends Yt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Th=class extends Yt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Sn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],u=i[s+2],h=i[s+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=x;return}if(h!==x||c!==f||l!==d||u!==g){let m=1-a,p=c*f+l*d+u*g+h*x,b=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let A=Math.sqrt(v),S=Math.atan2(A,p*b);m=Math.sin(m*S)/A,a=Math.sin(a*S)/A}let _=a*b;if(c=c*m+f*_,l=l*m+d*_,u=u*m+g*_,h=h*m+x*_,m===1-a){let A=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=A,l*=A,u*=A,h*=A}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],u=i[s+3],h=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+u*h+c*d-l*f,e[t+1]=c*g+u*f+l*h-a*d,e[t+2]=l*g+u*d+a*f-c*h,e[t+3]=u*g-a*h-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(s/2),h=a(r/2),f=c(i/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"YZX":this._x=f*u*h+l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h-f*d*g;break;case"XZY":this._x=f*u*h-l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=i+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>h){let d=2*Math.sqrt(1+i-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-i-h);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-i*l,this._z=r*u+o*l+i*c-s*a,this._w=o*u-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=o*h+this._w*f,this._x=i*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Rp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Rp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),u=2*(a*t-r*s),h=2*(r*i-o*t);return this.x=t+c*l+o*h-a*u,this.y=i+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return au.copy(this).projectOnVector(e),this.sub(au)}reflect(e){return this.sub(au.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(qt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},au=new O,Rp=new Sn,zn=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Zn):Zn.fromBufferAttribute(r,o),Zn.applyMatrix4(e.matrixWorld),this.expandByPoint(Zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Sa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Sa.copy(i.boundingBox)),Sa.applyMatrix4(e.matrixWorld),this.union(Sa)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Zn),Zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(vo),wa.subVectors(this.max,vo),ir.subVectors(e.a,vo),sr.subVectors(e.b,vo),rr.subVectors(e.c,vo),Xi.subVectors(sr,ir),qi.subVectors(rr,sr),Ts.subVectors(ir,rr);let t=[0,-Xi.z,Xi.y,0,-qi.z,qi.y,0,-Ts.z,Ts.y,Xi.z,0,-Xi.x,qi.z,0,-qi.x,Ts.z,0,-Ts.x,-Xi.y,Xi.x,0,-qi.y,qi.x,0,-Ts.y,Ts.x,0];return!cu(t,ir,sr,rr,wa)||(t=[1,0,0,0,1,0,0,0,1],!cu(t,ir,sr,rr,wa))?!1:(Aa.crossVectors(Xi,qi),t=[Aa.x,Aa.y,Aa.z],cu(t,ir,sr,rr,wa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(di),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},di=[new O,new O,new O,new O,new O,new O,new O,new O],Zn=new O,Sa=new zn,ir=new O,sr=new O,rr=new O,Xi=new O,qi=new O,Ts=new O,vo=new O,wa=new O,Aa=new O,Es=new O;function cu(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Es.fromArray(n,r);let a=s.x*Math.abs(Es.x)+s.y*Math.abs(Es.y)+s.z*Math.abs(Es.z),c=e.dot(Es),l=t.dot(Es),u=i.dot(Es);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var _1=new zn,Mo=new O,lu=new O,pn=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):_1.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Mo.subVectors(e,this.center);let t=Mo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Mo,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(lu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Mo.copy(e.center).add(lu)),this.expandByPoint(Mo.copy(e.center).sub(lu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},pi=new O,uu=new O,Ta=new O,Yi=new O,hu=new O,Ea=new O,fu=new O,Ur=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,pi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=pi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(pi.copy(this.origin).addScaledVector(this.direction,t),pi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){uu.copy(e).add(t).multiplyScalar(.5),Ta.copy(t).sub(e).normalize(),Yi.copy(this.origin).sub(uu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ta),a=Yi.dot(this.direction),c=-Yi.dot(Ta),l=Yi.lengthSq(),u=Math.abs(1-o*o),h,f,d,g;if(u>0)if(h=o*c-a,f=o*a-c,g=r*u,h>=0)if(f>=-g)if(f<=g){let x=1/u;h*=x,f*=x,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-g?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=g?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(uu).addScaledVector(Ta,f),d}intersectSphere(e,t){pi.subVectors(e.center,this.origin);let i=pi.dot(this.direction),s=pi.dot(pi)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,pi)!==null}intersectTriangle(e,t,i,s,r){hu.subVectors(t,e),Ea.subVectors(i,e),fu.crossVectors(hu,Ea);let o=this.direction.dot(fu),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Yi.subVectors(this.origin,e);let c=a*this.direction.dot(Ea.crossVectors(Yi,Ea));if(c<0)return null;let l=a*this.direction.dot(hu.cross(Yi));if(l<0||c+l>o)return null;let u=-a*Yi.dot(fu);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ze=class n{constructor(e,t,i,s,r,o,a,c,l,u,h,f,d,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,u,h,f,d,g,x,m)}set(e,t,i,s,r,o,a,c,l,u,h,f,d,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/or.setFromMatrixColumn(e,0).length(),r=1/or.setFromMatrixColumn(e,1).length(),o=1/or.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,g=a*u,x=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+g*l,t[5]=f-x*l,t[9]=-a*c,t[2]=x-f*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*u,d=c*h,g=l*u,x=l*h;t[0]=f+x*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-g,t[6]=x+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*u,d=c*h,g=l*u,x=l*h;t[0]=f-x*a,t[4]=-o*h,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*u,t[9]=x-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*u,d=o*h,g=a*u,x=a*h;t[0]=c*u,t[4]=g*l-d,t[8]=f*l+x,t[1]=c*h,t[5]=x*l+f,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,g=a*c,x=a*l;t[0]=c*u,t[4]=x-f*h,t[8]=g*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*h+g,t[10]=f-x*h}else if(e.order==="XZY"){let f=o*c,d=o*l,g=a*c,x=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+x,t[5]=o*u,t[9]=d*h-g,t[2]=g*h-d,t[6]=a*u,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(v1,e,M1)}lookAt(e,t,i){let s=this.elements;return Rn.subVectors(e,t),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),Zi.crossVectors(i,Rn),Zi.lengthSq()===0&&(Math.abs(i.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),Zi.crossVectors(i,Rn)),Zi.normalize(),Ra.crossVectors(Rn,Zi),s[0]=Zi.x,s[4]=Ra.x,s[8]=Rn.x,s[1]=Zi.y,s[5]=Ra.y,s[9]=Rn.y,s[2]=Zi.z,s[6]=Ra.z,s[10]=Rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],h=i[5],f=i[9],d=i[13],g=i[2],x=i[6],m=i[10],p=i[14],b=i[3],v=i[7],_=i[11],A=i[15],S=s[0],T=s[4],E=s[8],y=s[12],M=s[1],w=s[5],L=s[9],P=s[13],k=s[2],V=s[6],R=s[10],H=s[14],F=s[3],B=s[7],W=s[11],Y=s[15];return r[0]=o*S+a*M+c*k+l*F,r[4]=o*T+a*w+c*V+l*B,r[8]=o*E+a*L+c*R+l*W,r[12]=o*y+a*P+c*H+l*Y,r[1]=u*S+h*M+f*k+d*F,r[5]=u*T+h*w+f*V+d*B,r[9]=u*E+h*L+f*R+d*W,r[13]=u*y+h*P+f*H+d*Y,r[2]=g*S+x*M+m*k+p*F,r[6]=g*T+x*w+m*V+p*B,r[10]=g*E+x*L+m*R+p*W,r[14]=g*y+x*P+m*H+p*Y,r[3]=b*S+v*M+_*k+A*F,r[7]=b*T+v*w+_*V+A*B,r[11]=b*E+v*L+_*R+A*W,r[15]=b*y+v*P+_*H+A*Y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],d=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*c*h-s*l*h-r*a*f+i*l*f+s*a*d-i*c*d)+x*(+t*c*d-t*l*f+r*o*f-s*o*d+s*l*u-r*c*u)+m*(+t*l*h-t*a*d-r*o*h+i*o*d+r*a*u-i*l*u)+p*(-s*a*u-t*c*h+t*a*f+s*o*h-i*o*f+i*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],d=e[11],g=e[12],x=e[13],m=e[14],p=e[15],b=h*m*l-x*f*l+x*c*d-a*m*d-h*c*p+a*f*p,v=g*f*l-u*m*l-g*c*d+o*m*d+u*c*p-o*f*p,_=u*x*l-g*h*l+g*a*d-o*x*d-u*a*p+o*h*p,A=g*h*c-u*x*c-g*a*f+o*x*f+u*a*m-o*h*m,S=t*b+i*v+s*_+r*A;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/S;return e[0]=b*T,e[1]=(x*f*r-h*m*r-x*s*d+i*m*d+h*s*p-i*f*p)*T,e[2]=(a*m*r-x*c*r+x*s*l-i*m*l-a*s*p+i*c*p)*T,e[3]=(h*c*r-a*f*r-h*s*l+i*f*l+a*s*d-i*c*d)*T,e[4]=v*T,e[5]=(u*m*r-g*f*r+g*s*d-t*m*d-u*s*p+t*f*p)*T,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*p-t*c*p)*T,e[7]=(o*f*r-u*c*r+u*s*l-t*f*l-o*s*d+t*c*d)*T,e[8]=_*T,e[9]=(g*h*r-u*x*r-g*i*d+t*x*d+u*i*p-t*h*p)*T,e[10]=(o*x*r-g*a*r+g*i*l-t*x*l-o*i*p+t*a*p)*T,e[11]=(u*a*r-o*h*r-u*i*l+t*h*l+o*i*d-t*a*d)*T,e[12]=A*T,e[13]=(u*x*s-g*h*s+g*i*f-t*x*f-u*i*m+t*h*m)*T,e[14]=(g*a*s-o*x*s-g*i*c+t*x*c+o*i*m-t*a*m)*T,e[15]=(o*h*s-u*a*s+u*i*c-t*h*c-o*i*f+t*a*f)*T,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+i,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,f=r*l,d=r*u,g=r*h,x=o*u,m=o*h,p=a*h,b=c*l,v=c*u,_=c*h,A=i.x,S=i.y,T=i.z;return s[0]=(1-(x+p))*A,s[1]=(d+_)*A,s[2]=(g-v)*A,s[3]=0,s[4]=(d-_)*S,s[5]=(1-(f+p))*S,s[6]=(m+b)*S,s[7]=0,s[8]=(g+v)*T,s[9]=(m-b)*T,s[10]=(1-(f+x))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=or.set(s[0],s[1],s[2]).length(),o=or.set(s[4],s[5],s[6]).length(),a=or.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Kn.copy(this);let l=1/r,u=1/o,h=1/a;return Kn.elements[0]*=l,Kn.elements[1]*=l,Kn.elements[2]*=l,Kn.elements[4]*=u,Kn.elements[5]*=u,Kn.elements[6]*=u,Kn.elements[8]*=h,Kn.elements[9]*=h,Kn.elements[10]*=h,t.setFromRotationMatrix(Kn),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=bi){let c=this.elements,l=2*r/(t-e),u=2*r/(i-s),h=(t+e)/(t-e),f=(i+s)/(i-s),d,g;if(a===bi)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===ac)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=bi){let c=this.elements,l=1/(t-e),u=1/(i-s),h=1/(o-r),f=(t+e)*l,d=(i+s)*u,g,x;if(a===bi)g=(o+r)*h,x=-2*h;else if(a===ac)g=r*h,x=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},or=new O,Kn=new Ze,v1=new O(0,0,0),M1=new O(1,1,1),Zi=new O,Ra=new O,Rn=new O,Cp=new Ze,Ip=new Sn,on=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-qt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(qt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-qt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(qt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Cp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Cp,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ip.setFromEuler(this),this.setFromQuaternion(Ip,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};on.DEFAULT_ORDER="XYZ";var uc=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},b1=0,Pp=new O,ar=new Sn,mi=new Ze,Ca=new O,bo=new O,S1=new O,w1=new Sn,Lp=new O(1,0,0),Dp=new O(0,1,0),Up=new O(0,0,1),Np={type:"added"},A1={type:"removed"},cr={type:"childadded",child:null},du={type:"childremoved",child:null},ft=class n extends is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:b1++}),this.uuid=On(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new O,t=new on,i=new Sn,s=new O(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ze},normalMatrix:{value:new Je}}),this.matrix=new Ze,this.matrixWorld=new Ze,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new uc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ar.setFromAxisAngle(e,t),this.quaternion.multiply(ar),this}rotateOnWorldAxis(e,t){return ar.setFromAxisAngle(e,t),this.quaternion.premultiply(ar),this}rotateX(e){return this.rotateOnAxis(Lp,e)}rotateY(e){return this.rotateOnAxis(Dp,e)}rotateZ(e){return this.rotateOnAxis(Up,e)}translateOnAxis(e,t){return Pp.copy(e).applyQuaternion(this.quaternion),this.position.add(Pp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Lp,e)}translateY(e){return this.translateOnAxis(Dp,e)}translateZ(e){return this.translateOnAxis(Up,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(mi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ca.copy(e):Ca.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),bo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mi.lookAt(bo,Ca,this.up):mi.lookAt(Ca,bo,this.up),this.quaternion.setFromRotationMatrix(mi),s&&(mi.extractRotation(s.matrixWorld),ar.setFromRotationMatrix(mi),this.quaternion.premultiply(ar.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Np),cr.child=e,this.dispatchEvent(cr),cr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(A1),du.child=e,this.dispatchEvent(du),du.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),mi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),mi.multiply(e.parent.matrixWorld)),e.applyMatrix4(mi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Np),cr.child=e,this.dispatchEvent(cr),cr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bo,e,S1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bo,w1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};ft.DEFAULT_UP=new O(0,1,0);ft.DEFAULT_MATRIX_AUTO_UPDATE=!0;ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Jn=new O,gi=new O,pu=new O,xi=new O,lr=new O,ur=new O,kp=new O,mu=new O,gu=new O,xu=new O,yu=new dt,_u=new dt,vu=new dt,$i=class n{constructor(e=new O,t=new O,i=new O){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Jn.subVectors(e,t),s.cross(Jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Jn.subVectors(s,t),gi.subVectors(i,t),pu.subVectors(e,t);let o=Jn.dot(Jn),a=Jn.dot(gi),c=Jn.dot(pu),l=gi.dot(gi),u=gi.dot(pu),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(l*c-a*u)*f,g=(o*u-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,xi)===null?!1:xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,xi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,xi.x),c.addScaledVector(o,xi.y),c.addScaledVector(a,xi.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return yu.setScalar(0),_u.setScalar(0),vu.setScalar(0),yu.fromBufferAttribute(e,t),_u.fromBufferAttribute(e,i),vu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(yu,r.x),o.addScaledVector(_u,r.y),o.addScaledVector(vu,r.z),o}static isFrontFacing(e,t,i,s){return Jn.subVectors(i,t),gi.subVectors(e,t),Jn.cross(gi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Jn.subVectors(this.c,this.b),gi.subVectors(this.a,this.b),Jn.cross(gi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;lr.subVectors(s,i),ur.subVectors(r,i),mu.subVectors(e,i);let c=lr.dot(mu),l=ur.dot(mu);if(c<=0&&l<=0)return t.copy(i);gu.subVectors(e,s);let u=lr.dot(gu),h=ur.dot(gu);if(u>=0&&h<=u)return t.copy(s);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(i).addScaledVector(lr,o);xu.subVectors(e,r);let d=lr.dot(xu),g=ur.dot(xu);if(g>=0&&d<=g)return t.copy(r);let x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(ur,a);let m=u*g-d*h;if(m<=0&&h-u>=0&&d-g>=0)return kp.subVectors(r,s),a=(h-u)/(h-u+(d-g)),t.copy(s).addScaledVector(kp,a);let p=1/(m+x+f);return o=x*p,a=f*p,t.copy(i).addScaledVector(lr,o).addScaledVector(ur,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},j0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ki={h:0,s:0,l:0},Ia={h:0,s:0,l:0};function Mu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Se=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=at.workingColorSpace){return this.r=e,this.g=t,this.b=i,at.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=at.workingColorSpace){if(e=pf(e,1),t=qt(t,0,1),i=qt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Mu(o,r,e+1/3),this.g=Mu(o,r,e),this.b=Mu(o,r,e-1/3)}return at.toWorkingColorSpace(this,s),this}setStyle(e,t=_t){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_t){let i=j0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Si(e.r),this.g=Si(e.g),this.b=Si(e.b),this}copyLinearToSRGB(e){return this.r=wr(e.r),this.g=wr(e.g),this.b=wr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_t){return at.fromWorkingColorSpace(tn.copy(this),e),Math.round(qt(tn.r*255,0,255))*65536+Math.round(qt(tn.g*255,0,255))*256+Math.round(qt(tn.b*255,0,255))}getHexString(e=_t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.fromWorkingColorSpace(tn.copy(this),t);let i=tn.r,s=tn.g,r=tn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=at.workingColorSpace){return at.fromWorkingColorSpace(tn.copy(this),t),e.r=tn.r,e.g=tn.g,e.b=tn.b,e}getStyle(e=_t){at.fromWorkingColorSpace(tn.copy(this),e);let t=tn.r,i=tn.g,s=tn.b;return e!==_t?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ki),this.setHSL(Ki.h+e,Ki.s+t,Ki.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ki),e.getHSL(Ia);let i=No(Ki.h,Ia.h,t),s=No(Ki.s,Ia.s,t),r=No(Ki.l,Ia.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},tn=new Se;Se.NAMES=j0;var T1=0,an=class extends is{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:T1++}),this.uuid=On(),this.name="",this.blending=ts,this.side=Bn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zu,this.blendDst=Vu,this.blendEquation=Ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Se(0,0,0),this.blendAlpha=0,this.depthFunc=Tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_p,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=tr,this.stencilZFail=tr,this.stencilZPass=tr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ts&&(i.blending=this.blending),this.side!==Bn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==zu&&(i.blendSrc=this.blendSrc),this.blendDst!==Vu&&(i.blendDst=this.blendDst),this.blendEquation!==Ds&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Tr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==_p&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==tr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==tr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==tr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},St=class extends an{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=qc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var zt=new O,Pa=new _e,ct=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Sh,this.updateRanges=[],this.gpuType=$n,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Pa.fromBufferAttribute(this,t),Pa.applyMatrix3(e),this.setXY(t,Pa.x,Pa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=jn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=yt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=jn(t,this.array)),t}setX(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=jn(t,this.array)),t}setY(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=jn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=jn(t,this.array)),t}setW(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),i=yt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),i=yt(i,this.array),s=yt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),i=yt(i,this.array),s=yt(s,this.array),r=yt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Sh&&(e.usage=this.usage),e}};var hc=class extends ct{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var fc=class extends ct{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Xe=class extends ct{constructor(e,t,i){super(new Float32Array(e),t,i)}},E1=0,Fn=new Ze,bu=new ft,hr=new O,Cn=new zn,So=new zn,Xt=new O,st=class n extends is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:E1++}),this.uuid=On(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(J0(e)?fc:hc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Je().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Fn.makeRotationFromQuaternion(e),this.applyMatrix4(Fn),this}rotateX(e){return Fn.makeRotationX(e),this.applyMatrix4(Fn),this}rotateY(e){return Fn.makeRotationY(e),this.applyMatrix4(Fn),this}rotateZ(e){return Fn.makeRotationZ(e),this.applyMatrix4(Fn),this}translate(e,t,i){return Fn.makeTranslation(e,t,i),this.applyMatrix4(Fn),this}scale(e,t,i){return Fn.makeScale(e,t,i),this.applyMatrix4(Fn),this}lookAt(e){return bu.lookAt(e),bu.updateMatrix(),this.applyMatrix4(bu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hr).negate(),this.translate(hr.x,hr.y,hr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xe(i,3))}else{for(let i=0,s=t.count;i<s;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?(Xt.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint(Xt),Xt.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(Xt)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let i=this.boundingSphere.center;if(Cn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];So.setFromBufferAttribute(a),this.morphTargetsRelative?(Xt.addVectors(Cn.min,So.min),Cn.expandByPoint(Xt),Xt.addVectors(Cn.max,So.max),Cn.expandByPoint(Xt)):(Cn.expandByPoint(So.min),Cn.expandByPoint(So.max))}Cn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Xt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Xt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Xt.fromBufferAttribute(a,l),c&&(hr.fromBufferAttribute(e,l),Xt.add(hr)),s=Math.max(s,i.distanceToSquared(Xt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ct(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let E=0;E<i.count;E++)a[E]=new O,c[E]=new O;let l=new O,u=new O,h=new O,f=new _e,d=new _e,g=new _e,x=new O,m=new O;function p(E,y,M){l.fromBufferAttribute(i,E),u.fromBufferAttribute(i,y),h.fromBufferAttribute(i,M),f.fromBufferAttribute(r,E),d.fromBufferAttribute(r,y),g.fromBufferAttribute(r,M),u.sub(l),h.sub(l),d.sub(f),g.sub(f);let w=1/(d.x*g.y-g.x*d.y);isFinite(w)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(w),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(w),a[E].add(x),a[y].add(x),a[M].add(x),c[E].add(m),c[y].add(m),c[M].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let E=0,y=b.length;E<y;++E){let M=b[E],w=M.start,L=M.count;for(let P=w,k=w+L;P<k;P+=3)p(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let v=new O,_=new O,A=new O,S=new O;function T(E){A.fromBufferAttribute(s,E),S.copy(A);let y=a[E];v.copy(y),v.sub(A.multiplyScalar(A.dot(y))).normalize(),_.crossVectors(S,y);let w=_.dot(c[E])<0?-1:1;o.setXYZW(E,v.x,v.y,v.z,w)}for(let E=0,y=b.length;E<y;++E){let M=b[E],w=M.start,L=M.count;for(let P=w,k=w+L;P<k;P+=3)T(e.getX(P+0)),T(e.getX(P+1)),T(e.getX(P+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ct(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new O,r=new O,o=new O,a=new O,c=new O,l=new O,u=new O,h=new O;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),a.add(u),c.add(u),l.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Xt.fromBufferAttribute(e,t),Xt.normalize(),e.setXYZ(t,Xt.x,Xt.y,Xt.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),d=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*u;for(let p=0;p<u;p++)f[g++]=l[d++]}return new ct(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,i);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=e(f,i);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fp=new Ze,Rs=new Ur,La=new pn,Op=new O,Da=new O,Ua=new O,Na=new O,Su=new O,ka=new O,Bp=new O,Fa=new O,rt=class extends ft{constructor(e=new st,t=new St){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){ka.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(Su.fromBufferAttribute(h,e),o?ka.addScaledVector(Su,u):ka.addScaledVector(Su.sub(t),u))}t.add(ka)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),La.copy(i.boundingSphere),La.applyMatrix4(r),Rs.copy(e.ray).recast(e.near),!(La.containsPoint(Rs.origin)===!1&&(Rs.intersectSphere(La,Op)===null||Rs.origin.distanceToSquared(Op)>(e.far-e.near)**2))&&(Fp.copy(r).invert(),Rs.copy(e.ray).applyMatrix4(Fp),!(i.boundingBox!==null&&Rs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Rs)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],b=Math.max(m.start,d.start),v=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=b,A=v;_<A;_+=3){let S=a.getX(_),T=a.getX(_+1),E=a.getX(_+2);s=Oa(this,p,e,i,l,u,h,S,T,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let b=a.getX(m),v=a.getX(m+1),_=a.getX(m+2);s=Oa(this,o,e,i,l,u,h,b,v,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],b=Math.max(m.start,d.start),v=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let _=b,A=v;_<A;_+=3){let S=_,T=_+1,E=_+2;s=Oa(this,p,e,i,l,u,h,S,T,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let b=m,v=m+1,_=m+2;s=Oa(this,o,e,i,l,u,h,b,v,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function R1(n,e,t,i,s,r,o,a){let c;if(e.side===bn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===Bn,a),c===null)return null;Fa.copy(a),Fa.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Fa);return l<t.near||l>t.far?null:{distance:l,point:Fa.clone(),object:n}}function Oa(n,e,t,i,s,r,o,a,c,l){n.getVertexPosition(a,Da),n.getVertexPosition(c,Ua),n.getVertexPosition(l,Na);let u=R1(n,e,t,i,Da,Ua,Na,Bp);if(u){let h=new O;$i.getBarycoord(Bp,Da,Ua,Na,h),s&&(u.uv=$i.getInterpolatedAttribute(s,a,c,l,h,new _e)),r&&(u.uv1=$i.getInterpolatedAttribute(r,a,c,l,h,new _e)),o&&(u.normal=$i.getInterpolatedAttribute(o,a,c,l,h,new O),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new O,materialIndex:0};$i.getNormal(Da,Ua,Na,f.normal),u.face=f,u.barycoord=h}return u}var In=class n extends st{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,d=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Xe(l,3)),this.setAttribute("normal",new Xe(u,3)),this.setAttribute("uv",new Xe(h,2));function g(x,m,p,b,v,_,A,S,T,E,y){let M=_/T,w=A/E,L=_/2,P=A/2,k=S/2,V=T+1,R=E+1,H=0,F=0,B=new O;for(let W=0;W<R;W++){let Y=W*w-P;for(let le=0;le<V;le++){let xe=le*M-L;B[x]=xe*b,B[m]=Y*v,B[p]=k,l.push(B.x,B.y,B.z),B[x]=0,B[m]=0,B[p]=S>0?1:-1,u.push(B.x,B.y,B.z),h.push(le/T),h.push(1-W/E),H+=1}}for(let W=0;W<E;W++)for(let Y=0;Y<T;Y++){let le=f+Y+V*W,xe=f+Y+V*(W+1),G=f+(Y+1)+V*(W+1),se=f+(Y+1)+V*W;c.push(le,xe,se),c.push(xe,G,se),F+=6}a.addGroup(d,F,y),d+=F,f+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Nr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function dn(n){let e={};for(let t=0;t<n.length;t++){let i=Nr(n[t]);for(let s in i)e[s]=i[s]}return e}function C1(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function $0(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}var na={clone:Nr,merge:dn},I1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,P1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Rt=class extends an{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=I1,this.fragmentShader=P1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Nr(e.uniforms),this.uniformsGroups=C1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},dc=class extends ft{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ze,this.projectionMatrix=new Ze,this.projectionMatrixInverse=new Ze,this.coordinateSystem=bi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ji=new O,zp=new _e,Vp=new _e,Ot=class extends dc{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Dr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Uo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Dr*2*Math.atan(Math.tan(Uo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ji.x,Ji.y).multiplyScalar(-e/Ji.z),Ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ji.x,Ji.y).multiplyScalar(-e/Ji.z)}getViewSize(e,t){return this.getViewBounds(e,zp,Vp),t.subVectors(Vp,zp)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Uo*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},fr=-90,dr=1,Eh=class extends ft{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ot(fr,dr,e,t);s.layers=this.layers,this.add(s);let r=new Ot(fr,dr,e,t);r.layers=this.layers,this.add(r);let o=new Ot(fr,dr,e,t);o.layers=this.layers,this.add(o);let a=new Ot(fr,dr,e,t);a.layers=this.layers,this.add(a);let c=new Ot(fr,dr,e,t);c.layers=this.layers,this.add(c);let l=new Ot(fr,dr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===bi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ac)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},pc=class extends Yt{constructor(e,t,i,s,r,o,a,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:Er,super(e,t,i,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Rh=class extends Ai{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new pc(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Vt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new In(5,5,5),r=new Rt({name:"CubemapFromEquirect",uniforms:Nr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:bn,blending:es});r.uniforms.tEquirect.value=t;let o=new rt(s,r),a=t.minFilter;return t.minFilter===nn&&(t.minFilter=Vt),new Eh(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},wu=new O,L1=new O,D1=new Je,vi=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=wu.subVectors(i,t).cross(L1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(wu),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||D1.getNormalMatrix(e),s=this.coplanarPoint(wu).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Cs=new pn,Ba=new O,ks=class{constructor(e=new vi,t=new vi,i=new vi,s=new vi,r=new vi,o=new vi){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=bi){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],u=s[5],h=s[6],f=s[7],d=s[8],g=s[9],x=s[10],m=s[11],p=s[12],b=s[13],v=s[14],_=s[15];if(i[0].setComponents(c-r,f-l,m-d,_-p).normalize(),i[1].setComponents(c+r,f+l,m+d,_+p).normalize(),i[2].setComponents(c+o,f+u,m+g,_+b).normalize(),i[3].setComponents(c-o,f-u,m-g,_-b).normalize(),i[4].setComponents(c-a,f-h,m-x,_-v).normalize(),t===bi)i[5].setComponents(c+a,f+h,m+x,_+v).normalize();else if(t===ac)i[5].setComponents(a,h,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Cs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Cs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Cs)}intersectsSprite(e){return Cs.center.set(0,0,0),Cs.radius=.7071067811865476,Cs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Cs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Ba.x=s.normal.x>0?e.max.x:e.min.x,Ba.y=s.normal.y>0?e.max.y:e.min.y,Ba.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ba)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Q0(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function U1(n){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,c,l){let u=c.array,h=c.updateRanges;if(n.bindBuffer(l,a),h.length===0)n.bufferSubData(l,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){let g=h[f],x=h[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,h[f]=x)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){let x=h[d];n.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var mn=class n extends st{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,u=c+1,h=e/a,f=t/c,d=[],g=[],x=[],m=[];for(let p=0;p<u;p++){let b=p*f-o;for(let v=0;v<l;v++){let _=v*h-r;g.push(_,-b,0),x.push(0,0,1),m.push(v/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let b=0;b<a;b++){let v=b+l*p,_=b+l*(p+1),A=b+1+l*(p+1),S=b+1+l*p;d.push(v,_,S),d.push(_,A,S)}this.setIndex(d),this.setAttribute("position",new Xe(g,3)),this.setAttribute("normal",new Xe(x,3)),this.setAttribute("uv",new Xe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},N1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,k1=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,F1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,O1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,B1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,z1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,V1=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,H1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,G1=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,W1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,X1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,q1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Y1=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Z1=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,K1=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,J1=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,j1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Q1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ey=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ty=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ny=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,iy=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,sy=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,ry=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,oy=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,ay=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ly=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,uy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hy="gl_FragColor = linearToOutputTexel( gl_FragColor );",fy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dy=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,py=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,my=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,gy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xy=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,yy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_y=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,My=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,by=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Sy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ay=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ty=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Ey=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Ry=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cy=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Iy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Py=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ly=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Dy=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Uy=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Ny=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ky=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fy=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Oy=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,By=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zy=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Wy=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ky=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jy=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,jy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$y=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Qy=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,e_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,t_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,n_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,i_=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,s_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,r_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,o_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,a_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,c_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,l_=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,u_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,h_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,f_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,d_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,p_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,m_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,g_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,x_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,y_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,__=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,v_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,M_=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,b_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,S_=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,w_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,A_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,T_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,E_=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,R_=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,C_=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,I_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,P_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,L_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,D_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,U_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,N_=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F_=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,B_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,V_=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,H_=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,G_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,W_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,X_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q_=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Y_=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Z_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,K_=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,J_=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,j_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$_=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Q_=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ev=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,tv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,nv=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,iv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sv=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,rv=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ov=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,av=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cv=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,lv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,uv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,hv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,fv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,dv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,nt={alphahash_fragment:N1,alphahash_pars_fragment:k1,alphamap_fragment:F1,alphamap_pars_fragment:O1,alphatest_fragment:B1,alphatest_pars_fragment:z1,aomap_fragment:V1,aomap_pars_fragment:H1,batching_pars_vertex:G1,batching_vertex:W1,begin_vertex:X1,beginnormal_vertex:q1,bsdfs:Y1,iridescence_fragment:Z1,bumpmap_pars_fragment:K1,clipping_planes_fragment:J1,clipping_planes_pars_fragment:j1,clipping_planes_pars_vertex:$1,clipping_planes_vertex:Q1,color_fragment:ey,color_pars_fragment:ty,color_pars_vertex:ny,color_vertex:iy,common:sy,cube_uv_reflection_fragment:ry,defaultnormal_vertex:oy,displacementmap_pars_vertex:ay,displacementmap_vertex:cy,emissivemap_fragment:ly,emissivemap_pars_fragment:uy,colorspace_fragment:hy,colorspace_pars_fragment:fy,envmap_fragment:dy,envmap_common_pars_fragment:py,envmap_pars_fragment:my,envmap_pars_vertex:gy,envmap_physical_pars_fragment:Ey,envmap_vertex:xy,fog_vertex:yy,fog_pars_vertex:_y,fog_fragment:vy,fog_pars_fragment:My,gradientmap_pars_fragment:by,lightmap_pars_fragment:Sy,lights_lambert_fragment:wy,lights_lambert_pars_fragment:Ay,lights_pars_begin:Ty,lights_toon_fragment:Ry,lights_toon_pars_fragment:Cy,lights_phong_fragment:Iy,lights_phong_pars_fragment:Py,lights_physical_fragment:Ly,lights_physical_pars_fragment:Dy,lights_fragment_begin:Uy,lights_fragment_maps:Ny,lights_fragment_end:ky,logdepthbuf_fragment:Fy,logdepthbuf_pars_fragment:Oy,logdepthbuf_pars_vertex:By,logdepthbuf_vertex:zy,map_fragment:Vy,map_pars_fragment:Hy,map_particle_fragment:Gy,map_particle_pars_fragment:Wy,metalnessmap_fragment:Xy,metalnessmap_pars_fragment:qy,morphinstance_vertex:Yy,morphcolor_vertex:Zy,morphnormal_vertex:Ky,morphtarget_pars_vertex:Jy,morphtarget_vertex:jy,normal_fragment_begin:$y,normal_fragment_maps:Qy,normal_pars_fragment:e_,normal_pars_vertex:t_,normal_vertex:n_,normalmap_pars_fragment:i_,clearcoat_normal_fragment_begin:s_,clearcoat_normal_fragment_maps:r_,clearcoat_pars_fragment:o_,iridescence_pars_fragment:a_,opaque_fragment:c_,packing:l_,premultiplied_alpha_fragment:u_,project_vertex:h_,dithering_fragment:f_,dithering_pars_fragment:d_,roughnessmap_fragment:p_,roughnessmap_pars_fragment:m_,shadowmap_pars_fragment:g_,shadowmap_pars_vertex:x_,shadowmap_vertex:y_,shadowmask_pars_fragment:__,skinbase_vertex:v_,skinning_pars_vertex:M_,skinning_vertex:b_,skinnormal_vertex:S_,specularmap_fragment:w_,specularmap_pars_fragment:A_,tonemapping_fragment:T_,tonemapping_pars_fragment:E_,transmission_fragment:R_,transmission_pars_fragment:C_,uv_pars_fragment:I_,uv_pars_vertex:P_,uv_vertex:L_,worldpos_vertex:D_,background_vert:U_,background_frag:N_,backgroundCube_vert:k_,backgroundCube_frag:F_,cube_vert:O_,cube_frag:B_,depth_vert:z_,depth_frag:V_,distanceRGBA_vert:H_,distanceRGBA_frag:G_,equirect_vert:W_,equirect_frag:X_,linedashed_vert:q_,linedashed_frag:Y_,meshbasic_vert:Z_,meshbasic_frag:K_,meshlambert_vert:J_,meshlambert_frag:j_,meshmatcap_vert:$_,meshmatcap_frag:Q_,meshnormal_vert:ev,meshnormal_frag:tv,meshphong_vert:nv,meshphong_frag:iv,meshphysical_vert:sv,meshphysical_frag:rv,meshtoon_vert:ov,meshtoon_frag:av,points_vert:cv,points_frag:lv,shadow_vert:uv,shadow_frag:hv,sprite_vert:fv,sprite_frag:dv},Ce={common:{diffuse:{value:new Se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new _e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new Se(16777215)},opacity:{value:1},center:{value:new _e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},oi={basic:{uniforms:dn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:dn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Se(0)}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:dn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Se(0)},specular:{value:new Se(1118481)},shininess:{value:30}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:dn([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new Se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:dn([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new Se(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:dn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:dn([Ce.points,Ce.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:dn([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:dn([Ce.common,Ce.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:dn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:dn([Ce.sprite,Ce.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distanceRGBA:{uniforms:dn([Ce.common,Ce.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distanceRGBA_vert,fragmentShader:nt.distanceRGBA_frag},shadow:{uniforms:dn([Ce.lights,Ce.fog,{color:{value:new Se(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};oi.physical={uniforms:dn([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new _e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new Se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new _e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new Se(0)},specularColor:{value:new Se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new _e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};var za={r:0,b:0,g:0},Is=new on,pv=new Ze;function mv(n,e,t,i,s,r,o){let a=new Se(0),c=r===!0?0:1,l,u,h=null,f=0,d=null;function g(b){let v=b.isScene===!0?b.background:null;return v&&v.isTexture&&(v=(b.backgroundBlurriness>0?t:e).get(v)),v}function x(b){let v=!1,_=g(b);_===null?p(a,c):_&&_.isColor&&(p(_,1),v=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(b,v){let _=g(v);_&&(_.isCubeTexture||_.mapping===Yc)?(u===void 0&&(u=new rt(new In(1,1,1),new Rt({name:"BackgroundCubeMaterial",uniforms:Nr(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,S,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Is.copy(v.backgroundRotation),Is.x*=-1,Is.y*=-1,Is.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Is.y*=-1,Is.z*=-1),u.material.uniforms.envMap.value=_,u.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(pv.makeRotationFromEuler(Is)),u.material.toneMapped=at.getTransfer(_.colorSpace)!==Mt,(h!==_||f!==_.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,h=_,f=_.version,d=n.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new rt(new mn(2,2),new Rt({name:"BackgroundMaterial",uniforms:Nr(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=at.getTransfer(_.colorSpace)!==Mt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||f!==_.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=_,f=_.version,d=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function p(b,v){b.getRGB(za,$0(n)),i.buffers.color.setClear(za.r,za.g,za.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(b,v=1){a.set(b),c=v,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,p(a,c)},render:x,addToRenderList:m}}function gv(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(M,w,L,P,k){let V=!1,R=h(P,L,w);r!==R&&(r=R,l(r.object)),V=d(M,P,L,k),V&&g(M,P,L,k),k!==null&&e.update(k,n.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,_(M,w,L,P),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function c(){return n.createVertexArray()}function l(M){return n.bindVertexArray(M)}function u(M){return n.deleteVertexArray(M)}function h(M,w,L){let P=L.wireframe===!0,k=i[M.id];k===void 0&&(k={},i[M.id]=k);let V=k[w.id];V===void 0&&(V={},k[w.id]=V);let R=V[P];return R===void 0&&(R=f(c()),V[P]=R),R}function f(M){let w=[],L=[],P=[];for(let k=0;k<t;k++)w[k]=0,L[k]=0,P[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:L,attributeDivisors:P,object:M,attributes:{},index:null}}function d(M,w,L,P){let k=r.attributes,V=w.attributes,R=0,H=L.getAttributes();for(let F in H)if(H[F].location>=0){let W=k[F],Y=V[F];if(Y===void 0&&(F==="instanceMatrix"&&M.instanceMatrix&&(Y=M.instanceMatrix),F==="instanceColor"&&M.instanceColor&&(Y=M.instanceColor)),W===void 0||W.attribute!==Y||Y&&W.data!==Y.data)return!0;R++}return r.attributesNum!==R||r.index!==P}function g(M,w,L,P){let k={},V=w.attributes,R=0,H=L.getAttributes();for(let F in H)if(H[F].location>=0){let W=V[F];W===void 0&&(F==="instanceMatrix"&&M.instanceMatrix&&(W=M.instanceMatrix),F==="instanceColor"&&M.instanceColor&&(W=M.instanceColor));let Y={};Y.attribute=W,W&&W.data&&(Y.data=W.data),k[F]=Y,R++}r.attributes=k,r.attributesNum=R,r.index=P}function x(){let M=r.newAttributes;for(let w=0,L=M.length;w<L;w++)M[w]=0}function m(M){p(M,0)}function p(M,w){let L=r.newAttributes,P=r.enabledAttributes,k=r.attributeDivisors;L[M]=1,P[M]===0&&(n.enableVertexAttribArray(M),P[M]=1),k[M]!==w&&(n.vertexAttribDivisor(M,w),k[M]=w)}function b(){let M=r.newAttributes,w=r.enabledAttributes;for(let L=0,P=w.length;L<P;L++)w[L]!==M[L]&&(n.disableVertexAttribArray(L),w[L]=0)}function v(M,w,L,P,k,V,R){R===!0?n.vertexAttribIPointer(M,w,L,k,V):n.vertexAttribPointer(M,w,L,P,k,V)}function _(M,w,L,P){x();let k=P.attributes,V=L.getAttributes(),R=w.defaultAttributeValues;for(let H in V){let F=V[H];if(F.location>=0){let B=k[H];if(B===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(B=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(B=M.instanceColor)),B!==void 0){let W=B.normalized,Y=B.itemSize,le=e.get(B);if(le===void 0)continue;let xe=le.buffer,G=le.type,se=le.bytesPerElement,de=G===n.INT||G===n.UNSIGNED_INT||B.gpuType===af;if(B.isInterleavedBufferAttribute){let z=B.data,K=z.stride,Q=B.offset;if(z.isInstancedInterleavedBuffer){for(let ne=0;ne<F.locationSize;ne++)p(F.location+ne,z.meshPerAttribute);M.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let ne=0;ne<F.locationSize;ne++)m(F.location+ne);n.bindBuffer(n.ARRAY_BUFFER,xe);for(let ne=0;ne<F.locationSize;ne++)v(F.location+ne,Y/F.locationSize,G,W,K*se,(Q+Y/F.locationSize*ne)*se,de)}else{if(B.isInstancedBufferAttribute){for(let z=0;z<F.locationSize;z++)p(F.location+z,B.meshPerAttribute);M.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let z=0;z<F.locationSize;z++)m(F.location+z);n.bindBuffer(n.ARRAY_BUFFER,xe);for(let z=0;z<F.locationSize;z++)v(F.location+z,Y/F.locationSize,G,W,Y*se,Y/F.locationSize*z*se,de)}}else if(R!==void 0){let W=R[H];if(W!==void 0)switch(W.length){case 2:n.vertexAttrib2fv(F.location,W);break;case 3:n.vertexAttrib3fv(F.location,W);break;case 4:n.vertexAttrib4fv(F.location,W);break;default:n.vertexAttrib1fv(F.location,W)}}}}b()}function A(){E();for(let M in i){let w=i[M];for(let L in w){let P=w[L];for(let k in P)u(P[k].object),delete P[k];delete w[L]}delete i[M]}}function S(M){if(i[M.id]===void 0)return;let w=i[M.id];for(let L in w){let P=w[L];for(let k in P)u(P[k].object),delete P[k];delete w[L]}delete i[M.id]}function T(M){for(let w in i){let L=i[w];if(L[M.id]===void 0)continue;let P=L[M.id];for(let k in P)u(P[k].object),delete P[k];delete L[M.id]}}function E(){y(),o=!0,r!==s&&(r=s,l(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:y,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:m,disableUnusedAttributes:b}}function xv(n,e,t){let i;function s(l){i=l}function r(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,h){h!==0&&(n.drawArraysInstanced(i,l,u,h),t.update(u,i,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];t.update(d,i,1)}function c(l,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],u[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,u,0,f,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x]*f[x];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function yv(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==sn&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let E=T===ea&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==wi&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==$n&&!E)}function c(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:A,maxSamples:S}}function _v(n){let e=this,t=null,i=0,s=!1,r=!1,o=new vi,a=new Je,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||i!==0||s;return s=f,i=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,p=n.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{let b=r?0:i,v=b*4,_=p.clippingState||null;c.value=_,_=u(g,f,v,d);for(let A=0;A!==v;++A)_[A]=t[A];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,d,g){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=d+x*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,_=d;v!==x;++v,_+=4)o.copy(h[v]).applyMatrix4(b,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function vv(n){let e=new WeakMap;function t(o,a){return a===Ku?o.mapping=Er:a===Ju&&(o.mapping=Rr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ku||a===Ju)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Rh(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var ss=class extends dc{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Mr=4,Hp=[.125,.215,.35,.446,.526,.582],Us=20,Au=new ss,Gp=new Se,Tu=null,Eu=0,Ru=0,Cu=!1,Ls=(1+Math.sqrt(5))/2,pr=1/Ls,Wp=[new O(-Ls,pr,0),new O(Ls,pr,0),new O(-pr,0,Ls),new O(pr,0,Ls),new O(0,Ls,-pr),new O(0,Ls,pr),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],mc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Tu=this._renderer.getRenderTarget(),Eu=this._renderer.getActiveCubeFace(),Ru=this._renderer.getActiveMipmapLevel(),Cu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Tu,Eu,Ru),this._renderer.xr.enabled=Cu,e.scissorTest=!1,Va(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Er||e.mapping===Rr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Tu=this._renderer.getRenderTarget(),Eu=this._renderer.getActiveCubeFace(),Ru=this._renderer.getActiveMipmapLevel(),Cu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Vt,minFilter:Vt,generateMipmaps:!1,type:ea,format:sn,colorSpace:cn,depthBuffer:!1},s=Xp(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xp(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Mv(r)),this._blurMaterial=bv(r,e,t)}return s}_compileMaterial(e){let t=new rt(this._lodPlanes[0],e);this._renderer.compile(t,Au)}_sceneToCubeUV(e,t,i,s){let a=new Ot(90,1,t,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(Gp),u.toneMapping=ns,u.autoClear=!1;let d=new St({name:"PMREM.Background",side:bn,depthWrite:!1,depthTest:!1}),g=new rt(new In,d),x=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,x=!0):(d.color.copy(Gp),x=!0);for(let p=0;p<6;p++){let b=p%3;b===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):b===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let v=this._cubeSize;Va(s,b*v,p>2?v:0,v,v),u.setRenderTarget(s),x&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=h,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Er||e.mapping===Rr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new rt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Va(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,Au)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Wp[(s-r-1)%Wp.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new rt(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Us-1),x=r/g,m=isFinite(r)?1+Math.floor(u*x):Us;m>Us&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Us}`);let p=[],b=0;for(let T=0;T<Us;++T){let E=T/x,y=Math.exp(-E*E/2);p.push(y),T===0?b+=y:T<m&&(b+=2*y)}for(let T=0;T<p.length;T++)p[T]=p[T]/b;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-i;let _=this._sizeLods[s],A=3*_*(s>v-Mr?s-v+Mr:0),S=4*(this._cubeSize-_);Va(t,A,S,3*_,2*_),c.setRenderTarget(t),c.render(h,Au)}};function Mv(n){let e=[],t=[],i=[],s=n,r=n-Mr+1+Hp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>n-Mr?c=Hp[o-n+Mr-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,x=3,m=2,p=1,b=new Float32Array(x*g*d),v=new Float32Array(m*g*d),_=new Float32Array(p*g*d);for(let S=0;S<d;S++){let T=S%3*2/3-1,E=S>2?0:-1,y=[T,E,0,T+2/3,E,0,T+2/3,E+1,0,T,E,0,T+2/3,E+1,0,T,E+1,0];b.set(y,x*g*S),v.set(f,m*g*S);let M=[S,S,S,S,S,S];_.set(M,p*g*S)}let A=new st;A.setAttribute("position",new ct(b,x)),A.setAttribute("uv",new ct(v,m)),A.setAttribute("faceIndex",new ct(_,p)),e.push(A),s>Mr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Xp(n,e,t){let i=new Ai(n,e,t);return i.texture.mapping=Yc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Va(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function bv(n,e,t){let i=new Float32Array(Us),s=new O(0,1,0);return new Rt({name:"SphericalGaussianBlur",defines:{n:Us,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:mf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:es,depthTest:!1,depthWrite:!1})}function qp(){return new Rt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:mf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:es,depthTest:!1,depthWrite:!1})}function Yp(){return new Rt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:mf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:es,depthTest:!1,depthWrite:!1})}function mf(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Sv(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Ku||c===Ju,u=c===Er||c===Rr;if(l||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new mc(n)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return l&&d&&d.height>0||u&&d&&s(d)?(t===null&&(t=new mc(n)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function wv(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Po("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Av(n,e,t,i){let s={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let x=f.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)e.remove(x[m])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(h){let f=h.attributes;for(let g in f)e.update(f[g],n.ARRAY_BUFFER);let d=h.morphAttributes;for(let g in d){let x=d[g];for(let m=0,p=x.length;m<p;m++)e.update(x[m],n.ARRAY_BUFFER)}}function l(h){let f=[],d=h.index,g=h.attributes.position,x=0;if(d!==null){let b=d.array;x=d.version;for(let v=0,_=b.length;v<_;v+=3){let A=b[v+0],S=b[v+1],T=b[v+2];f.push(A,S,S,T,T,A)}}else if(g!==void 0){let b=g.array;x=g.version;for(let v=0,_=b.length/3-1;v<_;v+=3){let A=v+0,S=v+1,T=v+2;f.push(A,S,S,T,T,A)}}else return;let m=new(J0(f)?fc:hc)(f,1);m.version=x;let p=r.get(h);p&&e.remove(p),r.set(h,m)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function Tv(n,e,t){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){n.drawElements(i,d,r,f*o),t.update(d,i,1)}function l(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,f*o,g),t.update(d,i,g))}function u(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,i,1)}function h(f,d,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,x,0,g);let p=0;for(let b=0;b<g;b++)p+=d[b]*x[b];t.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Ev(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Rv(n,e,t){let i=new WeakMap,s=new dt;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(a);if(f===void 0||f.count!==h){let y=function(){T.dispose(),i.delete(a),a.removeEventListener("dispose",y)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],v=0;d===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let _=a.attributes.position.count*v,A=1;_>e.maxTextureSize&&(A=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let S=new Float32Array(_*A*4*h),T=new lc(S,_,A,h);T.type=$n,T.needsUpdate=!0;let E=v*4;for(let M=0;M<h;M++){let w=m[M],L=p[M],P=b[M],k=_*A*4*M;for(let V=0;V<w.count;V++){let R=V*E;d===!0&&(s.fromBufferAttribute(w,V),S[k+R+0]=s.x,S[k+R+1]=s.y,S[k+R+2]=s.z,S[k+R+3]=0),g===!0&&(s.fromBufferAttribute(L,V),S[k+R+4]=s.x,S[k+R+5]=s.y,S[k+R+6]=s.z,S[k+R+7]=0),x===!0&&(s.fromBufferAttribute(P,V),S[k+R+8]=s.x,S[k+R+9]=s.y,S[k+R+10]=s.z,S[k+R+11]=P.itemSize===4?s.w:1)}}f={count:h,texture:T,size:new _e(_,A)},i.set(a,f),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Cv(n,e,t,i){let s=new WeakMap;function r(c){let l=i.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var gc=class extends Yt{constructor(e,t,i,s,r,o,a,c,l,u=Sr){if(u!==Sr&&u!==Ir)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Sr&&(i=Ns),i===void 0&&u===Ir&&(i=Cr),super(null,s,r,o,a,c,u,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:rn,this.minFilter=c!==void 0?c:rn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},em=new Yt,Zp=new gc(1,1),tm=new lc,nm=new Th,im=new pc,Kp=[],Jp=[],jp=new Float32Array(16),$p=new Float32Array(9),Qp=new Float32Array(4);function Xr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Kp[s];if(r===void 0&&(r=new Float32Array(s),Kp[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Ht(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Gt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function jc(n,e){let t=Jp[e];t===void 0&&(t=new Int32Array(e),Jp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Iv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Pv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2fv(this.addr,e),Gt(t,e)}}function Lv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ht(t,e))return;n.uniform3fv(this.addr,e),Gt(t,e)}}function Dv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4fv(this.addr,e),Gt(t,e)}}function Uv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Gt(t,e)}else{if(Ht(t,i))return;Qp.set(i),n.uniformMatrix2fv(this.addr,!1,Qp),Gt(t,i)}}function Nv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Gt(t,e)}else{if(Ht(t,i))return;$p.set(i),n.uniformMatrix3fv(this.addr,!1,$p),Gt(t,i)}}function kv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Gt(t,e)}else{if(Ht(t,i))return;jp.set(i),n.uniformMatrix4fv(this.addr,!1,jp),Gt(t,i)}}function Fv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Ov(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2iv(this.addr,e),Gt(t,e)}}function Bv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;n.uniform3iv(this.addr,e),Gt(t,e)}}function zv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4iv(this.addr,e),Gt(t,e)}}function Vv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Hv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2uiv(this.addr,e),Gt(t,e)}}function Gv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;n.uniform3uiv(this.addr,e),Gt(t,e)}}function Wv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4uiv(this.addr,e),Gt(t,e)}}function Xv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Zp.compareFunction=K0,r=Zp):r=em,t.setTexture2D(e||r,s)}function qv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||nm,s)}function Yv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||im,s)}function Zv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||tm,s)}function Kv(n){switch(n){case 5126:return Iv;case 35664:return Pv;case 35665:return Lv;case 35666:return Dv;case 35674:return Uv;case 35675:return Nv;case 35676:return kv;case 5124:case 35670:return Fv;case 35667:case 35671:return Ov;case 35668:case 35672:return Bv;case 35669:case 35673:return zv;case 5125:return Vv;case 36294:return Hv;case 36295:return Gv;case 36296:return Wv;case 35678:case 36198:case 36298:case 36306:case 35682:return Xv;case 35679:case 36299:case 36307:return qv;case 35680:case 36300:case 36308:case 36293:return Yv;case 36289:case 36303:case 36311:case 36292:return Zv}}function Jv(n,e){n.uniform1fv(this.addr,e)}function jv(n,e){let t=Xr(e,this.size,2);n.uniform2fv(this.addr,t)}function $v(n,e){let t=Xr(e,this.size,3);n.uniform3fv(this.addr,t)}function Qv(n,e){let t=Xr(e,this.size,4);n.uniform4fv(this.addr,t)}function eM(n,e){let t=Xr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function tM(n,e){let t=Xr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function nM(n,e){let t=Xr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function iM(n,e){n.uniform1iv(this.addr,e)}function sM(n,e){n.uniform2iv(this.addr,e)}function rM(n,e){n.uniform3iv(this.addr,e)}function oM(n,e){n.uniform4iv(this.addr,e)}function aM(n,e){n.uniform1uiv(this.addr,e)}function cM(n,e){n.uniform2uiv(this.addr,e)}function lM(n,e){n.uniform3uiv(this.addr,e)}function uM(n,e){n.uniform4uiv(this.addr,e)}function hM(n,e,t){let i=this.cache,s=e.length,r=jc(t,s);Ht(i,r)||(n.uniform1iv(this.addr,r),Gt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||em,r[o])}function fM(n,e,t){let i=this.cache,s=e.length,r=jc(t,s);Ht(i,r)||(n.uniform1iv(this.addr,r),Gt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||nm,r[o])}function dM(n,e,t){let i=this.cache,s=e.length,r=jc(t,s);Ht(i,r)||(n.uniform1iv(this.addr,r),Gt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||im,r[o])}function pM(n,e,t){let i=this.cache,s=e.length,r=jc(t,s);Ht(i,r)||(n.uniform1iv(this.addr,r),Gt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||tm,r[o])}function mM(n){switch(n){case 5126:return Jv;case 35664:return jv;case 35665:return $v;case 35666:return Qv;case 35674:return eM;case 35675:return tM;case 35676:return nM;case 5124:case 35670:return iM;case 35667:case 35671:return sM;case 35668:case 35672:return rM;case 35669:case 35673:return oM;case 5125:return aM;case 36294:return cM;case 36295:return lM;case 36296:return uM;case 35678:case 36198:case 36298:case 36306:case 35682:return hM;case 35679:case 36299:case 36307:return fM;case 35680:case 36300:case 36308:case 36293:return dM;case 36289:case 36303:case 36311:case 36292:return pM}}var Ch=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Kv(t.type)}},Ih=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=mM(t.type)}},Ph=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Iu=/(\w+)(\])?(\[|\.)?/g;function e0(n,e){n.seq.push(e),n.map[e.id]=e}function gM(n,e,t){let i=n.name,s=i.length;for(Iu.lastIndex=0;;){let r=Iu.exec(i),o=Iu.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){e0(t,l===void 0?new Ch(a,n,e):new Ih(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new Ph(a),e0(t,h)),t=h}}}var Ar=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);gM(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function t0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var xM=37297,yM=0;function _M(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var n0=new Je;function vM(n){at._getMatrix(n0,at.workingColorSpace,n);let e=`mat3( ${n0.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(n)){case Jc:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function i0(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+_M(n.getShaderSource(e),o)}else return s}function MM(n,e){let t=vM(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function bM(n,e){let t;switch(e){case Lx:t="Linear";break;case Dx:t="Reinhard";break;case Ux:t="Cineon";break;case Nx:t="ACESFilmic";break;case Fx:t="AgX";break;case Ox:t="Neutral";break;case kx:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ha=new O;function SM(){at.getLuminanceCoefficients(Ha);let n=Ha.x.toFixed(4),e=Ha.y.toFixed(4),t=Ha.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Lo).join(`
`)}function AM(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function TM(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Lo(n){return n!==""}function s0(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function r0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var EM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lh(n){return n.replace(EM,CM)}var RM=new Map;function CM(n,e){let t=nt[e];if(t===void 0){let i=RM.get(e);if(i!==void 0)t=nt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Lh(t)}var IM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function o0(n){return n.replace(IM,PM)}function PM(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function a0(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function LM(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===k0?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===rf?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===_i&&(e="SHADOWMAP_TYPE_VSM"),e}function DM(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Er:case Rr:e="ENVMAP_TYPE_CUBE";break;case Yc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function UM(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Rr:e="ENVMAP_MODE_REFRACTION";break}return e}function NM(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case qc:e="ENVMAP_BLENDING_MULTIPLY";break;case Ix:e="ENVMAP_BLENDING_MIX";break;case Px:e="ENVMAP_BLENDING_ADD";break}return e}function kM(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function FM(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=LM(t),l=DM(t),u=UM(t),h=NM(t),f=kM(t),d=wM(t),g=AM(r),x=s.createProgram(),m,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Lo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Lo).join(`
`),p.length>0&&(p+=`
`)):(m=[a0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Lo).join(`
`),p=[a0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ns?"#define TONE_MAPPING":"",t.toneMapping!==ns?nt.tonemapping_pars_fragment:"",t.toneMapping!==ns?bM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,MM("linearToOutputTexel",t.outputColorSpace),SM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Lo).join(`
`)),o=Lh(o),o=s0(o,t),o=r0(o,t),a=Lh(a),a=s0(a,t),a=r0(a,t),o=o0(o),a=o0(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===vp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===vp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=b+m+o,_=b+p+a,A=t0(s,s.VERTEX_SHADER,v),S=t0(s,s.FRAGMENT_SHADER,_);s.attachShader(x,A),s.attachShader(x,S),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(w){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(x).trim(),P=s.getShaderInfoLog(A).trim(),k=s.getShaderInfoLog(S).trim(),V=!0,R=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,A,S);else{let H=i0(s,A,"vertex"),F=i0(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+L+`
`+H+`
`+F)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(P===""||k==="")&&(R=!1);R&&(w.diagnostics={runnable:V,programLog:L,vertexShader:{log:P,prefix:m},fragmentShader:{log:k,prefix:p}})}s.deleteShader(A),s.deleteShader(S),E=new Ar(s,x),y=TM(s,x)}let E;this.getUniforms=function(){return E===void 0&&T(this),E};let y;this.getAttributes=function(){return y===void 0&&T(this),y};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,xM)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=yM++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=S,this}var OM=0,Dh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Uh(e),t.set(e,i)),i}},Uh=class{constructor(e){this.id=OM++,this.code=e,this.usedTimes=0}};function BM(n,e,t,i,s,r,o){let a=new uc,c=new Dh,l=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,M,w,L,P){let k=L.fog,V=P.geometry,R=y.isMeshStandardMaterial?L.environment:null,H=(y.isMeshStandardMaterial?t:e).get(y.envMap||R),F=H&&H.mapping===Yc?H.image.height:null,B=g[y.type];y.precision!==null&&(d=s.getMaxPrecision(y.precision),d!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));let W=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Y=W!==void 0?W.length:0,le=0;V.morphAttributes.position!==void 0&&(le=1),V.morphAttributes.normal!==void 0&&(le=2),V.morphAttributes.color!==void 0&&(le=3);let xe,G,se,de;if(B){let xt=oi[B];xe=xt.vertexShader,G=xt.fragmentShader}else xe=y.vertexShader,G=y.fragmentShader,c.update(y),se=c.getVertexShaderID(y),de=c.getFragmentShaderID(y);let z=n.getRenderTarget(),K=n.state.buffers.depth.getReversed(),Q=P.isInstancedMesh===!0,ne=P.isBatchedMesh===!0,ie=!!y.map,I=!!y.matcap,q=!!H,N=!!y.aoMap,ue=!!y.lightMap,ce=!!y.bumpMap,pe=!!y.normalMap,fe=!!y.displacementMap,we=!!y.emissiveMap,be=!!y.metalnessMap,U=!!y.roughnessMap,C=y.anisotropy>0,$=y.clearcoat>0,X=y.dispersion>0,te=y.iridescence>0,ae=y.sheen>0,Pe=y.transmission>0,Me=C&&!!y.anisotropyMap,De=$&&!!y.clearcoatMap,Ke=$&&!!y.clearcoatNormalMap,ye=$&&!!y.clearcoatRoughnessMap,Ne=te&&!!y.iridescenceMap,Ge=te&&!!y.iridescenceThicknessMap,Ye=ae&&!!y.sheenColorMap,Re=ae&&!!y.sheenRoughnessMap,it=!!y.specularMap,et=!!y.specularColorMap,pt=!!y.specularIntensityMap,Z=Pe&&!!y.transmissionMap,Le=Pe&&!!y.thicknessMap,he=!!y.gradientMap,me=!!y.alphaMap,Ie=y.alphaTest>0,Ue=!!y.alphaHash,Qe=!!y.extensions,Dt=ns;y.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Dt=n.toneMapping);let Qt={shaderID:B,shaderType:y.type,shaderName:y.name,vertexShader:xe,fragmentShader:G,defines:y.defines,customVertexShaderID:se,customFragmentShaderID:de,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:ne,batchingColor:ne&&P._colorsTexture!==null,instancing:Q,instancingColor:Q&&P.instanceColor!==null,instancingMorph:Q&&P.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:z===null?n.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:cn,alphaToCoverage:!!y.alphaToCoverage,map:ie,matcap:I,envMap:q,envMapMode:q&&H.mapping,envMapCubeUVHeight:F,aoMap:N,lightMap:ue,bumpMap:ce,normalMap:pe,displacementMap:f&&fe,emissiveMap:we,normalMapObjectSpace:pe&&y.normalMapType===Gx,normalMapTangentSpace:pe&&y.normalMapType===Kc,metalnessMap:be,roughnessMap:U,anisotropy:C,anisotropyMap:Me,clearcoat:$,clearcoatMap:De,clearcoatNormalMap:Ke,clearcoatRoughnessMap:ye,dispersion:X,iridescence:te,iridescenceMap:Ne,iridescenceThicknessMap:Ge,sheen:ae,sheenColorMap:Ye,sheenRoughnessMap:Re,specularMap:it,specularColorMap:et,specularIntensityMap:pt,transmission:Pe,transmissionMap:Z,thicknessMap:Le,gradientMap:he,opaque:y.transparent===!1&&y.blending===ts&&y.alphaToCoverage===!1,alphaMap:me,alphaTest:Ie,alphaHash:Ue,combine:y.combine,mapUv:ie&&x(y.map.channel),aoMapUv:N&&x(y.aoMap.channel),lightMapUv:ue&&x(y.lightMap.channel),bumpMapUv:ce&&x(y.bumpMap.channel),normalMapUv:pe&&x(y.normalMap.channel),displacementMapUv:fe&&x(y.displacementMap.channel),emissiveMapUv:we&&x(y.emissiveMap.channel),metalnessMapUv:be&&x(y.metalnessMap.channel),roughnessMapUv:U&&x(y.roughnessMap.channel),anisotropyMapUv:Me&&x(y.anisotropyMap.channel),clearcoatMapUv:De&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:Ke&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Ne&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:Ge&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ye&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:Re&&x(y.sheenRoughnessMap.channel),specularMapUv:it&&x(y.specularMap.channel),specularColorMapUv:et&&x(y.specularColorMap.channel),specularIntensityMapUv:pt&&x(y.specularIntensityMap.channel),transmissionMapUv:Z&&x(y.transmissionMap.channel),thicknessMapUv:Le&&x(y.thicknessMap.channel),alphaMapUv:me&&x(y.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(pe||C),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!V.attributes.uv&&(ie||me),fog:!!k,useFog:y.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:K,skinning:P.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:le,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&w.length>0,shadowMapType:n.shadowMap.type,toneMapping:Dt,decodeVideoTexture:ie&&y.map.isVideoTexture===!0&&at.getTransfer(y.map.colorSpace)===Mt,decodeVideoTextureEmissive:we&&y.emissiveMap.isVideoTexture===!0&&at.getTransfer(y.emissiveMap.colorSpace)===Mt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===bt,flipSided:y.side===bn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Qe&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qe&&y.extensions.multiDraw===!0||ne)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Qt.vertexUv1s=l.has(1),Qt.vertexUv2s=l.has(2),Qt.vertexUv3s=l.has(3),l.clear(),Qt}function p(y){let M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(let w in y.defines)M.push(w),M.push(y.defines[w]);return y.isRawShaderMaterial===!1&&(b(M,y),v(M,y),M.push(n.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function b(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapCubeUVHeight),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.morphAttributeCount),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function v(y,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),y.push(a.mask)}function _(y){let M=g[y.type],w;if(M){let L=oi[M];w=na.clone(L.uniforms)}else w=y.uniforms;return w}function A(y,M){let w;for(let L=0,P=u.length;L<P;L++){let k=u[L];if(k.cacheKey===M){w=k,++w.usedTimes;break}}return w===void 0&&(w=new FM(n,M,y,r),u.push(w)),w}function S(y){if(--y.usedTimes===0){let M=u.indexOf(y);u[M]=u[u.length-1],u.pop(),y.destroy()}}function T(y){c.remove(y)}function E(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:A,releaseProgram:S,releaseShaderCache:T,programs:u,dispose:E}}function zM(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function VM(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function c0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function l0(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(h,f,d,g,x,m){let p=n[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:x,group:m},n[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=x,p.group=m),e++,p}function a(h,f,d,g,x,m){let p=o(h,f,d,g,x,m);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(h,f,d,g,x,m){let p=o(h,f,d,g,x,m);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(h,f){t.length>1&&t.sort(h||VM),i.length>1&&i.sort(f||c0),s.length>1&&s.sort(f||c0)}function u(){for(let h=e,f=n.length;h<f;h++){let d=n[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function HM(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new l0,n.set(i,[o])):s>=r.length?(o=new l0,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function GM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new Se};break;case"SpotLight":t={position:new O,direction:new O,color:new Se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Se,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Se,groundColor:new Se};break;case"RectAreaLight":t={color:new Se,position:new O,halfWidth:new O,halfHeight:new O};break}return n[e.id]=t,t}}}function WM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var XM=0;function qM(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function YM(n){let e=new GM,t=WM(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new O);let s=new O,r=new Ze,o=new Ze;function a(l){let u=0,h=0,f=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,b=0,v=0,_=0,A=0,S=0,T=0;l.sort(qM);for(let y=0,M=l.length;y<M;y++){let w=l[y],L=w.color,P=w.intensity,k=w.distance,V=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)u+=L.r*P,h+=L.g*P,f+=L.b*P;else if(w.isLightProbe){for(let R=0;R<9;R++)i.probe[R].addScaledVector(w.sh.coefficients[R],P);T++}else if(w.isDirectionalLight){let R=e.get(w);if(R.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let H=w.shadow,F=t.get(w);F.shadowIntensity=H.intensity,F.shadowBias=H.bias,F.shadowNormalBias=H.normalBias,F.shadowRadius=H.radius,F.shadowMapSize=H.mapSize,i.directionalShadow[d]=F,i.directionalShadowMap[d]=V,i.directionalShadowMatrix[d]=w.shadow.matrix,b++}i.directional[d]=R,d++}else if(w.isSpotLight){let R=e.get(w);R.position.setFromMatrixPosition(w.matrixWorld),R.color.copy(L).multiplyScalar(P),R.distance=k,R.coneCos=Math.cos(w.angle),R.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),R.decay=w.decay,i.spot[x]=R;let H=w.shadow;if(w.map&&(i.spotLightMap[A]=w.map,A++,H.updateMatrices(w),w.castShadow&&S++),i.spotLightMatrix[x]=H.matrix,w.castShadow){let F=t.get(w);F.shadowIntensity=H.intensity,F.shadowBias=H.bias,F.shadowNormalBias=H.normalBias,F.shadowRadius=H.radius,F.shadowMapSize=H.mapSize,i.spotShadow[x]=F,i.spotShadowMap[x]=V,_++}x++}else if(w.isRectAreaLight){let R=e.get(w);R.color.copy(L).multiplyScalar(P),R.halfWidth.set(w.width*.5,0,0),R.halfHeight.set(0,w.height*.5,0),i.rectArea[m]=R,m++}else if(w.isPointLight){let R=e.get(w);if(R.color.copy(w.color).multiplyScalar(w.intensity),R.distance=w.distance,R.decay=w.decay,w.castShadow){let H=w.shadow,F=t.get(w);F.shadowIntensity=H.intensity,F.shadowBias=H.bias,F.shadowNormalBias=H.normalBias,F.shadowRadius=H.radius,F.shadowMapSize=H.mapSize,F.shadowCameraNear=H.camera.near,F.shadowCameraFar=H.camera.far,i.pointShadow[g]=F,i.pointShadowMap[g]=V,i.pointShadowMatrix[g]=w.shadow.matrix,v++}i.point[g]=R,g++}else if(w.isHemisphereLight){let R=e.get(w);R.skyColor.copy(w.color).multiplyScalar(P),R.groundColor.copy(w.groundColor).multiplyScalar(P),i.hemi[p]=R,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ce.LTC_FLOAT_1,i.rectAreaLTC2=Ce.LTC_FLOAT_2):(i.rectAreaLTC1=Ce.LTC_HALF_1,i.rectAreaLTC2=Ce.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let E=i.hash;(E.directionalLength!==d||E.pointLength!==g||E.spotLength!==x||E.rectAreaLength!==m||E.hemiLength!==p||E.numDirectionalShadows!==b||E.numPointShadows!==v||E.numSpotShadows!==_||E.numSpotMaps!==A||E.numLightProbes!==T)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=_+A-S,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=T,E.directionalLength=d,E.pointLength=g,E.spotLength=x,E.rectAreaLength=m,E.hemiLength=p,E.numDirectionalShadows=b,E.numPointShadows=v,E.numSpotShadows=_,E.numSpotMaps=A,E.numLightProbes=T,i.version=XM++)}function c(l,u){let h=0,f=0,d=0,g=0,x=0,m=u.matrixWorldInverse;for(let p=0,b=l.length;p<b;p++){let v=l[p];if(v.isDirectionalLight){let _=i.directional[h];_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),h++}else if(v.isSpotLight){let _=i.spot[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(v.isRectAreaLight){let _=i.rectArea[g];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let _=i.point[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let _=i.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:i}}function u0(n){let e=new YM(n),t=[],i=[];function s(u){l.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function ZM(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new u0(n),e.set(s,[a])):r>=o.length?(a=new u0(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Nh=class extends an{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Vx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},kh=class extends an{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},KM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,JM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function jM(n,e,t){let i=new ks,s=new _e,r=new _e,o=new dt,a=new Nh({depthPacking:Hx}),c=new kh,l={},u=t.maxTextureSize,h={[Bn]:bn,[bn]:Bn,[bt]:bt},f=new Rt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _e},radius:{value:4}},vertexShader:KM,fragmentShader:JM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new st;g.setAttribute("position",new ct(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new rt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=k0;let p=this.type;this.render=function(S,T,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let y=n.getRenderTarget(),M=n.getActiveCubeFace(),w=n.getActiveMipmapLevel(),L=n.state;L.setBlending(es),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let P=p!==_i&&this.type===_i,k=p===_i&&this.type!==_i;for(let V=0,R=S.length;V<R;V++){let H=S[V],F=H.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let B=F.getFrameExtents();if(s.multiply(B),r.copy(F.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/B.x),s.x=r.x*B.x,F.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/B.y),s.y=r.y*B.y,F.mapSize.y=r.y)),F.map===null||P===!0||k===!0){let Y=this.type!==_i?{minFilter:rn,magFilter:rn}:{};F.map!==null&&F.map.dispose(),F.map=new Ai(s.x,s.y,Y),F.map.texture.name=H.name+".shadowMap",F.camera.updateProjectionMatrix()}n.setRenderTarget(F.map),n.clear();let W=F.getViewportCount();for(let Y=0;Y<W;Y++){let le=F.getViewport(Y);o.set(r.x*le.x,r.y*le.y,r.x*le.z,r.y*le.w),L.viewport(o),F.updateMatrices(H,Y),i=F.getFrustum(),_(T,E,F.camera,H,this.type)}F.isPointLightShadow!==!0&&this.type===_i&&b(F,E),F.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(y,M,w)};function b(S,T){let E=e.update(x);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Ai(s.x,s.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(T,null,E,f,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(T,null,E,d,x,null)}function v(S,T,E,y){let M=null,w=E.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(w!==void 0)M=w;else if(M=E.isPointLight===!0?c:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let L=M.uuid,P=T.uuid,k=l[L];k===void 0&&(k={},l[L]=k);let V=k[P];V===void 0&&(V=M.clone(),k[P]=V,T.addEventListener("dispose",A)),M=V}if(M.visible=T.visible,M.wireframe=T.wireframe,y===_i?M.side=T.shadowSide!==null?T.shadowSide:T.side:M.side=T.shadowSide!==null?T.shadowSide:h[T.side],M.alphaMap=T.alphaMap,M.alphaTest=T.alphaTest,M.map=T.map,M.clipShadows=T.clipShadows,M.clippingPlanes=T.clippingPlanes,M.clipIntersection=T.clipIntersection,M.displacementMap=T.displacementMap,M.displacementScale=T.displacementScale,M.displacementBias=T.displacementBias,M.wireframeLinewidth=T.wireframeLinewidth,M.linewidth=T.linewidth,E.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let L=n.properties.get(M);L.light=E}return M}function _(S,T,E,y,M){if(S.visible===!1)return;if(S.layers.test(T.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&M===_i)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,S.matrixWorld);let P=e.update(S),k=S.material;if(Array.isArray(k)){let V=P.groups;for(let R=0,H=V.length;R<H;R++){let F=V[R],B=k[F.materialIndex];if(B&&B.visible){let W=v(S,B,y,M);S.onBeforeShadow(n,S,T,E,P,W,F),n.renderBufferDirect(E,null,P,W,S,F),S.onAfterShadow(n,S,T,E,P,W,F)}}}else if(k.visible){let V=v(S,k,y,M);S.onBeforeShadow(n,S,T,E,P,V,null),n.renderBufferDirect(E,null,P,V,S,null),S.onAfterShadow(n,S,T,E,P,V,null)}}let L=S.children;for(let P=0,k=L.length;P<k;P++)_(L[P],T,E,y,M)}function A(S){S.target.removeEventListener("dispose",A);for(let E in l){let y=l[E],M=S.target.uuid;M in y&&(y[M].dispose(),delete y[M])}}}var $M={[Hu]:Gu,[Wu]:Yu,[Xu]:Zu,[Tr]:qu,[Gu]:Hu,[Yu]:Wu,[Zu]:Xu,[qu]:Tr};function QM(n,e){function t(){let Z=!1,Le=new dt,he=null,me=new dt(0,0,0,0);return{setMask:function(Ie){he!==Ie&&!Z&&(n.colorMask(Ie,Ie,Ie,Ie),he=Ie)},setLocked:function(Ie){Z=Ie},setClear:function(Ie,Ue,Qe,Dt,Qt){Qt===!0&&(Ie*=Dt,Ue*=Dt,Qe*=Dt),Le.set(Ie,Ue,Qe,Dt),me.equals(Le)===!1&&(n.clearColor(Ie,Ue,Qe,Dt),me.copy(Le))},reset:function(){Z=!1,he=null,me.set(-1,0,0,0)}}}function i(){let Z=!1,Le=!1,he=null,me=null,Ie=null;return{setReversed:function(Ue){if(Le!==Ue){let Qe=e.get("EXT_clip_control");Le?Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.ZERO_TO_ONE_EXT):Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.NEGATIVE_ONE_TO_ONE_EXT);let Dt=Ie;Ie=null,this.setClear(Dt)}Le=Ue},getReversed:function(){return Le},setTest:function(Ue){Ue?z(n.DEPTH_TEST):K(n.DEPTH_TEST)},setMask:function(Ue){he!==Ue&&!Z&&(n.depthMask(Ue),he=Ue)},setFunc:function(Ue){if(Le&&(Ue=$M[Ue]),me!==Ue){switch(Ue){case Hu:n.depthFunc(n.NEVER);break;case Gu:n.depthFunc(n.ALWAYS);break;case Wu:n.depthFunc(n.LESS);break;case Tr:n.depthFunc(n.LEQUAL);break;case Xu:n.depthFunc(n.EQUAL);break;case qu:n.depthFunc(n.GEQUAL);break;case Yu:n.depthFunc(n.GREATER);break;case Zu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}me=Ue}},setLocked:function(Ue){Z=Ue},setClear:function(Ue){Ie!==Ue&&(Le&&(Ue=1-Ue),n.clearDepth(Ue),Ie=Ue)},reset:function(){Z=!1,he=null,me=null,Ie=null,Le=!1}}}function s(){let Z=!1,Le=null,he=null,me=null,Ie=null,Ue=null,Qe=null,Dt=null,Qt=null;return{setTest:function(xt){Z||(xt?z(n.STENCIL_TEST):K(n.STENCIL_TEST))},setMask:function(xt){Le!==xt&&!Z&&(n.stencilMask(xt),Le=xt)},setFunc:function(xt,qn,li){(he!==xt||me!==qn||Ie!==li)&&(n.stencilFunc(xt,qn,li),he=xt,me=qn,Ie=li)},setOp:function(xt,qn,li){(Ue!==xt||Qe!==qn||Dt!==li)&&(n.stencilOp(xt,qn,li),Ue=xt,Qe=qn,Dt=li)},setLocked:function(xt){Z=xt},setClear:function(xt){Qt!==xt&&(n.clearStencil(xt),Qt=xt)},reset:function(){Z=!1,Le=null,he=null,me=null,Ie=null,Ue=null,Qe=null,Dt=null,Qt=null}}}let r=new t,o=new i,a=new s,c=new WeakMap,l=new WeakMap,u={},h={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,b=null,v=null,_=null,A=null,S=null,T=new Se(0,0,0),E=0,y=!1,M=null,w=null,L=null,P=null,k=null,V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),R=!1,H=0,F=n.getParameter(n.VERSION);F.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(F)[1]),R=H>=1):F.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),R=H>=2);let B=null,W={},Y=n.getParameter(n.SCISSOR_BOX),le=n.getParameter(n.VIEWPORT),xe=new dt().fromArray(Y),G=new dt().fromArray(le);function se(Z,Le,he,me){let Ie=new Uint8Array(4),Ue=n.createTexture();n.bindTexture(Z,Ue),n.texParameteri(Z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(Z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Qe=0;Qe<he;Qe++)Z===n.TEXTURE_3D||Z===n.TEXTURE_2D_ARRAY?n.texImage3D(Le,0,n.RGBA,1,1,me,0,n.RGBA,n.UNSIGNED_BYTE,Ie):n.texImage2D(Le+Qe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ie);return Ue}let de={};de[n.TEXTURE_2D]=se(n.TEXTURE_2D,n.TEXTURE_2D,1),de[n.TEXTURE_CUBE_MAP]=se(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[n.TEXTURE_2D_ARRAY]=se(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),de[n.TEXTURE_3D]=se(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),z(n.DEPTH_TEST),o.setFunc(Tr),ce(!1),pe(hp),z(n.CULL_FACE),N(es);function z(Z){u[Z]!==!0&&(n.enable(Z),u[Z]=!0)}function K(Z){u[Z]!==!1&&(n.disable(Z),u[Z]=!1)}function Q(Z,Le){return h[Z]!==Le?(n.bindFramebuffer(Z,Le),h[Z]=Le,Z===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=Le),Z===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=Le),!0):!1}function ne(Z,Le){let he=d,me=!1;if(Z){he=f.get(Le),he===void 0&&(he=[],f.set(Le,he));let Ie=Z.textures;if(he.length!==Ie.length||he[0]!==n.COLOR_ATTACHMENT0){for(let Ue=0,Qe=Ie.length;Ue<Qe;Ue++)he[Ue]=n.COLOR_ATTACHMENT0+Ue;he.length=Ie.length,me=!0}}else he[0]!==n.BACK&&(he[0]=n.BACK,me=!0);me&&n.drawBuffers(he)}function ie(Z){return g!==Z?(n.useProgram(Z),g=Z,!0):!1}let I={[Ds]:n.FUNC_ADD,[dx]:n.FUNC_SUBTRACT,[px]:n.FUNC_REVERSE_SUBTRACT};I[mx]=n.MIN,I[gx]=n.MAX;let q={[xx]:n.ZERO,[yx]:n.ONE,[_x]:n.SRC_COLOR,[zu]:n.SRC_ALPHA,[Ax]:n.SRC_ALPHA_SATURATE,[Sx]:n.DST_COLOR,[Mx]:n.DST_ALPHA,[vx]:n.ONE_MINUS_SRC_COLOR,[Vu]:n.ONE_MINUS_SRC_ALPHA,[wx]:n.ONE_MINUS_DST_COLOR,[bx]:n.ONE_MINUS_DST_ALPHA,[Tx]:n.CONSTANT_COLOR,[Ex]:n.ONE_MINUS_CONSTANT_COLOR,[Rx]:n.CONSTANT_ALPHA,[Cx]:n.ONE_MINUS_CONSTANT_ALPHA};function N(Z,Le,he,me,Ie,Ue,Qe,Dt,Qt,xt){if(Z===es){x===!0&&(K(n.BLEND),x=!1);return}if(x===!1&&(z(n.BLEND),x=!0),Z!==fx){if(Z!==m||xt!==y){if((p!==Ds||_!==Ds)&&(n.blendEquation(n.FUNC_ADD),p=Ds,_=Ds),xt)switch(Z){case ts:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case fp:n.blendFunc(n.ONE,n.ONE);break;case dp:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case pp:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}else switch(Z){case ts:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case fp:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case dp:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case pp:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}b=null,v=null,A=null,S=null,T.set(0,0,0),E=0,m=Z,y=xt}return}Ie=Ie||Le,Ue=Ue||he,Qe=Qe||me,(Le!==p||Ie!==_)&&(n.blendEquationSeparate(I[Le],I[Ie]),p=Le,_=Ie),(he!==b||me!==v||Ue!==A||Qe!==S)&&(n.blendFuncSeparate(q[he],q[me],q[Ue],q[Qe]),b=he,v=me,A=Ue,S=Qe),(Dt.equals(T)===!1||Qt!==E)&&(n.blendColor(Dt.r,Dt.g,Dt.b,Qt),T.copy(Dt),E=Qt),m=Z,y=!1}function ue(Z,Le){Z.side===bt?K(n.CULL_FACE):z(n.CULL_FACE);let he=Z.side===bn;Le&&(he=!he),ce(he),Z.blending===ts&&Z.transparent===!1?N(es):N(Z.blending,Z.blendEquation,Z.blendSrc,Z.blendDst,Z.blendEquationAlpha,Z.blendSrcAlpha,Z.blendDstAlpha,Z.blendColor,Z.blendAlpha,Z.premultipliedAlpha),o.setFunc(Z.depthFunc),o.setTest(Z.depthTest),o.setMask(Z.depthWrite),r.setMask(Z.colorWrite);let me=Z.stencilWrite;a.setTest(me),me&&(a.setMask(Z.stencilWriteMask),a.setFunc(Z.stencilFunc,Z.stencilRef,Z.stencilFuncMask),a.setOp(Z.stencilFail,Z.stencilZFail,Z.stencilZPass)),we(Z.polygonOffset,Z.polygonOffsetFactor,Z.polygonOffsetUnits),Z.alphaToCoverage===!0?z(n.SAMPLE_ALPHA_TO_COVERAGE):K(n.SAMPLE_ALPHA_TO_COVERAGE)}function ce(Z){M!==Z&&(Z?n.frontFace(n.CW):n.frontFace(n.CCW),M=Z)}function pe(Z){Z!==ux?(z(n.CULL_FACE),Z!==w&&(Z===hp?n.cullFace(n.BACK):Z===hx?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):K(n.CULL_FACE),w=Z}function fe(Z){Z!==L&&(R&&n.lineWidth(Z),L=Z)}function we(Z,Le,he){Z?(z(n.POLYGON_OFFSET_FILL),(P!==Le||k!==he)&&(n.polygonOffset(Le,he),P=Le,k=he)):K(n.POLYGON_OFFSET_FILL)}function be(Z){Z?z(n.SCISSOR_TEST):K(n.SCISSOR_TEST)}function U(Z){Z===void 0&&(Z=n.TEXTURE0+V-1),B!==Z&&(n.activeTexture(Z),B=Z)}function C(Z,Le,he){he===void 0&&(B===null?he=n.TEXTURE0+V-1:he=B);let me=W[he];me===void 0&&(me={type:void 0,texture:void 0},W[he]=me),(me.type!==Z||me.texture!==Le)&&(B!==he&&(n.activeTexture(he),B=he),n.bindTexture(Z,Le||de[Z]),me.type=Z,me.texture=Le)}function $(){let Z=W[B];Z!==void 0&&Z.type!==void 0&&(n.bindTexture(Z.type,null),Z.type=void 0,Z.texture=void 0)}function X(){try{n.compressedTexImage2D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function te(){try{n.compressedTexImage3D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function ae(){try{n.texSubImage2D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Pe(){try{n.texSubImage3D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Me(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function De(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Ke(){try{n.texStorage2D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function ye(){try{n.texStorage3D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Ne(){try{n.texImage2D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Ge(){try{n.texImage3D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Ye(Z){xe.equals(Z)===!1&&(n.scissor(Z.x,Z.y,Z.z,Z.w),xe.copy(Z))}function Re(Z){G.equals(Z)===!1&&(n.viewport(Z.x,Z.y,Z.z,Z.w),G.copy(Z))}function it(Z,Le){let he=l.get(Le);he===void 0&&(he=new WeakMap,l.set(Le,he));let me=he.get(Z);me===void 0&&(me=n.getUniformBlockIndex(Le,Z.name),he.set(Z,me))}function et(Z,Le){let me=l.get(Le).get(Z);c.get(Le)!==me&&(n.uniformBlockBinding(Le,me,Z.__bindingPointIndex),c.set(Le,me))}function pt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},B=null,W={},h={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,b=null,v=null,_=null,A=null,S=null,T=new Se(0,0,0),E=0,y=!1,M=null,w=null,L=null,P=null,k=null,xe.set(0,0,n.canvas.width,n.canvas.height),G.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:z,disable:K,bindFramebuffer:Q,drawBuffers:ne,useProgram:ie,setBlending:N,setMaterial:ue,setFlipSided:ce,setCullFace:pe,setLineWidth:fe,setPolygonOffset:we,setScissorTest:be,activeTexture:U,bindTexture:C,unbindTexture:$,compressedTexImage2D:X,compressedTexImage3D:te,texImage2D:Ne,texImage3D:Ge,updateUBOMapping:it,uniformBlockBinding:et,texStorage2D:Ke,texStorage3D:ye,texSubImage2D:ae,texSubImage3D:Pe,compressedTexSubImage2D:Me,compressedTexSubImage3D:De,scissor:Ye,viewport:Re,reset:pt}}function h0(n,e,t,i){let s=eb(i);switch(t){case H0:return n*e;case W0:return n*e;case X0:return n*e*2;case uf:return n*e/s.components*s.byteLength;case hf:return n*e/s.components*s.byteLength;case q0:return n*e*2/s.components*s.byteLength;case ff:return n*e*2/s.components*s.byteLength;case G0:return n*e*3/s.components*s.byteLength;case sn:return n*e*4/s.components*s.byteLength;case df:return n*e*4/s.components*s.byteLength;case nc:case ic:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case sc:case rc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case $u:case eh:return Math.max(n,16)*Math.max(e,8)/4;case ju:case Qu:return Math.max(n,8)*Math.max(e,8)/2;case th:case nh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ih:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case sh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case rh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case oh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ah:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ch:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case lh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case uh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case hh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case fh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case dh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case ph:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case mh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case gh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case xh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case oc:case yh:case _h:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Y0:case vh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Mh:case bh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function eb(n){switch(n){case wi:case B0:return{byteLength:1,components:1};case Vo:case z0:case ea:return{byteLength:2,components:1};case cf:case lf:return{byteLength:2,components:4};case Ns:case af:case $n:return{byteLength:4,components:1};case V0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function tb(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new _e,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(U,C){return d?new OffscreenCanvas(U,C):Ho("canvas")}function x(U,C,$){let X=1,te=be(U);if((te.width>$||te.height>$)&&(X=$/Math.max(te.width,te.height)),X<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let ae=Math.floor(X*te.width),Pe=Math.floor(X*te.height);h===void 0&&(h=g(ae,Pe));let Me=C?g(ae,Pe):h;return Me.width=ae,Me.height=Pe,Me.getContext("2d").drawImage(U,0,0,ae,Pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+ae+"x"+Pe+")."),Me}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),U;return U}function m(U){return U.generateMipmaps}function p(U){n.generateMipmap(U)}function b(U){return U.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?n.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(U,C,$,X,te=!1){if(U!==null){if(n[U]!==void 0)return n[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let ae=C;if(C===n.RED&&($===n.FLOAT&&(ae=n.R32F),$===n.HALF_FLOAT&&(ae=n.R16F),$===n.UNSIGNED_BYTE&&(ae=n.R8)),C===n.RED_INTEGER&&($===n.UNSIGNED_BYTE&&(ae=n.R8UI),$===n.UNSIGNED_SHORT&&(ae=n.R16UI),$===n.UNSIGNED_INT&&(ae=n.R32UI),$===n.BYTE&&(ae=n.R8I),$===n.SHORT&&(ae=n.R16I),$===n.INT&&(ae=n.R32I)),C===n.RG&&($===n.FLOAT&&(ae=n.RG32F),$===n.HALF_FLOAT&&(ae=n.RG16F),$===n.UNSIGNED_BYTE&&(ae=n.RG8)),C===n.RG_INTEGER&&($===n.UNSIGNED_BYTE&&(ae=n.RG8UI),$===n.UNSIGNED_SHORT&&(ae=n.RG16UI),$===n.UNSIGNED_INT&&(ae=n.RG32UI),$===n.BYTE&&(ae=n.RG8I),$===n.SHORT&&(ae=n.RG16I),$===n.INT&&(ae=n.RG32I)),C===n.RGB_INTEGER&&($===n.UNSIGNED_BYTE&&(ae=n.RGB8UI),$===n.UNSIGNED_SHORT&&(ae=n.RGB16UI),$===n.UNSIGNED_INT&&(ae=n.RGB32UI),$===n.BYTE&&(ae=n.RGB8I),$===n.SHORT&&(ae=n.RGB16I),$===n.INT&&(ae=n.RGB32I)),C===n.RGBA_INTEGER&&($===n.UNSIGNED_BYTE&&(ae=n.RGBA8UI),$===n.UNSIGNED_SHORT&&(ae=n.RGBA16UI),$===n.UNSIGNED_INT&&(ae=n.RGBA32UI),$===n.BYTE&&(ae=n.RGBA8I),$===n.SHORT&&(ae=n.RGBA16I),$===n.INT&&(ae=n.RGBA32I)),C===n.RGB&&$===n.UNSIGNED_INT_5_9_9_9_REV&&(ae=n.RGB9_E5),C===n.RGBA){let Pe=te?Jc:at.getTransfer(X);$===n.FLOAT&&(ae=n.RGBA32F),$===n.HALF_FLOAT&&(ae=n.RGBA16F),$===n.UNSIGNED_BYTE&&(ae=Pe===Mt?n.SRGB8_ALPHA8:n.RGBA8),$===n.UNSIGNED_SHORT_4_4_4_4&&(ae=n.RGBA4),$===n.UNSIGNED_SHORT_5_5_5_1&&(ae=n.RGB5_A1)}return(ae===n.R16F||ae===n.R32F||ae===n.RG16F||ae===n.RG32F||ae===n.RGBA16F||ae===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function _(U,C){let $;return U?C===null||C===Ns||C===Cr?$=n.DEPTH24_STENCIL8:C===$n?$=n.DEPTH32F_STENCIL8:C===Vo&&($=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Ns||C===Cr?$=n.DEPTH_COMPONENT24:C===$n?$=n.DEPTH_COMPONENT32F:C===Vo&&($=n.DEPTH_COMPONENT16),$}function A(U,C){return m(U)===!0||U.isFramebufferTexture&&U.minFilter!==rn&&U.minFilter!==Vt?Math.log2(Math.max(C.width,C.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?C.mipmaps.length:1}function S(U){let C=U.target;C.removeEventListener("dispose",S),E(C),C.isVideoTexture&&u.delete(C)}function T(U){let C=U.target;C.removeEventListener("dispose",T),M(C)}function E(U){let C=i.get(U);if(C.__webglInit===void 0)return;let $=U.source,X=f.get($);if(X){let te=X[C.__cacheKey];te.usedTimes--,te.usedTimes===0&&y(U),Object.keys(X).length===0&&f.delete($)}i.remove(U)}function y(U){let C=i.get(U);n.deleteTexture(C.__webglTexture);let $=U.source,X=f.get($);delete X[C.__cacheKey],o.memory.textures--}function M(U){let C=i.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),i.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(C.__webglFramebuffer[X]))for(let te=0;te<C.__webglFramebuffer[X].length;te++)n.deleteFramebuffer(C.__webglFramebuffer[X][te]);else n.deleteFramebuffer(C.__webglFramebuffer[X]);C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer[X])}else{if(Array.isArray(C.__webglFramebuffer))for(let X=0;X<C.__webglFramebuffer.length;X++)n.deleteFramebuffer(C.__webglFramebuffer[X]);else n.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&n.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let X=0;X<C.__webglColorRenderbuffer.length;X++)C.__webglColorRenderbuffer[X]&&n.deleteRenderbuffer(C.__webglColorRenderbuffer[X]);C.__webglDepthRenderbuffer&&n.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let $=U.textures;for(let X=0,te=$.length;X<te;X++){let ae=i.get($[X]);ae.__webglTexture&&(n.deleteTexture(ae.__webglTexture),o.memory.textures--),i.remove($[X])}i.remove(U)}let w=0;function L(){w=0}function P(){let U=w;return U>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+s.maxTextures),w+=1,U}function k(U){let C=[];return C.push(U.wrapS),C.push(U.wrapT),C.push(U.wrapR||0),C.push(U.magFilter),C.push(U.minFilter),C.push(U.anisotropy),C.push(U.internalFormat),C.push(U.format),C.push(U.type),C.push(U.generateMipmaps),C.push(U.premultiplyAlpha),C.push(U.flipY),C.push(U.unpackAlignment),C.push(U.colorSpace),C.join()}function V(U,C){let $=i.get(U);if(U.isVideoTexture&&fe(U),U.isRenderTargetTexture===!1&&U.version>0&&$.__version!==U.version){let X=U.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G($,U,C);return}}t.bindTexture(n.TEXTURE_2D,$.__webglTexture,n.TEXTURE0+C)}function R(U,C){let $=i.get(U);if(U.version>0&&$.__version!==U.version){G($,U,C);return}t.bindTexture(n.TEXTURE_2D_ARRAY,$.__webglTexture,n.TEXTURE0+C)}function H(U,C){let $=i.get(U);if(U.version>0&&$.__version!==U.version){G($,U,C);return}t.bindTexture(n.TEXTURE_3D,$.__webglTexture,n.TEXTURE0+C)}function F(U,C){let $=i.get(U);if(U.version>0&&$.__version!==U.version){se($,U,C);return}t.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture,n.TEXTURE0+C)}let B={[Qn]:n.REPEAT,[Mi]:n.CLAMP_TO_EDGE,[zo]:n.MIRRORED_REPEAT},W={[rn]:n.NEAREST,[of]:n.NEAREST_MIPMAP_NEAREST,[vr]:n.NEAREST_MIPMAP_LINEAR,[Vt]:n.LINEAR,[Do]:n.LINEAR_MIPMAP_NEAREST,[nn]:n.LINEAR_MIPMAP_LINEAR},Y={[Wx]:n.NEVER,[Jx]:n.ALWAYS,[Xx]:n.LESS,[K0]:n.LEQUAL,[qx]:n.EQUAL,[Kx]:n.GEQUAL,[Yx]:n.GREATER,[Zx]:n.NOTEQUAL};function le(U,C){if(C.type===$n&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===Vt||C.magFilter===Do||C.magFilter===vr||C.magFilter===nn||C.minFilter===Vt||C.minFilter===Do||C.minFilter===vr||C.minFilter===nn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(U,n.TEXTURE_WRAP_S,B[C.wrapS]),n.texParameteri(U,n.TEXTURE_WRAP_T,B[C.wrapT]),(U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY)&&n.texParameteri(U,n.TEXTURE_WRAP_R,B[C.wrapR]),n.texParameteri(U,n.TEXTURE_MAG_FILTER,W[C.magFilter]),n.texParameteri(U,n.TEXTURE_MIN_FILTER,W[C.minFilter]),C.compareFunction&&(n.texParameteri(U,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(U,n.TEXTURE_COMPARE_FUNC,Y[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===rn||C.minFilter!==vr&&C.minFilter!==nn||C.type===$n&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");n.texParameterf(U,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function xe(U,C){let $=!1;U.__webglInit===void 0&&(U.__webglInit=!0,C.addEventListener("dispose",S));let X=C.source,te=f.get(X);te===void 0&&(te={},f.set(X,te));let ae=k(C);if(ae!==U.__cacheKey){te[ae]===void 0&&(te[ae]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,$=!0),te[ae].usedTimes++;let Pe=te[U.__cacheKey];Pe!==void 0&&(te[U.__cacheKey].usedTimes--,Pe.usedTimes===0&&y(C)),U.__cacheKey=ae,U.__webglTexture=te[ae].texture}return $}function G(U,C,$){let X=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(X=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&(X=n.TEXTURE_3D);let te=xe(U,C),ae=C.source;t.bindTexture(X,U.__webglTexture,n.TEXTURE0+$);let Pe=i.get(ae);if(ae.version!==Pe.__version||te===!0){t.activeTexture(n.TEXTURE0+$);let Me=at.getPrimaries(at.workingColorSpace),De=C.colorSpace===ji?null:at.getPrimaries(C.colorSpace),Ke=C.colorSpace===ji||Me===De?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke);let ye=x(C.image,!1,s.maxTextureSize);ye=we(C,ye);let Ne=r.convert(C.format,C.colorSpace),Ge=r.convert(C.type),Ye=v(C.internalFormat,Ne,Ge,C.colorSpace,C.isVideoTexture);le(X,C);let Re,it=C.mipmaps,et=C.isVideoTexture!==!0,pt=Pe.__version===void 0||te===!0,Z=ae.dataReady,Le=A(C,ye);if(C.isDepthTexture)Ye=_(C.format===Ir,C.type),pt&&(et?t.texStorage2D(n.TEXTURE_2D,1,Ye,ye.width,ye.height):t.texImage2D(n.TEXTURE_2D,0,Ye,ye.width,ye.height,0,Ne,Ge,null));else if(C.isDataTexture)if(it.length>0){et&&pt&&t.texStorage2D(n.TEXTURE_2D,Le,Ye,it[0].width,it[0].height);for(let he=0,me=it.length;he<me;he++)Re=it[he],et?Z&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,Re.width,Re.height,Ne,Ge,Re.data):t.texImage2D(n.TEXTURE_2D,he,Ye,Re.width,Re.height,0,Ne,Ge,Re.data);C.generateMipmaps=!1}else et?(pt&&t.texStorage2D(n.TEXTURE_2D,Le,Ye,ye.width,ye.height),Z&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ye.width,ye.height,Ne,Ge,ye.data)):t.texImage2D(n.TEXTURE_2D,0,Ye,ye.width,ye.height,0,Ne,Ge,ye.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){et&&pt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Le,Ye,it[0].width,it[0].height,ye.depth);for(let he=0,me=it.length;he<me;he++)if(Re=it[he],C.format!==sn)if(Ne!==null)if(et){if(Z)if(C.layerUpdates.size>0){let Ie=h0(Re.width,Re.height,C.format,C.type);for(let Ue of C.layerUpdates){let Qe=Re.data.subarray(Ue*Ie/Re.data.BYTES_PER_ELEMENT,(Ue+1)*Ie/Re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,Ue,Re.width,Re.height,1,Ne,Qe)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,0,Re.width,Re.height,ye.depth,Ne,Re.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,he,Ye,Re.width,Re.height,ye.depth,0,Re.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else et?Z&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,0,Re.width,Re.height,ye.depth,Ne,Ge,Re.data):t.texImage3D(n.TEXTURE_2D_ARRAY,he,Ye,Re.width,Re.height,ye.depth,0,Ne,Ge,Re.data)}else{et&&pt&&t.texStorage2D(n.TEXTURE_2D,Le,Ye,it[0].width,it[0].height);for(let he=0,me=it.length;he<me;he++)Re=it[he],C.format!==sn?Ne!==null?et?Z&&t.compressedTexSubImage2D(n.TEXTURE_2D,he,0,0,Re.width,Re.height,Ne,Re.data):t.compressedTexImage2D(n.TEXTURE_2D,he,Ye,Re.width,Re.height,0,Re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):et?Z&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,Re.width,Re.height,Ne,Ge,Re.data):t.texImage2D(n.TEXTURE_2D,he,Ye,Re.width,Re.height,0,Ne,Ge,Re.data)}else if(C.isDataArrayTexture)if(et){if(pt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Le,Ye,ye.width,ye.height,ye.depth),Z)if(C.layerUpdates.size>0){let he=h0(ye.width,ye.height,C.format,C.type);for(let me of C.layerUpdates){let Ie=ye.data.subarray(me*he/ye.data.BYTES_PER_ELEMENT,(me+1)*he/ye.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,me,ye.width,ye.height,1,Ne,Ge,Ie)}C.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ye.width,ye.height,ye.depth,Ne,Ge,ye.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ye,ye.width,ye.height,ye.depth,0,Ne,Ge,ye.data);else if(C.isData3DTexture)et?(pt&&t.texStorage3D(n.TEXTURE_3D,Le,Ye,ye.width,ye.height,ye.depth),Z&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ye.width,ye.height,ye.depth,Ne,Ge,ye.data)):t.texImage3D(n.TEXTURE_3D,0,Ye,ye.width,ye.height,ye.depth,0,Ne,Ge,ye.data);else if(C.isFramebufferTexture){if(pt)if(et)t.texStorage2D(n.TEXTURE_2D,Le,Ye,ye.width,ye.height);else{let he=ye.width,me=ye.height;for(let Ie=0;Ie<Le;Ie++)t.texImage2D(n.TEXTURE_2D,Ie,Ye,he,me,0,Ne,Ge,null),he>>=1,me>>=1}}else if(it.length>0){if(et&&pt){let he=be(it[0]);t.texStorage2D(n.TEXTURE_2D,Le,Ye,he.width,he.height)}for(let he=0,me=it.length;he<me;he++)Re=it[he],et?Z&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,Ne,Ge,Re):t.texImage2D(n.TEXTURE_2D,he,Ye,Ne,Ge,Re);C.generateMipmaps=!1}else if(et){if(pt){let he=be(ye);t.texStorage2D(n.TEXTURE_2D,Le,Ye,he.width,he.height)}Z&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ne,Ge,ye)}else t.texImage2D(n.TEXTURE_2D,0,Ye,Ne,Ge,ye);m(C)&&p(X),Pe.__version=ae.version,C.onUpdate&&C.onUpdate(C)}U.__version=C.version}function se(U,C,$){if(C.image.length!==6)return;let X=xe(U,C),te=C.source;t.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+$);let ae=i.get(te);if(te.version!==ae.__version||X===!0){t.activeTexture(n.TEXTURE0+$);let Pe=at.getPrimaries(at.workingColorSpace),Me=C.colorSpace===ji?null:at.getPrimaries(C.colorSpace),De=C.colorSpace===ji||Pe===Me?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let Ke=C.isCompressedTexture||C.image[0].isCompressedTexture,ye=C.image[0]&&C.image[0].isDataTexture,Ne=[];for(let me=0;me<6;me++)!Ke&&!ye?Ne[me]=x(C.image[me],!0,s.maxCubemapSize):Ne[me]=ye?C.image[me].image:C.image[me],Ne[me]=we(C,Ne[me]);let Ge=Ne[0],Ye=r.convert(C.format,C.colorSpace),Re=r.convert(C.type),it=v(C.internalFormat,Ye,Re,C.colorSpace),et=C.isVideoTexture!==!0,pt=ae.__version===void 0||X===!0,Z=te.dataReady,Le=A(C,Ge);le(n.TEXTURE_CUBE_MAP,C);let he;if(Ke){et&&pt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Le,it,Ge.width,Ge.height);for(let me=0;me<6;me++){he=Ne[me].mipmaps;for(let Ie=0;Ie<he.length;Ie++){let Ue=he[Ie];C.format!==sn?Ye!==null?et?Z&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ie,0,0,Ue.width,Ue.height,Ye,Ue.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ie,it,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):et?Z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ie,0,0,Ue.width,Ue.height,Ye,Re,Ue.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ie,it,Ue.width,Ue.height,0,Ye,Re,Ue.data)}}}else{if(he=C.mipmaps,et&&pt){he.length>0&&Le++;let me=be(Ne[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Le,it,me.width,me.height)}for(let me=0;me<6;me++)if(ye){et?Z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,Ne[me].width,Ne[me].height,Ye,Re,Ne[me].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,it,Ne[me].width,Ne[me].height,0,Ye,Re,Ne[me].data);for(let Ie=0;Ie<he.length;Ie++){let Qe=he[Ie].image[me].image;et?Z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ie+1,0,0,Qe.width,Qe.height,Ye,Re,Qe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ie+1,it,Qe.width,Qe.height,0,Ye,Re,Qe.data)}}else{et?Z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,Ye,Re,Ne[me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,it,Ye,Re,Ne[me]);for(let Ie=0;Ie<he.length;Ie++){let Ue=he[Ie];et?Z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ie+1,0,0,Ye,Re,Ue.image[me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ie+1,it,Ye,Re,Ue.image[me])}}}m(C)&&p(n.TEXTURE_CUBE_MAP),ae.__version=te.version,C.onUpdate&&C.onUpdate(C)}U.__version=C.version}function de(U,C,$,X,te,ae){let Pe=r.convert($.format,$.colorSpace),Me=r.convert($.type),De=v($.internalFormat,Pe,Me,$.colorSpace),Ke=i.get(C),ye=i.get($);if(ye.__renderTarget=C,!Ke.__hasExternalTextures){let Ne=Math.max(1,C.width>>ae),Ge=Math.max(1,C.height>>ae);te===n.TEXTURE_3D||te===n.TEXTURE_2D_ARRAY?t.texImage3D(te,ae,De,Ne,Ge,C.depth,0,Pe,Me,null):t.texImage2D(te,ae,De,Ne,Ge,0,Pe,Me,null)}t.bindFramebuffer(n.FRAMEBUFFER,U),pe(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,X,te,ye.__webglTexture,0,ce(C)):(te===n.TEXTURE_2D||te>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,X,te,ye.__webglTexture,ae),t.bindFramebuffer(n.FRAMEBUFFER,null)}function z(U,C,$){if(n.bindRenderbuffer(n.RENDERBUFFER,U),C.depthBuffer){let X=C.depthTexture,te=X&&X.isDepthTexture?X.type:null,ae=_(C.stencilBuffer,te),Pe=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=ce(C);pe(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Me,ae,C.width,C.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,Me,ae,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,ae,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Pe,n.RENDERBUFFER,U)}else{let X=C.textures;for(let te=0;te<X.length;te++){let ae=X[te],Pe=r.convert(ae.format,ae.colorSpace),Me=r.convert(ae.type),De=v(ae.internalFormat,Pe,Me,ae.colorSpace),Ke=ce(C);$&&pe(C)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ke,De,C.width,C.height):pe(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ke,De,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,De,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function K(U,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,U),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let X=i.get(C.depthTexture);X.__renderTarget=C,(!X.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),V(C.depthTexture,0);let te=X.__webglTexture,ae=ce(C);if(C.depthTexture.format===Sr)pe(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,te,0,ae):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,te,0);else if(C.depthTexture.format===Ir)pe(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,te,0,ae):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function Q(U){let C=i.get(U),$=U.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==U.depthTexture){let X=U.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),X){let te=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,X.removeEventListener("dispose",te)};X.addEventListener("dispose",te),C.__depthDisposeCallback=te}C.__boundDepthTexture=X}if(U.depthTexture&&!C.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");K(C.__webglFramebuffer,U)}else if($){C.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[X]),C.__webglDepthbuffer[X]===void 0)C.__webglDepthbuffer[X]=n.createRenderbuffer(),z(C.__webglDepthbuffer[X],U,!1);else{let te=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=C.__webglDepthbuffer[X];n.bindRenderbuffer(n.RENDERBUFFER,ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,ae)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=n.createRenderbuffer(),z(C.__webglDepthbuffer,U,!1);else{let X=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,te=C.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,te),n.framebufferRenderbuffer(n.FRAMEBUFFER,X,n.RENDERBUFFER,te)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ne(U,C,$){let X=i.get(U);C!==void 0&&de(X.__webglFramebuffer,U,U.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),$!==void 0&&Q(U)}function ie(U){let C=U.texture,$=i.get(U),X=i.get(C);U.addEventListener("dispose",T);let te=U.textures,ae=U.isWebGLCubeRenderTarget===!0,Pe=te.length>1;if(Pe||(X.__webglTexture===void 0&&(X.__webglTexture=n.createTexture()),X.__version=C.version,o.memory.textures++),ae){$.__webglFramebuffer=[];for(let Me=0;Me<6;Me++)if(C.mipmaps&&C.mipmaps.length>0){$.__webglFramebuffer[Me]=[];for(let De=0;De<C.mipmaps.length;De++)$.__webglFramebuffer[Me][De]=n.createFramebuffer()}else $.__webglFramebuffer[Me]=n.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){$.__webglFramebuffer=[];for(let Me=0;Me<C.mipmaps.length;Me++)$.__webglFramebuffer[Me]=n.createFramebuffer()}else $.__webglFramebuffer=n.createFramebuffer();if(Pe)for(let Me=0,De=te.length;Me<De;Me++){let Ke=i.get(te[Me]);Ke.__webglTexture===void 0&&(Ke.__webglTexture=n.createTexture(),o.memory.textures++)}if(U.samples>0&&pe(U)===!1){$.__webglMultisampledFramebuffer=n.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let Me=0;Me<te.length;Me++){let De=te[Me];$.__webglColorRenderbuffer[Me]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,$.__webglColorRenderbuffer[Me]);let Ke=r.convert(De.format,De.colorSpace),ye=r.convert(De.type),Ne=v(De.internalFormat,Ke,ye,De.colorSpace,U.isXRRenderTarget===!0),Ge=ce(U);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ge,Ne,U.width,U.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.RENDERBUFFER,$.__webglColorRenderbuffer[Me])}n.bindRenderbuffer(n.RENDERBUFFER,null),U.depthBuffer&&($.__webglDepthRenderbuffer=n.createRenderbuffer(),z($.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ae){t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture),le(n.TEXTURE_CUBE_MAP,C);for(let Me=0;Me<6;Me++)if(C.mipmaps&&C.mipmaps.length>0)for(let De=0;De<C.mipmaps.length;De++)de($.__webglFramebuffer[Me][De],U,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,De);else de($.__webglFramebuffer[Me],U,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0);m(C)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Pe){for(let Me=0,De=te.length;Me<De;Me++){let Ke=te[Me],ye=i.get(Ke);t.bindTexture(n.TEXTURE_2D,ye.__webglTexture),le(n.TEXTURE_2D,Ke),de($.__webglFramebuffer,U,Ke,n.COLOR_ATTACHMENT0+Me,n.TEXTURE_2D,0),m(Ke)&&p(n.TEXTURE_2D)}t.unbindTexture()}else{let Me=n.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Me=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Me,X.__webglTexture),le(Me,C),C.mipmaps&&C.mipmaps.length>0)for(let De=0;De<C.mipmaps.length;De++)de($.__webglFramebuffer[De],U,C,n.COLOR_ATTACHMENT0,Me,De);else de($.__webglFramebuffer,U,C,n.COLOR_ATTACHMENT0,Me,0);m(C)&&p(Me),t.unbindTexture()}U.depthBuffer&&Q(U)}function I(U){let C=U.textures;for(let $=0,X=C.length;$<X;$++){let te=C[$];if(m(te)){let ae=b(U),Pe=i.get(te).__webglTexture;t.bindTexture(ae,Pe),p(ae),t.unbindTexture()}}}let q=[],N=[];function ue(U){if(U.samples>0){if(pe(U)===!1){let C=U.textures,$=U.width,X=U.height,te=n.COLOR_BUFFER_BIT,ae=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pe=i.get(U),Me=C.length>1;if(Me)for(let De=0;De<C.length;De++)t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let De=0;De<C.length;De++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(te|=n.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(te|=n.STENCIL_BUFFER_BIT)),Me){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[De]);let Ke=i.get(C[De]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ke,0)}n.blitFramebuffer(0,0,$,X,0,0,$,X,te,n.NEAREST),c===!0&&(q.length=0,N.length=0,q.push(n.COLOR_ATTACHMENT0+De),U.depthBuffer&&U.resolveDepthBuffer===!1&&(q.push(ae),N.push(ae),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,N)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,q))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Me)for(let De=0;De<C.length;De++){t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[De]);let Ke=i.get(C[De]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.TEXTURE_2D,Ke,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&c){let C=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[C])}}}function ce(U){return Math.min(s.maxSamples,U.samples)}function pe(U){let C=i.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function fe(U){let C=o.render.frame;u.get(U)!==C&&(u.set(U,C),U.update())}function we(U,C){let $=U.colorSpace,X=U.format,te=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||$!==cn&&$!==ji&&(at.getTransfer($)===Mt?(X!==sn||te!==wi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),C}function be(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(l.width=U.naturalWidth||U.width,l.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(l.width=U.displayWidth,l.height=U.displayHeight):(l.width=U.width,l.height=U.height),l}this.allocateTextureUnit=P,this.resetTextureUnits=L,this.setTexture2D=V,this.setTexture2DArray=R,this.setTexture3D=H,this.setTextureCube=F,this.rebindTextures=ne,this.setupRenderTarget=ie,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=Q,this.setupFrameBufferTexture=de,this.useMultisampledRTT=pe}function nb(n,e){function t(i,s=ji){let r,o=at.getTransfer(s);if(i===wi)return n.UNSIGNED_BYTE;if(i===cf)return n.UNSIGNED_SHORT_4_4_4_4;if(i===lf)return n.UNSIGNED_SHORT_5_5_5_1;if(i===V0)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===B0)return n.BYTE;if(i===z0)return n.SHORT;if(i===Vo)return n.UNSIGNED_SHORT;if(i===af)return n.INT;if(i===Ns)return n.UNSIGNED_INT;if(i===$n)return n.FLOAT;if(i===ea)return n.HALF_FLOAT;if(i===H0)return n.ALPHA;if(i===G0)return n.RGB;if(i===sn)return n.RGBA;if(i===W0)return n.LUMINANCE;if(i===X0)return n.LUMINANCE_ALPHA;if(i===Sr)return n.DEPTH_COMPONENT;if(i===Ir)return n.DEPTH_STENCIL;if(i===uf)return n.RED;if(i===hf)return n.RED_INTEGER;if(i===q0)return n.RG;if(i===ff)return n.RG_INTEGER;if(i===df)return n.RGBA_INTEGER;if(i===nc||i===ic||i===sc||i===rc)if(o===Mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===nc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ic)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===sc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===rc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===nc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ic)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===sc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===rc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ju||i===$u||i===Qu||i===eh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ju)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===$u)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Qu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===eh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===th||i===nh||i===ih)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===th||i===nh)return o===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ih)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===sh||i===rh||i===oh||i===ah||i===ch||i===lh||i===uh||i===hh||i===fh||i===dh||i===ph||i===mh||i===gh||i===xh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===sh)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===rh)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===oh)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ah)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ch)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===lh)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===uh)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===hh)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===fh)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===dh)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ph)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===mh)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===gh)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===xh)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===oc||i===yh||i===_h)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===oc)return o===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===yh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===_h)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Y0||i===vh||i===Mh||i===bh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===oc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===vh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Mh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===bh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Cr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Fh=class extends Ot{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},It=class extends ft{constructor(){super(),this.isGroup=!0,this.type="Group"}},ib={type:"move"},ko=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new It,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new It,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new It,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ib)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new It;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},sb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rb=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Oh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new Yt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Rt({vertexShader:sb,fragmentShader:rb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new rt(new mn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bh=class extends is{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,g=null,x=new Oh,m=t.getContextAttributes(),p=null,b=null,v=[],_=[],A=new _e,S=null,T=new Ot;T.viewport=new dt;let E=new Ot;E.viewport=new dt;let y=[T,E],M=new Fh,w=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let se=v[G];return se===void 0&&(se=new ko,v[G]=se),se.getTargetRaySpace()},this.getControllerGrip=function(G){let se=v[G];return se===void 0&&(se=new ko,v[G]=se),se.getGripSpace()},this.getHand=function(G){let se=v[G];return se===void 0&&(se=new ko,v[G]=se),se.getHandSpace()};function P(G){let se=_.indexOf(G.inputSource);if(se===-1)return;let de=v[se];de!==void 0&&(de.update(G.inputSource,G.frame,l||o),de.dispatchEvent({type:G.type,data:G.inputSource}))}function k(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",V);for(let G=0;G<v.length;G++){let se=_[G];se!==null&&(_[G]=null,v[G].disconnect(se))}w=null,L=null,x.reset(),e.setRenderTarget(p),d=null,f=null,h=null,s=null,b=null,xe.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(G){l=G},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",k),s.addEventListener("inputsourceschange",V),m.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(A),s.renderState.layers===void 0){let se={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,se),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new Ai(d.framebufferWidth,d.framebufferHeight,{format:sn,type:wi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let se=null,de=null,z=null;m.depth&&(z=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=m.stencil?Ir:Sr,de=m.stencil?Cr:Ns);let K={colorFormat:t.RGBA8,depthFormat:z,scaleFactor:r};h=new XRWebGLBinding(s,t),f=h.createProjectionLayer(K),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),b=new Ai(f.textureWidth,f.textureHeight,{format:sn,type:wi,depthTexture:new gc(f.textureWidth,f.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),xe.setContext(s),xe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function V(G){for(let se=0;se<G.removed.length;se++){let de=G.removed[se],z=_.indexOf(de);z>=0&&(_[z]=null,v[z].disconnect(de))}for(let se=0;se<G.added.length;se++){let de=G.added[se],z=_.indexOf(de);if(z===-1){for(let Q=0;Q<v.length;Q++)if(Q>=_.length){_.push(de),z=Q;break}else if(_[Q]===null){_[Q]=de,z=Q;break}if(z===-1)break}let K=v[z];K&&K.connect(de)}}let R=new O,H=new O;function F(G,se,de){R.setFromMatrixPosition(se.matrixWorld),H.setFromMatrixPosition(de.matrixWorld);let z=R.distanceTo(H),K=se.projectionMatrix.elements,Q=de.projectionMatrix.elements,ne=K[14]/(K[10]-1),ie=K[14]/(K[10]+1),I=(K[9]+1)/K[5],q=(K[9]-1)/K[5],N=(K[8]-1)/K[0],ue=(Q[8]+1)/Q[0],ce=ne*N,pe=ne*ue,fe=z/(-N+ue),we=fe*-N;if(se.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(we),G.translateZ(fe),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),K[10]===-1)G.projectionMatrix.copy(se.projectionMatrix),G.projectionMatrixInverse.copy(se.projectionMatrixInverse);else{let be=ne+fe,U=ie+fe,C=ce-we,$=pe+(z-we),X=I*ie/U*be,te=q*ie/U*be;G.projectionMatrix.makePerspective(C,$,X,te,be,U),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function B(G,se){se===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(se.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let se=G.near,de=G.far;x.texture!==null&&(x.depthNear>0&&(se=x.depthNear),x.depthFar>0&&(de=x.depthFar)),M.near=E.near=T.near=se,M.far=E.far=T.far=de,(w!==M.near||L!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),w=M.near,L=M.far),T.layers.mask=G.layers.mask|2,E.layers.mask=G.layers.mask|4,M.layers.mask=T.layers.mask|E.layers.mask;let z=G.parent,K=M.cameras;B(M,z);for(let Q=0;Q<K.length;Q++)B(K[Q],z);K.length===2?F(M,T,E):M.projectionMatrix.copy(T.projectionMatrix),W(G,M,z)};function W(G,se,de){de===null?G.matrix.copy(se.matrixWorld):(G.matrix.copy(de.matrixWorld),G.matrix.invert(),G.matrix.multiply(se.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(se.projectionMatrix),G.projectionMatrixInverse.copy(se.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Dr*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(G){c=G,f!==null&&(f.fixedFoveation=G),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=G)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let Y=null;function le(G,se){if(u=se.getViewerPose(l||o),g=se,u!==null){let de=u.views;d!==null&&(e.setRenderTargetFramebuffer(b,d.framebuffer),e.setRenderTarget(b));let z=!1;de.length!==M.cameras.length&&(M.cameras.length=0,z=!0);for(let Q=0;Q<de.length;Q++){let ne=de[Q],ie=null;if(d!==null)ie=d.getViewport(ne);else{let q=h.getViewSubImage(f,ne);ie=q.viewport,Q===0&&(e.setRenderTargetTextures(b,q.colorTexture,f.ignoreDepthValues?void 0:q.depthStencilTexture),e.setRenderTarget(b))}let I=y[Q];I===void 0&&(I=new Ot,I.layers.enable(Q),I.viewport=new dt,y[Q]=I),I.matrix.fromArray(ne.transform.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale),I.projectionMatrix.fromArray(ne.projectionMatrix),I.projectionMatrixInverse.copy(I.projectionMatrix).invert(),I.viewport.set(ie.x,ie.y,ie.width,ie.height),Q===0&&(M.matrix.copy(I.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),z===!0&&M.cameras.push(I)}let K=s.enabledFeatures;if(K&&K.includes("depth-sensing")){let Q=h.getDepthInformation(de[0]);Q&&Q.isValid&&Q.texture&&x.init(e,Q,s.renderState)}}for(let de=0;de<v.length;de++){let z=_[de],K=v[de];z!==null&&K!==void 0&&K.update(z,se,l||o)}Y&&Y(G,se),se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:se}),g=null}let xe=new Q0;xe.setAnimationLoop(le),this.setAnimationLoop=function(G){Y=G},this.dispose=function(){}}},Ps=new on,ob=new Ze;function ab(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,$0(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,v,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,b,v):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===bn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===bn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=e.get(p),v=b.envMap,_=b.envMapRotation;v&&(m.envMap.value=v,Ps.copy(_),Ps.x*=-1,Ps.y*=-1,Ps.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ps.y*=-1,Ps.z*=-1),m.envMapRotation.value.setFromMatrix4(ob.makeRotationFromEuler(Ps)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,b,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=v*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===bn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let b=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function cb(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,v){let _=v.program;i.uniformBlockBinding(b,_)}function l(b,v){let _=s[b.id];_===void 0&&(g(b),_=u(b),s[b.id]=_,b.addEventListener("dispose",m));let A=v.program;i.updateUBOMapping(b,A);let S=e.render.frame;r[b.id]!==S&&(f(b),r[b.id]=S)}function u(b){let v=h();b.__bindingPointIndex=v;let _=n.createBuffer(),A=b.__size,S=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,A,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,_),_}function h(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let v=s[b.id],_=b.uniforms,A=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let S=0,T=_.length;S<T;S++){let E=Array.isArray(_[S])?_[S]:[_[S]];for(let y=0,M=E.length;y<M;y++){let w=E[y];if(d(w,S,y,A)===!0){let L=w.__offset,P=Array.isArray(w.value)?w.value:[w.value],k=0;for(let V=0;V<P.length;V++){let R=P[V],H=x(R);typeof R=="number"||typeof R=="boolean"?(w.__data[0]=R,n.bufferSubData(n.UNIFORM_BUFFER,L+k,w.__data)):R.isMatrix3?(w.__data[0]=R.elements[0],w.__data[1]=R.elements[1],w.__data[2]=R.elements[2],w.__data[3]=0,w.__data[4]=R.elements[3],w.__data[5]=R.elements[4],w.__data[6]=R.elements[5],w.__data[7]=0,w.__data[8]=R.elements[6],w.__data[9]=R.elements[7],w.__data[10]=R.elements[8],w.__data[11]=0):(R.toArray(w.__data,k),k+=H.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,L,w.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(b,v,_,A){let S=b.value,T=v+"_"+_;if(A[T]===void 0)return typeof S=="number"||typeof S=="boolean"?A[T]=S:A[T]=S.clone(),!0;{let E=A[T];if(typeof S=="number"||typeof S=="boolean"){if(E!==S)return A[T]=S,!0}else if(E.equals(S)===!1)return E.copy(S),!0}return!1}function g(b){let v=b.uniforms,_=0,A=16;for(let T=0,E=v.length;T<E;T++){let y=Array.isArray(v[T])?v[T]:[v[T]];for(let M=0,w=y.length;M<w;M++){let L=y[M],P=Array.isArray(L.value)?L.value:[L.value];for(let k=0,V=P.length;k<V;k++){let R=P[k],H=x(R),F=_%A,B=F%H.boundary,W=F+B;_+=B,W!==0&&A-W<H.storage&&(_+=A-W),L.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=_,_+=H.storage}}}let S=_%A;return S>0&&(_+=A-S),b.__size=_,b.__cache={},this}function x(b){let v={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(v.boundary=4,v.storage=4):b.isVector2?(v.boundary=8,v.storage=8):b.isVector3||b.isColor?(v.boundary=16,v.storage=12):b.isVector4?(v.boundary=16,v.storage=16):b.isMatrix3?(v.boundary=48,v.storage=48):b.isMatrix4?(v.boundary=64,v.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),v}function m(b){let v=b.target;v.removeEventListener("dispose",m);let _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let b in s)n.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var xc=class{constructor(e={}){let{canvas:t=d1(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,b=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=_t,this.toneMapping=ns,this.toneMappingExposure=1;let _=this,A=!1,S=0,T=0,E=null,y=-1,M=null,w=new dt,L=new dt,P=null,k=new Se(0),V=0,R=t.width,H=t.height,F=1,B=null,W=null,Y=new dt(0,0,R,H),le=new dt(0,0,R,H),xe=!1,G=new ks,se=!1,de=!1,z=new Ze,K=new Ze,Q=new O,ne=new dt,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},I=!1;function q(){return E===null?F:1}let N=i;function ue(D,J){return t.getContext(D,J)}try{let D={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",me,!1),t.addEventListener("webglcontextrestored",Ie,!1),t.addEventListener("webglcontextcreationerror",Ue,!1),N===null){let J="webgl2";if(N=ue(J,D),N===null)throw ue(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let ce,pe,fe,we,be,U,C,$,X,te,ae,Pe,Me,De,Ke,ye,Ne,Ge,Ye,Re,it,et,pt,Z;function Le(){ce=new wv(N),ce.init(),et=new nb(N,ce),pe=new yv(N,ce,e,et),fe=new QM(N,ce),pe.reverseDepthBuffer&&f&&fe.buffers.depth.setReversed(!0),we=new Ev(N),be=new zM,U=new tb(N,ce,fe,be,pe,et,we),C=new vv(_),$=new Sv(_),X=new U1(N),pt=new gv(N,X),te=new Av(N,X,we,pt),ae=new Cv(N,te,X,we),Ye=new Rv(N,pe,U),ye=new _v(be),Pe=new BM(_,C,$,ce,pe,pt,ye),Me=new ab(_,be),De=new HM,Ke=new ZM(ce),Ge=new mv(_,C,$,fe,ae,d,c),Ne=new jM(_,ae,pe),Z=new cb(N,we,pe,fe),Re=new xv(N,ce,we),it=new Tv(N,ce,we),we.programs=Pe.programs,_.capabilities=pe,_.extensions=ce,_.properties=be,_.renderLists=De,_.shadowMap=Ne,_.state=fe,_.info=we}Le();let he=new Bh(_,N);this.xr=he,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let D=ce.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=ce.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(D){D!==void 0&&(F=D,this.setSize(R,H,!1))},this.getSize=function(D){return D.set(R,H)},this.setSize=function(D,J,re=!0){if(he.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}R=D,H=J,t.width=Math.floor(D*F),t.height=Math.floor(J*F),re===!0&&(t.style.width=D+"px",t.style.height=J+"px"),this.setViewport(0,0,D,J)},this.getDrawingBufferSize=function(D){return D.set(R*F,H*F).floor()},this.setDrawingBufferSize=function(D,J,re){R=D,H=J,F=re,t.width=Math.floor(D*re),t.height=Math.floor(J*re),this.setViewport(0,0,D,J)},this.getCurrentViewport=function(D){return D.copy(w)},this.getViewport=function(D){return D.copy(Y)},this.setViewport=function(D,J,re,oe){D.isVector4?Y.set(D.x,D.y,D.z,D.w):Y.set(D,J,re,oe),fe.viewport(w.copy(Y).multiplyScalar(F).round())},this.getScissor=function(D){return D.copy(le)},this.setScissor=function(D,J,re,oe){D.isVector4?le.set(D.x,D.y,D.z,D.w):le.set(D,J,re,oe),fe.scissor(L.copy(le).multiplyScalar(F).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(D){fe.setScissorTest(xe=D)},this.setOpaqueSort=function(D){B=D},this.setTransparentSort=function(D){W=D},this.getClearColor=function(D){return D.copy(Ge.getClearColor())},this.setClearColor=function(){Ge.setClearColor.apply(Ge,arguments)},this.getClearAlpha=function(){return Ge.getClearAlpha()},this.setClearAlpha=function(){Ge.setClearAlpha.apply(Ge,arguments)},this.clear=function(D=!0,J=!0,re=!0){let oe=0;if(D){let j=!1;if(E!==null){let Ae=E.texture.format;j=Ae===df||Ae===ff||Ae===hf}if(j){let Ae=E.texture.type,ke=Ae===wi||Ae===Ns||Ae===Vo||Ae===Cr||Ae===cf||Ae===lf,ze=Ge.getClearColor(),Ve=Ge.getClearAlpha(),je=ze.r,tt=ze.g,He=ze.b;ke?(g[0]=je,g[1]=tt,g[2]=He,g[3]=Ve,N.clearBufferuiv(N.COLOR,0,g)):(x[0]=je,x[1]=tt,x[2]=He,x[3]=Ve,N.clearBufferiv(N.COLOR,0,x))}else oe|=N.COLOR_BUFFER_BIT}J&&(oe|=N.DEPTH_BUFFER_BIT),re&&(oe|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(oe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",me,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),De.dispose(),Ke.dispose(),be.dispose(),C.dispose(),$.dispose(),ae.dispose(),pt.dispose(),Z.dispose(),Pe.dispose(),he.dispose(),he.removeEventListener("sessionstart",Bd),he.removeEventListener("sessionend",zd),bs.stop()};function me(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Ie(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let D=we.autoReset,J=Ne.enabled,re=Ne.autoUpdate,oe=Ne.needsUpdate,j=Ne.type;Le(),we.autoReset=D,Ne.enabled=J,Ne.autoUpdate=re,Ne.needsUpdate=oe,Ne.type=j}function Ue(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function Qe(D){let J=D.target;J.removeEventListener("dispose",Qe),Dt(J)}function Dt(D){Qt(D),be.remove(D)}function Qt(D){let J=be.get(D).programs;J!==void 0&&(J.forEach(function(re){Pe.releaseProgram(re)}),D.isShaderMaterial&&Pe.releaseShaderCache(D))}this.renderBufferDirect=function(D,J,re,oe,j,Ae){J===null&&(J=ie);let ke=j.isMesh&&j.matrixWorld.determinant()<0,ze=ex(D,J,re,oe,j);fe.setMaterial(oe,ke);let Ve=re.index,je=1;if(oe.wireframe===!0){if(Ve=te.getWireframeAttribute(re),Ve===void 0)return;je=2}let tt=re.drawRange,He=re.attributes.position,ht=tt.start*je,wt=(tt.start+tt.count)*je;Ae!==null&&(ht=Math.max(ht,Ae.start*je),wt=Math.min(wt,(Ae.start+Ae.count)*je)),Ve!==null?(ht=Math.max(ht,0),wt=Math.min(wt,Ve.count)):He!=null&&(ht=Math.max(ht,0),wt=Math.min(wt,He.count));let Tt=wt-ht;if(Tt<0||Tt===1/0)return;pt.setup(j,oe,ze,re,Ve);let vn,mt=Re;if(Ve!==null&&(vn=X.get(Ve),mt=it,mt.setIndex(vn)),j.isMesh)oe.wireframe===!0?(fe.setLineWidth(oe.wireframeLinewidth*q()),mt.setMode(N.LINES)):mt.setMode(N.TRIANGLES);else if(j.isLine){let We=oe.linewidth;We===void 0&&(We=1),fe.setLineWidth(We*q()),j.isLineSegments?mt.setMode(N.LINES):j.isLineLoop?mt.setMode(N.LINE_LOOP):mt.setMode(N.LINE_STRIP)}else j.isPoints?mt.setMode(N.POINTS):j.isSprite&&mt.setMode(N.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)mt.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(ce.get("WEBGL_multi_draw"))mt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let We=j._multiDrawStarts,ui=j._multiDrawCounts,gt=j._multiDrawCount,Yn=Ve?X.get(Ve).bytesPerElement:1,Js=be.get(oe).currentProgram.getUniforms();for(let Tn=0;Tn<gt;Tn++)Js.setValue(N,"_gl_DrawID",Tn),mt.render(We[Tn]/Yn,ui[Tn])}else if(j.isInstancedMesh)mt.renderInstances(ht,Tt,j.count);else if(re.isInstancedBufferGeometry){let We=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,ui=Math.min(re.instanceCount,We);mt.renderInstances(ht,Tt,ui)}else mt.render(ht,Tt)};function xt(D,J,re){D.transparent===!0&&D.side===bt&&D.forceSinglePass===!1?(D.side=bn,D.needsUpdate=!0,va(D,J,re),D.side=Bn,D.needsUpdate=!0,va(D,J,re),D.side=bt):va(D,J,re)}this.compile=function(D,J,re=null){re===null&&(re=D),p=Ke.get(re),p.init(J),v.push(p),re.traverseVisible(function(j){j.isLight&&j.layers.test(J.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),D!==re&&D.traverseVisible(function(j){j.isLight&&j.layers.test(J.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),p.setupLights();let oe=new Set;return D.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Ae=j.material;if(Ae)if(Array.isArray(Ae))for(let ke=0;ke<Ae.length;ke++){let ze=Ae[ke];xt(ze,re,j),oe.add(ze)}else xt(Ae,re,j),oe.add(Ae)}),v.pop(),p=null,oe},this.compileAsync=function(D,J,re=null){let oe=this.compile(D,J,re);return new Promise(j=>{function Ae(){if(oe.forEach(function(ke){be.get(ke).currentProgram.isReady()&&oe.delete(ke)}),oe.size===0){j(D);return}setTimeout(Ae,10)}ce.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let qn=null;function li(D){qn&&qn(D)}function Bd(){bs.stop()}function zd(){bs.start()}let bs=new Q0;bs.setAnimationLoop(li),typeof self<"u"&&bs.setContext(self),this.setAnimationLoop=function(D){qn=D,he.setAnimationLoop(D),D===null?bs.stop():bs.start()},he.addEventListener("sessionstart",Bd),he.addEventListener("sessionend",zd),this.render=function(D,J){if(J!==void 0&&J.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(he.cameraAutoUpdate===!0&&he.updateCamera(J),J=he.getCamera()),D.isScene===!0&&D.onBeforeRender(_,D,J,E),p=Ke.get(D,v.length),p.init(J),v.push(p),K.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),G.setFromProjectionMatrix(K),de=this.localClippingEnabled,se=ye.init(this.clippingPlanes,de),m=De.get(D,b.length),m.init(),b.push(m),he.enabled===!0&&he.isPresenting===!0){let Ae=_.xr.getDepthSensingMesh();Ae!==null&&Xl(Ae,J,-1/0,_.sortObjects)}Xl(D,J,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(B,W),I=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,I&&Ge.addToRenderList(m,D),this.info.render.frame++,se===!0&&ye.beginShadows();let re=p.state.shadowsArray;Ne.render(re,D,J),se===!0&&ye.endShadows(),this.info.autoReset===!0&&this.info.reset();let oe=m.opaque,j=m.transmissive;if(p.setupLights(),J.isArrayCamera){let Ae=J.cameras;if(j.length>0)for(let ke=0,ze=Ae.length;ke<ze;ke++){let Ve=Ae[ke];Hd(oe,j,D,Ve)}I&&Ge.render(D);for(let ke=0,ze=Ae.length;ke<ze;ke++){let Ve=Ae[ke];Vd(m,D,Ve,Ve.viewport)}}else j.length>0&&Hd(oe,j,D,J),I&&Ge.render(D),Vd(m,D,J);E!==null&&(U.updateMultisampleRenderTarget(E),U.updateRenderTargetMipmap(E)),D.isScene===!0&&D.onAfterRender(_,D,J),pt.resetDefaultState(),y=-1,M=null,v.pop(),v.length>0?(p=v[v.length-1],se===!0&&ye.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function Xl(D,J,re,oe){if(D.visible===!1)return;if(D.layers.test(J.layers)){if(D.isGroup)re=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(J);else if(D.isLight)p.pushLight(D),D.castShadow&&p.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||G.intersectsSprite(D)){oe&&ne.setFromMatrixPosition(D.matrixWorld).applyMatrix4(K);let ke=ae.update(D),ze=D.material;ze.visible&&m.push(D,ke,ze,re,ne.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||G.intersectsObject(D))){let ke=ae.update(D),ze=D.material;if(oe&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),ne.copy(D.boundingSphere.center)):(ke.boundingSphere===null&&ke.computeBoundingSphere(),ne.copy(ke.boundingSphere.center)),ne.applyMatrix4(D.matrixWorld).applyMatrix4(K)),Array.isArray(ze)){let Ve=ke.groups;for(let je=0,tt=Ve.length;je<tt;je++){let He=Ve[je],ht=ze[He.materialIndex];ht&&ht.visible&&m.push(D,ke,ht,re,ne.z,He)}}else ze.visible&&m.push(D,ke,ze,re,ne.z,null)}}let Ae=D.children;for(let ke=0,ze=Ae.length;ke<ze;ke++)Xl(Ae[ke],J,re,oe)}function Vd(D,J,re,oe){let j=D.opaque,Ae=D.transmissive,ke=D.transparent;p.setupLightsView(re),se===!0&&ye.setGlobalState(_.clippingPlanes,re),oe&&fe.viewport(w.copy(oe)),j.length>0&&_a(j,J,re),Ae.length>0&&_a(Ae,J,re),ke.length>0&&_a(ke,J,re),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function Hd(D,J,re,oe){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[oe.id]===void 0&&(p.state.transmissionRenderTarget[oe.id]=new Ai(1,1,{generateMipmaps:!0,type:ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float")?ea:wi,minFilter:nn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:at.workingColorSpace}));let Ae=p.state.transmissionRenderTarget[oe.id],ke=oe.viewport||w;Ae.setSize(ke.z,ke.w);let ze=_.getRenderTarget();_.setRenderTarget(Ae),_.getClearColor(k),V=_.getClearAlpha(),V<1&&_.setClearColor(16777215,.5),_.clear(),I&&Ge.render(re);let Ve=_.toneMapping;_.toneMapping=ns;let je=oe.viewport;if(oe.viewport!==void 0&&(oe.viewport=void 0),p.setupLightsView(oe),se===!0&&ye.setGlobalState(_.clippingPlanes,oe),_a(D,re,oe),U.updateMultisampleRenderTarget(Ae),U.updateRenderTargetMipmap(Ae),ce.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let He=0,ht=J.length;He<ht;He++){let wt=J[He],Tt=wt.object,vn=wt.geometry,mt=wt.material,We=wt.group;if(mt.side===bt&&Tt.layers.test(oe.layers)){let ui=mt.side;mt.side=bn,mt.needsUpdate=!0,Gd(Tt,re,oe,vn,mt,We),mt.side=ui,mt.needsUpdate=!0,tt=!0}}tt===!0&&(U.updateMultisampleRenderTarget(Ae),U.updateRenderTargetMipmap(Ae))}_.setRenderTarget(ze),_.setClearColor(k,V),je!==void 0&&(oe.viewport=je),_.toneMapping=Ve}function _a(D,J,re){let oe=J.isScene===!0?J.overrideMaterial:null;for(let j=0,Ae=D.length;j<Ae;j++){let ke=D[j],ze=ke.object,Ve=ke.geometry,je=oe===null?ke.material:oe,tt=ke.group;ze.layers.test(re.layers)&&Gd(ze,J,re,Ve,je,tt)}}function Gd(D,J,re,oe,j,Ae){D.onBeforeRender(_,J,re,oe,j,Ae),D.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),j.onBeforeRender(_,J,re,oe,D,Ae),j.transparent===!0&&j.side===bt&&j.forceSinglePass===!1?(j.side=bn,j.needsUpdate=!0,_.renderBufferDirect(re,J,oe,j,D,Ae),j.side=Bn,j.needsUpdate=!0,_.renderBufferDirect(re,J,oe,j,D,Ae),j.side=bt):_.renderBufferDirect(re,J,oe,j,D,Ae),D.onAfterRender(_,J,re,oe,j,Ae)}function va(D,J,re){J.isScene!==!0&&(J=ie);let oe=be.get(D),j=p.state.lights,Ae=p.state.shadowsArray,ke=j.state.version,ze=Pe.getParameters(D,j.state,Ae,J,re),Ve=Pe.getProgramCacheKey(ze),je=oe.programs;oe.environment=D.isMeshStandardMaterial?J.environment:null,oe.fog=J.fog,oe.envMap=(D.isMeshStandardMaterial?$:C).get(D.envMap||oe.environment),oe.envMapRotation=oe.environment!==null&&D.envMap===null?J.environmentRotation:D.envMapRotation,je===void 0&&(D.addEventListener("dispose",Qe),je=new Map,oe.programs=je);let tt=je.get(Ve);if(tt!==void 0){if(oe.currentProgram===tt&&oe.lightsStateVersion===ke)return Xd(D,ze),tt}else ze.uniforms=Pe.getUniforms(D),D.onBeforeCompile(ze,_),tt=Pe.acquireProgram(ze,Ve),je.set(Ve,tt),oe.uniforms=ze.uniforms;let He=oe.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(He.clippingPlanes=ye.uniform),Xd(D,ze),oe.needsLights=nx(D),oe.lightsStateVersion=ke,oe.needsLights&&(He.ambientLightColor.value=j.state.ambient,He.lightProbe.value=j.state.probe,He.directionalLights.value=j.state.directional,He.directionalLightShadows.value=j.state.directionalShadow,He.spotLights.value=j.state.spot,He.spotLightShadows.value=j.state.spotShadow,He.rectAreaLights.value=j.state.rectArea,He.ltc_1.value=j.state.rectAreaLTC1,He.ltc_2.value=j.state.rectAreaLTC2,He.pointLights.value=j.state.point,He.pointLightShadows.value=j.state.pointShadow,He.hemisphereLights.value=j.state.hemi,He.directionalShadowMap.value=j.state.directionalShadowMap,He.directionalShadowMatrix.value=j.state.directionalShadowMatrix,He.spotShadowMap.value=j.state.spotShadowMap,He.spotLightMatrix.value=j.state.spotLightMatrix,He.spotLightMap.value=j.state.spotLightMap,He.pointShadowMap.value=j.state.pointShadowMap,He.pointShadowMatrix.value=j.state.pointShadowMatrix),oe.currentProgram=tt,oe.uniformsList=null,tt}function Wd(D){if(D.uniformsList===null){let J=D.currentProgram.getUniforms();D.uniformsList=Ar.seqWithValue(J.seq,D.uniforms)}return D.uniformsList}function Xd(D,J){let re=be.get(D);re.outputColorSpace=J.outputColorSpace,re.batching=J.batching,re.batchingColor=J.batchingColor,re.instancing=J.instancing,re.instancingColor=J.instancingColor,re.instancingMorph=J.instancingMorph,re.skinning=J.skinning,re.morphTargets=J.morphTargets,re.morphNormals=J.morphNormals,re.morphColors=J.morphColors,re.morphTargetsCount=J.morphTargetsCount,re.numClippingPlanes=J.numClippingPlanes,re.numIntersection=J.numClipIntersection,re.vertexAlphas=J.vertexAlphas,re.vertexTangents=J.vertexTangents,re.toneMapping=J.toneMapping}function ex(D,J,re,oe,j){J.isScene!==!0&&(J=ie),U.resetTextureUnits();let Ae=J.fog,ke=oe.isMeshStandardMaterial?J.environment:null,ze=E===null?_.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:cn,Ve=(oe.isMeshStandardMaterial?$:C).get(oe.envMap||ke),je=oe.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,tt=!!re.attributes.tangent&&(!!oe.normalMap||oe.anisotropy>0),He=!!re.morphAttributes.position,ht=!!re.morphAttributes.normal,wt=!!re.morphAttributes.color,Tt=ns;oe.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Tt=_.toneMapping);let vn=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,mt=vn!==void 0?vn.length:0,We=be.get(oe),ui=p.state.lights;if(se===!0&&(de===!0||D!==M)){let kn=D===M&&oe.id===y;ye.setState(oe,D,kn)}let gt=!1;oe.version===We.__version?(We.needsLights&&We.lightsStateVersion!==ui.state.version||We.outputColorSpace!==ze||j.isBatchedMesh&&We.batching===!1||!j.isBatchedMesh&&We.batching===!0||j.isBatchedMesh&&We.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&We.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&We.instancing===!1||!j.isInstancedMesh&&We.instancing===!0||j.isSkinnedMesh&&We.skinning===!1||!j.isSkinnedMesh&&We.skinning===!0||j.isInstancedMesh&&We.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&We.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&We.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&We.instancingMorph===!1&&j.morphTexture!==null||We.envMap!==Ve||oe.fog===!0&&We.fog!==Ae||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==ye.numPlanes||We.numIntersection!==ye.numIntersection)||We.vertexAlphas!==je||We.vertexTangents!==tt||We.morphTargets!==He||We.morphNormals!==ht||We.morphColors!==wt||We.toneMapping!==Tt||We.morphTargetsCount!==mt)&&(gt=!0):(gt=!0,We.__version=oe.version);let Yn=We.currentProgram;gt===!0&&(Yn=va(oe,J,j));let Js=!1,Tn=!1,uo=!1,Et=Yn.getUniforms(),si=We.uniforms;if(fe.useProgram(Yn.program)&&(Js=!0,Tn=!0,uo=!0),oe.id!==y&&(y=oe.id,Tn=!0),Js||M!==D){fe.buffers.depth.getReversed()?(z.copy(D.projectionMatrix),m1(z),g1(z),Et.setValue(N,"projectionMatrix",z)):Et.setValue(N,"projectionMatrix",D.projectionMatrix),Et.setValue(N,"viewMatrix",D.matrixWorldInverse);let Bi=Et.map.cameraPosition;Bi!==void 0&&Bi.setValue(N,Q.setFromMatrixPosition(D.matrixWorld)),pe.logarithmicDepthBuffer&&Et.setValue(N,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(oe.isMeshPhongMaterial||oe.isMeshToonMaterial||oe.isMeshLambertMaterial||oe.isMeshBasicMaterial||oe.isMeshStandardMaterial||oe.isShaderMaterial)&&Et.setValue(N,"isOrthographic",D.isOrthographicCamera===!0),M!==D&&(M=D,Tn=!0,uo=!0)}if(j.isSkinnedMesh){Et.setOptional(N,j,"bindMatrix"),Et.setOptional(N,j,"bindMatrixInverse");let kn=j.skeleton;kn&&(kn.boneTexture===null&&kn.computeBoneTexture(),Et.setValue(N,"boneTexture",kn.boneTexture,U))}j.isBatchedMesh&&(Et.setOptional(N,j,"batchingTexture"),Et.setValue(N,"batchingTexture",j._matricesTexture,U),Et.setOptional(N,j,"batchingIdTexture"),Et.setValue(N,"batchingIdTexture",j._indirectTexture,U),Et.setOptional(N,j,"batchingColorTexture"),j._colorsTexture!==null&&Et.setValue(N,"batchingColorTexture",j._colorsTexture,U));let ho=re.morphAttributes;if((ho.position!==void 0||ho.normal!==void 0||ho.color!==void 0)&&Ye.update(j,re,Yn),(Tn||We.receiveShadow!==j.receiveShadow)&&(We.receiveShadow=j.receiveShadow,Et.setValue(N,"receiveShadow",j.receiveShadow)),oe.isMeshGouraudMaterial&&oe.envMap!==null&&(si.envMap.value=Ve,si.flipEnvMap.value=Ve.isCubeTexture&&Ve.isRenderTargetTexture===!1?-1:1),oe.isMeshStandardMaterial&&oe.envMap===null&&J.environment!==null&&(si.envMapIntensity.value=J.environmentIntensity),Tn&&(Et.setValue(N,"toneMappingExposure",_.toneMappingExposure),We.needsLights&&tx(si,uo),Ae&&oe.fog===!0&&Me.refreshFogUniforms(si,Ae),Me.refreshMaterialUniforms(si,oe,F,H,p.state.transmissionRenderTarget[D.id]),Ar.upload(N,Wd(We),si,U)),oe.isShaderMaterial&&oe.uniformsNeedUpdate===!0&&(Ar.upload(N,Wd(We),si,U),oe.uniformsNeedUpdate=!1),oe.isSpriteMaterial&&Et.setValue(N,"center",j.center),Et.setValue(N,"modelViewMatrix",j.modelViewMatrix),Et.setValue(N,"normalMatrix",j.normalMatrix),Et.setValue(N,"modelMatrix",j.matrixWorld),oe.isShaderMaterial||oe.isRawShaderMaterial){let kn=oe.uniformsGroups;for(let Bi=0,zi=kn.length;Bi<zi;Bi++){let qd=kn[Bi];Z.update(qd,Yn),Z.bind(qd,Yn)}}return Yn}function tx(D,J){D.ambientLightColor.needsUpdate=J,D.lightProbe.needsUpdate=J,D.directionalLights.needsUpdate=J,D.directionalLightShadows.needsUpdate=J,D.pointLights.needsUpdate=J,D.pointLightShadows.needsUpdate=J,D.spotLights.needsUpdate=J,D.spotLightShadows.needsUpdate=J,D.rectAreaLights.needsUpdate=J,D.hemisphereLights.needsUpdate=J}function nx(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(D,J,re){be.get(D.texture).__webglTexture=J,be.get(D.depthTexture).__webglTexture=re;let oe=be.get(D);oe.__hasExternalTextures=!0,oe.__autoAllocateDepthBuffer=re===void 0,oe.__autoAllocateDepthBuffer||ce.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),oe.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(D,J){let re=be.get(D);re.__webglFramebuffer=J,re.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(D,J=0,re=0){E=D,S=J,T=re;let oe=!0,j=null,Ae=!1,ke=!1;if(D){let Ve=be.get(D);if(Ve.__useDefaultFramebuffer!==void 0)fe.bindFramebuffer(N.FRAMEBUFFER,null),oe=!1;else if(Ve.__webglFramebuffer===void 0)U.setupRenderTarget(D);else if(Ve.__hasExternalTextures)U.rebindTextures(D,be.get(D.texture).__webglTexture,be.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let He=D.depthTexture;if(Ve.__boundDepthTexture!==He){if(He!==null&&be.has(He)&&(D.width!==He.image.width||D.height!==He.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");U.setupDepthRenderbuffer(D)}}let je=D.texture;(je.isData3DTexture||je.isDataArrayTexture||je.isCompressedArrayTexture)&&(ke=!0);let tt=be.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(tt[J])?j=tt[J][re]:j=tt[J],Ae=!0):D.samples>0&&U.useMultisampledRTT(D)===!1?j=be.get(D).__webglMultisampledFramebuffer:Array.isArray(tt)?j=tt[re]:j=tt,w.copy(D.viewport),L.copy(D.scissor),P=D.scissorTest}else w.copy(Y).multiplyScalar(F).floor(),L.copy(le).multiplyScalar(F).floor(),P=xe;if(fe.bindFramebuffer(N.FRAMEBUFFER,j)&&oe&&fe.drawBuffers(D,j),fe.viewport(w),fe.scissor(L),fe.setScissorTest(P),Ae){let Ve=be.get(D.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ve.__webglTexture,re)}else if(ke){let Ve=be.get(D.texture),je=J||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ve.__webglTexture,re||0,je)}y=-1},this.readRenderTargetPixels=function(D,J,re,oe,j,Ae,ke){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=be.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&ke!==void 0&&(ze=ze[ke]),ze){fe.bindFramebuffer(N.FRAMEBUFFER,ze);try{let Ve=D.texture,je=Ve.format,tt=Ve.type;if(!pe.textureFormatReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!pe.textureTypeReadable(tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=D.width-oe&&re>=0&&re<=D.height-j&&N.readPixels(J,re,oe,j,et.convert(je),et.convert(tt),Ae)}finally{let Ve=E!==null?be.get(E).__webglFramebuffer:null;fe.bindFramebuffer(N.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(D,J,re,oe,j,Ae,ke){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=be.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&ke!==void 0&&(ze=ze[ke]),ze){let Ve=D.texture,je=Ve.format,tt=Ve.type;if(!pe.textureFormatReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!pe.textureTypeReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(J>=0&&J<=D.width-oe&&re>=0&&re<=D.height-j){fe.bindFramebuffer(N.FRAMEBUFFER,ze);let He=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,He),N.bufferData(N.PIXEL_PACK_BUFFER,Ae.byteLength,N.STREAM_READ),N.readPixels(J,re,oe,j,et.convert(je),et.convert(tt),0);let ht=E!==null?be.get(E).__webglFramebuffer:null;fe.bindFramebuffer(N.FRAMEBUFFER,ht);let wt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await p1(N,wt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,He),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Ae),N.deleteBuffer(He),N.deleteSync(wt),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(D,J=null,re=0){D.isTexture!==!0&&(Po("WebGLRenderer: copyFramebufferToTexture function signature has changed."),J=arguments[0]||null,D=arguments[1]);let oe=Math.pow(2,-re),j=Math.floor(D.image.width*oe),Ae=Math.floor(D.image.height*oe),ke=J!==null?J.x:0,ze=J!==null?J.y:0;U.setTexture2D(D,0),N.copyTexSubImage2D(N.TEXTURE_2D,re,0,0,ke,ze,j,Ae),fe.unbindTexture()},this.copyTextureToTexture=function(D,J,re=null,oe=null,j=0){D.isTexture!==!0&&(Po("WebGLRenderer: copyTextureToTexture function signature has changed."),oe=arguments[0]||null,D=arguments[1],J=arguments[2],j=arguments[3]||0,re=null);let Ae,ke,ze,Ve,je,tt,He,ht,wt,Tt=D.isCompressedTexture?D.mipmaps[j]:D.image;re!==null?(Ae=re.max.x-re.min.x,ke=re.max.y-re.min.y,ze=re.isBox3?re.max.z-re.min.z:1,Ve=re.min.x,je=re.min.y,tt=re.isBox3?re.min.z:0):(Ae=Tt.width,ke=Tt.height,ze=Tt.depth||1,Ve=0,je=0,tt=0),oe!==null?(He=oe.x,ht=oe.y,wt=oe.z):(He=0,ht=0,wt=0);let vn=et.convert(J.format),mt=et.convert(J.type),We;J.isData3DTexture?(U.setTexture3D(J,0),We=N.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(U.setTexture2DArray(J,0),We=N.TEXTURE_2D_ARRAY):(U.setTexture2D(J,0),We=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,J.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,J.unpackAlignment);let ui=N.getParameter(N.UNPACK_ROW_LENGTH),gt=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Yn=N.getParameter(N.UNPACK_SKIP_PIXELS),Js=N.getParameter(N.UNPACK_SKIP_ROWS),Tn=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Tt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Tt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ve),N.pixelStorei(N.UNPACK_SKIP_ROWS,je),N.pixelStorei(N.UNPACK_SKIP_IMAGES,tt);let uo=D.isDataArrayTexture||D.isData3DTexture,Et=J.isDataArrayTexture||J.isData3DTexture;if(D.isRenderTargetTexture||D.isDepthTexture){let si=be.get(D),ho=be.get(J),kn=be.get(si.__renderTarget),Bi=be.get(ho.__renderTarget);fe.bindFramebuffer(N.READ_FRAMEBUFFER,kn.__webglFramebuffer),fe.bindFramebuffer(N.DRAW_FRAMEBUFFER,Bi.__webglFramebuffer);for(let zi=0;zi<ze;zi++)uo&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,be.get(D).__webglTexture,j,tt+zi),D.isDepthTexture?(Et&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,be.get(J).__webglTexture,j,wt+zi),N.blitFramebuffer(Ve,je,Ae,ke,He,ht,Ae,ke,N.DEPTH_BUFFER_BIT,N.NEAREST)):Et?N.copyTexSubImage3D(We,j,He,ht,wt+zi,Ve,je,Ae,ke):N.copyTexSubImage2D(We,j,He,ht,wt+zi,Ve,je,Ae,ke);fe.bindFramebuffer(N.READ_FRAMEBUFFER,null),fe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Et?D.isDataTexture||D.isData3DTexture?N.texSubImage3D(We,j,He,ht,wt,Ae,ke,ze,vn,mt,Tt.data):J.isCompressedArrayTexture?N.compressedTexSubImage3D(We,j,He,ht,wt,Ae,ke,ze,vn,Tt.data):N.texSubImage3D(We,j,He,ht,wt,Ae,ke,ze,vn,mt,Tt):D.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,j,He,ht,Ae,ke,vn,mt,Tt.data):D.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,j,He,ht,Tt.width,Tt.height,vn,Tt.data):N.texSubImage2D(N.TEXTURE_2D,j,He,ht,Ae,ke,vn,mt,Tt);N.pixelStorei(N.UNPACK_ROW_LENGTH,ui),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,gt),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Yn),N.pixelStorei(N.UNPACK_SKIP_ROWS,Js),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Tn),j===0&&J.generateMipmaps&&N.generateMipmap(We),fe.unbindTexture()},this.copyTextureToTexture3D=function(D,J,re=null,oe=null,j=0){return D.isTexture!==!0&&(Po("WebGLRenderer: copyTextureToTexture3D function signature has changed."),re=arguments[0]||null,oe=arguments[1]||null,D=arguments[2],J=arguments[3],j=arguments[4]||0),Po('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(D,J,re,oe,j)},this.initRenderTarget=function(D){be.get(D).__webglFramebuffer===void 0&&U.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?U.setTextureCube(D,0):D.isData3DTexture?U.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?U.setTexture2DArray(D,0):U.setTexture2D(D,0),fe.unbindTexture()},this.resetState=function(){S=0,T=0,E=null,fe.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}},yc=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Se(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var kr=class extends ft{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new on,this.environmentIntensity=1,this.environmentRotation=new on,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Fr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Sh,this.updateRanges=[],this.version=0,this.uuid=On()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=On()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=On()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},fn=new O,Fs=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=jn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=yt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=jn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=jn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=jn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=jn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),i=yt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),i=yt(i,this.array),s=yt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),i=yt(i,this.array),s=yt(s,this.array),r=yt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new ct(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Os=class extends an{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Se(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},mr,wo=new O,gr=new O,xr=new O,yr=new _e,Ao=new _e,sm=new Ze,Ga=new O,To=new O,Wa=new O,f0=new _e,Pu=new _e,d0=new _e,Or=class extends ft{constructor(e=new Os){if(super(),this.isSprite=!0,this.type="Sprite",mr===void 0){mr=new st;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Fr(t,5);mr.setIndex([0,1,2,0,2,3]),mr.setAttribute("position",new Fs(i,3,0,!1)),mr.setAttribute("uv",new Fs(i,2,3,!1))}this.geometry=mr,this.material=e,this.center=new _e(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),gr.setFromMatrixScale(this.matrixWorld),sm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),xr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&gr.multiplyScalar(-xr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Xa(Ga.set(-.5,-.5,0),xr,o,gr,s,r),Xa(To.set(.5,-.5,0),xr,o,gr,s,r),Xa(Wa.set(.5,.5,0),xr,o,gr,s,r),f0.set(0,0),Pu.set(1,0),d0.set(1,1);let a=e.ray.intersectTriangle(Ga,To,Wa,!1,wo);if(a===null&&(Xa(To.set(-.5,.5,0),xr,o,gr,s,r),Pu.set(0,1),a=e.ray.intersectTriangle(Ga,Wa,To,!1,wo),a===null))return;let c=e.ray.origin.distanceTo(wo);c<e.near||c>e.far||t.push({distance:c,point:wo.clone(),uv:$i.getInterpolation(wo,Ga,To,Wa,f0,Pu,d0,new _e),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Xa(n,e,t,i,s,r){yr.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Ao.x=r*yr.x-s*yr.y,Ao.y=s*yr.x+r*yr.y):Ao.copy(yr),n.copy(e),n.x+=Ao.x,n.y+=Ao.y,n.applyMatrix4(sm)}var p0=new O,m0=new dt,g0=new dt,lb=new O,x0=new Ze,qa=new O,Lu=new pn,y0=new Ze,Du=new Ur,_c=class extends rt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=mp,this.bindMatrix=new Ze,this.bindMatrixInverse=new Ze,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new zn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,qa),this.boundingBox.expandByPoint(qa)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new pn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,qa),this.boundingSphere.expandByPoint(qa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Lu.copy(this.boundingSphere),Lu.applyMatrix4(s),e.ray.intersectsSphere(Lu)!==!1&&(y0.copy(s).invert(),Du.copy(e.ray).applyMatrix4(y0),!(this.boundingBox!==null&&Du.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Du)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new dt,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===mp?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Bx?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;m0.fromBufferAttribute(s.attributes.skinIndex,e),g0.fromBufferAttribute(s.attributes.skinWeight,e),p0.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=g0.getComponent(r);if(o!==0){let a=m0.getComponent(r);x0.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(lb.copy(p0).applyMatrix4(x0),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Go=class extends ft{constructor(){super(),this.isBone=!0,this.type="Bone"}},ai=class extends Yt{constructor(e=null,t=1,i=1,s,r,o,a,c,l=rn,u=rn,h,f){super(null,o,a,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},_0=new Ze,ub=new Ze,vc=class n{constructor(e=[],t=[]){this.uuid=On(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Ze)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Ze;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:ub;_0.multiplyMatrices(a,t[r]),_0.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new ai(t,e,e,sn,$n);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Go),this.bones.push(o),this.boneInverses.push(new Ze().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=i[s];e.boneInverses.push(a.toArray())}return e}},Pn=class extends ct{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},_r=new Ze,v0=new Ze,Ya=[],M0=new zn,hb=new Ze,Eo=new rt,Ro=new pn,gn=class extends rt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Pn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,hb)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new zn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,_r),M0.copy(e.boundingBox).applyMatrix4(_r),this.boundingBox.union(M0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new pn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,_r),Ro.copy(e.boundingSphere).applyMatrix4(_r),this.boundingSphere.union(Ro)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Eo.geometry=this.geometry,Eo.material=this.material,Eo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ro.copy(this.boundingSphere),Ro.applyMatrix4(i),e.ray.intersectsSphere(Ro)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,_r),v0.multiplyMatrices(i,_r),Eo.matrixWorld=v0,Eo.raycast(e,Ya);for(let o=0,a=Ya.length;o<a;o++){let c=Ya[o];c.instanceId=r,c.object=this,t.push(c)}Ya.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Pn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ai(new Float32Array(s*this.count),s,this.count,uf,$n));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Wo=class extends an{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Se(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Mc=new O,bc=new O,b0=new Ze,Co=new Ur,Za=new pn,Uu=new O,S0=new O,Br=class extends ft{constructor(e=new st,t=new Wo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Mc.fromBufferAttribute(t,s-1),bc.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Mc.distanceTo(bc);e.setAttribute("lineDistance",new Xe(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Za.copy(i.boundingSphere),Za.applyMatrix4(s),Za.radius+=r,e.ray.intersectsSphere(Za)===!1)return;b0.copy(s).invert(),Co.copy(e.ray).applyMatrix4(b0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){let d=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=l){let p=u.getX(x),b=u.getX(x+1),v=Ka(this,e,Co,c,p,b);v&&t.push(v)}if(this.isLineLoop){let x=u.getX(g-1),m=u.getX(d),p=Ka(this,e,Co,c,x,m);p&&t.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=l){let p=Ka(this,e,Co,c,x,x+1);p&&t.push(p)}if(this.isLineLoop){let x=Ka(this,e,Co,c,g-1,d);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ka(n,e,t,i,s,r){let o=n.geometry.attributes.position;if(Mc.fromBufferAttribute(o,s),bc.fromBufferAttribute(o,r),t.distanceSqToSegment(Mc,bc,Uu,S0)>i)return;Uu.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Uu);if(!(c<e.near||c>e.far))return{distance:c,point:S0.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var w0=new O,A0=new O,Sc=class extends Br{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)w0.fromBufferAttribute(t,s),A0.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+w0.distanceTo(A0);e.setAttribute("lineDistance",new Xe(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},wc=class extends Br{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Xo=class extends an{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Se(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},T0=new Ze,zh=new Ur,Ja=new pn,ja=new O,zr=class extends ft{constructor(e=new st,t=new Xo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ja.copy(i.boundingSphere),Ja.applyMatrix4(s),Ja.radius+=r,e.ray.intersectsSphere(Ja)===!1)return;T0.copy(s).invert(),zh.copy(e.ray).applyMatrix4(T0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,h=i.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=f,x=d;g<x;g++){let m=l.getX(g);ja.fromBufferAttribute(h,m),E0(ja,m,c,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let g=f,x=d;g<x;g++)ja.fromBufferAttribute(h,g),E0(ja,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function E0(n,e,t,i,s,r,o){let a=zh.distanceSqToPoint(n);if(a<t){let c=new O;zh.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Vr=class extends Yt{constructor(e,t,i,s,r,o,a,c,l){super(e,t,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let u=i[s],f=i[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new _e:new O);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new O,s=[],r=[],o=[],a=new O,c=new Ze;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new O)}r[0]=new O,o[0]=new O;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(qt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(qt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},qo=class extends Vn{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new _e){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Vh=class extends qo{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function gf(){let n=0,e=0,t=0,i=0;function s(r,o,a,c){n=r,e=a,t=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let f=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var $a=new O,Nu=new gf,ku=new gf,Fu=new gf,Yo=class extends Vn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new O){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:($a.subVectors(s[0],s[1]).add(s[0]),l=$a);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:($a.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=$a),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Nu.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,g,x,m),ku.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,g,x,m),Fu.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,g,x,m)}else this.curveType==="catmullrom"&&(Nu.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),ku.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),Fu.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return i.set(Nu.calc(c),ku.calc(c),Fu.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new O().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function R0(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,c=n*a;return(2*t-2*i+r+o)*c+(-3*t+3*i-2*r-o)*a+r*n+t}function fb(n,e){let t=1-n;return t*t*e}function db(n,e){return 2*(1-n)*n*e}function pb(n,e){return n*n*e}function Fo(n,e,t,i){return fb(n,e)+db(n,t)+pb(n,i)}function mb(n,e){let t=1-n;return t*t*t*e}function gb(n,e){let t=1-n;return 3*t*t*n*e}function xb(n,e){return 3*(1-n)*n*n*e}function yb(n,e){return n*n*n*e}function Oo(n,e,t,i,s){return mb(n,e)+gb(n,t)+xb(n,i)+yb(n,s)}var Ac=class extends Vn{constructor(e=new _e,t=new _e,i=new _e,s=new _e){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new _e){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Oo(e,s.x,r.x,o.x,a.x),Oo(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Hh=class extends Vn{constructor(e=new O,t=new O,i=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new O){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Oo(e,s.x,r.x,o.x,a.x),Oo(e,s.y,r.y,o.y,a.y),Oo(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Tc=class extends Vn{constructor(e=new _e,t=new _e){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new _e){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new _e){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Gh=class extends Vn{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ec=class extends Vn{constructor(e=new _e,t=new _e,i=new _e){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new _e){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Fo(e,s.x,r.x,o.x),Fo(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Rc=class extends Vn{constructor(e=new O,t=new O,i=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new O){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Fo(e,s.x,r.x,o.x),Fo(e,s.y,r.y,o.y),Fo(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cc=class extends Vn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new _e){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(R0(a,c.x,l.x,u.x,h.x),R0(a,c.y,l.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new _e().fromArray(s))}return this}},Ic=Object.freeze({__proto__:null,ArcCurve:Vh,CatmullRomCurve3:Yo,CubicBezierCurve:Ac,CubicBezierCurve3:Hh,EllipseCurve:qo,LineCurve:Tc,LineCurve3:Gh,QuadraticBezierCurve:Ec,QuadraticBezierCurve3:Rc,SplineCurve:Cc}),Wh=class extends Vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ic[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Ic[s.type]().fromJSON(s))}return this}},Pc=class extends Wh{constructor(e){super(),this.type="Path",this.currentPoint=new _e,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Tc(this.currentPoint.clone(),new _e(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Ec(this.currentPoint.clone(),new _e(e,t),new _e(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new Ac(this.currentPoint.clone(),new _e(e,t),new _e(i,s),new _e(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Cc(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,i,s,r,o,a,c),this}absellipse(e,t,i,s,r,o,a,c){let l=new qo(e,t,i,s,r,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var Lc=class n extends st{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new O,u=new _e;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let d=i+h/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Xe(o,3)),this.setAttribute("normal",new Xe(a,3)),this.setAttribute("uv",new Xe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},rs=class n extends st{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],g=0,x=[],m=i/2,p=0;b(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new Xe(h,3)),this.setAttribute("normal",new Xe(f,3)),this.setAttribute("uv",new Xe(d,2));function b(){let _=new O,A=new O,S=0,T=(t-e)/i;for(let E=0;E<=r;E++){let y=[],M=E/r,w=M*(t-e)+e;for(let L=0;L<=s;L++){let P=L/s,k=P*c+a,V=Math.sin(k),R=Math.cos(k);A.x=w*V,A.y=-M*i+m,A.z=w*R,h.push(A.x,A.y,A.z),_.set(V,T,R).normalize(),f.push(_.x,_.y,_.z),d.push(P,1-M),y.push(g++)}x.push(y)}for(let E=0;E<s;E++)for(let y=0;y<r;y++){let M=x[y][E],w=x[y+1][E],L=x[y+1][E+1],P=x[y][E+1];(e>0||y!==0)&&(u.push(M,w,P),S+=3),(t>0||y!==r-1)&&(u.push(w,L,P),S+=3)}l.addGroup(p,S,0),p+=S}function v(_){let A=g,S=new _e,T=new O,E=0,y=_===!0?e:t,M=_===!0?1:-1;for(let L=1;L<=s;L++)h.push(0,m*M,0),f.push(0,M,0),d.push(.5,.5),g++;let w=g;for(let L=0;L<=s;L++){let k=L/s*c+a,V=Math.cos(k),R=Math.sin(k);T.x=y*R,T.y=m*M,T.z=y*V,h.push(T.x,T.y,T.z),f.push(0,M,0),S.x=V*.5+.5,S.y=R*.5*M+.5,d.push(S.x,S.y),g++}for(let L=0;L<s;L++){let P=A+L,k=w+L;_===!0?u.push(k,k+1,P):u.push(k+1,k,P),E+=3}l.addGroup(p,E,_===!0?1:2),p+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Dc=class n extends st{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),l(i),u(),this.setAttribute("position",new Xe(r,3)),this.setAttribute("normal",new Xe(r.slice(),3)),this.setAttribute("uv",new Xe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let v=new O,_=new O,A=new O;for(let S=0;S<t.length;S+=3)d(t[S+0],v),d(t[S+1],_),d(t[S+2],A),c(v,_,A,b)}function c(b,v,_,A){let S=A+1,T=[];for(let E=0;E<=S;E++){T[E]=[];let y=b.clone().lerp(_,E/S),M=v.clone().lerp(_,E/S),w=S-E;for(let L=0;L<=w;L++)L===0&&E===S?T[E][L]=y:T[E][L]=y.clone().lerp(M,L/w)}for(let E=0;E<S;E++)for(let y=0;y<2*(S-E)-1;y++){let M=Math.floor(y/2);y%2===0?(f(T[E][M+1]),f(T[E+1][M]),f(T[E][M])):(f(T[E][M+1]),f(T[E+1][M+1]),f(T[E+1][M]))}}function l(b){let v=new O;for(let _=0;_<r.length;_+=3)v.x=r[_+0],v.y=r[_+1],v.z=r[_+2],v.normalize().multiplyScalar(b),r[_+0]=v.x,r[_+1]=v.y,r[_+2]=v.z}function u(){let b=new O;for(let v=0;v<r.length;v+=3){b.x=r[v+0],b.y=r[v+1],b.z=r[v+2];let _=m(b)/2/Math.PI+.5,A=p(b)/Math.PI+.5;o.push(_,1-A)}g(),h()}function h(){for(let b=0;b<o.length;b+=6){let v=o[b+0],_=o[b+2],A=o[b+4],S=Math.max(v,_,A),T=Math.min(v,_,A);S>.9&&T<.1&&(v<.2&&(o[b+0]+=1),_<.2&&(o[b+2]+=1),A<.2&&(o[b+4]+=1))}}function f(b){r.push(b.x,b.y,b.z)}function d(b,v){let _=b*3;v.x=e[_+0],v.y=e[_+1],v.z=e[_+2]}function g(){let b=new O,v=new O,_=new O,A=new O,S=new _e,T=new _e,E=new _e;for(let y=0,M=0;y<r.length;y+=9,M+=6){b.set(r[y+0],r[y+1],r[y+2]),v.set(r[y+3],r[y+4],r[y+5]),_.set(r[y+6],r[y+7],r[y+8]),S.set(o[M+0],o[M+1]),T.set(o[M+2],o[M+3]),E.set(o[M+4],o[M+5]),A.copy(b).add(v).add(_).divideScalar(3);let w=m(A);x(S,M+0,b,w),x(T,M+2,v,w),x(E,M+4,_,w)}}function x(b,v,_,A){A<0&&b.x===1&&(o[v]=b.x-1),_.x===0&&_.z===0&&(o[v]=A/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},Uc=class n extends Dc{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Zo=class extends Pc{constructor(e){super(e),this.uuid=On(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Pc().fromJSON(s))}return this}},_b={triangulate:function(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=rm(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,u,h,f,d;if(i&&(r=wb(n,e,r,t)),n.length>80*t){a=l=n[0],c=u=n[1];for(let g=t;g<s;g+=t)h=n[g],f=n[g+1],h<a&&(a=h),f<c&&(c=f),h>l&&(l=h),f>u&&(u=f);d=Math.max(l-a,u-c),d=d!==0?32767/d:0}return Ko(r,o,t,a,c,d,0),o}};function rm(n,e,t,i,s){let r,o;if(s===Nb(n,e,t,i)>0)for(r=e;r<t;r+=i)o=C0(r,n[r],n[r+1],o);else for(r=t-i;r>=e;r-=i)o=C0(r,n[r],n[r+1],o);return o&&$c(o,o.next)&&(jo(o),o=o.next),o}function Bs(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&($c(t,t.next)||Lt(t.prev,t,t.next)===0)){if(jo(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Ko(n,e,t,i,s,r,o){if(!n)return;!o&&r&&Cb(n,i,s,r);let a=n,c,l;for(;n.prev!==n.next;){if(c=n.prev,l=n.next,r?Mb(n,i,s,r):vb(n)){e.push(c.i/t|0),e.push(n.i/t|0),e.push(l.i/t|0),jo(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=bb(Bs(n),e,t),Ko(n,e,t,i,s,r,2)):o===2&&Sb(n,e,t,i,s,r):Ko(Bs(n),e,t,i,s,r,1);break}}}function vb(n){let e=n.prev,t=n,i=n.next;if(Lt(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,c=t.y,l=i.y,u=s<r?s<o?s:o:r<o?r:o,h=a<c?a<l?a:l:c<l?c:l,f=s>r?s>o?s:o:r>o?r:o,d=a>c?a>l?a:l:c>l?c:l,g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=f&&g.y>=h&&g.y<=d&&br(s,a,r,c,o,l,g.x,g.y)&&Lt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Mb(n,e,t,i){let s=n.prev,r=n,o=n.next;if(Lt(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,h=r.y,f=o.y,d=a<c?a<l?a:l:c<l?c:l,g=u<h?u<f?u:f:h<f?h:f,x=a>c?a>l?a:l:c>l?c:l,m=u>h?u>f?u:f:h>f?h:f,p=Xh(d,g,e,t,i),b=Xh(x,m,e,t,i),v=n.prevZ,_=n.nextZ;for(;v&&v.z>=p&&_&&_.z<=b;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&br(a,u,c,h,l,f,v.x,v.y)&&Lt(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&br(a,u,c,h,l,f,_.x,_.y)&&Lt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=p;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&br(a,u,c,h,l,f,v.x,v.y)&&Lt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=b;){if(_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&br(a,u,c,h,l,f,_.x,_.y)&&Lt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function bb(n,e,t){let i=n;do{let s=i.prev,r=i.next.next;!$c(s,r)&&om(s,i,i.next,r)&&Jo(s,r)&&Jo(r,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),jo(i),jo(i.next),i=n=r),i=i.next}while(i!==n);return Bs(i)}function Sb(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Lb(o,a)){let c=am(o,a);o=Bs(o,o.next),c=Bs(c,c.next),Ko(o,e,t,i,s,r,0),Ko(c,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function wb(n,e,t,i){let s=[],r,o,a,c,l;for(r=0,o=e.length;r<o;r++)a=e[r]*i,c=r<o-1?e[r+1]*i:n.length,l=rm(n,a,c,i,!1),l===l.next&&(l.steiner=!0),s.push(Pb(l));for(s.sort(Ab),r=0;r<s.length;r++)t=Tb(s[r],t);return t}function Ab(n,e){return n.x-e.x}function Tb(n,e){let t=Eb(n,e);if(!t)return e;let i=am(t,n);return Bs(i,i.next),Bs(t,t.next)}function Eb(n,e){let t=e,i=-1/0,s,r=n.x,o=n.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>i&&(i=f,s=t.x<t.next.x?t:t.next,f===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,c=s.x,l=s.y,u=1/0,h;t=s;do r>=t.x&&t.x>=c&&r!==t.x&&br(o<l?r:i,o,c,l,o<l?i:r,o,t.x,t.y)&&(h=Math.abs(o-t.y)/(r-t.x),Jo(t,n)&&(h<u||h===u&&(t.x>s.x||t.x===s.x&&Rb(s,t)))&&(s=t,u=h)),t=t.next;while(t!==a);return s}function Rb(n,e){return Lt(n.prev,n,e.prev)<0&&Lt(e.next,n,n.next)<0}function Cb(n,e,t,i){let s=n;do s.z===0&&(s.z=Xh(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Ib(s)}function Ib(n){let e,t,i,s,r,o,a,c,l=1;do{for(t=n,n=null,r=null,o=0;t;){for(o++,i=t,a=0,e=0;e<l&&(a++,i=i.nextZ,!!i);e++);for(c=l;a>0||c>0&&i;)a!==0&&(c===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,a--):(s=i,i=i.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;t=i}r.nextZ=null,l*=2}while(o>1);return n}function Xh(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Pb(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function br(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function Lb(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Db(n,e)&&(Jo(n,e)&&Jo(e,n)&&Ub(n,e)&&(Lt(n.prev,n,e.prev)||Lt(n,e.prev,e))||$c(n,e)&&Lt(n.prev,n,n.next)>0&&Lt(e.prev,e,e.next)>0)}function Lt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function $c(n,e){return n.x===e.x&&n.y===e.y}function om(n,e,t,i){let s=ec(Lt(n,e,t)),r=ec(Lt(n,e,i)),o=ec(Lt(t,i,n)),a=ec(Lt(t,i,e));return!!(s!==r&&o!==a||s===0&&Qa(n,t,e)||r===0&&Qa(n,i,e)||o===0&&Qa(t,n,i)||a===0&&Qa(t,e,i))}function Qa(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function ec(n){return n>0?1:n<0?-1:0}function Db(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&om(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Jo(n,e){return Lt(n.prev,n,n.next)<0?Lt(n,e,n.next)>=0&&Lt(n,n.prev,e)>=0:Lt(n,e,n.prev)<0||Lt(n,n.next,e)<0}function Ub(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function am(n,e){let t=new qh(n.i,n.x,n.y),i=new qh(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function C0(n,e,t,i){let s=new qh(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function jo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function qh(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Nb(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Bo=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];I0(e),P0(i,e);let o=e.length;t.forEach(I0);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,P0(i,t[c]);let a=_b.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function I0(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function P0(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Nc=class n extends st{constructor(e=new Zo([new _e(.5,.5),new _e(-.5,.5),new _e(-.5,-.5),new _e(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new Xe(s,3)),this.setAttribute("uv",new Xe(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:kb,v,_=!1,A,S,T,E;p&&(v=p.getSpacedPoints(u),_=!0,f=!1,A=p.computeFrenetFrames(u,!1),S=new O,T=new O,E=new O),f||(m=0,d=0,g=0,x=0);let y=a.extractPoints(l),M=y.shape,w=y.holes;if(!Bo.isClockWise(M)){M=M.reverse();for(let I=0,q=w.length;I<q;I++){let N=w[I];Bo.isClockWise(N)&&(w[I]=N.reverse())}}let P=Bo.triangulateShape(M,w),k=M;for(let I=0,q=w.length;I<q;I++){let N=w[I];M=M.concat(N)}function V(I,q,N){return q||console.error("THREE.ExtrudeGeometry: vec does not exist"),I.clone().addScaledVector(q,N)}let R=M.length,H=P.length;function F(I,q,N){let ue,ce,pe,fe=I.x-q.x,we=I.y-q.y,be=N.x-I.x,U=N.y-I.y,C=fe*fe+we*we,$=fe*U-we*be;if(Math.abs($)>Number.EPSILON){let X=Math.sqrt(C),te=Math.sqrt(be*be+U*U),ae=q.x-we/X,Pe=q.y+fe/X,Me=N.x-U/te,De=N.y+be/te,Ke=((Me-ae)*U-(De-Pe)*be)/(fe*U-we*be);ue=ae+fe*Ke-I.x,ce=Pe+we*Ke-I.y;let ye=ue*ue+ce*ce;if(ye<=2)return new _e(ue,ce);pe=Math.sqrt(ye/2)}else{let X=!1;fe>Number.EPSILON?be>Number.EPSILON&&(X=!0):fe<-Number.EPSILON?be<-Number.EPSILON&&(X=!0):Math.sign(we)===Math.sign(U)&&(X=!0),X?(ue=-we,ce=fe,pe=Math.sqrt(C)):(ue=fe,ce=we,pe=Math.sqrt(C/2))}return new _e(ue/pe,ce/pe)}let B=[];for(let I=0,q=k.length,N=q-1,ue=I+1;I<q;I++,N++,ue++)N===q&&(N=0),ue===q&&(ue=0),B[I]=F(k[I],k[N],k[ue]);let W=[],Y,le=B.concat();for(let I=0,q=w.length;I<q;I++){let N=w[I];Y=[];for(let ue=0,ce=N.length,pe=ce-1,fe=ue+1;ue<ce;ue++,pe++,fe++)pe===ce&&(pe=0),fe===ce&&(fe=0),Y[ue]=F(N[ue],N[pe],N[fe]);W.push(Y),le=le.concat(Y)}for(let I=0;I<m;I++){let q=I/m,N=d*Math.cos(q*Math.PI/2),ue=g*Math.sin(q*Math.PI/2)+x;for(let ce=0,pe=k.length;ce<pe;ce++){let fe=V(k[ce],B[ce],ue);z(fe.x,fe.y,-N)}for(let ce=0,pe=w.length;ce<pe;ce++){let fe=w[ce];Y=W[ce];for(let we=0,be=fe.length;we<be;we++){let U=V(fe[we],Y[we],ue);z(U.x,U.y,-N)}}}let xe=g+x;for(let I=0;I<R;I++){let q=f?V(M[I],le[I],xe):M[I];_?(T.copy(A.normals[0]).multiplyScalar(q.x),S.copy(A.binormals[0]).multiplyScalar(q.y),E.copy(v[0]).add(T).add(S),z(E.x,E.y,E.z)):z(q.x,q.y,0)}for(let I=1;I<=u;I++)for(let q=0;q<R;q++){let N=f?V(M[q],le[q],xe):M[q];_?(T.copy(A.normals[I]).multiplyScalar(N.x),S.copy(A.binormals[I]).multiplyScalar(N.y),E.copy(v[I]).add(T).add(S),z(E.x,E.y,E.z)):z(N.x,N.y,h/u*I)}for(let I=m-1;I>=0;I--){let q=I/m,N=d*Math.cos(q*Math.PI/2),ue=g*Math.sin(q*Math.PI/2)+x;for(let ce=0,pe=k.length;ce<pe;ce++){let fe=V(k[ce],B[ce],ue);z(fe.x,fe.y,h+N)}for(let ce=0,pe=w.length;ce<pe;ce++){let fe=w[ce];Y=W[ce];for(let we=0,be=fe.length;we<be;we++){let U=V(fe[we],Y[we],ue);_?z(U.x,U.y+v[u-1].y,v[u-1].x+N):z(U.x,U.y,h+N)}}}G(),se();function G(){let I=s.length/3;if(f){let q=0,N=R*q;for(let ue=0;ue<H;ue++){let ce=P[ue];K(ce[2]+N,ce[1]+N,ce[0]+N)}q=u+m*2,N=R*q;for(let ue=0;ue<H;ue++){let ce=P[ue];K(ce[0]+N,ce[1]+N,ce[2]+N)}}else{for(let q=0;q<H;q++){let N=P[q];K(N[2],N[1],N[0])}for(let q=0;q<H;q++){let N=P[q];K(N[0]+R*u,N[1]+R*u,N[2]+R*u)}}i.addGroup(I,s.length/3-I,0)}function se(){let I=s.length/3,q=0;de(k,q),q+=k.length;for(let N=0,ue=w.length;N<ue;N++){let ce=w[N];de(ce,q),q+=ce.length}i.addGroup(I,s.length/3-I,1)}function de(I,q){let N=I.length;for(;--N>=0;){let ue=N,ce=N-1;ce<0&&(ce=I.length-1);for(let pe=0,fe=u+m*2;pe<fe;pe++){let we=R*pe,be=R*(pe+1),U=q+ue+we,C=q+ce+we,$=q+ce+be,X=q+ue+be;Q(U,C,$,X)}}}function z(I,q,N){c.push(I),c.push(q),c.push(N)}function K(I,q,N){ne(I),ne(q),ne(N);let ue=s.length/3,ce=b.generateTopUV(i,s,ue-3,ue-2,ue-1);ie(ce[0]),ie(ce[1]),ie(ce[2])}function Q(I,q,N,ue){ne(I),ne(q),ne(ue),ne(q),ne(N),ne(ue);let ce=s.length/3,pe=b.generateSideWallUV(i,s,ce-6,ce-3,ce-2,ce-1);ie(pe[0]),ie(pe[1]),ie(pe[3]),ie(pe[1]),ie(pe[2]),ie(pe[3])}function ne(I){s.push(c[I*3+0]),s.push(c[I*3+1]),s.push(c[I*3+2])}function ie(I){r.push(I.x),r.push(I.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Fb(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ic[s.type]().fromJSON(s)),new n(i,e.options)}},kb={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],c=e[i*3+1],l=e[s*3],u=e[s*3+1];return[new _e(r,o),new _e(a,c),new _e(l,u)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[i*3],u=e[i*3+1],h=e[i*3+2],f=e[s*3],d=e[s*3+1],g=e[s*3+2],x=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new _e(o,1-c),new _e(l,1-h),new _e(f,1-g),new _e(x,1-p)]:[new _e(a,1-c),new _e(u,1-h),new _e(d,1-g),new _e(m,1-p)]}};function Fb(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var kc=class n extends Dc{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Fc=class n extends st{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],l=[],u=[],h=e,f=(t-e)/s,d=new O,g=new _e;for(let x=0;x<=s;x++){for(let m=0;m<=i;m++){let p=r+m/i*o;d.x=h*Math.cos(p),d.y=h*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,u.push(g.x,g.y)}h+=f}for(let x=0;x<s;x++){let m=x*(i+1);for(let p=0;p<i;p++){let b=p+m,v=b,_=b+i+1,A=b+i+2,S=b+1;a.push(v,_,S),a.push(_,A,S)}}this.setIndex(a),this.setAttribute("position",new Xe(c,3)),this.setAttribute("normal",new Xe(l,3)),this.setAttribute("uv",new Xe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var zs=class n extends st{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new O,f=new O,d=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){let b=[],v=p/i,_=0;p===0&&o===0?_=.5/t:p===i&&c===Math.PI&&(_=-.5/t);for(let A=0;A<=t;A++){let S=A/t;h.x=-e*Math.cos(s+S*r)*Math.sin(o+v*a),h.y=e*Math.cos(o+v*a),h.z=e*Math.sin(s+S*r)*Math.sin(o+v*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),m.push(S+_,1-v),b.push(l++)}u.push(b)}for(let p=0;p<i;p++)for(let b=0;b<t;b++){let v=u[p][b+1],_=u[p][b],A=u[p+1][b],S=u[p+1][b+1];(p!==0||o>0)&&d.push(v,_,S),(p!==i-1||c<Math.PI)&&d.push(_,A,S)}this.setIndex(d),this.setAttribute("position",new Xe(g,3)),this.setAttribute("normal",new Xe(x,3)),this.setAttribute("uv",new Xe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Oc=class n extends st{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new O,h=new O,f=new O;for(let d=0;d<=i;d++)for(let g=0;g<=s;g++){let x=g/s*r,m=d/i*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(x),h.y=(e+t*Math.cos(m))*Math.sin(x),h.z=t*Math.sin(m),a.push(h.x,h.y,h.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),f.subVectors(h,u).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(d/i)}for(let d=1;d<=i;d++)for(let g=1;g<=s;g++){let x=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,b=(s+1)*d+g;o.push(x,m,b),o.push(m,p,b)}this.setIndex(o),this.setAttribute("position",new Xe(a,3)),this.setAttribute("normal",new Xe(c,3)),this.setAttribute("uv",new Xe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Bc=class n extends st{constructor(e=new Rc(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new O,c=new O,l=new _e,u=new O,h=[],f=[],d=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Xe(h,3)),this.setAttribute("normal",new Xe(f,3)),this.setAttribute("uv",new Xe(d,2));function x(){for(let v=0;v<t;v++)m(v);m(r===!1?t:0),b(),p()}function m(v){u=e.getPointAt(v/t,u);let _=o.normals[v],A=o.binormals[v];for(let S=0;S<=s;S++){let T=S/s*Math.PI*2,E=Math.sin(T),y=-Math.cos(T);c.x=y*_.x+E*A.x,c.y=y*_.y+E*A.y,c.z=y*_.z+E*A.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=u.x+i*c.x,a.y=u.y+i*c.y,a.z=u.z+i*c.z,h.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=t;v++)for(let _=1;_<=s;_++){let A=(s+1)*(v-1)+(_-1),S=(s+1)*v+(_-1),T=(s+1)*v+_,E=(s+1)*(v-1)+_;g.push(A,S,E),g.push(S,T,E)}}function b(){for(let v=0;v<=t;v++)for(let _=0;_<=s;_++)l.x=v/t,l.y=_/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Ic[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Hr=class extends an{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kc,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ln=class extends Hr{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new _e(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return qt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Se(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Se(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Se(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},os=class extends an{static get type(){return"MeshPhongMaterial"}constructor(e){super(),this.isMeshPhongMaterial=!0,this.color=new Se(16777215),this.specular=new Se(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kc,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=qc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Hn=class extends an{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new Se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kc,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=qc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function tc(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Ob(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Bb(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function L0(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,o=0;o!==i;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=n[a+c]}return s}function cm(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let o=r[i];if(o!==void 0)if(Array.isArray(o))do o=r[i],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=n[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[i],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do o=r[i],o!==void 0&&(e.push(r.time),t.push(o)),r=n[s++];while(r!==void 0)}var as=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Yh=class extends as{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gp,endingEnd:gp}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case xp:r=e,a=2*t-i;break;case yp:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case xp:o=e,c=2*i-t;break;case yp:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-t)/(s-t),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,b=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,v=(-1-d)*m+(1.5+d)*x+.5*g,_=d*m-d*x;for(let A=0;A!==a;++A)r[A]=p*o[u+A]+b*o[l+A]+v*o[c+A]+_*o[h+A];return r}},Zh=class extends as{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(i-t)/(s-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*h+o[c+f]*u;return r}},Kh=class extends as{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Gn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=tc(t,this.TimeBufferType),this.values=tc(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:tc(e.times,Array),values:tc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Kh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Zh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Yh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Pr:t=this.InterpolantFactoryMethodDiscrete;break;case Lr:t=this.InterpolantFactoryMethodLinear;break;case su:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pr;case this.InterpolantFactoryMethodLinear:return Lr;case this.InterpolantFactoryMethodSmooth:return su}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Ob(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===su,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let h=a*i,f=h-i,d=h+i;for(let g=0;g!==i;++g){let x=t[h+g];if(x!==t[f+g]||x!==t[d+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*i,f=o*i;for(let d=0;d!==i;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Gn.prototype.TimeBufferType=Float32Array;Gn.prototype.ValueBufferType=Float32Array;Gn.prototype.DefaultInterpolation=Lr;var cs=class extends Gn{constructor(e,t,i){super(e,t,i)}};cs.prototype.ValueTypeName="bool";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=Pr;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var zc=class extends Gn{};zc.prototype.ValueTypeName="color";var Ti=class extends Gn{};Ti.prototype.ValueTypeName="number";var Jh=class extends as{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)Sn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Ei=class extends Gn{InterpolantFactoryMethodLinear(e){return new Jh(this.times,this.values,this.getValueSize(),e)}};Ei.prototype.ValueTypeName="quaternion";Ei.prototype.InterpolantFactoryMethodSmooth=void 0;var ls=class extends Gn{constructor(e,t,i){super(e,t,i)}};ls.prototype.ValueTypeName="string";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=Pr;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var Ri=class extends Gn{};Ri.prototype.ValueTypeName="vector";var Vc=class{constructor(e="",t=-1,i=[],s=zx){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=On(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let o=0,a=i.length;o!==a;++o)t.push(Vb(i[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=i.length;r!==o;++r)t.push(Gn.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let u=Bb(c);c=L0(c,1,u),l=L0(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Ti(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/i))}return new this(e,-1,o)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(r);if(u&&u.length>1){let h=u[1],f=s[h];f||(s[h]=f=[]),f.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,i));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let i=function(h,f,d,g,x){if(d.length!==0){let m=[],p=[];cm(d,m,p,g),m.length!==0&&x.push(new h(f,m,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let h=0;h<l.length;h++){let f=l[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let x=0;x<f[g].morphTargets.length;x++)d[f[g].morphTargets[x]]=-1;for(let x in d){let m=[],p=[];for(let b=0;b!==f[g].morphTargets.length;++b){let v=f[g];m.push(v.time),p.push(v.morphTarget===x?1:0)}s.push(new Ti(".morphTargetInfluence["+x+"]",m,p))}c=d.length*o}else{let d=".bones["+t[h].name+"]";i(Ri,d+".position",f,"pos",s),i(Ei,d+".quaternion",f,"rot",s),i(Ri,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function zb(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ti;case"vector":case"vector2":case"vector3":case"vector4":return Ri;case"color":return zc;case"quaternion":return Ei;case"bool":case"boolean":return cs;case"string":return ls}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function Vb(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=zb(n.type);if(n.times===void 0){let t=[],i=[];cm(n.keys,t,i,"value"),n.times=t,n.values=i}return e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation)}var Qi={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},jh=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],g=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null}}},Hb=new jh,Ci=class{constructor(e){this.manager=e!==void 0?e:Hb,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ci.DEFAULT_MATERIAL_NAME="__DEFAULT";var yi={},$h=class extends Error{constructor(e,t){super(e),this.response=t}},$o=class extends Ci{constructor(e){super(e)}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Qi.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(yi[e]!==void 0){yi[e].push({onLoad:t,onProgress:i,onError:s});return}yi[e]=[],yi[e].push({onLoad:t,onProgress:i,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=yi[e],h=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,x=0,m=new ReadableStream({start(p){b();function b(){h.read().then(({done:v,value:_})=>{if(v)p.close();else{x+=_.byteLength;let A=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:d});for(let S=0,T=u.length;S<T;S++){let E=u[S];E.onProgress&&E.onProgress(A)}p.enqueue(_),b()}},v=>{p.error(v)})}}});return new Response(m)}else throw new $h(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a===void 0)return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(g=>d.decode(g))}}}).then(l=>{Qi.add(e,l);let u=yi[e];delete yi[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(l)}}).catch(l=>{let u=yi[e];if(u===void 0)throw this.manager.itemError(e),l;delete yi[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Qh=class extends Ci{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Qi.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=Ho("img");function c(){u(),Qi.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var Ii=class extends Ci{constructor(e){super(e)}load(e,t,i,s){let r=new Yt,o=new Qh(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},Gr=class extends ft{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Se(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Wr=class extends Gr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ft.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Se(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ou=new Ze,D0=new O,U0=new O,Qo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _e(512,512),this.map=null,this.mapPass=null,this.matrix=new Ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ks,this._frameExtents=new _e(1,1),this._viewportCount=1,this._viewports=[new dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;D0.setFromMatrixPosition(e.matrixWorld),t.position.copy(D0),U0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(U0),t.updateMatrixWorld(),Ou.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ou),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ou)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ef=class extends Qo{constructor(){super(new Ot(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,i=Dr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Hc=class extends Gr{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ft.DEFAULT_UP),this.updateMatrix(),this.target=new ft,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new ef}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},N0=new Ze,Io=new O,Bu=new O,tf=class extends Qo{constructor(){super(new Ot(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new _e(4,2),this._viewportCount=6,this._viewports=[new dt(2,1,1,1),new dt(0,1,1,1),new dt(3,1,1,1),new dt(1,1,1,1),new dt(3,0,1,1),new dt(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Io.setFromMatrixPosition(e.matrixWorld),i.position.copy(Io),Bu.copy(i.position),Bu.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Bu),i.updateMatrixWorld(),s.makeTranslation(-Io.x,-Io.y,-Io.z),N0.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(N0)}},Gc=class extends Gr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new tf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},nf=class extends Qo{constructor(){super(new ss(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Pi=class extends Gr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ft.DEFAULT_UP),this.updateMatrix(),this.target=new ft,this.shadow=new nf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var us=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let i=0,s=e.length;i<s;i++)t+=String.fromCharCode(e[i]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Wc=class extends st{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Xc=class extends Ci{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Qi.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{s&&s(l)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Qi.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Qi.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Qi.add(e,c),r.manager.itemStart(e)}};var xf="\\[\\]\\.:\\/",Gb=new RegExp("["+xf+"]","g"),yf="[^"+xf+"]",Wb="[^"+xf.replace("\\.","")+"]",Xb=/((?:WC+[\/:])*)/.source.replace("WC",yf),qb=/(WCOD+)?/.source.replace("WCOD",Wb),Yb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yf),Zb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yf),Kb=new RegExp("^"+Xb+qb+Yb+Zb+"$"),Jb=["material","materials","bones","map"],sf=class{constructor(e,t,i){let s=i||At.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},At=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Gb,"")}static parseTrackName(e){let t=Kb.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Jb.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};At.Composite=sf;At.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};At.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};At.prototype.GetterByBindingType=[At.prototype._getValue_direct,At.prototype._getValue_array,At.prototype._getValue_arrayElement,At.prototype._getValue_toArray];At.prototype.SetterByBindingTypeAndVersioning=[[At.prototype._setValue_direct,At.prototype._setValue_direct_setNeedsUpdate,At.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[At.prototype._setValue_array,At.prototype._setValue_array_setNeedsUpdate,At.prototype._setValue_array_setMatrixWorldNeedsUpdate],[At.prototype._setValue_arrayElement,At.prototype._setValue_arrayElement_setNeedsUpdate,At.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[At.prototype._setValue_fromArray,At.prototype._setValue_fromArray_setNeedsUpdate,At.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var U2=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var ia=new O(58,57,-27);function Qc(n){return n.lights=!0,Object.assign(n.uniforms,na.clone(Ce.lights)),n.vertexShader=`#include <common>
#include <shadowmap_pars_vertex>
`+n.vertexShader.replace("#include <fog_vertex>",`
 vec3 transformedNormal=normalMatrix*normal;
 vec4 worldPosition=modelMatrix*vec4(position,1.);
 #include <shadowmap_vertex>
 #include <fog_vertex>`),n.fragmentShader=`
 #include <common>
 #include <packing>
 uniform bool receiveShadow;
 #include <shadowmap_pars_fragment>
 #include <shadowmask_pars_fragment>
 `+n.fragmentShader.replace("#include <tonemapping_fragment>",`
 float cover=(1.-getShadowMask())*(1.-smoothstep(22.,36.,length(cameraPosition-vGround)));
 gl_FragColor.rgb*=mix(vec3(1.),vec3(.39,.584,.846),cover*(1.-.79*squall.x));
 #include <tonemapping_fragment>`),n}function lm(n,e,t){let i=new Pi(16773591,2.44),s=new Wr(14347007,9677769,1.95);n.add(i,i.target,s);let r=i.shadow,o=24;i.castShadow=!0,r.mapSize.setScalar(t?1024:1536),r.camera.left=-o,r.camera.right=o,r.camera.top=o,r.camera.bottom=-o,r.camera.near=42,r.camera.far=123,r.camera.updateProjectionMatrix(),r.bias=-27e-5,r.normalBias=.036,r.radius=1,e.shadowMap.enabled=!0,e.shadowMap.type=rf;let a=new O().crossVectors(i.up,ia).normalize(),c=new O().crossVectors(ia,a).normalize(),l=2*o/r.mapSize.x,u=new Se(14084345),h=new Se(10335952),f=new Se(5155798),d=new Se(2438745),g=new Se(16757901),x=new Se(16756838),m=new Se(16773591),p=new Se(12443647),b=new Se(14347007),v=new Se(9551088);return(_,A)=>{let S=_.zone===3?0:_.weather?.blizzard||0;n.fog.density=_o+(.0338-_o)*S,n.fog.color.copy(u).lerp(h,S);let T=hs.smoothstep(_.d,1993,2010)*(1-hs.smoothstep(_.d,2783,2800)),E=A.night*(1-T),y=A.evening*(1-S)*(1-T);n.fog.color.lerp(g,y),i.color.copy(m).lerp(x,y).lerp(p,E),s.color.copy(b).lerp(v,E),n.fog.color.lerp(f,T).lerp(d,E),n.fog.density+=T*.011,i.intensity=(2.44-1.79*S)*(1-.58*T-.57*E),s.intensity=1.95+.44*S-.34*E;let M=i.target.position.set(_.x,_.y-_.air-4,_.z-10);for(let w of[a,c]){let L=M.dot(w);M.addScaledVector(w,Math.round(L/l)*l-L)}i.position.copy(M).add(ia)}}function jb(){let t=new Float32Array(262144),i=new Uint8ClampedArray(512*512*4),s=334409;function r(){return s=Math.imul(s,1664525)+1013904223>>>0,s/4294967296}for(let a=8,c=1;a<=256;a*=2,c*=.49){let l=new Float32Array(a*a);for(let h=0;h<l.length;h++)l[h]=r()*2-1;let u=512/a;for(let h=0;h<512;h++){let f=h/u,d=Math.floor(f),g=f-d;g*=g*(3-2*g);let x=d*a,m=(d+1&a-1)*a;for(let p=0;p<512;p++){let b=p/u,v=Math.floor(b),_=v+1&a-1,A=b-v;A*=A*(3-2*A);let S=l[x+v]*(1-A)+l[x+_]*A,T=l[m+v]*(1-A)+l[m+_]*A;t[h*512+p]+=c*(S*(1-g)+T*g)}}}for(let a=0;a<t.length;a++){let c=t[a];t[a]=.6*c-.52*Math.sqrt(.005+(c-.24)*(c-.24))+.36}for(let a=0;a<512;a++)for(let c=0;c<512;c++){let l=a*512+c;i[4*l]=128+905*(t[a*512+(c-1&511)]-t[a*512+(c+1&511)]),i[4*l+1]=128+905*(t[(a-1&511)*512+c]-t[(a+1&511)*512+c]),i[4*l+2]=130+95*t[l],i[4*l+3]=r()*255}let o=new ai(new Uint8Array(i.buffer),512,512,sn);return o.wrapS=o.wrapT=Qn,o.magFilter=Vt,o.minFilter=O0,o.generateMipmaps=!0,o.needsUpdate=!0,o}function el(n){let e=new Rt({name:"Windblown snow",fog:!0,uniforms:{...na.clone(Ce.fog),powder:{value:jb()},eventLine:{value:new O},sunDir:{value:ia.clone().normalize()},squall:{value:n},day:{value:n.day}},vertexShader:`
      #include <fog_pars_vertex>
      attribute float offset;
      varying vec3 vGround;
      varying vec3 vNormalWorld;
      varying float vLateral;
      void main(){
        vGround=(modelMatrix*vec4(position,1.)).xyz;
        vNormalWorld=mat3(modelMatrix)*normal;
        vLateral=offset;
        float ahead=cameraPosition.z-position.z;
        ${nu}
        vec4 mvPosition=modelViewMatrix*vec4(position.x,position.y-dropY,position.z,1.);
        gl_Position=projectionMatrix*mvPosition;
        #include <fog_vertex>
      }`,fragmentShader:`
      #include <fog_pars_fragment>
      uniform vec3 eventLine;
      uniform sampler2D powder;
      uniform vec3 sunDir;
      uniform vec3 squall,day;
      varying vec3 vGround;
      varying vec3 vNormalWorld;
      varying float vLateral;
      void main(){
        vec2 p=vGround.xz;
        vec3 toEye=cameraPosition-vGround;
        float d=length(toEye);
        // Two wind directions break up the repeating texture. A third, much
        // finer layer reveals the individual ice grains near the ski tips.
        mat2 wind=mat2(.914,.406,-.406,.914);
        vec4 swell=texture2D(powder,(wind*p)*vec2(.019,.089));
        vec4 drift=texture2D(powder,p*vec2(.133,.083)+vec2(.016,.018)*swell.b,-.7);
        vec4 crystal=texture2D(powder,(wind*p)*.217,-.58);
        vec4 grain=texture2D(powder,p*vec2(.385,.186),-.8);
        float verge=abs(vLateral)+.74*(swell.b-.5)+.26*(drift.b-.5);
        float unpacked=smoothstep(7.9,10.2,verge);
        float lip=smoothstep(8.25,9.14,verge)-smoothstep(9.14,9.91,verge);
        vec2 slope=(swell.rg-.5)*wind*(.34+.71*unpacked);
        slope+=(drift.rg-.5)*(.235+.186*unpacked);
        slope+=(crystal.rg-.5)*.08;
        vec3 n=normalize(vNormalWorld);
        if(n.y<0.)n=-n;
        n=normalize(n+vec3(slope.x,0.,slope.y));
        float diffuse=dot(n,sunDir);
        // The broad shallow troughs stay blue, while compressed ridges
        // pick up direct sunlight. The long faces follow the crosswind.
        float light=clamp(.604+1.13*(diffuse-.717),0.,1.);
        float ripple=.5+.5*sin(dot(p,vec2(6.2,15.2))+swell.b*8.+drift.b*2.);
        float ridge=ripple*ripple*(drift.g-.5)*(1.-smoothstep(12.,36.,d));
        float folds=.175*(swell.b-.53)+.153*(drift.b-.55)+.147*ridge;
        light+=folds+.062*(crystal.b-.5)-.132*unpacked-.175*lip;
        light+=.16*(grain.a-.5)+.066*(crystal.a-.5);
        // Narrow comb marks from a groomer disappear under the wind drifts.
        // The derivative mask suppresses aliasing as the lines recede.
        float line=vLateral*10.6;
        float grooves=sin(line*6.28318+.76*swell.b+.53*drift.b);
        float mask=(1.-smoothstep(.105,.48,fwidth(line)))*(1.-unpacked);
        light+=.084*grooves*mask*(1.-smoothstep(.31,.8,swell.b));
        vec3 col=mix(vec3(.154,.336,.637),vec3(1.13,1.119,1.074),light);
        vec3 V=toEye/max(.01,d);
        float grazing=clamp(1.-dot(n,V),0.,1.);
        col+=vec3(.03,.032,.039)*grazing;
        float spec=pow(max(0.,dot(normalize(V+sunDir),n)),14.);
        col+=vec3(.083,.074,.053)*spec;
        // Most grains only contribute a fine matte surface. A small subset
        // catch the sun and twinkle with a gentle change in viewing angle.
        float glint=smoothstep(.779,.952,crystal.a);
        glint*=smoothstep(.36,.73,swell.a+.18*V.x);
        col+=vec3(.51,.51,.47)*glint*max(0.,diffuse);
        // Broad cool patches cast by the mountain in the late afternoon sun.
        float ridgeShade=smoothstep(.73,1.31,sin(.052*p.y+.077*p.x)+.43*cos(.207*p.y-.146*p.x)+.28*(swell.b-.5));
        col*=mix(vec3(1.),vec3(.594,.724,.89),ridgeShade);
        // Wind strips powder from the top of the surface. Cloud shadows
        // and narrow white plumes cross the piste at different speeds.
        if(squall.x>.001){
          vec2 gust=vec2(squall.y*11.,squall.z*.65);
          float cloud=texture2D(powder,(p-.57*gust)*vec2(.011,.029)).b;
          float stream=texture2D(powder,(p-gust)*vec2(.021,.27)+.045*swell.rg).b;
          float snowDust=smoothstep(.58,.78,stream)*(.32+.68*smoothstep(.28,.73,cloud));
          vec3 base=col*vec3(.49,.62,.79)*(.80+.31*cloud);
          vec3 blown=mix(base,vec3(.81,.92,1.03),.5*snowDust);
          col=mix(col,blown,squall.x);
        }
        float station=-p.y;
        float grove=smoothstep(384.,416.,station)*(1.-smoothstep(1180.,1210.,station));
        col*=mix(vec3(1.),vec3(.48,.69,.94),grove*(.48+.33*sin(station*.68+p.x*.39+drift.r)));
        float tunnel=smoothstep(1994.,2008.,station)*(1.-smoothstep(2788.,2801.,station));
        vec3 under=vec3(.044,.22,.46)+vec3(.065,.33,.37)*(.54+.43*sin(.46*p.x+.22*station+drift.r*1.45));
        col*=mix(vec3(1.),under,tunnel);
        col+=vec3(.03,.28,.32)*tunnel*pow(abs(2.*fract(drift.r*1.4+.14*p.x)-1.),14.);
        if(station>=2800.&&station<4000.&&mod(station-2800.,240.)<144.){
          float plank=station*2.8;
          float grainWood=.06*cos(p.x*5.+drift.b*8.+plank*39.)+.15*fract(sin(floor(plank)*572.21)*17.);
          vec3 timber=vec3(.28,.128,.064)*(.8+grainWood);
          timber*=mix(.27,1.,smoothstep(0.,.105,fract(plank)));
          float edge=smoothstep(.28,.66,.44-.062*abs(vLateral)+.27*drift.g+.11*swell.r);
          col=mix(timber,col,.11+.88*edge);
          if(abs(vLateral)>9.)col*=.24;
        }
        float along=station-eventLine.y;
        float behind=eventLine.z-station;
        if(eventLine.x==1. && abs(vLateral)<12.){
          if(along>=0.&&along<6.7&&vLateral<6.2)discard;
          if(along>=-14.&&along<0.&&vLateral<6.2){
            float border=max(smoothstep(5.8,6.1,vLateral),1.-smoothstep(0.,.42,along+14.));
            float tint=.18+.12*grain.a+.5*border;
            col=mix(col,vec3(.003,.37,.88),tint);
            if(along>-.43)col=vec3(.02,.52,1.);
          }
          if(vLateral>6.2&&vLateral<6.42&&along>-15.&&along<8.)col=vec3(0.,.96,.71);
        }
        if(eventLine.x==2.&&along>=-26.&&along<26.&&behind>1.78&&abs(vLateral)<9.)discard;
        if(eventLine.x==3.&&abs(vLateral)<14.&&along>-35.&&along<40.){
          float blend=smoothstep(-35.,-29.,along)*(1.-smoothstep(33.,40.,along))*(1.-smoothstep(8.7,12.,abs(vLateral)));
          vec2 P=vec2(vLateral,along)*.34+.04*drift.rg+.009*crystal.rg;
          vec2 cell=floor(P),f=fract(P);
          float A=8.,B=8.;
          for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
            vec2 n=vec2(float(i),float(j));
            vec2 rnd=fract(sin(vec2(dot(cell+n,vec2(41.9,3.4)),dot(cell+n,vec2(71.3,19.3))))*2152.87);
            float dist=length(n+.12+.76*rnd-f);
            B=min(B,max(A,dist)); A=min(A,dist);
          }
          float pressure=smoothstep(-8.,1.,behind+(swell.b-.5)*6.);
          float split=B-A,crackWidth=.004+.048*pressure;
          vec3 water=mix(vec3(.026,.18,.3),vec3(.24,.74,.88),.53*drift.b+.41*swell.r+.21*crystal.r);
          water+=.16*pow(abs(cos(27.*f.y+.9*swell.g+10.*P.x)),14.)*pow(drift.r,2.);
          water+=.49*pow(1.-abs(dot(n,V)),2.);
          water+=vec3(.41,.71,.92)*(1.-smoothstep(crackWidth,crackWidth+.031,split));
          water=mix(water,vec3(.006,.071,.116),pressure*(1.-smoothstep(.0,.037,split)));
          col=mix(col,water,blend);
        }
        if(eventLine.x==4.)col*=1.-.58*smoothstep(-13.,-9.,along)*(1.-smoothstep(33.,37.,along));
        float dusk=day.x*(1.-tunnel);
        float rimSun=day.y*(1.-tunnel)*(1.-squall.x*.72);
        vec3 late=mix(vec3(1.3,.67,.44),vec3(.54,.53,.97),ridgeShade*.85+.09);
        col*=mix(vec3(1.),late,rimSun);
        col*=mix(vec3(1.),vec3(1.04,.998,.94),day.z*(1.-tunnel));
        col*=mix(vec3(1.),mix(vec3(.107,.2,.46),vec3(.093,.482,.54),.48+.45*sin(p.x*.36+p.y*.074)),dusk);
        gl_FragColor=vec4(col,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        #include <fog_fragment>
      }`});return e.addEventListener("dispose",()=>e.uniforms.powder.value.dispose()),e}var ge=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),Bt=(n,e,t)=>n+(e-n)*t,{sin:jt,cos:fs,tanh:um,abs:_f}=Math,ei=(n,e,t,i)=>Bt(n,e,1-Math.exp(-t*i)),Ee=n=>{let e=jt(n*10.392+67.58)*49821.883;return e-Math.floor(e)},ln=n=>()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296;function Be(n){return 7*(1-fs(n*.026))+3*jt(n*.041)-4.1*jt(n*.03)+5*(1-fs(n*.013))}function qr(n){return .182*jt(.026*n)+.123*fs(.041*n)-.123*fs(.03*n)+.065*jt(.013*n)}function $b(n){return-.722*n+3.08*um(n/6.6)-10.1*um(n/52)+2.55*jt(.048*n)+.65*(fs(.12*n)-1)-1.6*jt(.025*n)+.116*jt(.213*n)}function hm(n,e){return ge(.04+e*.89*jt(.024*n-.34)+.29*fs(.063*n+e*.58))}function Oe(n,e){let t=-e,i=n-Be(t),s=Math.max(0,_f(i)-8.1),r=ge(i,-13,13),o=0;if(s>.45){let a=hm(t,Math.sign(i)),c=Math.min(24,s-.45);o=c*c/(6+c)*(a*(.7+.22*jt(.127*t+.14*i))-.12+.075*jt(t*.32-i*.22))}return $b(t)+o+.0013*r*r+r*(.031*jt(.044*t)+.015*jt(.109*t))+.045*jt(.45*n+.26*t)*jt(.35*n)+Math.min(18,s*s/(s+7))*(.099+.18*jt(t*.079+i*.127)+.085*fs(t*.12-i*.184))-Math.max(0,s-9)*(.46+.19*fs(.055*t+i*.037))}var ti=(n,e)=>(Oe(n,e+.25)-Oe(n,e-.25))*2,ra=(n,e)=>(Oe(n+.25,e)-Oe(n-.25,e))*2;function Qb(n,e,t){return t.set(-ra(n,e),1,-ti(n,e)).normalize()}function fm(n,e=!1,t){let i=Qc(el(t)),s=new Map,o=[11,12,14,16,19,23,28,35,46,62,90].slice().reverse().map(f=>-f),a=-1/0;function c(f){let d=o,g=[...d],x=1;for(let y=-10;y<=10;y+=e?1:.5)g.push(y);g.push(...d.slice().reverse().map(y=>-y));let m=g.length,p=20/x+1,b=new st,v=[],_=[],A=[],S=[],T=new O;for(let y=0;y<p;y++){let M=f*20+y*x,w=Be(M);for(let L=0;L<m;L++){let P=g[L],k=w+P,V=Oe(k,-M);if(Nt(M)&&_f(P)>9&&(V-=Math.min(70,(_f(P)-9)*21)*ge(Math.min((M-2800)%240,144-(M-2800)%240)/3)),v.push(k,V,-M),_.push(P),Qb(k,-M,T),S.push(T.x,T.y,T.z),L&&y){let R=y*m+L;A.push(R-m-1,R-m,R,R-m-1,R,R-1)}}}b.setAttribute("position",new Xe(v,3)),b.setAttribute("offset",new Xe(_,1)),b.setAttribute("normal",new Xe(S,3)),b.setIndex(A);let E=new rt(b,i);E.receiveShadow=!0,n.add(E),s.set(f,E)}let l=[],u=[];function h(f){a=f,l=[],u=[];let d=f<0?-5:f-3,g=f+yo+1;for(let[x,m]of s)(x<d||x>g)&&(n.remove(m),m.geometry.dispose(),s.delete(x));for(let x=d;x<=g;x++)s.has(x)||c(x);for(let x=0;x<4;x++)for(let m of[-1,1]){let p=[5.8,4.65,5.5,7.8][x];for(let b=Math.floor((f*20-66)/p);b<=Math.ceil((f*20+200)/p);b++){let v=m*2071+x*7123+b*113,_=ln(v*349),A=b*p+(_()-.5)*p*.7,S=m*([10.7,15.7,22,31][x]+_()*[2.7,6,9,21][x]),T=Ft(A);if(T===3||Nt(A)||T===2&&x<2||T===5&&x>0||A<15||!x&&A<20||(_()<.11||jt(A*.103+m*2)>.79)&&x>1)continue;let E=Be(A)+S,y=4.7+_()*5.8+x*.55;if(T===1){if(y*=1.48,x<2){let M=A+p*.5,w=Be(M)+m*(10.5+x*3+_()*2.3);l.push({type:"tree",x:w,y:Oe(w,-M)-.32,z:-M,h:y*.85,id:v+573})}}else T===5&&(y*=.71);l.push({type:"tree",x:E,y:Oe(E,-A)-.17,z:-A,h:y,id:v}),x<2&&_()<.58&&(E+=m*(_()*1.75-1.65),A+=2.85,l.push({type:"rock",x:E,y:Oe(E,-A)-.14,z:-A,h:.75+_()**2*2.5,id:v+2711}))}}for(let x of[-1,1]){for(let m=f*4-2;m<f*4+200/5;m++){let p=m*5;if(!Nt(p))continue;let b=Be(p)+x*(29+Ee(m)*13),v=9+Ee(m+86)*4;l.push({type:"rock",x:b,y:Oe(b,-p)-v*(.93+Ee(m*75)*.75),z:-p,h:v,id:m*467+x,cliff:!0})}if(f<0)for(let m=0;m<27;m++){let p=ln(27846+m*259+x*33271),b=-m*2.84-p()*1.68,v=x*(7.8+p()*5.1+2.4*Math.sin(m*.7));for(let _ of["tree","rock","tree"]){let A=_==="rock",S=A?.7+p()**2*3:4.7+p()*5,T=Be(b)+v+(A?-.8:p()*7)*x;l.push({type:_,x:T,z:-b,y:Oe(T,-b)-.14,h:S,id:m*113+x*7123+S})}}for(let m=Math.floor((f*20-11)/6);m<=Math.ceil((f*20+200)/6);m++){let p=ln(11756*m+3847*x),b=m*6+p()*3,v=hm(b,x);if(Nt(b)||Ft(b)===3||Ft(b)===2||b<31||v<.18||p()>.77)continue;let _=(3.3+p()*5.7)*v,A=Be(b)+x*(15.8+p()*3.5+_*.72);l.push({type:"rock",x:A,y:Oe(A,-b)-_*.39,z:-b,h:_,id:m*27043+x,cliff:!0})}if(f<2)for(let[m,p,b,v]of[[8.7,4.6,5.3,"tree"],[8.5,1.2,1.5,"rock"],[7.1,5.3,1.21,"rock"],[11.4,8.8,6.5,"tree"],[12.9,14.1,4.1,"tree"]]){let _=Be(p)+x*m;l.push({type:v,x:_,y:Oe(_,-p)-.11,z:-p,h:b,id:Math.round(m*x*100)})}for(let m=0;m<=Math.ceil(164/60);m++){let p=60*(Math.floor(f/3)+m);if(p===0||Nt(p)||Ft(p)>=3)continue;let b=Be(p)+x*9.2;u.push({x:b,z:-p,type:"flag",h:0,id:p+x})}}}return{update(f,d,g){i.uniforms.eventLine.value.set({cliff:1,bridge:2,lake:3,pass:4}[g?.kind]||0,g?.d||0,f);let x=Math.floor(f/20);a!==x&&h(x);let m=Math.min(4.8,Math.max(1.98,3.85*d)),p=f<9?[-1,1].map(b=>({type:"flag",x:b*m,z:-1.58,h:0,id:b})):[];return{forest:l,flags:[...p,...u.filter(b=>-b.z-f>-3.8&&-b.z-f<164)]}}}}var Vs=5.65,Te=(n,e,t)=>{let i=ge((t-n)/(e-n));return i*i*(3-2*i)},vf=10.5;function dm(n){let e=ge((n-1.7)/(Vs-1.7)),t=19.6*(e*e-1),i=Te(1.24,1.81,n),s=Te(1.65,2.15,n)-Te(2.15,2.82,n),r=Te(.46,1.1,n)-Te(1.24,1.73,n),a=.91*(Te(2.14,3.3,n)-Te(3.3,4.71,n)),c=Be(t)+a,l=-t,u=ge((n-4.32)/.92),h=5.7*u*(1-u),f=Math.sin(u*Math.PI),d=-.55*(Te(2.2,2.92,n)-Te(2.92,3.68,n))+.44*(Te(3.21,3.85,n)-Te(3.85,4.38,n)),g=.04+.17*i+.46*(Te(1.26,1.75,n)-Te(1.75,2.45,n))+.49*(Te(3.94,4.22,n)-Te(4.22,4.46,n))+.28*f+.33*(Te(5.06,5.28,n)-Te(5.28,Vs,n));return{d:t,u:a,x:c,z:l,y:Oe(c,l)+h,speed:vf*e,yaw:Math.atan(qr(t))-.29*(1-i)-.36*d,lean:d,bend:g,air:h,vy:h>0?(1-2*u)*5.7/.92:0,roll:-f*.23,spin:-.42*f,trick:u*.86*(1-Te(.63,1,u)),glance:r,push:s,sceneTime:n,gap:54,boostRatio:0,offsetV:0,hurt:0,flip:0,start:0,shield:!1,ending:0}}function pm(n,e,t,i){let s=e.sceneTime,r=ge((1.05-n.aspect)*1.5),o=Te(.24,2.12,s),a=Te(1.8,3.74,s),c=Te(3.31,5.33,s),l=Te(4.58,Vs,s),u=Math.atan(ti(e.x,e.z)),h=.32-.47*Te(0,2.18,s)+.29*a+3.03*c,f=1.51+.32*r+3.02*o+.52*a+1.35*c,d=Bt(1.39,1.04,o)-.22*a+.23*c,g=1.58-.27*o-.44*a+2.83*c*c,x=.018*(Te(.45,.61,s)-Te(.62,1.13,s))+.022*(Te(1,2.95,s)-Te(3.1,4.37,s))+.051*(Te(5.16,5.24,s)-Te(5.24,5.51,s)),m=Math.cos(u),p=Math.sin(u),b=-Math.cos(h)*f;t.copy(n.position),i.copy(n.quaternion),n.position.set(e.x+Math.sin(h)*f+x*Math.sin(s*59),e.y+m*g+p*b-e.air*.26+x*Math.cos(s*47),e.z-p*g+m*b),n.lookAt(e.x-.12*(1-o),e.y+m*d,e.z-p*d),n.rotateZ(.065*Math.sin(c*Math.PI)-.038*e.lean+x*.23*Math.sin(s*62)),n.position.lerp(t,l),n.quaternion.slerp(i,l),n.fov=Bt(37+o*7+a*4+c*7+r*9,n.fov,l),n.updateProjectionMatrix(),n.updateMatrixWorld()}var mm=["cliff","tree","pass","lake","bridge","slide"],gm=["Summit Leap","Falling Fir","Secret Pass","Fracture Lake","Last Crossing","Side Avalanche"];function Mf(n,e,t,i,s){let r=e+54,o={kind:t,d:r,side:i,done:!1,reported:!1};n.sections.push(o);let a=(c,l,u=.9)=>(s("coin",c,r+l,u),n.items.at(-1));if(t==="pass"){for(let c=0;c<13;c++)a(i*4.7,-9+c*3.45,1.08).secret=o;for(let c=0;c<5;c++)a(-i*3.9,-5+c*7.5)}else if(t==="cliff"){for(let c=0;c<6;c++)a(7.25,-18+c*6);for(let c=0;c<9;c++){let l=c/8;a(0,-9+c*3.8,.84+3.6*Math.sin(l*Math.PI))}}else for(let c=0;c<14;c++){let l=c/13;a(t==="slide"||t==="tree"?-i*(3.93+.61*Math.sin(l*3.14)):t==="bridge"?0:Math.sin(6*l)*3.2,-28+4.48*c)}return o}function xm(n,e){let t=n.next+54,i=Ft(t),s=e%8===6;return i===4?t<3860?"bridge":"slide":i===3?"lake":i===2?"pass":i===1?s?"slide":"tree":i?["slide","pass","cliff","tree","lake"][Math.floor(Ee(t+e)*5)]:"cliff"}function ds(n){return n.sections?.find(e=>e.d-n.d<210&&e.d-n.d>-64)}function tl(n){return n.sections?.find(e=>e.d-n.d<118&&e.d-n.d>-94)}function ym(n){let e=tl(n);return e?.kind==="cliff"&&!e.done&&e.d-n.d<=14&&e.d>=n.d-1.2}function oa(n,e){return 10.35-12.28*Te(-41,-6,e-n.d)}function _m(n){let e=tl(n);if(!e||n.impact||n.stunt||n.rear>0||n.flying||e.entered)return null;let t=e.d-n.d;if(t>51||t<-5||e.done)return null;let i=e.side>0?"left":"right";switch(e.kind){case"cliff":return[t<=14?"Jump now!":"Cliff ahead",t<=14?"Tap or press W":"Jump on blue or stay far right",t<=14?"jump":"risk"];case"pass":return["Snow tunnel","Look for the turquoise lights","info"];case"bridge":return["Bridge collapse","Keep moving","risk"];case"lake":return["Cracking ice","Steer early","info"];case"tree":return["Falling fir","Steer "+i+" or jump",i];case"slide":return["Side avalanche","Steer "+i,i]}}function vm(n,e,t){for(;n.sections.length&&n.sections[0].d<n.d-112;)n.sections.shift();let i=tl(n);if(n.onIce=i?.kind==="lake"&&n.d>=i.d-33&&n.d<i.d+39,!i||i.done)return;if(i.kind==="lake"&&n.onIce){let o=Math.floor((n.d-i.d+33)/10);o!==i.shard&&(i.shard=o,e("ice",i))}let s=n.d-i.d;if(s>=-51&&!i.warned&&(i.warned=!0,e("warning",i)),s>=-23&&!i.sounded&&(i.sounded=!0,e("fracture",i)),s<-16)return;let r=i.side;if(i.kind==="cliff"){let o=!n.chase&&s>=-.24;if(s<.55&&s>=-8&&!n.air&&n.u<6.22&&(o||n.discipline!=="hard"&&(n.boost||n.shield))&&(!n.boost&&n.shield?(n.shield=!1,e("saved")):o&&n.discipline==="trial"&&(n.penalty+=3,e("penalty")),n.air=.03,n.airAge=0,n.vy=10.6,n.speed=Math.max(19,n.speed),e("jump")),!n.chase&&s>0&&s<6.7&&n.u<6.22&&n.air<=.03&&n.vy<=0&&(n.air=.04,n.vy=7,n.airAge=0,n.discipline==="trial"&&(n.penalty+=3,e("penalty"))),n.chase&&s<6.7&&s>1.1&&n.u<6.22&&n.air<=.03&&(!n.boost||n.discipline==="hard")){i.done=!0,n.missed=!0,n.gap=0,n.lastHit="cliff";return}s>=6.7&&(i.done=!0,n.air>0&&e("clear",i))}else if(i.kind==="pass")s>=-12&&!i.entered&&r*n.u>2.15&&s<10&&(i.entered=!0,e("secret",i)),s>34&&(i.done=!0);else if(i.kind==="lake"||i.kind==="bridge")s>=-6&&!i.rumble&&(i.rumble=!0,e("break",i)),s>28&&(i.done=!0);else{let o=i.kind==="tree",a=o?Math.abs(s)<.71:s>-6&&s<5,c=o?n.u*r>-1.41&&n.air<1.08:n.u*r>oa(i,n.d)-.35&&n.air<2.05;a&&c&&!n.impact&&(i.done=!0,i.hit=!0,t(n,{type:o?"tree":"rock",d:n.d,u:n.u+r*.18},e)),s>5&&!i.done&&(i.done=!0,e("clear",i))}}function eS(n){let e=12+1.32*n.speed;return!n.air&&!n.grind&&!n.stunt&&!n.impact&&!n.flying&&!n.ending&&!n.onRamp&&!n.items.some(t=>!t.passed&&!t.gone&&t.d>=n.d-1&&t.d<n.d+e&&["ramp","rail","tree","rock"].includes(t.type))&&!n.forks.some(t=>t.d<n.d+e&&t.d+78>n.d)&&!n.sections.some(t=>!t.done&&t.d>n.d-5&&t.d<n.d+Math.max(52,e+17))}function bf(n,e=!1){return n.chase===!1||!n.cinematic||n.rear>0||n.steering&&Math.abs(n.steering)>.24||!eS(n)?!1:(n.rear=1.24,n.lookAgain=n.start+13,!0)}function Mm(n,e,t){if(!n.cinematic){n.rear=0;return}let i=tl(n),s=i&&["lake","bridge"].includes(i.kind)&&n.d>i.d-12&&n.d<i.d+22;n.rear>0?(n.rear=Math.max(0,n.rear-e),(Math.abs(t.steer)>.25||n.air||n.impact||n.grind||n.ending||i&&!i.done&&i.d>=n.d-5&&i.d-n.d<51)&&(n.rear=0)):n.start>n.lookAgain&&(s||n.gap<35)&&bf(n)}var{sin:Sf,PI:Yr}=Math,Zr={spin:"360\xB0 spin",double:"720\xB0 spin",flip:"Backflip",front:"Frontflip",rail:"Rail grind",grab:"Ski grab",cork:"Cork 720\xB0",rodeo:"Rodeo",back2:"Double backflip"},bm={spin:200,double:500,front:350,flip:350,rail:250,grab:150,cork:700,rodeo:650,back2:850},nl=n=>["cork","rodeo","back2"].includes(n);function wf(n,e){return{cork:1.24,rodeo:1.26,back2:1.44}[n]||e}function Sm(n,e){if(!n.stunt||n.stunt.link||!n.flying||n.perfect||n.vy<-3.7)return;let t=n.stunt;t.link={start:Math.max(n.airAge,t.start+.48*t.length)},e("link")}function wm(n,e){let t=n.stunt,i=t.style;n.perfect&&(t.pull=(t.pull||0)+e*.72);let s=n.airAge+(t.pull||0),r=ge((s-t.start)/t.length),o=Te(0,1,r),a=t.link?Te(0,.78,s-t.link.start):0,c=t.dir,l=t.from||0,u=i==="cork"||i==="double"?2:["flip","back2","front"].includes(i)?0:1,h=i==="front"?-1:i==="flip"||i==="rodeo"?1:i==="back2"?2:0;n.trick=r,n.spin=Bt(l,2*Yr*u*c,o)+a*Yr*2*c,n.flip=h*o*Yr*2;let f=Sf(Yr*o);n.roll=c*(i==="cork"?1.35*f:i==="rodeo"?-1.06*f:Sf(Yr*r)*.37),i==="cork"&&(n.flip+=f*(.48+.44*Sf(2*Yr*o))),n.grab=n.grabbing?f:0,t.unfinished=Math.max((1-o)*Math.max(Math.abs(h),u),t.link?1-a:0),t.risk=!!t.link||nl(i)}function il(n){if(n.podium!=null)return n.podium;if(!n.salute||n.air||n.impact||n.grind||n.onRamp)return 0;let e=n.start-n.salute.at;return Te(.09,.28,e)*(1-Te(.61,.96,e))}function Am(n,e=!0){if(!e||!n.flying||!n.stunt||n.impact||n.perfect||!(n.grabbing||n.stunt.link||["double","front","flip","cork","rodeo","back2"].includes(n.stunt.style)))return 0;let i=Te(0,.14,n.airAge-n.stunt.start);if(n.stunt.from!==void 0)return i*Te(.09,1.73,n.vy)*(1-Te(2.68,5.8,n.vy));let s=Te(-4.1,-1.05,n.vy)*Te(3.34,3.94,n.air);return i*(1-Te(1.18,4.9,n.vy))*s}function Tm(n,e=!0){return n.discipline==="trial"||n.discipline==="style"?1:1-.54*Am(n,e)}function sl(n,e=!0){let t=ge(.57*n.lean+.43*ge(n.offsetV/9,-1,1),-1,1),i=Te(.04,4.4,n.air),s=n.flying?1:0,r=i*(n.grind?0:n.onRamp?.25:1),o=e?1:0,a=o*(n.focus||0),c=o*t*(1-.63*r)*(n.impact?.28:1),l=o*(n.orbit||0),u=o*(n.touchdown||0),h=o*Te(11,32,n.speed),f=o*(.088*c+.035*(n.grab||0)+.032*l);return{bank:c,focus:a,arc:l,jump:r,spring:u,rolling:f,yaw:.113*c+.58*l,pitch:o*(-.074*r-.117*a+.022*u),distance:o*(.32*h+.36*r-.89*a-.26*u),lens:o*(2.32*h+1.26*Math.abs(c)+1.85*r-7.4*a-1.24*u),lead:o*s*r*ge(n.vy/9,-1,1)}}function Em(n,e,t=!0){let i=Am(n,t),s=1-Math.exp(-e*(i>(n.focus||0)?15:10));n.focus=(n.focus||0)+(i-(n.focus||0))*s;let r=i*(n.stunt?.dir||1);n.orbit=(n.orbit||0)+(r-(n.orbit||0))*(1-Math.exp(-e*7.4));let o=n.landAge=(n.landAge??2)+e;n.touchdown=o>.42?0:Math.sin(o*16.4)*Math.exp(-o*7)*(n.landForce||0),t||(n.focus=n.orbit=n.touchdown=0)}function Af(n,e){if(e===Z0)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===ta||e===Zc){let t=n.getIndex();if(t===null){let o=[],a=n.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);n.setIndex(o),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,s=[];if(e===ta)for(let o=1;o<=i;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<i;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=n.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}var rl=class extends Ci{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Lf(t)}),this.register(function(t){return new Df(t)}),this.register(function(t){return new Hf(t)}),this.register(function(t){return new Gf(t)}),this.register(function(t){return new Wf(t)}),this.register(function(t){return new Nf(t)}),this.register(function(t){return new kf(t)}),this.register(function(t){return new Ff(t)}),this.register(function(t){return new Of(t)}),this.register(function(t){return new Pf(t)}),this.register(function(t){return new Bf(t)}),this.register(function(t){return new Uf(t)}),this.register(function(t){return new Vf(t)}),this.register(function(t){return new zf(t)}),this.register(function(t){return new Cf(t)}),this.register(function(t){return new Xf(t)}),this.register(function(t){return new qf(t)})}load(e,t,i,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=us.extractUrlBase(e);o=us.resolveURL(l,this.path)}else o=us.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new $o(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},i,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Lm){try{o[ot.KHR_BINARY_GLTF]=new Yf(e)}catch(h){s&&s(h);return}r=JSON.parse(o[ot.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new ed(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case ot.KHR_MATERIALS_UNLIT:o[h]=new If;break;case ot.KHR_DRACO_MESH_COMPRESSION:o[h]=new Zf(r,this.dracoLoader);break;case ot.KHR_TEXTURE_TRANSFORM:o[h]=new Kf;break;case ot.KHR_MESH_QUANTIZATION:o[h]=new Jf;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(i,s)}parseAsync(e,t){let i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}};function tS(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}var ot={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Cf=class{constructor(e){this.parser=e,this.name=ot.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,s=t.cache.get(i);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new Se(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],cn);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Pi(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Gc(u),l.distance=h;break;case"spot":l=new Hc(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Li(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return i._getNodeRef(t.cache,a,c)})}},If=class{constructor(){this.name=ot.KHR_MATERIALS_UNLIT}getMaterialType(){return St}extendParams(e,t,i){let s=[];e.color=new Se(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],cn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,_t))}return Promise.all(s)}},Pf=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Lf=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Ln}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(i.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new _e(a,a)}return Promise.all(r)}},Df=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_DISPERSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Ln}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Uf=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Ln}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Nf=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_SHEEN}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Ln}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Se(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],cn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(i.assignTexture(t,"sheenColorMap",o.sheenColorTexture,_t)),o.sheenRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},kf=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Ln}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(i.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Ff=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_VOLUME}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Ln}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(i.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Se().setRGB(a[0],a[1],a[2],cn),Promise.all(r)}},Of=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_IOR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Ln}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Bf=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_SPECULAR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Ln}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(i.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Se().setRGB(a[0],a[1],a[2],cn),o.specularColorTexture!==void 0&&r.push(i.assignTexture(t,"specularColorMap",o.specularColorTexture,_t)),Promise.all(r)}},zf=class{constructor(e){this.parser=e,this.name=ot.EXT_MATERIALS_BUMP}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Ln}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(i.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Vf=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Ln}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(i.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Hf=class{constructor(e){this.parser=e,this.name=ot.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Gf=class{constructor(e){this.parser=e,this.name=ot.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=i.textureLoader;if(a.uri){let l=i.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return i.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Wf=class{constructor(e){this.parser=e,this.name=ot.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=i.textureLoader;if(a.uri){let l=i.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return i.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Xf=class{constructor(e){this.name=ot.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,u=s.count,h=s.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(d),u,h,f,s.mode,s.filter),d})})}else return null}},qf=class{constructor(e){this.name=ot.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=t.meshes[i.mesh];for(let l of s.primitives)if(l.mode!==Wn.TRIANGLES&&l.mode!==Wn.TRIANGLE_STRIP&&l.mode!==Wn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=i.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],f=l[0].count,d=[];for(let g of h){let x=new Ze,m=new O,p=new Sn,b=new O(1,1,1),v=new gn(g.geometry,g.material,f);for(let _=0;_<f;_++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,_),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,_),c.SCALE&&b.fromBufferAttribute(c.SCALE,_),v.setMatrixAt(_,x.compose(m,p,b));for(let _ in c)if(_==="_COLOR_0"){let A=c[_];v.instanceColor=new Pn(A.array,A.itemSize,A.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&g.geometry.setAttribute(_,c[_]);ft.prototype.copy.call(v,g),this.parser.assignFinalMaterial(v),d.push(v)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},Lm="glTF",aa=12,Rm={JSON:1313821514,BIN:5130562},Yf=class{constructor(e){this.name=ot.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,aa),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Lm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-aa,r=new DataView(e,aa),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===Rm.JSON){let l=new Uint8Array(e,aa+o,a);this.content=i.decode(l)}else if(c===Rm.BIN){let l=aa+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Zf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ot.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let u in o){let h=$f[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=$f[u]||u.toLowerCase();if(o[u]!==void 0){let f=i.accessors[e.attributes[u]],d=Kr[f.componentType];l[h]=d.name,c[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){s.decodeDracoFile(u,function(d){for(let g in d.attributes){let x=d.attributes[g],m=c[g];m!==void 0&&(x.normalized=m)}h(d)},a,l,cn,f)})})}},Kf=class{constructor(){this.name=ot.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Jf=class{constructor(){this.name=ot.KHR_MESH_QUANTIZATION}},ol=class extends as{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=i[r+o];return t}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=s-t,h=(i-t)/u,f=h*h,d=f*h,g=e*l,x=g-l,m=-2*d+3*f,p=d-f,b=1-m,v=p-f+h;for(let _=0;_!==a;_++){let A=o[x+_+a],S=o[x+_+c]*u,T=o[g+_+a],E=o[g+_]*u;r[_]=b*A+v*S+m*T+p*E}return r}},nS=new Sn,jf=class extends ol{interpolate_(e,t,i,s){let r=super.interpolate_(e,t,i,s);return nS.fromArray(r).normalize().toArray(r),r}},Wn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Kr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Cm={9728:rn,9729:Vt,9984:of,9985:Do,9986:vr,9987:nn},Im={33071:Mi,33648:zo,10497:Qn},Tf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},$f={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ps={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},iS={CUBICSPLINE:void 0,LINEAR:Lr,STEP:Pr},Ef={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function sS(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new Hr({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Bn})),n.DefaultMaterial}function Hs(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function Li(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function rS(n,e,t){let i=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(i=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);let o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(i){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):n.attributes.position;o.push(f)}if(s){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):n.attributes.normal;a.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):n.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],f=l[2];return i&&(n.morphAttributes.position=u),s&&(n.morphAttributes.normal=h),r&&(n.morphAttributes.color=f),n.morphTargetsRelative=!0,n})}function oS(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function aS(n){let e,t=n.extensions&&n.extensions[ot.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Rf(t.attributes):e=n.indices+":"+Rf(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+Rf(n.targets[i]);return e}function Rf(n){let e="",t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function Qf(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function cS(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var lS=new Ze,ed=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new tS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=i&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&o<98?this.textureLoader=new Ii(this.options.manager):this.textureLoader=new Xc(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new $o(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:i,userData:{}};return Hs(r,a,s),Li(a,s),Promise.all(i._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let s=i.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,u]of o.children.entries())r(u,a.children[l])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){let i=e+":"+t,s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return i.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ot.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){i.load(us.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){let t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Tf[s.type],a=Kr[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new ct(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=Tf[s.type],l=Kr[s.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,f=s.byteOffset||0,d=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,x,m;if(d&&d!==h){let p=Math.floor(f/d),b="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,v=t.cache.get(b);v||(x=new l(a,p*d,s.count*d/u),v=new Fr(x,d/u),t.cache.add(b,v)),m=new Fs(v,c,f%d/u,g)}else a===null?x=new l(s.count*c):x=new l(a,f,s.count*c),m=new ct(x,c,g);if(s.sparse!==void 0){let p=Tf.SCALAR,b=Kr[s.sparse.indices.componentType],v=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,A=new b(o[1],v,s.sparse.count*p),S=new l(o[2],_,s.sparse.count*c);a!==null&&(m=new ct(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let T=0,E=A.length;T<E;T++){let y=A[T];if(m.setX(y,S[T*c]),c>=2&&m.setY(y,S[T*c+1]),c>=3&&m.setZ(y,S[T*c+2]),c>=4&&m.setW(y,S[T*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=i.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,i){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,i).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return u.magFilter=Cm[f.magFilter]||Vt,u.minFilter=Cm[f.minFilter]||nn,u.wrapS=Im[f.wrapS]||Qn,u.wrapT=Im[f.wrapT]||Qn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==rn&&u.minFilter!==Vt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=i.getDependency("bufferView",o.bufferView).then(function(h){l=!0;let f=new Blob([h],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(h){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(x){let m=new Yt(x);m.needsUpdate=!0,f(m)}),t.load(us.resolveURL(h,r.path),g,void 0,d)})}).then(function(h){return l===!0&&a.revokeObjectURL(c),Li(h,o),h.userData.mimeType=o.mimeType||cS(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,i,s){let r=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),r.extensions[ot.KHR_TEXTURE_TRANSFORM]){let a=i.extensions!==void 0?i.extensions[ot.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[ot.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,i=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+i.uuid,c=this.cache.get(a);c||(c=new Xo,an.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,c.sizeAttenuation=!1,this.cache.add(a,c)),i=c}else if(e.isLine){let a="LineBasicMaterial:"+i.uuid,c=this.cache.get(a);c||(c=new Wo,an.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,this.cache.add(a,c)),i=c}if(s||r||o){let a="ClonedMaterial:"+i.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=i.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(i))),i=c}e.material=i}getMaterialType(){return Hr}loadMaterial(e){let t=this,i=this.json,s=this.extensions,r=i.materials[e],o,a={},c=r.extensions||{},l=[];if(c[ot.KHR_MATERIALS_UNLIT]){let h=s[ot.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new Se(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],cn),a.opacity=f[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",h.baseColorTexture,_t)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=bt);let u=r.alphaMode||Ef.OPAQUE;if(u===Ef.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Ef.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==St&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new _e(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==St&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==St){let h=r.emissiveFactor;a.emissive=new Se().setRGB(h[0],h[1],h[2],cn)}return r.emissiveTexture!==void 0&&o!==St&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,_t)),Promise.all(l).then(function(){let h=new o(a);return r.name&&(h.name=r.name),Li(h,r),t.associations.set(h,{materials:e}),r.extensions&&Hs(s,h,r),h})}createUniqueName(e){let t=At.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,s=this.primitiveCache;function r(a){return i[ot.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Pm(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=aS(l),h=s[u];if(h)o.push(h.promise);else{let f;l.extensions&&l.extensions[ot.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=Pm(new st,l,t),s[u]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,i=this.json,s=this.extensions,r=i.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let u=o[c].material===void 0?sS(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let d=0,g=u.length;d<g;d++){let x=u[d],m=o[d],p,b=l[d];if(m.mode===Wn.TRIANGLES||m.mode===Wn.TRIANGLE_STRIP||m.mode===Wn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new _c(x,b):new rt(x,b),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Wn.TRIANGLE_STRIP?p.geometry=Af(p.geometry,Zc):m.mode===Wn.TRIANGLE_FAN&&(p.geometry=Af(p.geometry,ta));else if(m.mode===Wn.LINES)p=new Sc(x,b);else if(m.mode===Wn.LINE_STRIP)p=new Br(x,b);else if(m.mode===Wn.LINE_LOOP)p=new wc(x,b);else if(m.mode===Wn.POINTS)p=new zr(x,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&oS(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Li(p,r),m.extensions&&Hs(s,p,m),t.assignFinalMaterial(p),h.push(p)}for(let d=0,g=h.length;d<g;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&Hs(s,h[0],r),h[0];let f=new It;r.extensions&&Hs(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,g=h.length;d<g;d++)f.add(h[d]);return f})}loadCamera(e){let t,i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Ot(hs.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new ss(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),Li(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,u=o.length;l<u;l++){let h=o[l];if(h){a.push(h);let f=new Ze;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new vc(a,c)})}loadAnimation(e){let t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let h=0,f=s.channels.length;h<f;h++){let d=s.channels[h],g=s.samplers[d.sampler],x=d.target,m=x.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,b=s.parameters!==void 0?s.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",b)),l.push(g),u.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],g=h[2],x=h[3],m=h[4],p=[];for(let b=0,v=f.length;b<v;b++){let _=f[b],A=d[b],S=g[b],T=x[b],E=m[b];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();let y=i._createAnimationTracks(_,A,S,T,E);if(y)for(let M=0;M<y.length;M++)p.push(y[M])}return new Vc(r,void 0,p)})}createNodeMesh(e){let t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){let o=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,u=a.length;l<u;l++)o.push(i.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let u=l[0],h=l[1],f=l[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,lS)});for(let d=0,g=h.length;d<g;d++)u.add(h[d]);return u})}_loadNodeShallow(e){let t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new Go:l.length>1?u=new It:l.length===1?u=l[0]:u=new ft,u!==l[0])for(let h=0,f=l.length;h<f;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=o),Li(u,r),r.extensions&&Hs(i,u,r),r.matrix!==void 0){let h=new Ze;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);return s.associations.has(u)||s.associations.set(u,{}),s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],s=this,r=new It;i.name&&(r.name=s.createUniqueName(i.name)),Li(r,i),i.extensions&&Hs(t,r,i);let o=i.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,h=c.length;u<h;u++)r.add(c[u]);let l=u=>{let h=new Map;for(let[f,d]of s.associations)(f instanceof an||f instanceof Yt)&&h.set(f,d);return u.traverse(f=>{let d=s.associations.get(f);d!=null&&h.set(f,d)}),h};return s.associations=l(r),r})}_createAnimationTracks(e,t,i,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];ps[r.path]===ps.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(ps[r.path]){case ps.weights:l=Ti;break;case ps.rotation:l=Ei;break;case ps.position:case ps.scale:l=Ri;break;default:switch(i.itemSize){case 1:l=Ti;break;case 2:case 3:default:l=Ri;break}break}let u=s.interpolation!==void 0?iS[s.interpolation]:Lr,h=this._getArrayFromAccessor(i);for(let f=0,d=c.length;f<d;f++){let g=new l(c[f]+"."+ps[r.path],t.array,h,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=Qf(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let s=this instanceof Ei?jf:ol;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function uS(n,e,t){let i=e.attributes,s=new zn;if(i.POSITION!==void 0){let a=t.json.accessors[i.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new O(c[0],c[1],c[2]),new O(l[0],l[1],l[2])),a.normalized){let u=Qf(Kr[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new O,c=new O;for(let l=0,u=r.length;l<u;l++){let h=r[l];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let x=Qf(Kr[f.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}n.boundingBox=s;let o=new pn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=o}function Pm(n,e,t){let i=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){n.setAttribute(a,c)})}for(let o in i){let a=$f[o]||o.toLowerCase();a in n.attributes||s.push(r(i[o],a))}if(e.indices!==void 0&&!n.index){let o=t.getDependency("accessor",e.indices).then(function(a){n.setIndex(a)});s.push(o)}return at.workingColorSpace!==cn&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${at.workingColorSpace}" not supported.`),Li(n,e),uS(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?rS(n,e.targets,t):n})}var al="./assets/models/skier.glb",ms=O,Dm=new ms(0,-1,0),{sin:Zt,cos:Um,abs:gs,PI:hS,min:Gs,max:jr,sqrt:Nm}=Math,Jr=n=>jr(0,Gs(1,n)),fS=n=>jr(-1,Gs(1,n)),Om=n=>Gi.filter(e=>e.type===n).map(e=>e.id),cl=Om("outfit"),dS=Om("ski"),pS=["RescuePack","FlannelPack","RacerArmor","AlienPack","CosmicOrbit"],km={TwinBraids:28,SentryVisor:29,ApexFins:30,RescuePack:31},Fm={Frost:26,Onyx:27,Santa:3,Street:4,Flannel:5,Racer:6,Cosmic:7,Tux:8,Alien:9,Pirate:10,Panda:11};function mS(n){let e=/^(Thigh|Shin)/.test(n.name),t=n.geometry.getAttribute("color"),i=t.array,s=n.geometry.attributes.position,r=cl.map(()=>i.slice()),o=new Se;for(let c=0;c<i.length;c+=t.itemSize){let m=function(p,b,v=1){o.setHex(b).multiplyScalar(v).toArray(r[p],c)},l=c/t.itemSize,u=t.getX(l),h=t.getY(l),f=t.getZ(l),d=s.getX(l),g=s.getY(l),x=s.getZ(l);if(e){let p=Math.max(.04,Math.min(f*32,1.3));m(3,g<-.36&&n.name.startsWith("Shin")?1315869:11013665,p),m(4,5469338,p*(.91+Zt(d*174+g*391+x*36)*.083)),m(5,2438219,p),m(6,gs(d)>.099&&gs(x)<.031?11794959:1646897,p),m(7,3286101,p),m(8,gs(d)>.083&&gs(x)<.02?4409696:1514795,p),m(9,gs(d)>.085&&gs(x)<.04?2744798:4469632,p),m(10,n.name.startsWith("Shin")?4795428:2366776,p),m(11,n.name.startsWith("Shin")?3744295:6631721,p)}else if(u>h*2.7&&u>f*3&&u>.095){let p=h>u*.11||h<u*.044;m(1,p?1623277:15332095,u),m(2,p?16759608:2041391,u),m(3,p?16656438:14748714,u),m(4,p?8291986:12502736,u*(.91+.11*Zt((d+g+x)*1178)));let b=Math.cos((d+x)*45)>.05,v=Math.cos(g*49)>.05;m(5,b&&v?1972004:b||v?7344678:15874349,u),m(6,p||g<.16&&n.name==="Core"?2108474:12647435,u);let _=Zt(g*10+d*14+Zt(x*17));m(7,p?5828847:_<-.58?2630238:_>.66?11747535:6694845,u),m(8,p?2896707:1514538,u),m(9,p?710872:6772162,u),m(10,p?15969838:11803703,u),m(11,n.name.startsWith("Elbow")?5583411:14243609,u)}}let a=[];if(!e)for(let c=0;c<t.count;c++){let l=t.getX(c),u=t.getY(c),h=t.getZ(c);l>u*2.7&&l>h*3&&l>.095&&a.push(c,l)}return(c,l)=>{let u=cl.indexOf(c);if(i.set(r[Math.max(0,u)]),l.dye&&a.length){let h=new Se(mo("dye",l.dye));for(let f=0;f<a.length;f+=2){let d=a[f],g=a[f+1]*(.86+.36*t.getX(d));t.setXYZ(d,h.r*g,h.g*g,h.b*g)}}t.needsUpdate=!0}}async function ll(n){let e=new rl,i=(n?await e.parseAsync(n,""):al.startsWith("data:")?await e.parseAsync(Uint8Array.from(atob(al.slice(al.indexOf(",")+1)),B=>B.charCodeAt(0)).buffer,""):await e.loadAsync(al)).scene;i.name="Summit";let s={},r=[],o=[],a=[];i.traverse(B=>{if(!B.isMesh)return;if(s[B.name]=B,B.castShadow=!0,B.receiveShadow=!1,B.material.side=Bn,km[B.name]){B.userData.slot=km[B.name],B.visible=!1;return}let W=Object.keys(Fm).find(Y=>B.name.startsWith(Y));W?(B.userData.slot=Fm[W],o.push(B)):B.name.startsWith("Deck")?(B.userData.slot=12+Number(B.name.slice(4,6)),a.push(B)):(/^(Core|Arm|Elbow|Thigh|Shin)/.test(B.name)&&r.push(mS(B)),["Core","Crown","Lens"].includes(B.name)&&(B.material=B.material.clone(),B.userData.slot=B.name==="Core"?24:25))});let c=[];for(let B of["Crown","Lens","GloveL","GloveR","TuxJacket","PirateCoat","PandaCoat","AlienSuit","SantaCoat"]){let W=s[B],Y=W.geometry,le=Y.attributes.color,xe=Y.attributes.position,G=B==="Crown"?"helmet":B==="Lens"?"lens":B.startsWith("Glove")?"glove":"dye",se=le.array.slice();c.push(de=>{if(le.array.set(se),de[G]){let z=new Se(mo(G,de[G]));for(let K=0;K<le.count;K++){let Q=le.getX(K),ne=le.getY(K),ie=le.getZ(K),I=xe.getY(K),q=0,N=0;if(G==="helmet"&&I>-.031&&ie>.012&&Q<.18&&(q=Math.min(1.1,ie*20)),G==="lens"&&Q>.13&&Q>ie*2&&(q=.27+Q*.73,N=ne**1.3*.82),G==="glove"&&Q<.08&&(q=.24+Math.min(.84,22*ie)),G==="dye"&&I>.02&&I<.51&&Math.abs(xe.getX(K))>.016&&(Q>ne*1.55&&Q>ie*1.6||ie>Q*1.2&&ie>ne*1.3)&&(q=.43+.49*Math.max(Q,ie)),q&&de[G]>=4&&G==="helmet"){let ue=Math.abs(xe.getX(K)+.31*xe.getZ(K));ue>.025&&ue<.052&&(q*=.065)}q&&de[G]>=4&&G==="glove"&&I>.02&&(q*=.065),q&&le.setXYZ(K,z.r*q+N,z.g*q+N,z.b*q+N)}}le.needsUpdate=!0})}for(let[B,W]of[["AlienPack",7],["RacerArmor",8],["CosmicOrbit",9]]){let Y=s[B].geometry.attributes.color,le=Y.array.slice(),xe=new Se(mo("pack",W));c.push(G=>{if(Y.array.set(le),G.pack===W)for(let se=0;se<Y.count;se++){let de=Y.getX(se),z=Y.getY(se),K=Y.getZ(se),Q=jr(de,z,K);if(Q>.04&&Gs(de,z,K)<Q*.65){let ne=.32+.78*Q;Y.setXYZ(se,ne*xe.r,ne*xe.g,ne*xe.b)}}Y.needsUpdate=!0})}let l,u,h,f={},d=!1;function g(B="bara",W="glacier",Y={}){let le=JSON.stringify(Y);if(h!==le&&(l=void 0),h=le,f=Y,d=f.athlete===1,B===l&&W===u)return;l=B,u=W;for(let G of r)G(B,f);for(let G of c)G(f);for(let G of o)G.visible=cl[G.userData.slot>=26?G.userData.slot-25:G.userData.slot]===B;let xe=["panda","alien"].includes(B)&&!f.helmet&&!f.lens;for(let G of o)G.parent===s.Crown&&(f.helmet||f.lens&&/Mask/.test(G.name))&&(G.visible=!1);if(f.pack)for(let[G,se]of pS.entries())s[se].visible=[0,1,2,3,4,5,6,5,4,6][f.pack]===G+2;s.TwinBraids.visible=d&&!xe,s.SentryVisor.visible=f.helmet===2||f.helmet===5,s.ApexFins.visible=f.helmet===3||f.helmet===6;for(let G of["Core","ArmL","ArmR","ElbowL","ElbowR","ShinL","ShinR","ThighL","ThighR"]){let se=s[G];se.scale.x=d?G==="Core"?.883:.92:1,se.scale.z=d?.934:1}s.Core.scale.y=d?.937:1;for(let G of a)G.visible=dS[G.userData.slot-12]===W;s.Core.material.visible=cl.indexOf(B)<8,s.Crown.material.visible=s.Lens.material.visible=!xe}let x=!1;function m(B="full"){x=B==="boards";for(let W of i.children){let Y=W.name.startsWith("Ski");W.visible=B==="full"||B==="boards"===Y}s.BootL.visible=s.BootR.visible=B!=="boards"}g();let p=s.Core,b=s.Crown,v=s.Lens,_=["L","R"].map((B,W)=>({sign:W*2-1,ski:s["Ski"+B],thigh:s["Thigh"+B],shin:s["Shin"+B],arm:s["Arm"+B],elbow:s["Elbow"+B],glove:s["Glove"+B],pole:s["Pole"+B]})),A=new ms,S=new ms,T=new ms,E=new ms,y=new ms,M=new ms;function w(B,W,Y,le){B.position.copy(W),A.subVectors(Y,W),B.scale.y=A.length()/le,B.quaternion.setFromUnitVectors(Dm,A.normalize())}function L(B,W,Y,le,xe,G,se){y.subVectors(W,B);let de=y.length();y.divideScalar(de),M.set(Y,le,xe),M.addScaledVector(y,-y.dot(M)).normalize();let z=(G*G-se*se+de*de)/(2*de);return E.copy(B).addScaledVector(y,z).addScaledVector(M,Nm(jr(.001,G*G-z*z)))}function P(B,W,Y,le){return B.set(W,Y,le).applyQuaternion(p.quaternion).add(p.position)}let k=0,V=0;function R(B={},W=0,Y=1/60){let le=B.glance||0,xe=B.push||0,G=!!B.showcase,se=B.grind?Jr(gs(B.grindAngle??1.52)/1.48):0,de=G?0:fS(B.lean||0),z=gs(de),K=G?0:Jr(B.bend||0),Q=G?0:Jr((B.speed||0)/18),ne=G||B.onRamp||B.grind?0:jr(0,B.air||0),ie=Jr(ne*.93),I=B.impact,q=I?.curl||0,N=I?.brace||0,ue=I?.flail||0,ce=G||I?0:Jr(B.hurt||0),pe=G?0:Zt(hS*Jr(B.trick||0));ne===0&&V>.001&&Q>.1&&(k=Gs(1,k+.85)),G&&(k=0),V=ne,k*=Math.exp(-Y*8);let fe=(.004+.006*Q)*Zt(W*(2.58+Q*4.3)),we=B.grab||0,be=il(B),U=Gs(1,K+q*.83+N*.86+we*.19+.18*se+.32*k+.31*ce),C=(G?.995:.953)-(d?.046:0)-.258*U-.075*z-.046*Q-.09*ie+fe,$=Zt(W*1.93)*.011*(1-Q);p.position.set(.282*de+$+.059*ce*Zt(W*31),C,(G?.049:.089)+.14*U+.044*Q+.027*z),p.rotation.set((G?-.056:-.209)+.27*se-.684*U-.158*Q-.059*z-.16*ie+fe,(B.grindAngle||0)*.36+.226*de+.26*pe+(G?.074:0),-.221*de-1.26*$+.17*ce*Zt(27*W),"ZXY"),I&&(p.position.y-=.1*q+.105*N,p.position.x+=I.side*(.143*ue-.121*N),p.rotation.y+=I.side*(.49*ue+.31*N),p.rotation.z+=I.side*(.44*ue-.21*N),p.rotation.x+=.18*q-.21*N),p.rotation.x+=.3*be,p.rotation.y-=.21*be,le&&(p.rotation.y-=.69*le,p.rotation.x+=.14*le),P(b.position,.004*de,d?.655:.695,-.026-.035*U),b.rotation.set(.008-.16*U-.094*ie+.013*Um(W*2.6),(B.grindAngle||0)*.72-.276*de-.246*pe+.075*Zt(W*1.35)*(1-Q),-.13*de-.035*Zt(W*2.1)-.12*ce,"ZXY"),le&&(b.rotation.y-=1.93*le,b.rotation.x+=.23*le),s.TwinBraids.rotation.x=.12*de-.21*Q+.048*Zt(W*6),s.TwinBraids.rotation.z=.21*de+.06*Zt(W*5.1),v.position.copy(b.position),v.quaternion.copy(b.quaternion);for(let{sign:X,ski:te,thigh:ae,shin:Pe,arm:Me,elbow:De,glove:Ke,pole:ye}of _){let Ne=de*X;if(te.position.set(X*((G?.188:.215)+.042*z-.019*U+.058*ie-.117*pe),.015*z+ie*(.043+.04*X)+pe*(X>0?.092:.24),G?-.047*X:-.159*Ne+ie*X*.091),te.rotation.set(.144*ie+X*.061*ie+X*.186*pe,(G?-.073:-.017)*X-.02*Ne-.134*X*ie+.52*X*pe,-.296*de+X*.069*pe,"YXZ"),I){let Re=X*I.side;te.position.x+=X*(.09*ue-.054*q+.071*N),te.position.z+=Re*(.197*ue+.16*q-.23*N),te.position.y+=q*(.12+.092*Re)+Math.max(0,Re)*.152*ue,te.rotation.y+=X*(.29*ue-.116*q+.13*N),te.rotation.x+=q*(.11+.11*Re)-(I.tree?.04:.26)*ue,te.rotation.z+=X*q*.3}if(X===1&&we&&(te.position.x+=.211*we,te.position.y+=.237*we,te.position.z-=.109*we,te.rotation.x+=.508*we,te.rotation.y-=.534*we,te.rotation.z+=.24*we),x&&(te.position.x=X*.24,te.rotation.y=0),P(S,X*.104,.003,.009),T.set(0,.161,0).applyQuaternion(te.quaternion).add(te.position),L(S,T,.055*X+.543*de,-.116,-1,.438,.414),w(ae,S,E,.436),w(Pe,E,T,.414),P(S,X*(d?.195:.219),d?.412:.439,.011),G?T.set(p.position.x+X*.374,C-.074+X*.026+fe,-.112-.071*X+.012*Zt(W*1.5+X)):T.set(p.position.x+X*(.441+.108*z+.231*ie-.153*U)+.064*de,C+.025+.097*Q-.136*Ne+.334*ie+.099*X*pe+.028*Um(W*4+X),-.19-.152*Q-.186*U-.078*Ne+.043*Zt(W*2.5+X)*Q),we&&(X===1?T.lerp(A.set(.074,.039,-.313).applyQuaternion(te.quaternion).add(te.position),we):(T.x-=we*.094,T.y+=we*.162)),be){let Re=B.celebrate??f.cheer;Re===1?X===1&&T.lerp(A.set(S.x+.19,S.y+.38+.16*Zt(15*W),S.z-.22),be):Re===2?T.lerp(A.set(S.x+X*.608,S.y+.085*Zt(W*5+X),S.z-.11),be):Re===3?X===1?T.lerp(A.set(b.position.x+.134,b.position.y+.032,b.position.z-.112),be):T.lerp(A.set(S.x-.43,S.y-.14,S.z-.19),be):T.lerp(A.set(S.x+X*(X===1?.29:.48),S.y+(X===1?.52:.26),S.z-.26),be)}if((le||xe)&&(T.z+=.36*le*X+.58*xe,T.y+=.09*le*X-.13*xe,T.x+=.06*le),se&&T.lerp(A.set(S.x+X*.48,S.y-.08+.085*Zt(W*4+X),S.z+.19*X*(B.grindAngle||0)),se),I){let Re=X*I.side;T.x+=X*.18*ue,T.y+=ue*(.23-.265*Re),T.z+=ue*Re*.32,T.lerp(A.set(p.position.x+.205*X,C+.18-.09*Re,-.342),q),T.lerp(A.set(p.position.x+.316*X,.079+.11*(1-Re),-.51),N),A.subVectors(T,S),A.length()>.649&&T.copy(S).addScaledVector(A.normalize(),.649)}L(S,T,X*.544,-.28,1,.323,.317),w(Me,S,E,.32),w(De,E,T,.317),Ke.position.copy(T),Ke.rotation.set(G?-.31:-.471-.162*Q,.16*X,-.195*X);let Ge=Gs(1.137,T.y-.016)*(1-.284*ie-.27*se),Ye=X*(.157+ie*.179)-.141*de;y.set(Ye,-Ge,Nm(jr(.085,1.204**2-Ge*Ge-Ye*Ye))),I&&y.lerp(A.set(X*.27,.062,.99),Math.min(1,q+N)),ye.position.copy(T),ye.quaternion.setFromUnitVectors(Dm,y.normalize())}}R({},0);let H=new ms;function F(B){H.set(0,1,0).applyQuaternion(B).normalize();let W=100,Y=(le,xe)=>{W=Gs(W,le.dot(H)-xe)};Y(p.position,.145),Y(b.position,.144);for(let{ski:le,arm:xe,elbow:G,glove:se,shin:de}of _){Y(xe.position,.092),Y(G.position,.078),Y(se.position,.06),Y(de.position,.078);for(let z of[-.74,0,.7])Y(A.set(0,.023,z).applyQuaternion(le.quaternion).add(le.position),.024)}return-W}return{root:i,update:R,setGear:g,display:m,support:F}}async function Bm(){let n=await ll(),e=new Map,t=new Ze,i=new Je,s=new Ze,r=new O(-.47,.57,.78).normalize(),o=new O,a=new Se,c="";return(l,u,h=0)=>{let f=l.look||{},d=l.outfit+"|"+l.ski+JSON.stringify(f);c!==d&&(e.clear(),c=d,n.setGear(l.outfit,l.ski,f));let g=u*10+h+(l.focus?100:0);if(e.has(g))return e.get(g);let x=document.createElement("canvas"),m=u<4?368:216;x.width=x.height=m;let p=x.getContext("2d"),b=p.createImageData(m,m),v=b.data,_=new Float32Array(m*m);_.fill(1/0);let A=u<4?{showcase:!0}:{speed:23,bend:.31,grind:u===5,grindAngle:u===5?1.5:0};h&&(A.podium=h/3,A.grind=!1,A.grindAngle=0),n.display(l.focus&&u<4?"full":"body"),n.update(A,h*.12,.5),n.root.updateMatrixWorld(!0);let S=u<4?1.24:1.23,T=u<4?.934:.748,E=new ss(-S,S,S,-S,.1,15),y=u===2?.25:u===3?Math.PI-.27:Math.PI,M=u<4?.124:.343;return E.position.set(5*Math.sin(y)*Math.cos(M),T+5*Math.sin(M),-5*Math.cos(y)*Math.cos(M)),E.lookAt(0,T,0),E.updateMatrixWorld(),s.multiplyMatrices(E.projectionMatrix,E.matrixWorldInverse),n.root.traverseVisible(w=>{if(!w.isMesh||!w.material.visible)return;t.multiplyMatrices(s,w.matrixWorld),i.getNormalMatrix(new Ze().multiplyMatrices(E.matrixWorldInverse,w.matrixWorld));let{position:L,color:P,normal:k}=w.geometry.attributes,V=w.geometry.index?.array,R=new Float32Array(L.count*6);for(let F=0;F<L.count;F++){o.fromBufferAttribute(L,F).applyMatrix4(t);let B=F*6;R[B]=(1+o.x)*m*.5,R[B+1]=(1-o.y)*m*.5,R[B+2]=o.z;let W=.57+.88*Math.max(0,o.fromBufferAttribute(k,F).applyMatrix3(i).normalize().dot(r));a.fromBufferAttribute(P,F).multiplyScalar(W).convertLinearToSRGB(),R[B+3]=a.r*255,R[B+4]=a.g*255,R[B+5]=a.b*255}let H=V?.length||L.count;for(let F=0;F<H;F+=3){let B=6*(V?V[F]:F),W=6*(V?V[F+1]:F+1),Y=6*(V?V[F+2]:F+2),le=R[B],xe=R[B+1],G=R[W],se=R[W+1],de=R[Y],z=R[Y+1],K=(se-z)*(le-de)+(de-G)*(xe-z);if(Math.abs(K)<1e-4)continue;let Q=Math.max(0,Math.ceil(Math.min(le,G,de))),ne=Math.min(m-1,Math.max(le,G,de)),ie=Math.max(0,Math.ceil(Math.min(xe,se,z))),I=Math.min(m-1,Math.max(xe,se,z));for(let q=ie;q<=I;q++)for(let N=Q;N<=ne;N++){let ue=((se-z)*(N-de)+(de-G)*(q-z))/K,ce=((z-xe)*(N-de)+(le-de)*(q-z))/K,pe=1-ue-ce;if(ue<0||ce<0||pe<0)continue;let fe=q*m+N,we=ue*R[B+2]+ce*R[W+2]+pe*R[Y+2];if(!(we>=_[fe])){_[fe]=we;for(let be=0;be<3;be++)v[fe*4+be]=ue*R[B+be+3]+ce*R[W+be+3]+pe*R[Y+be+3];v[fe*4+3]=255}}}}),p.putImageData(b,0,0),e.set(g,x),x}}function zm(n,e,t,i,s,r,o,a,c){let l=ds(n);if(!l)return;let u=l.d,h=n.d-u,f=l.side;e.globalAlpha=fi(-h-34);let d=(g,x,m,p,b)=>a(b,s(g,m),s(x,m),s(x,p),s(g,p));if(l.kind==="cliff"){h<0&&d(-11,6.2,Math.max(n.d-3,u-14),u,"#199ef270"),h<9&&d(-11,6.2,Math.max(u,n.d-3),u+6.7,"#093054");for(let g=-10;g<=6&&h<7;g++){let[x,m,p]=s(g,u+6.7);a("#7bccfe",[x,m],[x+p,m],[x+p*.3,m+p*.89])}}if(l.kind==="tree"&&h<2){let g=1.54*Te(-36,-5,h),[x,m,p]=s(f*8.65,u),b=s(f*(8.65-10*Math.sin(g)),u,10*Math.cos(g));r(x,m,...b.slice(0,2),"#604239",.4*p);for(let v=0;v<12;v++){let _=.21+v*.066,A=s(f*(8.65-10*Math.sin(g)*_),u,10*Math.cos(g)*_);o(A[0],A[1],p*(1.35-_),p*(1.41-_),"#16404a"),o(A[0],A[1]-p*.36,p*(1.32-_),p*(1.03-_),"#f2fbff")}}if(l.kind==="slide"&&h>-42&&h<8)for(let g=0;g<36;g++){let x=(n.start*.71+Ee(g))%1,[m,p,b]=s(f*(oa(l,n.d)+11*(1-x)),Math.max(n.d-1,u+Ee(g+14)*11-5),.45+(1-x)*3),v=b*(1.82+Ee(g+77)*3.41);e.drawImage(c,m-v,p-v,2*v,2*v)}if(l.kind==="pass"){for(let g=34;g>=-12;g-=3)if(!(u+g<n.d-1)){for(let x=0;x<22;x++){let m=S=>s(Math.cos(S*Math.PI/22)*9.48,u+g,Math.sin(S*Math.PI/22)*10),[p,b,v]=m(x),[_,A]=m(x+1);r(p,b,_,A,g%2?"#669ec1":"#a8d6f0",v*1.55)}for(let x of[-8.3,8.3]){let[m,p,b]=s(x,u+g,2.35);o(m,p,.15*b,.45*b,x*f>0?"#50ffdd":"#ffb23e")}}}if(l.kind==="lake"&&h<40){d(-12,12,Math.max(n.d-3,u-32),u+39,"#079aba95");for(let g=-32;g<36;g+=3)if(!(g+u<n.d-3))for(let x=-10;x<10;x+=2){let[m,p,b]=s(x,u+g+Ee(g+x)),[v,_]=s(x+2,u+g+Ee(g+x+2));r(m,p,v,_,"#c6ffff",b*.07),r(m,p,v,_,"#073f63",b*(g<h+6?.05:.01)),r(m,p,...s(x+(Ee(x+g)-.5)*1.75,u+g+3).slice(0,2),"#ccffff",b*.06)}}l.kind==="bridge"&&h>-23&&h<23&&d(-9,9,n.d-4,n.d-1.65,"#243554")}function Vm(n,e,t,i,s,r,o){let a=n.start,c=1-n.gap/54,l=e.createLinearGradient(0,0,0,i);l.addColorStop(0,"#64a6d7"),l.addColorStop(.52,"#d4ecff"),l.addColorStop(1,"#f4fdff"),e.fillStyle=l,e.fillRect(0,0,t,i);for(let u=0;u<35;u++){let h=Ee(u),f=i*(.17+h*.17+c*.14),d=Ee(42*u)*t+.03*t*Math.sin(u+a*3),g=i*(.24+h*.13+.24*c+.056*Math.cos(u+a*3));e.drawImage(o,d-f,g-f,2*f,2*f)}for(let u=0;u<26;u++){let h=(Ee(u)+a*.7)%1;s(Ee(u*3)*t,i*(.39+c*.22+.11*h),h*.043*i,h*.027*i,"#87aeca")}for(let u=0;u<8;u++){let h=(Ee(u)+a*.86)%1,f=u%2?1:-1,d=t*(.5+f*(.55-h*.29)),g=i*(.85-.32*h),x=.22*i,m=f*x*h;if(n.zone===4){r(d,g,d-f*x*1.11,g+x*.37*h,"#73412a",.034*i);continue}if(n.zone!==3){r(d,g,d+m,g-(1-h)*x,"#713c24",x*.061);for(let p=.18;p<=1;p+=.16)s(d+p*m,g-(1-h)*p*x,.22*x*(1.2-p),.18*x*(1.24-p),"#335666")}}}var{sin:$r,cos:Ew,abs:gS,PI:xS}=Math;function Ct(n,e,t){let i=ge((t-n)/(e-n));return i*i*(3-2*i)}function Qr(n){let e=((n.start||0)+(n.lightOffset||0))%84,t=n.manualLight?0:Ct(3910,4e3,n.d),i=Math.max(t,Ct(31,46,e)*(1-Ct(65,82,e))),s=Ct(12,28,e)*(1-Ct(32,44,e))*(1-t),r=(1-Ct(1,12,e)+Ct(66,78,e))*(1-i);return{night:i,evening:s,dawn:r,time:e}}function Gm(n){return{origin:n,nextBirds:n+29,nextDeer:n+63,birds:null,deer:null,round:0}}var ul=n=>Ft(n)!==3&&!Nt(n);function Wm(n,e){let t=n.outdoors;if(t){if(t.birds&&n.start-t.birds.at>3.1&&(t.birds=null),t.deer&&n.start-t.deer.at>2.75&&(t.deer=null),t.nextBirds-n.d<27){let i=t.nextBirds;ul(i)&&ul(n.d)&&i-n.d>10&&(t.birds={d:i,at:n.start,side:Ee(i+4)<.5?1:-1},e("flock")),t.nextBirds+=158+Math.floor(130*Ee(i))}if(t.nextDeer-n.d<33){let i=t.nextDeer,s=r=>ul(r)&&!n.sections?.some(o=>Math.abs(o.d-r)<39)&&!n.forks.some(o=>r>=o.d-2&&r<=o.d+80)&&!n.items.some(o=>!o.gone&&o.type!=="coin"&&o.d<r+(o.type==="ramp"?8:2.3)&&o.d>r-(o.type==="rail"?23:2.3));for(;i<t.nextDeer+24&&!s(i);)i++;if(i<t.nextDeer+24&&ul(n.d)&&i-n.d>27){if(i-n.d>34){t.nextDeer=i;return}t.deer={d:i,at:n.start,side:t.round++%2===0?-1:1}}t.nextDeer=i+191+Math.floor(122*Ee(i+8))}}}function hl(n){let e=n.outdoors?.deer;if(!e)return null;let t=n.start-e.at,i=Math.max(t*14.2,Math.max(0,32-(e.d-n.d))*.91),s=e.side*(12.7-i);if(gS(s)>18)return null;let r=e.d+.7*$r(i*.19),o=Be(r)+s,a=i*xS/3.65,c=Math.max(0,$r(a))**1.45;return{x:o,y:Oe(o,-r),u:s,d:r,beat:a,hop:c,dir:-e.side}}function fl(n,e){let t=n.outdoors?.birds;if(t)for(let i=0;i<6;i++){let s=Math.max(0,n.start-t.at-i*.074),r=t.d+i*.91+6.4*s,o=Be(t.d)+t.side*(4.46+.62*i-s*(5.5+i*.48))+$r(4*i+.8*s),a=Oe(o,-t.d-i*.91)+i%3*.26+.31+3.25*s+.35*$r(i+2.7*s);e(i,o,a,r,.67*$r(i+21*s)+.17*$r(i+41*s))}}var Hm=165;function dl(n,e){let t=n.outdoors?.origin??0,i=Math.floor((n.d-t-48)/Hm);for(let s=Math.max(0,i);s<=i+1;s++){let r=t+48+s*Hm;r-n.d>164||r<n.d-24||Ft(r-15)===3||Ft(r+15)===3||Nt(r)||n.sections?.some(o=>Math.abs(o.d-r)<52)||e(r,s%2?-1:1,s)}}var yS="./assets/images/recovery.webp",_S="./assets/images/routes.webp",Xm="./assets/textures/snow-bowl.webp",vS="./assets/textures/pines.webp";async function qm(n,e,t){let i=n.getContext("2d",{alpha:!0}),[s,r,o,a,c]=await Promise.all([e,Xm,vS,_S,yS].map(async y=>{let M=new Image;return M.src=y,await M.decode(),M})),l=y=>Gi.findIndex(M=>M.id===y)%12,u=matchMedia("(prefers-reduced-motion: reduce)"),h,f,d,g=[];function x(){h=n.clientWidth||innerWidth,f=n.clientHeight||innerHeight;let y=Math.min(devicePixelRatio,1.6,Math.sqrt(12e5/(h*f)));(n.width!==Math.round(h*y)||n.height!==Math.round(f*y))&&(n.width=Math.round(h*y),n.height=Math.round(f*y),i.setTransform(y,0,0,y,0,0))}function m(y){d={...y},g=[],x()}let p=(y,M,w,L,P)=>i.drawImage(s,256*y,256*M,256,256,w-P/2,L-P/2,P,P),b=await Bm().catch(()=>null);function v(y,M,w,L,P,k=0){b?i.drawImage(b(y,M,k),w-P/2,L-P/2,P,P):p(l(y.outfit),M,w,L,P)}function _(y,M,w,L){let P=document.getElementById("ridge");P.src||(P.src=Xm),x(),i.clearRect(0,0,h,f);let k=Math.min(h,f);if(w)i.save(),i.translate(h*.5,f*.5),i.rotate(M-.98),p(l(y.ski),1,0,0,k*1.03),i.restore();else{let V=y.focus==="lens"||y.focus==="helmet",R=k*(V?2.1:y.focus==="pack"?1.42:1.09);if(y.focus==="trail")for(let H=0;H<15;H++)for(let F of[-1,1])A(h*.5+F*k*.09+k*.06*Math.sin(H*.27),f*.89+H*k*.009,h*.5+F*k*.09+k*.06*Math.sin((H+1)*.27),f*.89+(H+1)*k*.009,ws(y.look.trail,L+H*.31,F)||"#ade8ff",k*.032);v(y,Math.cos(M)>0?2:3,h*.5,f*(V?1.03:.5),R,y.focus==="cheer"?Math.round(1.5-1.5*Math.cos(L*3)):0)}}function A(y,M,w,L,P,k){i.lineCap="round",i.lineWidth=k,i.strokeStyle=P,i.beginPath(),i.moveTo(y,M),i.lineTo(w,L),i.stroke()}function S(y,M,w,L,P){i.fillStyle=P,i.beginPath(),i.ellipse(y,M,w,L,0,0,Math.PI*2),i.fill()}function T(y){let M=y.sceneTime,w=Te(.24,2.14,M),L=Te(.57,3.52,M),P=h*(.5+.08*y.lean),k=f*(1.24-.47*w),V=Math.min(f*(1.13-.51*w),h*(2.13-1.05*w)),R=Math.min(r.width,r.height*h/f);i.drawImage(r,(r.width-R)/2,0,R,r.height,0,0,h,f);let H=i.createLinearGradient(0,.17*f,0,f);H.addColorStop(0,"#e5f5ff00"),H.addColorStop(.35,"#e0edf9"),H.addColorStop(1,"#fff"),i.fillStyle=H,i.fillRect(0,.17*f,h,f);for(let B=0;B<10;B++){let W=(B/10+(19.6+y.d)*.046)%1,Y=f*(.075+W*W*.55);for(let le of[-1,1]){let xe=h*.5+le*(.15+.35*W)*h;i.drawImage(o,B%3*400,0,400,600,xe-Y*.333,f*(.34+W*W*.46)-Y,Y*.666,Y)}}let F=f*(.31+.275*L);for(let B=0;B<3;B++)for(let W=-2;W<=14;W++){let Y=M*(1.5+Ee(W+10*B))+W*1.94,le=(.19+L*.22)*f*(.81+Ee(W+16*B)*.57)*(1-B*.2),xe=W*h/12+Math.sin(Y)*h*.044,G=F+f*(.06*B+.067*Math.cos(Y)-.14);i.globalAlpha=Te(.56,1.48,M)*.93,i.drawImage(t,xe-le,G-le,le*2,le*2)}i.globalAlpha=Te(.84,1.91,M);for(let B=0;B<80;B++){let W=(Ee(B)+M*.62)%1,Y=h*Ee(27+B)+(Ee(B)-.5)*h*.28*W,le=F+f*(.17*W-.14*Math.sin(W*Math.PI)),xe=f*(.002+.012*Ee(B+4))*Math.sin(W*Math.PI);S(Y,le,xe*1.2,xe,"#93aecb"),S(Y-.23*xe,le-.31*xe,.86*xe,.58*xe,"#f2f9ff")}i.globalAlpha=1,S(P,k,.26*V,.036*V,"#355b883d"),i.save(),i.translate(P,k-.012*V),i.scale(1,.29),i.rotate(-.37),p(l(d.ski),1,0,0,V*1.03),i.restore(),i.save(),i.translate(P,k-.38*V),i.rotate(-y.lean*.21),v(d,2,0,0,V),i.restore()}function E(y){let M=y.sceneTime;if(M!=null&&M<4.04){x(),T(y),i.fillStyle="rgba(237,248,255,"+Te(3.74,4.04,M)+")",i.fillRect(0,0,h,f);return}x();let w=y.zone||0,L=y.impact,P=Qr(y);i.save();let k=M==null&&(y.cinematic??!u.matches),V=sl(y,k);if(k){let z=-V.rolling*.54,K=1+Math.abs(z)*Math.max(f/h,h/f)*1.6+.17*V.focus+.043*V.jump;i.translate(h*.5,f*.58),i.rotate(z),i.scale(K,K),i.translate(-h*.5,-f*.58)}L&&k&&!u.matches&&i.translate(L.shake*Math.sin(y.start*56)*h*.009,L.shake*Math.cos(y.start*71)*f*.008),w?i.drawImage(a,w%2*480,Math.floor(w/2)*294,480,94,0,0,h,f*.38):i.drawImage(r,0,0,h,f*.49);let R=i.createLinearGradient(0,.16*f,0,f);R.addColorStop(0,"#cce2f600"),R.addColorStop(.17,w===3?"#5297c4":w===5?"#5486ac":"#d5e8f9"),R.addColorStop(1,w===3?"#a5e6fa":w===5?"#8cbfda":"#ffffff"),i.fillStyle=R,i.fillRect(0,0,h,f);let H=f*(.75+.046*V.jump+.012*V.spring),F=Math.min(f*.099,h*.125),B=h*(.5-.045*V.bank);function W(z,K,Q=0){let ne=K-y.d,ie=9.5/(9.5+ne),I=F*ie;return[B+(z-y.u+(Be(K)-Be(y.d))*.54+V.arc*Math.min(3,ne*.22))*I,H+.525*f*(ie-1)-I*Q,I]}function Y(z,...K){i.fillStyle=z,i.beginPath();for(let[Q,ne]of K)i.lineTo(Q,ne);i.closePath(),i.fill()}if(y.d>=2636&&y.d<4004)for(let z=Math.floor(y.d+164);z>=y.d-3;z--){if(!Nt(z))continue;i.globalAlpha=fi(z-y.d);let K=W(-9,z),Q=W(9,z),ne=W(-9,z+1),ie=W(9,z+1);Y(z%2?"#927567":"#a98978",K,Q,ie,ne),A(...K.slice(0,2),...Q.slice(0,2),"#664535",.04*K[2]);for(let[I,q]of[[K,ne],[Q,ie]])A(I[0],I[1]-I[2],q[0],q[1]-q[2],"#653d2d",.13*I[2]),z%5===0&&(A(I[0],I[1],I[0],I[1]-1.45*I[2],"#402b24",.34*I[2]),S(I[0],I[1]-1.45*I[2],I[2]*.18,I[2]*.21,"#ffd566"))}i.globalAlpha=1,zm(y,i,h,f,W,A,S,Y,t);for(let z of y.forks)for(let K=Math.min(z.d+78,y.d+164);K>=Math.max(z.d,y.d-3);K--){i.globalAlpha=fi(K-y.d);let Q=ge(Math.min((K-z.d)/12,(z.d+78-K)/9)),[ne,ie,I]=W(0,K),[q,N]=W(0,K+1);A(ne,ie,q,N,"#b4d1eb",I*2.48*Q+.5),A(ne,ie-I*.21,q,N-I*.21,"#edfaff",I*2.08*Q+.25);for(let ue of[-1,1]){let ce=ue===z.expert?"#f9671e":"#00ae86",pe=ue*(.57+Q),[fe,we]=W(pe,K),[be,U]=W(pe,K+1);A(fe,we,be,U,ce,I*.15),Math.floor(K-z.d)%7===0&&A(fe,we,fe,we-I*1.23,ce,.15*I)}}i.globalAlpha=1;for(let z=-45;z<=45;z++){let K=z*.53,Q=W(K,y.d-3.3),ne=W(K,y.d+42);A(Q[0],Q[1],ne[0],ne[1],"#91b9dd21",2)}for(y.air<.06&&!y.onRamp&&(!g.length||y.d-g[g.length-1].d>.16)&&g.push({d:y.d,u:y.u});g.length&&g[0].d<y.d-4.3;)g.shift();for(let z=1;z<g.length;z++){let K=g[z-1],Q=g[z];if(!(Q.d-K.d>1.8))for(let ne of[-.21,.21]){let ie=W(K.u+ne,K.d),I=W(Q.u+ne,Q.d);if(!Nt(K.d)){A(ie[0],ie[1],I[0],I[1],"#ffffff",ie[2]*.235),A(ie[0],ie[1],I[0],I[1],"#5c7a9b",ie[2]*.167);let q=ws(d.look?.trail||0,K.d,ne);A(ie[0]-.018*ie[2],ie[1],I[0]-.018*I[2],I[1],q||"#b1c7df",ie[2]*(q?.15:.094))}}}let le=y.items.filter(z=>(!z.secret||z.secret.entered)&&!z.gone&&z.d<=y.d+164&&z.d+(z.type==="rail"?21:0)>y.d-3);for(let z=Math.floor(y.d/4);z<(y.d+164)/4;z++){let K=z*4+.4,Q=Ft(K);if(!Nt(K))for(let ne of[-1,1]){let ie=Q===2&&z%4===0;le.push({type:Q===3?"ice":ie?"cabin":"tree",d:K,u:ne*(ie?13:9.8+Ee(z)*4),h:5.2+Ee(52+z)*4}),(Q===1||Q===3)&&le.push({type:Q===3?"ice":"tree",d:K+1.6,u:ne*(13+Ee(z+1)*6),h:8.5+Ee(42+z)*6})}}le.sort((z,K)=>K.d-z.d);for(let z of le){if(i.globalAlpha=fi(z.d-y.d),z.type==="rail"){let K=W(z.u,z.d+21,.82);for(let Q=20;Q>=0&&!(z.d+Q<y.d-3);Q--){let ne=W(z.u,z.d+Q,Math.min(Q*.41,.82)),ie=ne[2];Q%3===0&&A(ne[0],ne[1],ne[0],ne[1]+ie*.82,"#ce351f",.2*ie);for(let[I,q]of[["#132c4a",.39],["#9cb8cb",.23],["#2f4e67",.14]])A(ne[0],ne[1],K[0],K[1],I,q*ie);K=ne}}if(z.type==="ramp")for(let K=0;K<32;K++){let Q=z.d-K*.2;if(Q<y.d-3)break;let[ne,ie,I]=W(z.u,Q,2.05*(1-K/32)**2);if(A(ne-2*I,ie,ne+2*I,ie,"#9bbcdf",I*.39),A(ne-1.78*I,ie,ne+1.78*I,ie,"#f4fbff",I*.4),!K)for(let q of[-2,2])A(ne+I*q,ie,ne+I*q,ie-I,"#de3921",I*.12)}}for(let z of le){if(i.globalAlpha=fi(z.d-y.d),z.type==="rail"||z.type==="ramp"||z.d<y.d-2.9||z.type==="tree"&&z.d<y.d-.65&&Math.abs(y.u-z.u)<2)continue;let[K,Q,ne]=W(z.u,z.d);if(K<-4*ne||K>h+4*ne)continue;let ie=z.h*ne;if(z.type==="ice"){let I=1.83*ne,q=[K+.57*I,Q-1.72*ie];Y("#82e4fd",[K-I,Q],[K,Q+.19*ne],q,[K-I*1.1,Q-ie]),Y("#2aa1cb",[K,Q+.19*ne],[K+I,Q],[K+I*1.22,Q-.87*ie],q),Y("#c6f6ff",[K-I*1.1,Q-ie],[K,Q-ie*1.16],q)}else if(z.type==="cabin"){let I=ne*4;i.fillStyle="#66392b",i.fillRect(K-I,Q-1.28*I,2*I,I*1.28),Y("#985741",[K-I,Q-I],[K+I,Q-I],[K,Q-1.9*I]),A(K-1.16*I,Q-I,K,Q-1.9*I,"white",ne*.72),A(K+1.16*I,Q-I,K,Q-1.9*I,"white",ne*.72),i.fillStyle="#ffe7a8";for(let q=-1;q<=1;q++)for(let N=1;N<=2;N++)i.fillRect(K+(.61*q-.13)*I,Q-N*.49*I,I*.26,I*.32)}else if(z.type==="tree"){if(S(K,Q,ie*.23,ie*.047,"#6d94bc42"),i.drawImage(o,Math.floor(z.d)%3*400,0,400,600,K-ie/3,Q-ie,ie*2/3,ie),z.d>y.d+2&&z.d<y.d+24&&Ee(z.d)>.38)for(let I=0;I<19;I++){let q=(24-z.d+y.d)/22-Ee(I)*.23;q>0&&S(K+(Ee(I*3)-.5)*ne*1.8-Math.sign(z.u)*ie*.114,Q-ie*(.53-.61*q*q),ne*.105,ne*.12,"#f5fcffce")}}else if(z.type==="rock")S(K,Q-.45*ie,1.15*ie,.59*ie,"#596680"),S(K,Q-.84*ie,1.05*ie,.33*ie,"#eceffc");else{let I=Q-ie,q=z.type==="coin";S(K,I,.39*ne,.4*ne,q?"#c97606":"#224974"),S(K,I-.04*ne,.33*ne,.33*ne,q?"#ffbc22":z.type==="shield"?"#1299ca":"#dc3642"),i.font="bold "+ne*.49+"px sans-serif",i.fillStyle=q?"#fff4a7":"white",i.textAlign="center",i.textBaseline="middle",i.fillText(q?"\u2605":z.type==="shield"?"S":"M",K,I)}}if(i.globalAlpha=1,w!==3){let z=P.evening,K=P.night;if(i.fillStyle="rgba(252,119,47,"+z*.27+")",i.fillRect(0,0,h,f),i.fillStyle="rgba(6,29,82,"+K*.61+")",i.fillRect(0,0,h,f),K>0){i.save(),i.globalCompositeOperation="screen";let ne=y.start;for(let ie=0;ie<h;ie+=3){let I=f*(.173+.024*Math.sin(ie*.018+ne)+.026*Math.cos(ie*.011-1.2*ne)),q=i.createLinearGradient(0,0,0,I);q.addColorStop(0,"#501c9420"),q.addColorStop(.68,"#32b69aab"),q.addColorStop(.9,"#5af2ce"),q.addColorStop(1,"#23caa000"),i.globalAlpha=(.45+.55*Ee(ie))*K,i.fillStyle=q,i.fillRect(ie,0,3,I)}for(let ie=0;ie<60;ie++)S(Ee(ie)*h,Ee(ie+1)*f*.12,.9,.9,"white");i.restore()}dl(y,(ne,ie,I)=>{if(ne-y.d<7)return;i.globalAlpha=fi(ne-y.d)*Te(7,12,ne-y.d);let[q,N,ue]=W(0,ne,7);for(let ce of[-1,1]){let pe=N+ce*ue*.51;A(q-h,pe-ie*h*.064,q+h,pe+ie*h*.064,"#32415a",Math.max(1,.08*ue));let fe=q+ue*ce*((y.start*4.69+I*11.65+(ce>0?9:3))%33-16.5),we=pe+ie*(fe-q)*.064;A(fe,we,fe,we+ue,"#2d3951",.17*ue),i.fillStyle="#cc3020",i.fillRect(fe-1.4*ue,we+.66*ue,2.8*ue,2.32*ue),i.fillStyle="#183c54",i.fillRect(fe-1.27*ue,we+ue,2.54*ue,1.2*ue),A(fe-ue*1.4,we+ue*.76,fe+ue*1.4,we+ue*.76,"#ffffff",.22*ue),A(fe,we+.95*ue,fe,we+2.84*ue,"#0c2030",.092*ue)}}),i.globalAlpha=1,fl(y,(ne,ie,I,q,N)=>{if(q-y.d<0)return;let[ue,ce,pe]=W(ie-Be(q),q,I-Oe(ie,-q));for(let fe of[-1,1])A(ue,ce,ue+fe*pe*.71,ce-pe*N*.53,"#172333",pe*.115);S(ue,ce,.114*pe,.19*pe,"#12263d")});let Q=hl(y);if(Q&&Q.d>y.d){let[ne,ie,I]=W(Q.u,Q.d,.24*Q.hop);i.save(),i.translate(ne,ie),i.scale(I*Q.dir,I),S(0,-.91,.74,.32,"#9d4e20");for(let q of[-1,1])for(let N of[-1,1]){let ue=q*.44;A(ue,-.92,ue+.44*Math.cos(Q.beat+q+N*.77),-.02,"#613120",.11)}A(.5,-.92,.85,-1.54,"#8d441e",.34),S(1,-1.61,.33,.154,"#70381b");for(let q of[-1,1])A(.85,-1.69,.67+q*.24,-2.23,"#633012",.052),A(.82,-1.93,.84+q*.25,-2.15,"#582819",.05);i.restore()}}if(y.discipline==="trial"&&y.d>636&&y.d<798){i.globalAlpha=fi(800-y.d);let z=W(-9,800),K=W(9,800),Q=z[1]-6*z[2];for(let[ne,ie,I]of[z,K])A(ne,ie,ne,Q,"#122d4b",I*.48);i.fillStyle="#ff471e",i.fillRect(z[0],Q-z[2]*1.05,K[0]-z[0],z[2]*2.1),i.fillStyle="white",i.font="italic 900 "+Math.round(1.97*z[2])+"px Race",i.textAlign="center",i.fillText("FINISH",(z[0]+K[0])*.5,Q+.7*z[2]);for(let ne=0;ne<28;ne++)i.fillStyle=ne%2?"#111a30":"white",i.fillRect(z[0]+(K[0]-z[0])*ne/28,z[1],(K[0]-z[0])/28+1,.46*z[2])}i.globalAlpha=1,y.rear&&Vm(y,i,h,f,S,A,t);let xe=Math.min(f*.295,y.air*F*.86);S(B,H,F*.73,F*.19,"#2d53884f"),i.save(),i.translate(B,H-xe-.74*F),i.rotate(y.flip+y.roll+y.lean*.14-(L?.tilt||0));let G=Math.abs(y.grindAngle)>1,se=y.spin+y.grindAngle,de=Math.abs(Math.sin(se));if(i.save(),i.translate(0,(.73-.091*de-.21*y.grab-(L?.curl||0)*.32)*F),i.rotate(se+.27*y.lean-.42*y.grab),i.scale(.92-.57*de,.69+.31*de),i.rotate(Math.PI-.37),p(l(d.ski),1,0,0,F*2.31),i.restore(),i.scale((de>.72?Math.sin(se):Math.cos(se))<0?-1:1,1),L&&(L.flail>.24||L.curl>.25||L.brace>.23)){i.scale(L.side,1);let z=F*2.32;i.drawImage(c,l(d.outfit)*256,(L.curl>.25?1:L.brace>.23?2:0)*256,256,256,-z/2,-z/2,z,z)}else v(d,y.rear?2:G||de>.72||y.grab>.52?5:Math.cos(se)<-.5?2:4,0,0,2.24*F,Math.round(3*il(y)));y.shield&&S(0,0,F*1.22,F*1.22,"#1cd5ff47"),i.restore(),i.restore(),M!=null&&M<4.34&&(i.fillStyle="rgba(237,248,255,"+Te(4.34,4.04,M)+")",i.fillRect(0,0,h,f))}return{draw:E,reset:m,preview:_,resize:x,lite:!0,slow:!0}}function Ym(n){let e=new It;e.name="Aruna 1000 \u2022 Finish";let t=1e3/1.25,i=Be(t),s=Oe(i,-t);e.position.set(i,s,-t),n.add(e);let r=new In(1,1,1),o=new St({color:1124420}),a=new St({color:16730398}),c=new St({color:15990015}),l=(d,g,x,m,p,b,v)=>{let _=new rt(r,v);return _.scale.set(m,p,b),_.position.set(d,g,x),e.add(_),_};for(let d of[-1,1]){let g=d*9.2;l(g,2.15,0,.39,9.7,.47,o);for(let x of[-1,0,1,2])l(g,1.55*x+.7,0,.54,.85,.55,a);for(let x=1;x<=6;x++){let m=Oe(Be(t-5*x)+g,5*x-t)-s,p=Be(t-5*x)-i+g;l(p,m+1.2,x*5,.12,2.4,.12,o),l(p,m+1.8,x*5,.49,1.1,.18,x%2?a:c)}}let u=document.createElement("canvas");u.width=2048,u.height=224;let h=u.getContext("2d");h.fillStyle="#ff491e",h.fillRect(0,0,2048,224);for(let d=0;d<36;d++)for(let g=0;g<4;g++)d>=11&&d<25||(h.fillStyle=(d+g)%2?"#0e243c":"#fff",h.fillRect(16+56*d,56*g,56,56));h.fillStyle="#fff",h.font="italic 900 183px Race, sans-serif",h.textAlign="center",h.fillText("FINISH",1024,175,710);let f=new Vr(u);f.colorSpace=_t,l(0,6,0,18.9,2.05,.29,new St({map:f}));for(let d=0;d<32;d++)for(let g=0;g<2;g++){let x=(d-15.5)*.57,m=(g-.5)*.51,p=l(x,Oe(i+x,m-t)-s+.055,m,.58,.048,.53,(d+g)%2?c:o);p.rotation.x=-Math.atan((Oe(i+x,m-t+.25)-Oe(i+x,m-t-.25))/.5),p.rotation.z=Math.atan((Oe(i+x+.25,m-t)-Oe(i+x-.25,m-t))/.5)}for(let d of new Set(e.children.map(g=>g.material)))Mn(d);return e}var{sin:nd,cos:ml,PI:Jm,abs:id}=Math,ni=16120831,MS=11848931,Ws=8603697,un=4599345,Zm=4339772,qe=(n,e,t=0)=>[Be(n)+e,Oe(Be(n)+e,-n)+t,-n],ut=(n,e,t,i)=>[n[0]+e,n[1]+t,n[2]+i],pl=new Se,sd=new St({vertexColors:!0,side:bt}),rd=sd.clone();rd.onBeforeCompile=n=>{n.vertexShader=`varying vec3 localIce;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
localIce=position;`),n.fragmentShader=`varying vec3 localIce;
`+n.fragmentShader.replace("#include <opaque_fragment>",`
  vec3 N=normalize(cross(dFdx(localIce),dFdy(localIce)));
  float rim=1.-abs(dot(normalize(cameraPosition-localIce),N));
  float z=localIce.z;
  float u=(localIce.y-.71*z+localIce.x*.61)+.23*sin(z*2.+localIce.x*.78);
  float grains=.04*sin(39.*u+sin(7.*u)+sin(z*4.))+.07*sin(5.7*u+sin(z*3.));
  float rime=pow(max(0.,cos(3.1*u+sin(1.7*u)+.56*sin(z*.93))),22.);
  outgoingLight=outgoingLight*(.68+.27*rim+grains)+vec3(.04,.23,.27)*rim*rim+vec3(.071,.125,.15)*rime;
  #include <opaque_fragment>`)};Mn(sd);Mn(rd);function gl(){let n=[],e=[];function t(a,c,l){n.push(...a),pl.setHex(c),e.push(pl.r*l,pl.g*l,pl.b*l)}function i(a,c,l,u,h,f=1){t(a,h,f),t(c,h,f),t(l,h,f),u&&(t(a,h,f),t(l,h,f),t(u,h,f))}function s(a,c,l,u,h){c/=2,l/=2,u/=2;let f=ut(a,-c,l,u),d=ut(a,c,l,u),g=ut(a,c,-l,u),x=ut(a,-c,-l,u),m=ut(a,-c,l,-u),p=ut(a,c,l,-u),b=ut(a,c,-l,-u),v=ut(a,-c,-l,-u);i(f,d,g,x,h,.86),i(f,d,p,m,h,1.15),i(f,x,v,m,h,.7),i(d,g,b,p,h,.55),i(m,p,b,v,h,.64)}function r(a,c,l,u){let h=new O(...a),f=new O(...c),d=f.clone().sub(h).normalize(),g=new O().crossVectors(d,id(d.y)<.86?ft.DEFAULT_UP:new O(1,0,0)).normalize().multiplyScalar(l*.5),x=d.clone().cross(g),m=v=>[[-1,1],[1,1],[1,-1],[-1,-1]].map(([_,A])=>v.clone().addScaledVector(g,_).addScaledVector(x,A).toArray()),p=m(h),b=m(f);for(let v=0;v<4;v++)i(p[v],b[v],b[(v+1)%4],p[(v+1)%4],u,[1,.82,.53,.69][v])}function o(){let a=new st;a.setAttribute("position",new Xe(n,3)),a.setAttribute("color",new Xe(e,3));let c=new rt(a,sd);return c.receiveShadow=!1,c}return{face:i,box:s,beam:r,mesh:o}}function Km(n,e,t,i){let s=qe(e,t*(16.45+1.5*i())),r=3.64+.66*i(),o=4.7+1.52*i(),a=3.67,c=(f,d,g)=>ut(s,f,d,g),l=(f,d,g,x,m,p,b)=>n.box(c(f,d,g),x,m,p,b),u=[8864046,7552309,10375988,14860700][Math.floor(i()*4)];l(0,-3.85,0,r*2,6.2,a*2,6647936),l(0,(o-1)/2,0,r*2,o+1,a*2,u);for(let f of[-a,a])n.face(c(-r,o,f),c(0,o+2.66,f),c(r,o,f),null,Ws);for(let f of[-1,1]){let d=f*(r+.72);for(let g of[-.12,.26]){let x=g<0?un:ni;n.face(c(0,o+2.98+g,4.38),c(d,o-.08+g,4.38),c(d,o-.08+g,-4.38),c(0,o+2.98+g,-4.38),x,f===1?.82:1)}n.beam(c(0,o+3.04,4.38),c(d,o-.03,4.38),.43,ni),n.beam(c(0,o+2.62,4.37),c(d,o-.45,4.37),.32,Ws),l(d,o-.045,0,.39,.46,8.84,ni),l(d,o-.38,0,.26,.3,8.84,un),l(f*(r-.12),o/2-.5,a,.27,o+1,.3,un)}let h=i()<.6?16764777:16770466;for(let f of[-1,0,1])for(let d of[o-1.46,o-3.97]){let g=f*2.28,x=f*2.14;l(g,d,a+.05,1.52,1.59,.15,un),l(g,d,a+.14,1.16,1.24,.07,h),l(g,d,a+.2,.083,1.29,.04,Ws),l(g,d,a+.2,1.3,.08,.04,Ws),l(g,d-.78,a+.21,1.72,.145,.45,ni),l(-t*(r+.05),d,x,.15,1.68,1.39,un),l(-t*(r+.16),d,x,.07,1.36,1.12,h),l(-t*(r+.2),d,x,.035,1.44,.095,un),l(-t*(r+.2),d,x,.035,.08,1.26,un),l(-t*(r+.23),d-.86,x,.5,.12,1.54,ni)}for(let f of[o-2.44,-.85]){l(0,f,a+.15,r*2+.37,.3,.38,un),l(-t*(r+.5),f,0,1.22,.25,7.74,un),l(-t*(r+1.02),f+.84,0,.19,.145,7.7,un),l(-t*(r+1.02),f+.98,0,.24,.16,7.76,ni);for(let d=0;d<18;d++)l(-t*(r+1),f+.44,d*.427-3.62,.15,.82,.174,Ws)}l(t*1.64,o+2.47,-1.1,.83,3.12,.93,8734263),l(t*1.64,o+4.08,-1.1,1.05,.24,1.15,ni),l(0,o+.94,a+.04,1.25,1.25,.1,un),l(0,o+.94,a+.11,.94,.94,.1,h),l(0,o+.94,a+.18,.09,1,.1,un)}function bS(n,e){for(let i of[-1,1])n.beam(qe(e,9.7*i,-.4),qe(e,9.7*i,7.8),.15,un),n.box(qe(e,9.7*i,7.85),.3,.2,.32,ni),n.box(qe(e,9.7*i,2.4),.39,.64,.39,16764258),n.box(qe(e,9.7*i,2.8),.63,.2,.63,un);let t;for(let i=0;i<=24;i++){let s=(i/12-1)*9.7,r=qe(e,s,7.36-1.52*(1-(s/9.7)**2));i&&n.beam(t,r,.034,2175306),i%2===1&&n.box(ut(r,0,-.15,0),.164,.26,.164,i%4===1?16764512:16774087),t=r}}function td(n,e,t,i,s,r){let a=[],c=[];for(let u=0;u<5;u++){let h=u*Jm*2/5,f=ml(h)*t,d=nd(h)*t;a.push(ut(e,f,0,d)),c.push(ut(e,f*.72+s*.72,i*.68,d*.72))}let l=ut(e,s,i,0);for(let u=0;u<5;u++){let h=(u+1)%5,f=.45+.6*r();n.face(a[u],a[h],c[h],c[u],u%2?4308191:7923711,f),n.face(c[h],c[u],l,null,u%2?15007743:9826303,f)}}function SS(n,e,t){let i=(s,r)=>{let o=r*Jm/16,a=Ee(s*347+r*31);return[Be(s)+ml(o)*(11.55+a*1.49),Oe(Be(s),-s)-2.8+nd(o)*(17.8+a*2.9),-s]};for(let s=0;s<16;s++){let r=i(e,s),o=i(e,s+1),a=i(e+4,s+1),c=i(e+4,s),l=[2713244,2920901,1591936,2126509,3570877][Math.floor(t()*5)];if(n.face(r,o,a,null,l,.55+.43*t()),n.face(r,a,c,null,l,.82+.42*t()),t()<.27&&n.beam(r,a,.027+.033*t(),9300735),e===2e3||e===2796){let u=e===2e3?e:e+4,h=g=>[Be(u)+g*1.44,Oe(Be(u),-u)+25*ml(g*.058)+7,-u],f=i(u,s),d=i(u,s+1);n.face(f,d,h(d[0]-Be(u)),h(f[0]-Be(u)),MS,.58+t()*.59)}}for(let s of[-1,1]){let r=s*(10.87+t()*.56);td(n,qe(e+1,r,-1.5),.8+t()*.89,4.1+t()*5.45,-s*t()*1.75,t);for(let o=0;o<2;o++)td(n,qe(e+1+o,9.85*s,-.4),.39+t()*.6,1+t()*3,s*(t()-.6),t);for(let o=0;o<4;o++){let a=s*(5.9+t()*5);td(n,qe(e+t()*4,a,15.9-id(a)*.51),.32+t()*.87,-3.36-t()*3.95,-s*.34,t)}}}function wS(n,e){for(let t of[-1,1]){let i=9*t;n.beam(qe(e,i,-2.35),qe(e,i,1.46),.32,Ws),n.box(qe(e,i,1.51),.43,.18,.45,ni);for(let s of[.35,1.19]){let r=qe(e+2,i,s-.19);n.beam(qe(e,i,s),r,.072,Zm),n.beam(r,qe(e+4,i,s),.072,Zm)}n.beam(qe(e,i,.08),qe(e+4,i,.08),.26,Ws),n.beam(qe(e,i,-2.23),qe(e+4,i,0),.24,un),(e-2800)%24===0&&(n.beam(qe(e,i,0),qe(e,i,4.35),.36,un),n.box(qe(e,i,3.06),.57,.76,.57,16759637),n.box(qe(e,i,3.49),.72,.15,.72,ni))}}function AS(n,e){for(let t of[-1,1]){let i=9.22*t;n.beam(qe(e,i,-.4),qe(e,i,2.25),.125,1582409),n.beam(qe(e,i,1.19),qe(e,i,2.29),.168,t>0?6881248:14714623)}}function TS(n,e){let t=gl(),i=ln(n*189859+512);for(let r=n;r<n+20;r+=4){let o=Ft(r);o===2&&(r%20===0&&Km(t,r,1,i),r%20===12&&Km(t,r,-1,i),r%40===4&&bS(t,r)),o===3&&!(e?.kind==="lake"&&Math.abs(e.d-r)<39)&&SS(t,r,i),Nt(r)&&wS(t,r),o===5&&r%12===0&&AS(t,r)}let s=t.mesh();return Ft(n)===3&&(s.material=rd),s}function ES(n){let e=gl();for(let t=0;t<78;t++){let i=o=>ge(Math.min(o/14,(78-o)/12)),s=o=>1.76*i(o),r=o=>i(o)*(1.14+.32*nd(o*.51)+.21*ml(o*.81));for(let o of[-1,1]){let a=qe(n.d+t,o*s(t),.009),c=qe(n.d+t+1,o*s(t+1),.009),l=qe(n.d+t,0,r(t)),u=qe(n.d+t+1,0,r(t+1));e.face(a,c,u,l,ni,o===1?.94:.64);let h=o===n.expert?16734239:50840,f=(d,g)=>qe(n.d+d,o*(s(d)+g),.041);if(e.face(f(t,0),f(t,.165),f(t+1,.165),f(t+1,0),h),t%5===1&&(e.beam(a,ut(a,0,1.38,0),.093,1584193),e.beam(ut(a,0,.46,0),ut(a,0,1.38,0),.112,h)),t%8===0){let d=qe(n.d+t,8.75*o,.04);e.box(d,.17,.95,.17,h)}}}return e.mesh()}function jm(n){let e=new Map,t=null,i=null;function s(r){n.remove(r),r.geometry.dispose()}return r=>{let o=Math.floor(r.d/20);for(let[c,l]of e)(c<o-1||c>o+yo)&&(s(l),e.delete(c));for(let c=Math.max(60,o-1);c<=o+yo;c++)if(!e.has(c)){let l=r.sections?.find(h=>h.kind==="lake"&&id(h.d-c*20-10)<50),u=TS(c*20,l);n.add(u),e.set(c,u)}let a=r.forks?.[0];a!==t&&(i&&s(i),t=a,i=a?ES(a):null,i&&n.add(i))}}function od(){let e=new Float32Array(65536),t=ln(949118),i=new Uint8Array(256*256*4);for(let r=4,o=1;r<260;r*=2,o*=.61){let a=r+1,c=Float32Array.from({length:a*a},()=>t()*2-1);for(let l=0;l<256;l++){let u=l*r/256,h=u|0,f=Te(0,1,u-h);for(let d=0;d<256;d++){let g=d*r/256,x=g|0,m=Te(0,1,g-x),p=x+h*a,b=Bt(Bt(c[p],c[p+1],m),Bt(c[p+a],c[p+a+1],m),f);e[l*256+d]+=o*b}}}for(let r=0;r<256;r++)for(let o=0;o<256;o++){let a=r*256+o,c=o*2/256-1,l=r*2/256-1,u=Math.sqrt(c*c+l*l),h=e[a]*.112+Math.sin(c*13+l*4)*Math.sin(l*21+c*4)*.019,f=.775-u+h,d=(e[a+256+2]-e[a-256-2])*.23,g=ge(.61+1.16*h+.32*l+.08*c+d+.09*(t()-.5)+.22*Math.max(0,u-.31));i[a*4]=98+157*g,i[a*4+1]=141+114*g,i[a*4+2]=181+74*g,i[a*4+3]=255*Te(-.155,.14,f)*Te(1,.86,u)}let s=new ai(i,256,256);return s.colorSpace=_t,s.minFilter=nn,s.generateMipmaps=!0,s.magFilter=Vt,s.needsUpdate=!0,s}function $m(n){let e=new It;e.name="Crown fracture and avalanche",n.add(e);let t=ln(884413),i=od(),s=[];for(let x=0;x<4;x++){let m=[12,16,21,34][x],p=[19,16,14,11][x];for(let b=0;b<m;b++){let v=new Os({map:i,depthWrite:!1,fog:!0}),_=new Or(v);_.renderOrder=10+x,e.add(_),s.push({cloud:_,row:x,u:p*(2*(b+t()*.82)/m-1),phase:t()*6.28,drift:t()*3,rate:.6+t()*.65,size:[11,8.5,5.9,3.8][x]*(.77+.47*t())})}}let r=174,o=new gn(new kc(1,1),new Hn({color:13559548,flatShading:!0}),r);o.frustumCulled=!1,e.add(o);let a=new ft,c=Array.from({length:r},(x,m)=>({x:(t()-.5)*21,dir:t()*2-1,a:t()*3,speed:1.2+t(),start:t(),size:m<36?.06+t()**2*.34:.014+t()**2*.068})),l=[];for(let x=0;x<=115;x++){let m=-10+x*.228,p=29.2+Math.cos(.62*m)*.53+t()*.27;for(let b of[0,.07+t()*.27])l.push(m,Oe(m,p+b)+.066,p+b)}let u=new st,h=[];u.setAttribute("position",new Xe(l,3));for(let x=0;x<230;x+=2)h.push(x,x+1,x+2,x+1,x+3,x+2);u.setIndex(h);let f=new rt(u,new St({color:4743294,side:bt}));e.add(f);function d(x){let m=x.start+x.ending,p=x.d-x.gap*.76;e.visible=!0,f.visible=!1;for(let{cloud:v,u:_,row:A,phase:S,rate:T,drift:E,size:y}of s){let M=m*T*2.3+S,w=p-(3-A)*2.54-E+.87*g(M)-.014*_*_,L=Be(w)+_+.92*Math.cos(M*.57),P=y*(1.43+.15*g(M));v.position.set(L,Oe(L,-w)+P*(.32+.12*g(S+M))+.52*(3-A),-w),v.scale.set(P*1.21,P,1),v.material.rotation=.76*g(S+m*1.51)+.54*m*g(S),v.material.opacity=A===3?.65:.99,v.material.color.setScalar([1.24,.92,.72,.94][A])}let b=0;for(let v of c){let _=(v.start+m*v.speed*.44)%1,A=p-.52+_*Math.min(9,x.gap*.61+2),S=Be(A)+v.x+v.dir*_*1.92,T=v.size*2.65*Math.min(1,g(_*Math.PI)*4);a.position.set(S,Oe(S,-A)+T*.67+g(_*Math.PI)*(.76+v.a*.73),-A),a.rotation.set(v.a+m*5,7*_,m*8+v.x),a.scale.set(T*1.62,T*.78,T),a.updateMatrix(),o.setMatrixAt(b++,a.matrix)}o.instanceMatrix.needsUpdate=!0}let g=Math.sin;return(x,m)=>{if(m?.rear>0||m?.ending>0&&!m.missed&&m.cinematic){d(m);return}if(e.visible=x!=null&&x>.37&&x<4.72,!e.visible)return;let p=Te(.43,1.08,x),b=Te(.57,1.97,x);f.visible=x<2.4;let v=Math.floor(115*p),_=57-Math.floor(v*.5);u.setDrawRange(_*6,v*6);let A=Math.max(0,x-.59),S=Math.min(-42+3.2*A+.86*A*A,19.6*(ge((x-1.7)/3.95)**2-1)-10.65);for(let{cloud:E,u:y,row:M,phase:w,rate:L,drift:P,size:k}of s){let V=Te(.51+Math.abs(y)*.033+M*.068,2.04+M*.064,x),R=(x-.62)*L,H=Math.sin(w+R*2.4),F=S+M*1.37+P+H*.93-.014*y*y,B=Be(F)+y+.66*Math.cos(w+R*1.52),W=k*(.18+.87*V)*(.99+.107*H),Y=W*(.25+.11*Math.sin(w+R*2.24))+.59*(3-M)*V;E.position.set(B,Oe(B,-F)+Y,-F),E.scale.set(W*1.21,W,1),E.material.rotation=.6*Math.sin(w+R*1.37)+.32*R*Math.sin(w),E.material.opacity=V*(M===3?.62:.98)*Te(4.72,4.1,x),E.material.color.setScalar(M===0?1.28:M===1?1.03:M===2?.67:1.13)}let T=0;for(let E of c){let y=(E.start+A*E.speed*.55)%1,M=S+5+y*4.63-.018*E.x*E.x,w=Be(M)+E.x+E.dir*y,L=Oe(w,-M)+E.size*.65+Math.sin(y*Math.PI)*(E.a+.46)*b;a.position.set(w,L,-M),a.rotation.set(E.a+x*E.speed,7*y,E.x+y*4);let P=E.size*b*Te(4.4,3.87,x)*Math.min(1,Math.sin(y*Math.PI)*3);a.scale.set(1.86*P,.81*P,P),a.updateMatrix(),o.setMatrixAt(T++,a.matrix)}o.instanceMatrix.needsUpdate=!0}}var{sin:ys,cos:xl,abs:Qm,PI:ca}=Math,cd=1587290,eg=15944471,tg=16383999,yl=4718570;function ad(n,e,t,i){let s=qe(e,t);n.beam(s,ut(s,0,2.37,0),.083,cd);for(let o=0;o<5;o++)n.box(ut(s,0,.89+o*.31,0),.12,.31,.12,o%2?tg:i);let r=t>0?-.65:.65;n.face(ut(s,0,2.3,0),ut(s,r,2.14,.21),ut(s,0,1.94,0),null,i),n.face(ut(s,0,1.94,0),ut(s,r,2.14,.21),ut(s,0,2.3,0),null,i)}function RS(n,e){let t=(i,s)=>{let r=s*ca/22,o=xl(r)*(9.55+Ee(i+s)*.33);return qe(i,o,-.78+ys(r)*(11.9+Ee(i*s)*.68))};for(let i=0;i<18;i++){let s=e.d-12+i*2.66;for(let o=0;o<22;o++){let a=t(s,o),c=t(s,o+1),l=t(s+2.66,o+1),u=t(s+2.66,o),h=.55+.33*Ee(o+i*19);if(n.face(a,c,l,null,11722495,h),n.face(l,u,a,null,8500959,h),i===0||i===17){let f=i===0?a:u,d=i===0?c:l,g=x=>ut(x,(x[0]-Be(s))*.75,3.4+Ee(x[0])*1.5,0);n.face(f,d,g(d),g(f),tg,.94-.08*ys(o*.52)),n.beam(f,d,.31,13954303),o>3&&o<18&&n.face(f,ut(f,.18,.05,.01),ut(f,.05,-Ee(o)*1.51,0),null,11460607)}i%4===0&&n.beam(a,c,.29,3492964)}let r=e.side;for(let o of[-1,1]){let a=o===r?yl:16758101;for(let c of[o*8.61,o*1.62])n.beam(qe(s,c,.125),qe(s+2.66,c,.125),.082,a),i%2===0&&n.box(qe(s,c,.29),.17,.58,.17,a);i%4===0&&(n.beam(qe(s,o*8.65,-.5),qe(s,o*8.65,4.4),.37,6766133),n.beam(qe(s,o*8.33,1.8),qe(s,o*8.33,3.1),.2,a))}}for(let i of[-1,1]){let s=e.d-12,r=i*4.7,o=i===e.side?yl:16758101;n.beam(qe(s,r-3.96,5.56),qe(s,r+3.96,5.56),.28,cd);for(let a=-3;a<4;a++)n.box(qe(s,r+a,5.44),.32,.47,.35,o)}}function CS(n,e){let t=e.d,i=(s,r,o)=>qe(t+s,r,o);for(let s of[0,6.7])for(let r=-13;r<6;r++){let o=i(s,r,0),a=i(s,r+1,0),c=l=>ut(l,.3,-22,s===0?-1:1);n.face(o,a,c(a),c(o),2179686,.57+.55*Ee(r)),n.face(o,a,ut(a,0,-.7,.04),ut(o,0,-.46,0),9091039),s>0&&n.face(o,a,ut(o,.3,-2.5*Ee(r),.12),null,8570591)}n.face(i(0,-15,-17),i(0,8,-17),i(7,8,-17),i(7,-15,-17),598329),n.face(i(0,6.2,0),i(6.7,6.2,0),i(6.7,6.2,-18),i(0,6.2,-18),cd);for(let s of[-8.6,6.1,8.77])for(let r of[-13,-7,0,7])ad(n,t+r,s,s>7?yl:r===0?eg:39916)}function IS(n,e){for(let t=-8;t<9;t++)for(let i of[-1,1]){let s=i*(9.5+Ee(t)*3),r=e.d+t*4.7,o=qe(r,s,-.7),a=2.5+Ee(t+31)*3.5,c=ut(o,i*(a-.22),a*1.53,1);for(let l=0;l<6;l++){let u=h=>ut(o,xl(h*ca/3)*1.72,0,ys(h*ca/3)*a);n.face(u(l),u(l+1),c,null,[3309219,9101052,13500415][l%3])}}}function PS(n){let e=gl();if(n.kind==="pass")RS(e,n);else if(n.kind==="cliff")CS(e,n);else if(n.kind==="lake")IS(e,n);else if(n.kind==="bridge"){let t=n.d-26;for(let i=0;i<52;i+=2){let s=t+i,r=(o,a,c)=>qe(s+a,o,c);e.face(r(-9.1,0,-21),r(9.1,0,-21),r(9.1,2,-21),r(-9.1,2,-21),1059139);for(let o of[-1,1]){let a=o*9.01;e.face(r(a,0,-.8),r(a,2,-.8),r(a,2,-24),r(a,0,-24),3826816,.64+.26*Ee(i+8)),e.beam(r(a,0,-.12),r(a,2,-3.84),.22,5386025)}}for(let i of[0,52])e.face(qe(t+i,-9.2,0),qe(t+i,9.2,0),qe(t+i,9.2,-24),qe(t+i,-9.2,-24),2245736)}else if(n.kind==="tree"||n.kind==="slide")for(let t=-3;t<3;t++){let i=n.d+t*4;ad(e,i,n.side*8.72,eg),ad(e,i,-n.side*8.72,yl)}return e.mesh()}function ng(n){let e,t,i=new ft,s=new Hn({flatShading:!0}),r=new gn(new Uc(1),s,136),o=new gn(new In(1,1,1),s,128),a=new Se;for(let f of[r,o]){f.frustumCulled=!1,f.visible=!1,n.add(f);for(let d=0;d<f.instanceMatrix.count;d++)f.setColorAt(d,a.setHex(f===r?[8896479,14808831,12970231][d%3]:[9458998,7420449,12088132][d%3]))}let c=new It;n.add(c),c.visible=!1;let l=null;function u(f){if(l||(l=od()),!c.children[f]){let d=new Or(new Os({map:l,depthWrite:!1}));d.renderOrder=7,c.add(d)}return c.children[f]}function h(f,d,g,x,m,p,b,v,_,A){let S=Be(d)+g;i.position.set(S,Oe(S,-d)+x,-d),i.scale.set(m,p,b),i.rotation.set(v,_,A),i.updateMatrix(),f.setMatrixAt(f.count++,i.matrix)}return(f,d)=>{let g=ds(f);if(e!==g&&(t&&(n.remove(t),t.geometry.dispose()),e=g,t=g?PS(g):null,t&&n.add(t)),r.count=o.count=0,r.visible=o.visible=c.visible=!1,!g)return;let x=g.d,m=f.d-x,p=f.start,b=g.side;if(g.kind==="tree"){let v=Te(-36,-5,m),_=Be(x)+b*8.68,A=v*1.553+Math.sin(ge((m+6)/5)*2*ca)*.043;d.push({x:_,z:-x,y:Oe(_,-x)+.35,type:"tree",h:10.05,id:387,moving:!0,tip:A*b});for(let S=0;S<42&&v>.16&&m<4;S++){let T=Ee(S)*8+2,E=b*(8.68-T*ys(A)),y=(T*xl(A)+.42)*Ee(S*31);h(r,x+Ee(S)*2.42-1.21,E,y,.11,.067,.14,S,p+S,0)}}if(g.kind==="slide"&&m>-48&&m<12){let v=oa(g,f.d),_=Te(-48,-22,m);c.visible=!0;for(let A=0;A<34;A++){let S=u(A),T=Ee(A*5),E=(p*.72+T)%1,y=b*(v+E*10+ys(A+p)*.37),M=x+(Ee(A+250)-.5)*13,w=Be(M)+y;S.position.set(w,Oe(w,-M)+.5+E*2.94+.37*xl(A+p*6),-M);let L=(3.89+E*5)*_;S.scale.set(L*1.33,L,1),S.material.rotation=p*b*1.25+A,S.material.opacity=.95*_*(1-Te(.76,1,E)),S.material.color.setScalar(.72+E*.47)}for(let A=0;A<108;A++){let S=(Ee(A+6)+p*.61)%1,T=b*(v+11*(1-S)),E=_*(.085+.73*Ee(A*77)**3)*ys(S*ca)**.38;h(r,x+Ee(A*9)*11-5.5,T,E+.28+Qm(ys(p*6+A))*.94,E*1.2,E,E*.76,p*3+A,A,b*p*8)}}if(g.kind==="bridge"||g.kind==="lake"){let v=g.kind==="bridge",_=v?-26:-32,A=v?26:37;if(m>_&&m<A+36){for(let S=Math.floor(m)-30;S<=m;S++)if(!(S<_||S>=A))for(let T=0;T<4;T++){let E=Ee(S*43+T),y=m-S-1.64-E*.77;if(y<0)continue;let M=(T-1.5)*4.46,w=y*(E-.47)*.57;if(v)h(o,x+S+.48,M,-.052*y*y,4.47,.24,.98,-.68+y*(E-.5)*.39,w*.44,w);else if(y<10){let L=(.25+.42*E)*(1-y/10);h(r,x+S,M,1.8*Qm(ys(y*.63))*(1-y/10),1.5*L,.3*L,.72*L,w,T,w*2)}}}}for(let v of[r,o])v.visible=v.count>0,v.visible&&(v.instanceMatrix.needsUpdate=!0)}}var{sin:la,cos:_l,PI:aA,abs:to}=Math,ld=7684130,ua=10706484,LS=10178601,ud=15916220,_s=1646119,ig=14035737,vl=16774877,DS=1390670,Ml=5401466,eo=2373188;function sg(n){let e=new It;e.name="Alpine wildlife and lifts",n.add(e);let t=new os({shininess:11,specular:1186336});Mn(t);let i=[];function s(T,E,y,M=t){let w=new gn(T,M,E);return w.frustumCulled=!1,w.count=0,w.name=y,w.instanceMatrix.setUsage(Dn),i.push(w),e.add(w),w}let r=s(new zs(1,12,9),180,"Stag, birds and rounded cabin details"),o=s(new zs(1,6,4),40,"Cabin lights"),a=s(new In(1,1,1),460,"Gondolas"),c=s(new rs(1,1,1,8),340,"Cables and struts"),l=s(new Lc(1,16),3,"Wildlife shadows",new St({transparent:!0,opacity:.32,depthWrite:!1,color:2312820})),u=new Se,h=new ft,f=new O,d=new O(0,1,0);function g(T,E){h.updateMatrix(),T.setMatrixAt(T.count,h.matrix),T.setColorAt(T.count++,u.setHex(E))}function x(T,E,y,M,w,L,P,k,V=0,R=0,H=0){h.position.set(y,M,w),h.scale.set(L,P,k),h.rotation.set(H,R,V,"YXZ"),g(T,E)}function m(T,E,y,M,w,L,P,k){h.position.set((E+w)/2,(y+L)/2,(M+P)/2),f.set(w-E,L-y,P-M),h.scale.set(k,f.length(),k),h.quaternion.setFromUnitVectors(d,f.normalize()),g(c,T)}function p(T,E,y,M){let w=(L,P,k,V,R,H,F)=>x(a,L,T+P,E+k,y+V,R,H,F,M);w(_s,0,-.38,0,.14,.76,.16),w(Ml,0,-.08,0,.48,.18,.23),w(eo,0,-.8,0,1.23,.17,1.26),w(vl,0,-.96,0,2.39,.16,1.94),w(ig,0,-1.08,0,2.37,.16,1.92),w(DS,0,-1.76,0,2.25,1.3,1.83),w(ig,0,-2.57,0,2.33,.62,1.94),w(vl,0,-2.37,0,2.35,.095,1.97),w(eo,0,-2.94,0,1.99,.17,1.68);for(let L of[-1,1])w(_s,L*1.09,-1.71,0,.115,1.2,1.9),w(eo,L*.53,-1.67,.93,.066,1.22,.067),w(Ml,L*.81,-1.27,.93,.41,.113,.025),w(_s,L*.47,-2.01,.98,.068,.14,.08),x(o,16763995,T+L*.92,E-2.64,y+.98,.08,.071,.045);w(4286332,0,-1.24,.923,.93,.09,.042),w(eo,0,-1.87,.934,.048,1.98,.05),w(vl,0,-2.63,.99,.71,.055,.035)}function b(T,E,y,M){let w=Be(E),L=Oe(w,-E)+13.55,P=V=>L+.0045*V*V-.107*y*V,k=V=>-E-.154*y*V;for(let V of[-1,1]){let R=16*V,H=Oe(w+R,k(R))-.8;m(Ml,w+R,H,k(R),w+R,P(R)+.43,k(R),.21),x(a,eo,w+R,P(R)+.32,k(R),.42,.35,4.56);for(let F of[-1,1])m(Ml,w+R,P(R)-1.83,k(R),w+R,P(R)+.28,k(R)+F*1.81,.093),x(a,_s,w+R,P(R)+.13,k(R)+F*1.66,1.21,.29,.35)}for(let V of[-1,1]){for(let H=-64;H<64;H+=4){let F=B=>B<-16?P(-16)+(-B-16)*.038:B>16?P(16)+(B-16)*.038:P(B);m(eo,w+H,F(H),k(H)+1.66*V,w+H+4,F(H+4),k(H+4)+1.66*V,.043)}let R=T.start*4.69+M*11.65+(V>0?9:3);for(let H=-2;H<=2;H++){let F=V*(R%33-16.5+33*H);to(F)>61||p(w+F,to(F)>16?P(Math.sign(F)*16)+(to(F)-16)*.038:P(F),k(F)+V*1.66,.028*la(R*.89))}}}function v(T){let{x:E,y,d:M,beat:w,dir:L,hop:P}=T,k=-M,V=y+.96+.28*P+.034*_l(w*2),R=(F,B,W,Y,le,xe,G,se=0)=>x(r,F,E+L*B,V+W,k+Y,le,xe,G,se*L),H=(F,B,W,Y)=>m(F,E+L*B[0],V+B[1],k+B[2],E+L*W[0],V+W[1],k+W[2],Y);R(ua,-.02,0,0,.78,.316,.248,.045),R(ud,-.04,-.145,0,.62,.17,.223),R(LS,-.5,.02,0,.37,.35,.256),R(ud,-.79,.078,0,.135,.226,.212,.28),R(vl,-.904,.211,0,.17,.093,.075,-.56),R(ua,.61,.253,0,.255,.52,.192,-.63+.09*P),R(ud,.722,.196,0,.166,.39,.181,-.6),R(ld,.96,.635,0,.29,.174,.156,-.22),R(ua,1.14,.556,0,.238,.112,.133,-.29),R(_s,1.327,.515,0,.081,.081,.115);for(let F of[-1,1]){R(_s,1.036,.68,.149*F,.037,.038,.022),R(ua,.77,.812,.174*F,.182,.069,.082,-.65);let B=[.51,1.36,.39*F],W=[.655,1.144,.33*F];H(6043681,[.91,.739,.074*F],W,.036),H(6505254,W,B,.025),H(6505254,W,[.807,1.361,.346*F],.024),H(6505254,[.78,.974,.204*F],[.979,1.19,.23*F],.023);for(let Y of[-1,1]){let le=w+Y*1.21+F*.45,xe=Y*.48,G=.156*F,se=xe+.29*la(le)-Y*.116,de=xe+.49*la(le-.57),z=Math.max(y-V+.04,-.92+.31*Math.max(0,_l(le))+.115*P),K=F>0?ld:6239009;R(F>0?ua:ld,(se+xe)/2,-.156,G,Y<0?.183:.126,.33,.106,(se-xe)*1.77),H(K,[xe,-.073,G],[se,-.47,G],.073),H(K,[se,-.47,G],[de,z,G],.044),R(_s,de+.033,z,G,.088,.055,.062)}}x(l,16777215,E,y+.038,k,1.03,.33,1,0,0,-1.02)}function _(T,E,y,M,w){let L=T%2?1:-1;x(r,_s,E,y,-M,.09,.085,.24,0,.55*L),x(r,1648181,E-.088*L,y+.04,-M-.16,.083,.085,.105);for(let P of[-1,1]){let k=.22*_l(w),V=.22*la(w);x(r,2503491,E+k*P,y+V,-M,.296,.056,.166,w*P,0,.12);let R=w-.36;x(r,1517368,E+P*(k*2+.182*_l(R)),y+V*2+.182*la(R),-M+.067,.245,.035,.106,P*R,.21*P)}}let A=US(e);function S(T,E,y){if(e.visible=!!T.outdoors&&T.zone!==3,!e.visible)return;for(let w of i)w.count=0;dl(T,(w,L,P)=>b(T,w,L,P));let M=hl(T);M&&v(M),fl(T,_);for(let w of i)w.visible=w.count>0,w.visible&&(w.instanceMatrix.needsUpdate=!0,w.instanceColor.needsUpdate=!0);A.update(T,E,y)}return{update:S,reset:A.reset}}function US(n){let e=new st,t=600,i=new ct(new Float32Array(3*t),3),s=new ct(new Float32Array(t),1);e.setAttribute("position",i),e.setAttribute("radius",s);let r=new Rt({uniforms:{night:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`attribute float radius;varying float flake;
  void main(){vec4 v=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*v;
  gl_PointSize=clamp(radius*790./max(.1,-v.z),1.5,64.);flake=radius;}`,fragmentShader:`varying float flake;uniform float night;
  void main(){float r=length(gl_PointCoord-.5)*2.;
  float a=(1.-smoothstep(flake<.15?.49:.05,1.,r))*(flake<.15?.96:.37);
  gl_FragColor=vec4(mix(vec3(.96,.987,1.),vec3(.55,.78,1.),night),a);}`}),o=new zr(e,r);o.frustumCulled=!1,o.renderOrder=4,n.add(o);let a=new Set,c=[];function l(u,h,f){let d=u.start;for(let x of h)x.type!=="tree"||a.has(x)||-x.z-u.d>23||-x.z-u.d<12||to(x.x-u.x)>14.6||x.h<4||Ee(x.id)<.52&&to(x.x-u.x)>7||c.some(m=>to(m.o.z-x.z)<3&&Math.sign(m.o.x-u.x)===Math.sign(x.x-u.x))||(a.add(x),c.push({o:x,t:d,sign:Math.sign(u.x-x.x)}));for(let x of a)-x.z<u.d-1&&a.delete(x);let g=0;for(let x=c.length-1;x>=0;x--){let{o:m,t:p,sign:b}=c[x],v=d-p;if(v>1.86){c.splice(x,1);continue}for(let _=0;_<51&&g<t;_++){let A=v-.24*Ee(_+m.id),S=Ee(_*8+m.id);if(A<=0)continue;let T=m.h*(.53+.137*S)-A*A*(3.4+2.65*S);if(T<=0)continue;let E=m.x+b*(m.h*.112+A*(.27+Ee(_)*.97))+(Ee(_+8)-.5)*(.62+A);i.setXYZ(g,E,m.y+T,m.z+(Ee(_+31)-.5)*(.57+A)),s.setX(g++,(_%4===0?.33+A*.37:.048+.094*S)*Math.min(1,A*11,T*2))}}e.setDrawRange(0,g),i.needsUpdate=s.needsUpdate=!0,r.uniforms.night.value=f.night}return{update:l,reset(){c.length=0,a.clear(),e.setDrawRange(0,0)}}}var NS="./assets/textures/snow-bowl.webp";function rg(n,e,t){let i=new kr,s=new Ot(32,1,.05,30),r=new Pi(16775147,2.25),o=new Pi(13035519,2.4);r.position.set(-4,5,-3),o.position.set(3,2,2),i.add(r,o,new Wr(15135999,13098228,1.63));let a=n.domElement,c=new rt(new mn(2.5,3.5),new Rt({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=(uv-.5)*2.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;void main(){float k=dot(v,v);float str=(.42*exp(-4.6*k)+.41*exp(-44.*v.x*v.x-4.*v.y*v.y))*(1.-smoothstep(.42,1.,k));gl_FragColor=vec4(.04,.18,.31,str);}"}));c.rotation.x=-Math.PI/2,i.add(c);let l=new It;i.add(l);for(let g of[-1,1]){let x=Array.from({length:28},(b,v)=>new O(g*.198+.14*Math.sin(v*.19),.008+.009*Math.sin(v*.5),.7+v*.085)),m=new rt(new Bc(new Yo(x),40,.05,6,!1),new St({vertexColors:!0})),p=m.geometry.attributes.position.count;m.geometry.setAttribute("color",new ct(new Float32Array(p*3),3)),l.add(m)}let u=new Se,h=!0;function f({outfit:g,ski:x,look:m,focus:p},b,v,_){if(h){let y=document.getElementById("ridge");y.src||(y.src=NS),i.add(e.root),e.root.position.set(0,0,0),n.setClearColor(0,0),h=!1}let A=a.clientWidth,S=a.clientHeight;if(!A||!S)return;let T=Math.min(devicePixelRatio||1,2,Math.sqrt(154e4/A/S));(a.width!==Math.floor(A*T)||a.height!==Math.floor(S*T))&&(n.setPixelRatio(T),n.setSize(A,S,!1)),s.aspect=A/S,s.updateProjectionMatrix(),e.setGear(g,x,m),e.display(v?"boards":"full");let E=p==="cheer"?Math.max(0,Math.min(1,1.18-1.33*Math.cos(_*3.6))):0;if(e.update({showcase:!0,podium:E},_,1),l.visible=p==="trail",l.visible)for(let[y,M]of l.children.entries()){let w=M.geometry.attributes.color;for(let L=0;L<w.count;L++){let P=Math.floor(L/7)*.16+_*3;u.set(ws(m.trail,P,y?1:-1)||"#9bbad2").multiplyScalar(.82+.35*Math.sin(P*4)),w.setXYZ(L,u.r,u.g,u.b)}w.needsUpdate=!0}if(l.visible){let y=5.3*Math.max(1,.82/s.aspect);s.position.set(y*Math.sin(b)*.73,1.1+y*.66,.61-y*Math.cos(b)*.73),s.lookAt(0,.72,.61)}else if(v){let y=b-.98,M=1.245-.66*(1-Math.cos(y))*.5,w=4.48*Math.max(1,1/s.aspect),L=y-2.77;s.position.set(w*Math.sin(L)*Math.cos(M),.055+w*Math.sin(M),-.05-w*Math.cos(L)*Math.cos(M)),s.lookAt(0,.055,-.05)}else{let y={santa:.24,tux:.23,alien:.42,pirate:.26,panda:.27}[g]||0,M=p==="helmet"||p==="lens",w=p==="pack"||p==="dye",L=p==="glove",P=(L?1.4:M?1.65:w?2.57:p==="cheer"?4.62:4.2+y)*Math.max(1,.91/s.aspect),k=.119,V=L?1.02:M?1.582:w?1.245:p==="cheer"?1.01:.84+y*.25,R=L?.38:0,H=L?-.15:0;s.position.set(R+P*Math.sin(b)*Math.cos(k),V+P*Math.sin(k),H-P*Math.cos(b)*Math.cos(k)),s.lookAt(R,V,H)}n.render(i,s)}function d(){h||(e.display(),t.add(e.root),n.setClearColor(0,1),h=!0)}return{preview:f,restore:d}}var kS="./assets/textures/snow-bowl.webp";async function og(n){let e=await new Ii().loadAsync(kS);e.colorSpace=_t,e.minFilter=nn;let t=new Je,i=new _e,s=new Rt({uniforms:{day:{value:new _e},inside:{value:0},dusk:{value:0},squall:{value:n},pano:{value:e},basis:{value:t},focal:{value:i}},depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1,vertexShader:`
      uniform mat3 basis;
      uniform vec2 focal;
      varying vec3 ray;
      void main() {
        ray = basis * vec3(position.xy*focal,-1.);
        gl_Position = vec4(position.xy,1.,1.);
      }`,fragmentShader:`
      varying vec3 ray;
      uniform sampler2D pano;
      uniform vec3 squall;
      uniform float dusk,inside; uniform vec2 day;
      void main(){
        vec3 v=normalize(ray);
        vec2 angles=degrees(vec2(atan(v.x,-v.z),asin(clamp(v.y,-1.,1.))));
        vec2 uv=vec2(.5+angles.x/153.,(angles.y+57.)/60.);
        vec3 slope=texture2D(pano,uv).rgb;
        float above=smoothstep(.0,.53,v.y);
        vec3 sky=mix(vec3(.78,.9,1.),vec3(.12,.375,.705),above);
        float rim=pow(max(0.,dot(v,normalize(vec3(-.67,.52,.39)))),7.);
        sky+=vec3(.76,.64,.49)*rim;
        float uphill=smoothstep(-.85,-.1,v.z)+smoothstep(-.16,.045,v.y);
        vec3 viewColor=mix(slope,sky,min(1.,uphill));
        // When the weather closes in, only a hint of the far bowl remains.
        vec3 cloud=mix(vec3(.18,.29,.43),vec3(.39,.52,.67),smoothstep(.04,.56,-v.y));
        float warmth=day.x*(1.-.85*squall.x);
        float glow=exp(-.014*length((angles-vec2(14.,-21.))*vec2(2.4,4.2)));
        float air=smoothstep(-37.,-9.,angles.y);
        viewColor*=mix(vec3(1.),vec3(1.08,1.02,.95),day.y);
        vec3 alpenglow=mix(viewColor*vec3(1.37,.57,.45),vec3(.37,.17,.34),.27);
        alpenglow+=vec3(1.,.39,.076)*glow*(.33+air*.86);
        alpenglow+=vec3(.28,.033,.016)*air;
        viewColor=mix(viewColor,alpenglow,warmth);
        if(dusk>0.){
          float a=angles.x*.049,t=squall.z*.46;
          float y=angles.y*.06+.09*sin(.4*t+a);
          vec3 polar=viewColor*vec3(.09,.15,.34)+vec3(.008,.013,.067);
          float skyBand=smoothstep(-2.45,-1.35,y+.16*sin(a*6.)+.07*sin(a*15.));
          polar=mix(polar,vec3(.015,.021,.112)+slope*vec3(.027,.08,.17),.94*skyBand);
          vec2 pix=floor(angles*1.51);
          float spark=1.-smoothstep(.03,.28,length(fract(angles*1.51)-.5));
          float stars=fract(sin(dot(pix,vec2(31.487,12.21)))*3274.23);
          polar+=vec3(.84,.94,1.)*smoothstep(.975,1.,stars)*skyBand*spark;
          for(int i=0;i<3;i++){
            float fi=float(i),wave=a+fi+t*.23;
            float h=y+1.97-.34*fi+.34*sin(wave*1.8)+.11*sin(4.*wave+t*.2)+.037*sin(13.*wave);
            float curtain=smoothstep(-.08,.135,h)*exp(-max(0.,h)*3.18);
            float folds=.87+.067*sin(wave*53.+h*.8)+.087*sin(wave*115.-t);
            vec3 hue=mix(vec3(.025,1.27,.73),vec3(.54,.1,1.04),smoothstep(.03,.78,h+.18*fi));
            polar+=curtain*hue*folds*(.74+.25*sin(a*3.+fi+t));
          }
          viewColor=mix(viewColor,polar,dusk);
          cloud*=mix(1.,.23,dusk);
        }
        gl_FragColor=vec4(mix(mix(viewColor,cloud,.93*squall.x),vec3(.076,.407,.68),inside),1.);
        #include <colorspace_fragment>
      }`}),r=new rt(new mn(2,2),s);r.frustumCulled=!1,r.renderOrder=9500;let o=new on(0,0,0,"YXZ"),a=new Ze;return{root:r,update(c,l,u,h){s.uniforms.inside.value=hs.smoothstep(u,1992,2001)*(1-hs.smoothstep(u,2720,2760)),s.uniforms.dusk.value=h.night,s.uniforms.day.value.set(h.evening,h.dawn),o.setFromQuaternion(c.quaternion,"YXZ"),o.y*=.86,t.setFromMatrix4(a.makeRotationFromEuler(o)),i.set(1/c.projectionMatrix.elements[0],1/c.projectionMatrix.elements[5])}}}var FS=2*Math.PI,{sin:wn,cos:bl}=Math,Sl=1453384,wl=1057337,ag=15399167,hd=16722708,Di=new Se,no=class{constructor(){Ma(this,"positions",[]);Ma(this,"colors",[]);Ma(this,"normals",[])}add(e,t,i=0,s=0,r=0,o=0,a=0,c=0){e.index&&(e=e.toNonIndexed()),o&&e.rotateX(o),a&&e.rotateY(a),c&&e.rotateZ(c),e.translate(i,s,r);let{position:l,normal:u}=e.attributes;this.positions.push(...l.array),this.normals.push(...u.array),Di.set(t);for(let h=0;h<l.count;h++)this.colors.push(Di.r,Di.g,Di.b);return this}box(e,t,i,s,r,o,a,c=0){return this.add(new In(e,t,i),s,r,o,a,0,0,c)}rod(e,t,i,s,r,o,a=10){return this.add(new rs(e,e,t,a),i,s,r,o)}panel(e,t,i,s,r=.004){let o=new Zo;for(let a=0;a<e.length;a+=2)o[a?"lineTo":"moveTo"](e[a],e[a+1]);return o.closePath(),this.add(new Nc(o,{depth:t,bevelEnabled:!!r,bevelSize:r,bevelThickness:r,bevelSegments:1}),i,0,0,s)}build(){let e=new st;return e.setAttribute("position",new Xe(this.positions,3)),e.setAttribute("normal",new Xe(this.normals,3)),e.setAttribute("color",new Xe(this.colors,3)),e}};function OS(n,e){let t=new no,i=n==="coin",s=n==="shield",r=i?16762880:s?52479:16731159,o=i?11359495:s?538491:10097205,a=i?16777117:s?10289151:16762766,c=i?15633408:s?39908:16742721,l=[[.31,-.063,o],[.345,-.052,r],[.36,-.032,r],[.36,.032,o],[.345,.051,r],[.321,.066,a],[.281,.066,r],[.27,.057,a],[.258,.031,o]];for(let u=1;u<l.length;u++){let[h,f]=l[u-1],[d,g,x]=l[u],m=f===g?new Fc(d,h,e):new rs(d,h,g-f,e,1,!0).rotateX(Math.PI/2);t.add(m,x,0,0,(f+g)/2)}if(t.add(new rs(.259,.32,.094,e),c,0,0,-.016,Math.PI/2),i){let u=[];for(let h=0;h<10;h++){let f=h*FS/10,d=h%2?.115:.222;u.push(wn(f)*d,bl(f)*d-.013)}t.panel(u.map((h,f)=>f%2?h-.013:h),.014,12936704,.033,0).panel(u,.037,16765468,.05,0).panel(u.map(h=>h*.97),.001,16772469,.094,0)}else if(s){let u=[0,.205,.187,.14,.171,-.043,.109,-.155,0,-.223,-.109,-.155,-.171,-.043,-.187,.14];t.panel(u,.028,538491,.036,.014).panel(u,.014,15925247,.073,.005).panel(u.map(h=>h*.79),.008,52991,.096).panel([-.115,-.003,-.073,.033,-.022,-.018,.082,.09,.119,.055,-.022,-.094],.012,16777215,.113)}else{t.add(new Oc(.146,.06,8,18,Math.PI),14750240,0,-.018,.084,0,0,Math.PI);for(let u of[-.146,.146])t.rod(.06,.107,15406367,u,.032,.084),t.rod(.061,.061,16776431,u,.113,.084),t.rod(.062,.025,Sl,u,.156,.084)}return t.build()}function ug(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e;let s=i.getContext("2d");t(s);let r=new Vr(i);return r.colorSpace=_t,r.anisotropy=4,r}function BS(){let n=new no;n.rod(.037,3.84,Sl,0,1.68,0).rod(.05,.77,hd,0,.225,0).rod(.053,.198,wl,0,.109,0).rod(.042,.146,14609145,0,.683,0).rod(.049,.13,wl,0,3.55,0);for(let e of[.87,1.05,2.32,3.43])n.rod(.048,.038,7705262,0,e,0);return n.build()}function zS(){let n=ug(256,768,a=>{let c=a.createLinearGradient(0,0,256,760);c.addColorStop(0,"#ff4527"),c.addColorStop(.54,"#f92418"),c.addColorStop(1,"#cd1022"),a.fillStyle=c,a.fillRect(0,0,256,768);let l=(u,...h)=>{a.fillStyle=u,a.beginPath();for(let f=0;f<h.length;f+=2)a.lineTo(h[f],h[f+1]);a.closePath(),a.fill()};for(let u of[0,1]){let h=33+u*100;l("#fffef7",h,242,h+84,343,h,444,h,366,h+22,343,h,320)}a.fillStyle="#fff1d4",a.fillRect(0,688,256,7),a.fillStyle="#ffad22",a.fillRect(0,708,256,31),a.fillStyle="#91112a",a.fillRect(0,758,256,10),a.fillStyle="#fc9171",a.fillRect(0,9,256,5),a.fillStyle="#ab1821",a.fillRect(2,0,9,768),l("#fffaf5",52,124,95,75,112,94,149,49,210,124,177,124,150,94,125,124,104,124,94,112,84,124)}),e=new Hn({map:n,side:bt,emissive:10323333,emissiveMap:n}),t=17,i=15,s=new mn(1,1,t,i),r=s.attributes.position;r.setUsage(Dn);let o=a=>{for(let c=0,l=0;c<=i;c++)for(let u=0;u<=t;u++,l++){let h=u/t,f=c/i,d=3.59-.39*h**4,g=.82+.16*h,x=wn(7*h-3.8*a+2*f);r.setXYZ(l,.016+.84*h+.013*h*x,d+(g-d)*f+.023*h*x,h*(.101*wn(7*h+3*f-3*a)+.086*wn(4*a+2*f)+.043*wn(15*h+4*f-5*a))-.035*h)}r.needsUpdate=!0,s.computeVertexNormals()};return o(0),{geo:s,mat:e,wave:o}}function cg(n){let e=[],t=[],i=[],s=n?2:6.4,r=n?.82:2.05,o=n?2:0,a=[[0,1,1],[.6,1,1],[1.2,1,1],[1.45,1,.99],[1.6,1,.96],[1.71,1.004,.93],[1.74,1.01,.83],[1.78,1.012,.84],[1.82,1.02,.97],[1.93,1.036,1.07],[2.03,1.028,1.02],[2.13,.985,.92],[2.22,.904,.82],[2.33,.73,.83],[2.54,.39,.84],[2.72,.15,.88],[2.9,.048,.95],[3.18,-.052,1]],c=a.slice(1).reverse().map(([h,f,d])=>[-h,f,d]).concat(a),l=[];for(let h=0;h<24;h++){let f=h/24;l.push([f,f*(n?1:f),1])}l.push([.974,n?.974:.949,.94],[.986,n?.986:.972,.73],[.995,n?.995:.99,.84],[1,1,1.07],[1.007,.994,.95],[1.02,.954,.76],[1.06,.69,.7],[1.12,.14,.78],[1.18,-.08,.92]);for(let[h,f,d]of l)for(let[g,x,m]of c){let p=Math.max(0,Math.abs(g)-1.76),b=g*(n?.46:1)+p*(.034*wn(h*12+g*4)+.04*bl(h*6-3*g)),v=.035*p*(wn(17*h+g)+.63*bl(22*h-2*g)),_=f*r*x+v-Math.max(0,1-h*10)*.025-p*.024,A=1+(m*d-1)*Math.min(1,h*3),S=e.length/3,T=c.length;e.push(b,_,s*(1-h)-o),i.push(A,.39+.61*A,.82+.18*A),S>=T&&S%T&&t.push(S-T-1,S-T,S,S-T-1,S,S-1)}let u=new st;return u.setAttribute("position",new Xe(e,3)),u.setAttribute("finish",new Xe(i,3)),u.setAttribute("offset",new Xe(new Float32Array(e.length/3),1)),u.setIndex(t),u}function VS(){let n=new no;for(let e of[-1.94,1.94])n.rod(.038,1.1,wl,e,2.45,.13).rod(.047,.69,hd,e,2.84,.13).rod(.049,.145,15858431,e,2.93,.13).rod(.05,.065,1517624,e,3.18,.13);return n.build()}function HS(){let n=new no,e=[[-.18,.64,1124677],[-.185,.726,16007968],[-.185,.772,860473],[-.17,.805,5600143],[-.151,.82,15267324],[-.122,.82,5402246],[-.097,.82,1783114],[.078,.82,2309974],[.111,.82,6915483],[.151,.82,15333117],[.17,.805,5928074],[.185,.772,1320250],[.185,.726,16730405],[.18,.64,1124677]],t=[1.83,1.91,2,2.19,2.26,2.37,2.47];for(let o=2.7;o<20.55;o+=.36)t.push(o);t.push(20.61,20.73,20.8,21,21.06);let i=[];function s(o,a){let[c,l]=e[o],u=Math.max(0,2-a,a-21);i.push(c,l-u,-a)}for(let o=1;o<t.length;o++){let a=t[o-1],c=t[o],l=a<2.19||a>=20.8,u=a===2.26||a===20.61;for(let h=0;h<e.length;h++){let f=(h+1)%e.length,d=l?hd:u?ag:e[h][2];s(h,a),s(f,a),s(f,c),s(h,a),s(f,c),s(h,c),Di.setHex(d);for(let g=0;g<6;g++)n.colors.push(Di.r,Di.g,Di.b)}}n.positions.push(...i),n.box(.34,.14,.02,Sl,0,.681,-21.06);for(let o=2.46;o<21;o+=3.01)n.box(.21,.84,.145,Sl,0,.263,-o).box(.22,.28,.154,15152664,0,.313,-o).box(.24,.042,.159,ag,0,.44,-o).box(.38,.135,.343,wl,0,.031,-o).box(.335,.103,.33,3230049,0,.6,-o);let r=n.build();return r.deleteAttribute("normal"),r.computeVertexNormals(),r}function GS(n,e,t){let i=Qc(el(t));i.vertexShader=`attribute vec3 finish; varying vec3 vFinish;
`+i.vertexShader.replace("void main(){","void main(){vFinish=finish;"),i.fragmentShader=`varying vec3 vFinish;
`+i.fragmentShader.replace("#include <tonemapping_fragment>",`gl_FragColor.rgb*=vFinish;
#include <tonemapping_fragment>`);let s=new os({vertexColors:!0,shininess:32,specular:7307153,side:bt});Mn(s);let r={rail:[cg(!0),HS()],ramp:[cg(!1),VS()]},o=new Map;function a(c){let{d:l,u,type:h}=c,f=r[h].map((d,g)=>{let x=d.clone(),m=x.attributes.position,p=new Map;for(let v=0;v<m.count;v++){let _=u+m.getX(v),A=m.getZ(v)-l,S=Be(-A)+_,T=_*1e3+A;p.has(T)||p.set(T,e(S,A)),m.setXYZ(v,S,p.get(T)+m.getY(v),A),g||x.attributes.offset.setX(v,_)}x.computeVertexNormals();let b=new rt(x,g?s:i);return b.name=h+(g?" hardware":" groomed snow"),b.castShadow=!0,b.receiveShadow=!0,n.add(b),b});o.set(c,f)}return c=>{for(let[l,u]of o)if(!c.includes(l)){for(let h of u)n.remove(h),h.geometry.dispose();o.delete(l)}for(let l of c)(l.type==="ramp"||l.type==="rail")&&!o.has(l)&&a(l)}}function lg(n){let e=ug(128,128,t=>{let i=t.createRadialGradient(64,64,1,64,64,64);i.addColorStop(0,"#fff"),i.addColorStop(.38,n?"#ffffff62":"#ffffffbf"),i.addColorStop(.62,"#ffffff28"),i.addColorStop(1,"#ffffff00"),t.fillStyle=i,t.fillRect(0,0,128,128),n&&(t.fillStyle="#ffffff",t.beginPath(),t.moveTo(64,1),t.quadraticCurveTo(68,60,120,64),t.quadraticCurveTo(68,68,64,127),t.quadraticCurveTo(60,68,8,64),t.quadraticCurveTo(60,60,64,1),t.fill())});return new St({map:e,depthWrite:!1,transparent:!0,opacity:n?1:.36})}async function hg(n,e,t,i=!1){let s=[],r=GS(n,e,t);function o(S,T,E,y){let M=new gn(T,E,y);return M.name="course "+S,M.count=0,M.frustumCulled=!1,M.instanceMatrix.setUsage(Dn),n.add(M),s.push(M),M}let a=new Hn({vertexColors:!0}),c=new os({vertexColors:!0,shininess:34,specular:16768940,emissive:6961152,side:bt}),l=new os({vertexColors:!0,shininess:19,specular:5920353}),u=zS(),h=o("flag",u.geo,u.mat,32),f=o("poles",BS(),a,32),d={};for(let S of["coin","magnet","shield"])d[S]=o(S,OS(S,i?16:32),S==="coin"?c:l,S==="coin"?192:16);let g=new mn(1,1),x=o("halo",g,lg(!1),224),m=o("sparkles",g,lg(!0),224);m.renderOrder=3;for(let S of new Set(s.map(T=>T.material)))Mn(S);let p=new Ze,b=new on,v=new O;function _(S,T,E,y,M=0,w=0,L=0,P=1,k=null){S.count>=S.instanceMatrix.count||(p.makeRotationFromEuler(b.set(M,w,L,"XYZ")),P!==1&&p.scale(v.setScalar(P)),p.setPosition(T,E,y),k!==null&&S.setColorAt(S.count,Di.set(k)),S.setMatrixAt(S.count++,p))}function A(S,T=0,E=null){r(S);for(let y of s)y.count=0;for(let y of S){let{x:M,z:w,type:L}=y,P=e(M,w);if(L==="flag"){let k=S.find(R=>R.type==="flag"&&R.z===w&&R.x!==M),V=k?M<k.x:M<0;_(f,M,P,w),_(h,M,P,w,0,V?-.08:Math.PI+.08)}else if(d[L]){let k=L==="coin",V=M*.44-w*.29,R=T*2.9+V,H=P+(y.h??.96)+.043*wn(R),F=k?.44*wn(T*3+V):.24*wn(R);_(d[L],M,H,w,-.65,F,k?.038*wn(T*2.6+V):.08*wn(R));let B=1-xo(32,78,(E?.position.z??w)-w);if(!B)continue;_(x,M,H-.025,w-.093,-.52,0,0,(1.41+.1*wn(R))*B,k?16760576:L==="magnet"?16730909:58623);let W=Math.max(0,bl(2*R));W>.03&&_(m,M+.187,H+.286,w+.089,-.52,0,.235*wn(R),.283*W*B)}}h.count&&u.wave(T);for(let y of s)y.visible=y.count>0,y.instanceMatrix.needsUpdate=!0,y.instanceColor&&(y.instanceColor.needsUpdate=!0)}return{update:A}}var WS="./assets/textures/pines.webp",XS="./assets/textures/forest.webp",ha=Math.PI*2;function fd(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}function dg(){let n=[],e=[],t=[],i=[],s=new Se,r=(c,l,u,h=16777215,f=1,d=.25,g=.75)=>(n.push(c,l,u),t.push(d,g),s.setHex(h),e.push(s.r*f,s.g*f,s.b*f),n.length/3-1);function o(c,l,u){let h=n.length/3;for(let f=0;f<c;f++)l(f,ha*f/c);if(u!=null)for(let f=0;f<c;f++){let d=(f+1)%c;i.push(u+f,h+f,h+d,u+f,h+d,u+d)}return h}function a(c=!1){let l=new st;l.setAttribute("position",new Xe(n,3)),l.setAttribute("color",new Xe(e,3)),l.setAttribute("uv",new Xe(t,2)),l.setIndex(i);let u=c?l.toNonIndexed():l;return u.computeVertexNormals(),u}return{vertex:r,ring:o,idx:i,done:a}}function qS(n,e){let t=fd(n),{vertex:i,idx:s,ring:r,done:o}=dg(),a=t()*.04-.02,c=t()*.04-.02,l=null;for(let f of[-.08,.025,.18,.38,.7,.992]){let d=(1-f)*.021*(f<.04?1.48:1);l=r(e===2?5:8,(g,x)=>{let m=d*(1+.16*(g%2));i(Math.cos(x)*m+a*f,f,Math.sin(x)*m+c*f,g%3===0?6767412:4599078,f<.12?.83:.6)},l)}let u=.289+t()*.034,h=t()*ha;for(let f=0;f<16;f++){let d=.254+.742*f/15,g=f<4?10:f<10?8:f<14?7:5,x=h+ha*.618*f;for(let m=0;m<g;m++){let p=x+ha*(m+.36*(t()-.5))/g,b=Math.cos(p),v=Math.sin(p),_=(.016+u*Math.pow(1-d,.72))*(.86+.25*t()),A=f===15?.027:_,S=(.05+.293*A)*(.73+.44*t()),T=(t()-.5)*A*.31,E=f>12?3:Math.floor(t()*4),y=f===15?.999:d+.021*(t()-.5);if(e===2&&f%2===0||e>0&&m%3===0)continue;let M=e===0?3:e===1?2:1,w=(e>0?.58:.44)*A,L;for(let P=0;P<=M;P++){let k=P/M,V;for(let R=-1;R<=1;R++){let H=R*w*(.47+.66*Math.sin(2.45*k)),F=H+T*(k*k),B=k*A-.004,W=y-S*k-.075*A*Math.sin(Math.PI*k)-Math.abs(H)*.41,Y=(.312+.884*k)*(R===0?1:.84)*(.92+.15*Math.cos(p)),le=E%2*.5+.25+R*.249,xe=1-Math.floor(E/2)*.5-.003-.495*k,G=i(a*d+b*B-v*F,W,c*d+v*B+b*F,16777215,Y,le,xe);R===-1&&(V=G)}if(P>0)for(let R=0;R<2;R++)s.push(L+R,L+R+1,V+R,V+R,L+R+1,V+R+1);L=V}}}return o()}function YS(){let n=fd(7328),e=256,t=new Float32Array(e*e),i=new Uint8ClampedArray(e*e*4);for(let r=4;r<=e;r*=2){let o=r-1,a=e/r,c=Float32Array.from({length:r*r},()=>2*n()-1),l=Math.pow(r/4,-.57);for(let u=0;u<e;u++){let h=Math.floor(u/a),f=u/a-h,d=h*r,g=(h+1&o)*r;for(let x=0;x<e;x++){let m=Math.floor(x/a),p=x/a-m,b=m+1&o;t[u*e+x]+=l*((c[d+m]*(1-p)+c[d+b]*p)*(1-f)+(c[g+m]*(1-p)+c[g+b]*p)*f)}}}for(let r=0;r<e;r++)for(let o=0;o<e;o++){let a=r*e+o,c=t[a],l=t[(o+13&255)*256+(r+87&255)],u=148+c*39+(n()-.5)*66+(c-t[r*e+(o+2&255)])*221;u+=Math.abs(c+.14)<.082?65:0,u-=Math.abs(l+.3)<.084?101:0,i.set([u+l*13,u+l*5,u-l*9,255],a*4)}let s=new ai(new Uint8Array(i.buffer),e,e,sn);return s.wrapS=s.wrapT=Qn,s.minFilter=nn,s.magFilter=Vt,s.generateMipmaps=!0,s.needsUpdate=!0,s}function fg(n,e){let t=fd(n),{vertex:i,ring:s,done:r}=dg(),o=[],a=[],c=[],l=[],u=null,h=(t()-.5)*.57;for(let _=0;_<e;_++){c.push((_+t()*.48)*ha/e);let A=c[_];o.push(.9+.19*t()+.065*Math.sin(3*A)+.042*Math.sin(5*A)),a.push((t()-.5)*.21+Math.cos(A)*h),l.push(.047+t()**2*.22)}let f=.726+(t()-.5)*.21;for(let[_,A,S]of[[-.57,.78,3227218],[.04,.86,6712958],[.22,.82,9474456],[.34,.84,8749707],[.48,.76,10197399],[.56,.79,7433841],[f,.645,7303800]])u=s(e,T=>{let E=c[T],y=A*o[T]*(.927+.146*t()),M=y*Math.cos(E)+_*.115,w=_+a[T]+(t()-.5)*.096,L=y*Math.sin(E)*.83;i(M,w,L,S,.62+t()*.67,M+.58*L,.23*M+1.6*w-.35*L)},u);let d=e*7;for(let[_,A,S,T]of[[f-.021,.633,1,4740466],[f,.733,.83,11980517],[f+.08,.72,.39,15332863],[.908,.511,.06,15923455],[.978,.236,0,16579839],[1,.001,0,16777215]])u=s(e,E=>{let y=c[E],M=A*o[E],w=_+a[E]*A*.93-S*l[E]+.024*Math.sin(y*3.7)*A,L=M*Math.cos(y)+.075,P=M*Math.sin(y)*.83;i(L,w,P,T,.986+.038*Math.sin(y*5.4),L+.58*P,.23*L+1.6*w-.35*P)},u);let g=r(),x=g.toNonIndexed(),m=x.attributes.normal,p=new O,b=new O,v=new Float32Array(m.count);x.computeVertexNormals();for(let _=0;_<m.count;_++){let A=g.index.getX(_),S=A>=d;v[_]=S?1:0,p.fromBufferAttribute(g.attributes.normal,A),b.fromBufferAttribute(m,_).lerp(p,S?.94:.21).normalize(),m.setXYZ(_,b.x,b.y,b.z)}return x.setAttribute("ice",new ct(v,1)),x}function Al(n,e,t,i){let s=new gn(e,t,i);return s.frustumCulled=!1,s.count=0,s.instanceMatrix.setUsage(Dn),n.add(s),s}async function pg(n,e=!1){let t=await new Ii().loadAsync(XS);t.colorSpace=_t;let i=new Hn({map:t,vertexColors:!0,side:bt,alphaTest:.39}),s=new Hn({vertexColors:!0,side:bt,map:YS()});s.onBeforeCompile=y=>{y.vertexShader=`attribute float ice;varying float cap;
`+y.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
cap=ice;`),y.fragmentShader=`varying float cap;
`+y.fragmentShader.replace("#include <map_fragment>",`
      vec3 strata=texture2D(map,vMapUv).rgb;
      vec3 snowcap=vec3(.938, .961, .984)+.065*(strata-vec3(.5));
      diffuseColor.rgb*=mix(strata,snowcap,smoothstep(.09,.45,cap+strata.r*.17-.09));
    `)};let r=Array.from({length:2},(y,M)=>[117,6553,125766].map(w=>Al(n,qS(w,M),i,450))),o=[917,3412,67896].map(y=>Al(n,fg(y,e?12:21),s,110)),a=fg(2801,e?12:21),c=a.attributes.position,l=a.attributes.uv,u=a.attributes.color;for(let y=0;y<c.count;y++){let M=c.getX(y),w=c.getY(y),L=c.getZ(y),P=Math.sin(M*11+L*7.1+.43*w),k=1+P*.087,V=a.attributes.ice.getX(y);if(c.setXYZ(y,M*k+.14*w,w*(1+.14*M-.13*L)+.047*P,L*k),l.setXY(y,l.getX(y)*5,l.getY(y)*5),!V){let R=.81+.21*P;u.setXYZ(y,R*u.getX(y),R*u.getY(y),R*u.getZ(y))}}let h=a.attributes.normal.clone();a.computeVertexNormals();let f=new O,d=new O;for(let y=0;y<c.count;y++)a.attributes.ice.getX(y)&&(f.fromBufferAttribute(h,y),d.fromBufferAttribute(a.attributes.normal,y).lerp(f,.88).normalize(),a.attributes.normal.setXYZ(y,d.x,d.y,d.z));let g=Al(n,a,s,96),x=await new Ii().loadAsync(WS);x.colorSpace=_t;let m=new St({map:x,alphaTest:.42,side:bt}),p=[0,1,2].map(y=>{let M=new mn(.718,1.074);M.translate(0,.477,0);let w=M.attributes.uv;for(let P=0;P<w.count;P++)w.setX(P,(y+w.getX(P))/3);let L=Al(n,M,m,400);return L.name="Fir line",L});Mn(s),Mn(i,!0),Mn(m,!0);for(let y of[...r.flat(),...p]){y.renderOrder=p.includes(y)?-3:r[1].includes(y)?-2:-1,y.castShadow=!p.includes(y);let M=new Pn(new Float32Array(y.instanceMatrix.count*2),2);y.geometry.setAttribute("lodBand",M.setUsage(Dn))}let b=[...r.flat(),...o,g,...p],v=new Ze,_=new ks,A=new pn,S={x:0,y:0,z:0};function T(y,M,w){y.count>=y.instanceMatrix.count||(y.geometry.attributes.lodBand.setXY(y.count,M,w),y.setMatrixAt(y.count++,v))}function E(y,M,w=!1){let L=M?.position||M||S;M?.isCamera&&(M.updateMatrixWorld(),_.setFromProjectionMatrix(v.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse)));for(let P of b)P.count=0;for(let P of y){let{x:k,z:V,h:R,type:H,id:F=0}=P,B=P.y,W=ap(L.z-V),Y=H==="tree";if(M?.isCamera&&!P.tip&&(A.center.set(k,B-W+R*.49,V),A.radius=R*(Y?.76:P.cliff?2.1:1.55),!_.intersectsSphere(A)&&(w||k<L.x||L.z-V>38||(A.center.x-=R*.54,A.center.y-=R*.45,A.center.z+=R*.25,A.radius+=R*.57,!_.intersectsSphere(A)))))continue;let le=(k-L.x)**2+(B-L.y)**2+(V-L.z)**2,xe=Math.abs(Math.floor(F))%3,[G,se]=Y?cp(Math.sqrt(le),w,P.moving||P.tip):[0,1],de=se>0?F*2.39996323:Math.atan2(L.x-k,L.z-V),z=Math.sin(de)*R,K=Math.cos(de)*R,Q=Y?1+.106*Math.sin(F):P.cliff?1.17+.19*Math.sin(F):.98+.173*Math.cos(F*.137),ne=Y?1:P.cliff?1.21:.92+.14*Math.sin(F*2),ie=Y||!P.cliff?0:.16*R*Math.cos(F);if(v.set(K*Q,ie,z*ne,k,0,R,0,B,-z*Q,0,K*ne,V,0,0,0,1),P.tip){let I=Math.sin(P.tip),q=Math.cos(P.tip);v.set(K*Q*q,-I*R,z*ne*q,k,K*Q*I,R*q,z*ne*I,B,-z*Q,0,K*ne,V,0,0,0,1)}if(!Y){let I=P.cliff?g:o[xe];I.count<I.instanceMatrix.count&&I.setMatrixAt(I.count++,v);continue}if(G>0&&T(r[0][xe],0,G),se>G&&T(r[1][xe],G,se),se<1){if(se>0){let I=Math.atan2(L.x-k,L.z-V),q=Math.sin(I)*R,N=Math.cos(I)*R;v.set(N*Q,0,q,k,0,R,0,B,-q*Q,0,N,V,0,0,0,1)}T(p[xe],se,1)}}for(let P of b)if(P.visible=P.count>0,P.visible){let k=P.geometry.attributes.lodBand;k&&(k.clearUpdateRanges(),k.addUpdateRange(0,P.count*2),k.needsUpdate=!0),P.instanceMatrix.clearUpdateRanges(),P.instanceMatrix.addUpdateRange(0,16*P.count),P.instanceMatrix.needsUpdate=!0}}return{update:E}}var Ui=(n,e=0,t=1)=>Math.max(e,Math.min(t,n)),io=(n,e,t)=>n+(e-n)*t,dd=(n,e)=>n-Math.floor(n/e)*e,Tl=.113,Xn=168,mg=[[-2.16,0,10929118,0],[-1.84,.008,11981804,.48],[-1.45,.033,15135487,.94],[-1.21,.047,16777215,1],[-1.04,.02,16383487,1],[-.97,.001,15660542,1],[-.84,-.027,11259118,1],[-.68,-.039,10075362,1],[-.51,-.043,11062506,1],[-.38,-.041,7905224,1],[-.22,-.045,11717862,1],[.12,-.046,8825548,1],[.42,-.045,7641024,1],[.61,-.043,5603246,1],[.78,-.037,4154506,1],[.91,-.021,3495804,1],[1.01,.007,6457779,1],[1.23,.041,12770034,1],[1.39,.046,16580095,.98],[1.71,.021,15792127,.9],[1.89,.009,11388385,.61],[2.18,0,8695508,0]].map(([n,e,t,i])=>({at:n,rise:e,c:new Se(t),alpha:i}));function Xs(n){return n.setUsage(Dn)}function ZS(n,e,t){let i=mg.length,s=2*i,r=new st,o=Xs(new ct(new Float32Array(Xn*s*3),3)),a=Xs(new ct(new Float32Array(Xn*s*4),4)),c=Xs(new ct(new Float32Array(Xn*s),1));r.setAttribute("position",o),r.setAttribute("surface",a),r.setAttribute("stamp",c);let l=Xs(new ct(new Float32Array(Xn*s),1));r.setAttribute("compressed",l);let u=12*(i-1),h=new Uint16Array(2*u*Xn);for(let y=0;y<2*Xn;y++){let M=y*u;for(let w=0;w<2;w++)for(let L=0;L<i-1;L++){let P=y%Xn*s+w*i+L,k=(y+1)%Xn*s+w*i+L;h[M++]=P,h[M++]=P+1,h[M++]=k,h[M++]=k,h[M++]=P+1,h[M++]=k+1}}r.setIndex(new ct(h,1)),r.setDrawRange(0,0);let f=new Rt({uniforms:{clock:{value:0},ambient:{value:new O(1,1,1)}},transparent:!0,depthWrite:!1,side:bt,forceSinglePass:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      uniform float clock;
      attribute vec4 surface;
      attribute float stamp,compressed;
      uniform vec3 ambient;
      varying vec4 light;
      void main(){
        vec4 eye=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*eye;
        // Keep the perspective silhouette of the depressed floor. Resolve
        // its depth against the uncut top of the underlying terrain tile.
        vec4 cover=projectionMatrix*modelViewMatrix*vec4(position+vec3(0.,compressed,0.),1.);
        gl_Position.z=min(gl_Position.z,gl_Position.w*cover.z/cover.w);
        light=vec4(surface.rgb*ambient,surface.a);
        light.a *= (1.-smoothstep(4.,12., clock-stamp)) * (1.-smoothstep(22.,38.,-eye.z));
        #include <logdepthbuf_vertex>
      }`,fragmentShader:`
      #include <common>
      #include <logdepthbuf_pars_fragment>
      varying vec4 light;
      void main(){
        #include <logdepthbuf_fragment>
        gl_FragColor=light;
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),d=new rt(r,f);d.name="Carved ski grooves",d.frustumCulled=!1,d.renderOrder=3,n.add(d);let g=0,x=0,m=0,p=!1,b=0,v=new Se;function _(y,M,w,L,P,k,V=1,R=0){let H=Math.cos(w),F=Math.sin(w),B=y-.17*F,W=M+.17*H,Y=Nt(-M)||Ft(-M)===3,le=.041*Math.sin(m*22)+.025*Math.sin(m*11);for(let xe=0;xe<2;xe++){let G=xe?1:-1;b&&v.set(ws(b,m,G));let se=Ui(-G*L),de=(.078+R*.164)*(1+le+.21*se+.105*Math.abs(L))*(Y?.83:1),z=B+G*P*H,K=W+G*P*F,Q=e(z,K),ne=(e(z+.12*H,K+.12*F)-e(z-.12*H,K-.12*F))/.24,ie=g*s+xe*i,I=.89+.16*t(),q=.73+t()*.6,N=.73+t()*.6;for(let ue=0;ue<i;ue++){let{at:ce,rise:pe,c:fe,alpha:we}=mg[ue],be=Math.max(Math.abs(ce)-.96,0),U=(pe<0?1:ce>0?N:q)*(1+se*.55)*(Y?.075:1)*(1+.32*R),C=ce*G<0,X=(C?Math.min(de,P*.48):de)*ce+Math.sign(ce)*be*(U-1)*(C?.009:.036),te=pe>.009?1:I;if(l.setX(ie+ue,Math.max(0,-pe*U)+.009),o.setXYZ(ie+ue,z+H*X,Q+ne*X+.006+pe*U,K+F*X),b&&Math.abs(ce)<1.21){let ae=b===4?Math.pow(.5+.5*Math.sin(m*4),10)*2:b===2?.38*Math.max(0,Math.sin(m*11)):0,Pe=(.62+.62*I)*Math.max(.28,1.12-Math.abs(ce)*.7)+ae,Me=Math.abs(ce)<.23?.34+.25*Math.sin(m*3):0;a.setXYZW(ie+ue,v.r*Pe+Me,v.g*Pe+Me,v.b*Pe+Me,we*V)}else a.setXYZW(ie+ue,fe.r*te,fe.g*te,fe.b*te,we*V*(Y?.16:1));c.setX(ie+ue,k)}}g=(g+1)%Xn,x=Math.min(x+1,Xn),p=!0}function A(y,M){b&&(M*=.14),f.uniforms.ambient.value.set(1-M*.82,1-M*.65,1-M*.38),f.uniforms.clock.value=y,p&&(p=!1,r.setDrawRange((g-x+Xn)%Xn*u,Math.max(0,x-1)*u),o.needsUpdate=a.needsUpdate=c.needsUpdate=l.needsUpdate=!0)}function S(){g=x=m=0,r.setDrawRange(0,0)}function T(y,M,w=1){_(y.x,y.z,y.yaw,y.lean,y.span,M,w,y.slide||0)}function E(y){m+=y}return{mark:T,commit:A,reset:S,advance:E,style:y=>b=y}}function KS(n,e){let s=new Wc,r=new mn(1,1);s.setIndex(r.index),s.setAttribute("position",r.attributes.position);let o=Xs(new Pn(new Float32Array(2036*3),3)),a=Xs(new Pn(new Float32Array(2036*4),4)),c=Xs(new Pn(new Float32Array(2036*2),2));s.setAttribute("anchor",o),s.setAttribute("shape",a),s.setAttribute("tone",c),s.instanceCount=0;let l=new Rt({transparent:!0,depthWrite:!1,vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      attribute vec3 anchor;
      attribute vec4 shape;
      attribute vec2 tone;
      varying vec2 uvLocal;
      varying vec3 face;
      void main(){
        vec4 eye=modelViewMatrix*vec4(anchor,1.);
        float r=shape.z;
        vec2 d=position.xy*shape.xy;
        eye.xy+=mat2(cos(r),sin(r),-sin(r),cos(r))*d;
        uvLocal=position.xy*2.;
        face=vec3(tone.x*smoothstep(.62,2.1,-eye.z),tone.y,shape.w);
        gl_Position=projectionMatrix*eye;
        #include <logdepthbuf_vertex>
      }`,fragmentShader:`
      #include <common>
      #include <logdepthbuf_pars_fragment>
      varying vec2 uvLocal;
      varying vec3 face;
      void main(){
        #include <logdepthbuf_fragment>
        float r=dot(uvLocal,uvLocal);
        float soft=max(0.,1.-r);
        float ice=1.-smoothstep(.49,.86,r);
        float falloff=mix(ice,soft*soft,face.z);
        vec3 color=mix(vec3(.50,.67,.87),vec3(1.),clamp(face.y+.16*uvLocal.y,0.,1.));
        gl_FragColor=vec4(color,falloff*face.x);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),u=new rt(s,l);u.frustumCulled=!1,u.name="Snow dust, flecks and ski spray",u.renderOrder=5,n.add(u);let h=Array.from({length:1580},()=>({x:e()*21,z:e()*24,y:e()*17,r:e(),phase:e()*6.28})),f=0,d=0,g=Array.from({length:456},()=>({}));function x(b,v,_,A,S,T,E,y,M){if(f>=g.length)return;let w=g[f++];w.x=b,w.y=v,w.z=_,w.vx=A,w.vy=S,w.vz=T,w.fluffy=y,w.size=(y?.13+e()*.14:.012+e()*.051)*(1+.32*E),w.theta=e()*6.28,w.spin=(e()-.5)*12,w.shade=M?.98:.45+e()*.65,w.lifetime=y?.34+e()*.26:.21+e()*.24,w.age=0}function m(b,v,_,A,S,T,E,y,M){o.setXYZ(d,b,v,_),a.setXYZW(d,A,S,T,E),c.setXY(d,y,M),d++}function p(b,v,_){d=0;let A=b.weather,S=A?.blizzard||0,T=A?.gust||0,E=A?.time??v,y=A?.fall??v,M=A?A.drift*13:v*.75,w=b.zone===3?0:(A?390:210)+1190*S;for(let L=0;L<w;L++){let P=h[L],k=dd(P.x-b.x+M*(.74+.45*P.r)+.35*Math.cos(P.phase+E),21)-10.5,V=dd(P.z-b.z+.19*E,24)-18,R=dd(P.y-b.y-(.94+P.r*.83)*y,17)-9,H=Ui((10.5-Math.abs(k))*.5)*Ui((8.5-Math.abs(R+.5))*.55)*Ui((12-Math.abs(V+6))*.5),F=.027+.064*P.r*P.r,B=S>.01?T*.88+.12*Math.cos(P.phase+E):P.phase;m(b.x+k,b.y+R,b.z+V,F,F*(1.17+S*.92),B,.12+P.r*.44,H*.93*Ui((w-L)*.014),1.18)}for(let L=f-1;L>=0;L--){let P=g[L];if(P.age+=_,P.age>P.lifetime){g[L]=g[--f],g[f]=P;continue}let k=P.age/P.lifetime,V=P.fluffy;P.x+=P.vx*_,P.y+=P.vy*_,P.z+=P.vz*_,P.vy-=_*(V?5.2:10.4);let R=P.size*(V?1+k*1.94:1-k*.45),H=(1-k*k)*(V?.5:.99);m(P.x,P.y,P.z,R,R*(V?.94:.76),P.theta+P.age*P.spin,V?1:.1,H,P.shade)}s.instanceCount=d,o.needsUpdate=a.needsUpdate=c.needsUpdate=!0}return{emit:x,update:p,reset(){f=s.instanceCount=0}}}function gg(n,e){let t=72951,i=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,s=ZS(n,e,i),r=KS(n,i),o=null,a=null,c=!0,l=0,u=0,h=0;function f(){s.reset(),r.reset(),o=a=null,c=!0,l=u=h=0,t=72951}function d(x,m,p){let b=Math.cos(x.yaw),v=Math.sin(x.yaw);for(let _=-1;_<=1;_+=2){let A=Ui(-_*x.lean),S=Ui((p||0)+A*1.4+.12*Math.abs(x.lean),0,1.7),T=Ui(m.speed/17,.3,1.4),E=p?Math.ceil(22+p*17):Math.floor(i()+T*(1.23+S*2.9));if(E)for(let y=0;y<E;y++){let M=.44+i()*.46,w=_*(x.span+.046+i()*.07),L=x.x+b*w-v*M,P=x.z+v*w+b*M,k=e(L,P)+.05,V=_*(.28+i()*(.59+S*2.38))*T,R=(.3+i()*1.82)*T,H=.25+i()*(.8+S*2.35),F=i()<.35;r.emit(L,k,P,b*V-v*R,H*.83,v*V+b*R,S,F,m.boost>0)}}}function g(x,m,p){s.style(x.look?.trail||0),l+=Math.max(p,0);let b=x.impact?.skid||0,v={x:x.x,z:x.z,yaw:x.yaw||0,lean:x.lean||0,span:x.skiSpan??.215,slide:b},_=!(x.grind||x.onRamp||x.air>.035);if(c){if(_){for(let A=82;A>=0;A--){let S=A*Tl;s.advance(Tl),s.mark({...v,x:x.x-S*Math.sin(v.yaw),z:x.z+S*Math.cos(v.yaw)},l)}a=v}c=!1}if(!_)a&&s.mark(a,l,0),u=Math.max(u,x.air||0),a=null;else if(!a||Math.hypot(a.x-x.x,a.z-x.z)>6)s.mark(v,l,0),s.mark(v,l),u>.15&&d(v,x,Ui(.65+u*.28,0,1.62)),u=0,a=v;else{let A=Math.hypot(a.x-x.x,a.z-x.z);if(A>=Tl){let S=Math.ceil(A/Tl);for(let T=1;T<=S;T++){let E=T/S,y={x:io(a.x,x.x,E),z:io(a.z,x.z,E),yaw:io(a.yaw,v.yaw,E),lean:io(a.lean,v.lean,E),span:io(a.span,v.span,E),slide:io(a.slide,v.slide,E)};s.advance(A/S),s.mark(y,l),h+=A/S,h>=.21&&x.speed>1&&(h-=.21,Nt(x.d)||d(y,x,0))}a=v}}if(x.hurt>0&&!(o?.hurt>0)&&_&&d(v,x,1.48),b>.1&&_&&p>0){let A=Math.ceil(130*b*p);for(let S=0;S<A;S++){let T=(i()-.5)*1.03;r.emit(x.x+T,x.y+.05,x.z+.28,T*5,i()*2,.4+i()*2,1.2,i()<.76,!1)}}o={hurt:x.hurt},s.commit(x.speed>0?l:0,Qr(x).night),r.update(x,m,Math.min(.1,p))}return{update:g,reset:f}}function xg(n){let e=new st,t=260,i=new Float32Array(t*12),s=new Float32Array(t*8),r=new Float32Array(t*4),o=[];for(let f=0;f<t;f++){s.set([-1,-1,1,-1,1,1,-1,1],f*8);let d=f*4;o.push(d,d+1,d+2,d,d+2,d+3)}let a=new ct(i,3).setUsage(Dn),c=new ct(r,1).setUsage(Dn);e.setAttribute("position",a),e.setAttribute("weight",c),e.setAttribute("uv",new ct(s,2)),e.setIndex(o);let l=new rt(e,new Rt({transparent:!0,depthWrite:!1,side:bt,forceSinglePass:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:"varying vec2 v; varying float a; attribute float weight; void main(){v=uv;a=weight;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v; varying float a;void main(){float edge=1.-smoothstep(.05,1.,dot(v,v));gl_FragColor=vec4(.16,.38,.63,edge*edge*a);}"}));l.frustumCulled=!1,l.renderOrder=1,n.add(l);let u=0;function h(f,d,g,x,m,p){if(u>=t)return;let b=u*4,v=Math.cos(m),_=Math.sin(m),A=Oe(f,d)+.022,S=ra(f,d),T=ti(f,d);for(let E=0;E<4;E++){let y=g*s[2*E],M=x*s[2*E+1],w=v*y-_*M,L=_*y+v*M;a.setXYZ(b+E,f+w,A+S*w+T*L,d+L),c.setX(b+E,p)}u++}return(f,d,g,x)=>{u=0;for(let m of d){let p=-m.z-f.d;if(m.cliff||p<-7||p>45||Math.abs(m.x-f.x)>26)continue;let b=m.type==="rock"?m.h*1.52:m.h*.32,v=ge((44-p)*.048);h(m.x,m.z,b,b*.8,0,.34*v),x&&p<37&&h(m.x-m.h*.28,m.z+m.h*.088,b*.93,b*.85,.08,.24*v*ge((37-p)*.079))}for(let m of g){let p=-m.z-f.d;if(p>30||p<(m.type==="rail"?-25:-4))continue;let b=ge((30-p)*.1);if(m.type==="ramp")h(m.x,m.z,3.3,1.34,0,.31*b);else if(m.type==="rail")for(let v=2.46;v<21;v+=3.01)h(Be(m.d+v)+m.u,m.z-v,.55,.41,0,.36*b);else h(m.x,m.z,.57,.37,0,.24*b/(1+m.h*.36))}if(h(f.x,f.z,.77,.84,f.yaw,.34/(1+f.air*3)),x&&h(f.x-.35-f.air*.18,f.z+.22,.97+.12*f.air,.52,-.2,.31/(1+.5*f.air)),f.air<.03)for(let m of[-1,1])h(f.x+Math.cos(f.yaw)*.215*m,f.z+Math.sin(f.yaw)*.215*m,.144,1.31,f.yaw,.4);e.setDrawRange(0,u*6),c.needsUpdate=a.needsUpdate=!0}}var{cos:yg,sin:so,atan:_g,abs:pd}=Math;async function vg(n,e){let t=new kr,i=new xc({canvas:n,context:e,antialias:!0,alpha:!0,powerPreference:"high-performance"}),s=new Ot(56,innerWidth/innerHeight,.12,310),r=e.getExtension("WEBGL_debug_renderer_info"),o=r&&/swiftshader|llvmpipe|software/i.test(e.getParameter(r.UNMASKED_RENDERER_WEBGL)),a=matchMedia("(pointer:coarse)").matches,c=lm(t,i,a||o);t.fog=new yc(14084345,_o),t.background=new Se(13231351);let l=new O;l.day=new O;let[u,h,f,d]=await Promise.all([ll(),og(l),pg(t,o),hg(t,Oe,l,o)]);t.traverse(I=>{I.isMesh&&!I.material.transparent&&(!I.name||/rail|poles|flag|ramp/.test(I.name))&&(I.castShadow=!0)});let g=jm(t),x=sg(t),m=ng(t),p=xg(t),b=fm(t,o,l),v=gg(t,Oe),_=new It,A=new It,S=new It,T=new O(0,1,0),E=new O;_.add(S),S.add(A),A.add(u.root),t.add(_,h.root);let y=new rt(new zs(1.16,24,18),new Rt({transparent:!0,depthWrite:!1,blending:ts,vertexShader:"varying float edge;void main(){vec4 cam=modelViewMatrix*vec4(position,1.);edge=max(0.,dot(normalMatrix*normal,-normalize(cam.xyz)));gl_Position=projectionMatrix*cam;}",fragmentShader:"varying float edge;void main(){gl_FragColor=vec4(.12,.87,1.,.038+.68*pow(1.-edge,3.));}"}));t.add(y);let M=matchMedia("(prefers-reduced-motion: reduce)"),w=new Sn,L=0,P=.2,k=0,V=1,R=1,H=!0;function F(){V=innerWidth/innerHeight;let I=Math.min(devicePixelRatio||1,2,Math.sqrt((a?161e4:263e4)/innerWidth/innerHeight))*R;i.setPixelRatio(I),i.setSize(innerWidth,innerHeight,!1),s.aspect=V,s.updateProjectionMatrix()}F();let B=new O,W=new Sn,Y=null;function le(I,q,N,ue){let ce=ge(I.start/2.05),pe=ce*ce*(3-2*ce),fe=ge((1.03-V)*1.65),be=_g(qr(I.d+3))*.84+I.yaw*.16,U=Ie=>Oe(Be(Ie)+I.u,-Ie),C=Oe(I.x,I.z),$=(U(I.d-3)-U(I.d+9))/12,X=(C-U(I.d+32))/32,te=ge(Bt($,X,.37),.38,1.04),ae=ge(I.boostRatio),Pe=I.sceneTime==null&&(I.cinematic??!M.matches),Me=sl(I,Pe),De=Me.yaw*(1-.14*fe);L=H?0:ei(L,be,5.4,N),P=H?te:ei(P,te,4.8,N),k=H?0:ei(k,ge(I.offsetV*.077,-.69,.69)*(1-.57*fe),7.4,N);let Ke=.68*(I.impact?.skid||0)+Bt(7.38,8.12,pe)+.45*fe+.49*ae+Me.distance,ye=L+De,Ne=k*(1-Me.focus*.84),Ge=_g(P)+Bt(.528,.476,pe)+fe*.027+Me.pitch,Ye=yg(Ge)*Ke,Re=so(Ge)*Ke,it=ge(I.air,0,5.3),et=Me.rolling*pe,pt=!Pe||M.matches?0:(I.impact?.shake||0)*.112,Z=Re+it*(.61+.155*Me.focus)+.17*Me.lead-.155*Me.spring;s.position.set(I.x-Ye*so(ye)-Ne+pt*so(q*55),C+Z+pt*so(q*76),I.z+Ye*yg(ye));let Le=Ge-Bt(.232,.249,pe)-it*.009-.024*Me.lead,he=Bt(Le,Math.atan2(Z-it-.87,Ye)-.052,Me.focus);s.rotation.set(-he,-ye-Ne*.084,et+pt*.111*so(q*38),"YXZ");let me=Bt(54+5*fe,56+5*fe,pe)+ae*(Pe?6:1.4)+it*.63+Me.lens;if(s.fov!==me&&(s.fov=me,s.updateProjectionMatrix()),I.sceneTime!=null&&pm(s,I,B,W),I.rear>0||I.ending>0&&Pe&&!I.missed){let Ie=I.ending>0?.3:1,Ue=5.68+fe*1.12,Qe=Be(I.d+Ue)+I.u*.87+1.36*Math.cos(I.start*.75);s.position.set(Qe,I.y-1.18+.56*Ie,I.z-Ue),s.lookAt(I.x,I.y+1.76+.49*Ie,I.z),s.fov=54+fe*8,s.updateProjectionMatrix()}s.updateMatrixWorld(),h.update(s,q,I.d,ue),H=I.sceneTime!=null}function xe(I,q,N){let ue=ti(I.x,I.z),ce=ra(I.x,I.z);I.onRamp&&(ue-=.640625*Math.sqrt(I.air/2.05)),I.grind&&I.air<.819&&(ue-=.41),I.air>0&&!I.onRamp&&!I.grind&&(ue-=ge(I.vy*.044,-.16,.4)),E.set(-ce,1,-ue).normalize(),_.position.set(I.x,I.y+.02-(I.missed?I.ending*8:0),I.z),_.quaternion.setFromUnitVectors(T,E),S.rotation.y=-I.yaw-(I.grindAngle||0),A.position.y=.85,A.rotation.set(I.flip,-I.spin,I.roll,"YXZ"),u.root.position.y=-.85,u.update(I,q,N);let pe=I.impact;pe&&(A.rotation.set(pe.pitch,pe.twist,pe.tilt,"YXZ"),u.root.position.y=0,A.position.y=u.support(w.copy(A.quaternion).invert())),I.skiSpan=.215+.042*pd(I.lean)-.019*I.bend,y.visible=I.shield,y.position.set(I.x,I.y+.8,I.z-.21)}let G,se=0,de=.017,z=!1;function K(I,q,N,ue){let ce=I.sceneTime!=null,pe=o&&(ue||ce||I.start>0);pe!==z&&(z=pe,R=pe?Math.min(.85,Math.sqrt(287e3/(innerWidth*innerHeight))/Math.min(2,devicePixelRatio)):1,i.shadowMap.enabled=!pe,F()),ue&&N>0&&(de=.91*de+.09*N,++se>18&&de>(o?.049:.033)&&!o&&R>.68&&(R=Math.max(o?.56:.66,R*.825),se=0,F()));let fe=I.weather,we=Qr(I);l.day.set(we.night,we.evening,we.dawn),l.set(I.zone===3?0:fe?.blizzard||0,fe?.drift||0,fe?.time||0);let be=I.discipline==="trial"&&I.d>=606;be&&!G&&(G=Ym(t)),G&&(G.visible=be&&I.progress<997),g(I),le(I,q,N,we),xe(I,q,N),c(I,we),(ce||I.rear||I.ending)&&!Y&&(Y=$m(t)),Y&&Y(ce?I.sceneTime:null,I);let U=b.update(I.d,V,ds(I)),C=U.forest.filter(X=>-X.z-I.d<164),$=U.flags;for(let X of I.items){let te=X.d-I.d;if(!(X.gone||X.secret&&!X.secret.entered||te>164||te<(X.type==="rail"?-28:-7)))if(X.type==="rock"||X.type==="tree"){if(te<-.67&&X.type==="tree"&&pd(X.x-I.x)<1.94)continue;C.push(X)}else X.type==="ramp"&&te<-5.4||$.push(X)}if(I.rear||I.ending&&!I.missed){let X=I.d-I.gap*.76;if(C=C.map(te=>{if(te.type!=="tree"||-te.z>X+2)return te;let ae=ge((X+2+te.z)/7);return{...te,tip:ae*1.36*Math.sign(te.x-Be(-te.z)),z:te.z-ae*2}}),I.zone!==3&&I.zone!==4)for(let te=0;te<10;te++){let ae=Math.floor(X/4)*4+Math.floor(te/2)*4-8,Pe=te%2?1:-1,Me=Pe*(7.35+1.62*so(ae)),De=Be(ae)+Me,Ke=ge((X+3-ae)/6);ae<I.d-3&&C.push({type:"tree",x:De,y:Oe(De,-ae),z:-ae-Ke*1.4,h:5.57+.95*Math.cos(ae),id:ae+Pe,tip:Ke*1.53*Pe})}}ds(I)?.kind==="pass"&&($=$.filter(X=>X.type!=="flag"||pd(-X.z-ds(I).d)>42)),x.update(I,C,we),m(I,C),p(I,C,$,pe),d.update($,q,s),f.update(C,s,pe),v.update(I,q,N),i.render(t,s)}let Q=rg(i,u,A);function ne(I){Q.restore(),u.setGear(I.outfit,I.ski,I.look),F(),ie(),H=!0,R!==1&&!o&&(R=1,F()),se=0,de=.017}function ie(){v.reset(),x.reset()}return{preview:Q.preview,draw:K,reset:ne,resize:F,renderer:i,camera:s,scene:t,alpine:h,slow:o}}var{sin:El,abs:Mg,PI:fa,sign:JS}=Math;function md(n,e){let t=e.type==="tree",i=n.x-(Be(n.d)+(e.u??e.x-Be(e.d))),s=Mg(i)>.055?JS(i):n.offsetV>0?-1:1,r=ge(1-Mg(i)/(t?1.05:1.22)),o=ge((t?.1:0)+.71*r+.33*ge((n.speed-6)/18)),a=o>=.566&&n.speed>8,c=a?1.77+.39*o:.66+.43*o;n.impact={side:s,tree:t,hard:a,severity:o,duration:c,age:0,soil:null,phase:"stumble",skid:0,curl:0,brace:0,flail:0,tilt:0,twist:0,pitch:0,shake:0,control:a?0:.44},n.gap=Math.max(0,n.gap-(a?4.1+3*o:2.9+2*o)),n.speed=Math.max(4.25,n.speed*(a?.47-.17*o:.78-.18*o)),n.slow=a?5.3:3.3,n.chain=n.combo=0,n.perfect=!1,n.queued=null,n.grabbing=!1,n.buffer=n.duck=n.spin=n.flip=n.roll=n.trick=n.grab=0,n.onRamp=!1,n.flying=!1,n.stunt=null,n.grind=null,n.grindAngle=0,n.air>0&&(n.vy=Math.min(n.vy,1)),n.hurt=c+.42,n.lastHit=e.type,n.offsetV=s*(2.08+2.24*o)}function Rl(n,e,t){let i=n.impact;if(!i)return;i.age+=e,i.soil===null&&n.air<=.035&&(i.soil=i.age);let s=ge(Math.min(i.age/i.duration,.075+(i.soil===null?0:i.age-i.soil)/i.duration));n.hurt=Math.max(n.hurt,(1-s)*i.duration+.32);let{side:r,tree:o,hard:a,severity:c}=i,l=Ct(0,.102,s)*(1-Ct(.133,.34,s));if(i.flail=Ct(0,.083,s)*(1-Ct(.12,.32,s)),i.shake=c*Math.exp(-6.8*i.age),i.control=a?Ct(.69,.97,s):.44+.56*Ct(.18,.74,s),a){i.phase=s<.135?"stumble":s<.3?"slide":s<.65?"roll":"rise",i.skid=Ct(.038,.228,s)*(1-Ct(.63,.88,s)),i.curl=Ct(.12,.32,s)*(1-Ct(.61,.89,s)),i.brace=Ct(.56,.72,s)*(1-Ct(.8,.978,s));let u=1.35*Ct(.069,.255,s)+3.61*Ct(.247,.636,s)+(2*fa-4.96)*Ct(.63,.91,s);i.tilt=-r*(u-.114*l+.054*El(s*fa*14)*i.skid),i.pitch=(o?.17:-.54)*l-.17*i.curl-.09*i.brace,i.twist=r*((o?.81:.31)*l+(o?.35:.59)*i.skid),s>.21&&!i.thud&&(i.thud=i.age,t("tumble")),i.thud&&(i.shake+=.55*Math.exp(-8*(i.age-i.thud))),s>.685&&!i.planted&&(i.planted=!0,t("stand")),n.speed=Math.max(3.8,n.speed-e*(1-i.control)*(10.3+.49*n.speed))}else{i.phase=s<.51?"stumble":"rise";let u=El(s*fa*3.27)*El(fa*Math.pow(s,.68));i.tilt=-r*.4*u,i.twist=.32*r*u,i.pitch=(o?.23:-.38)*u,i.flail=El(fa*s),i.brace=.33*Ct(.38,.63,s)*(1-Ct(.6,1,s))}s>=1&&(n.impact=null)}var bg=n=>(n=ge(n),n*n*(3-2*n));function Sg(n,e){let t=n.random;n.begin=(e?8:n.end+16)+t()*(e?4:9),n.end=n.begin+5+3*t(),n.side=t()<.5?-1:1,n.phase=t()*Math.PI*2}function wg(n){let e={random:ln(Math.imul(n,104729)^701866001),time:0,drift:0,fall:0,blizzard:0,gust:0,begin:0,end:0,side:0,phase:0};return Sg(e,!0),e}function Ag(n,e){for(n.time+=e;n.time>=n.end;)Sg(n,!1);let t=n.time-n.begin,i=bg(t/.98)*bg((n.end-n.time)/1.74),s=.84+.11*Math.sin(t*3.72+n.phase)+.05*Math.sin(t*7.23);n.blizzard=i,n.gust=n.side*i*s,n.drift+=e*(.046+.025*Math.sin(.89*n.time)+n.gust*.92),n.fall+=e*(1+.47*i)}var{sin:Ni,abs:hn,PI:Md,atan:jS,sign:ro}=Math,ao=54,Il=21,yd=2,_d=.82,gd=6.4,Cl=2.05;function xd(n){return n=ge(n),n*n*(3-2*n)}function bd(n=7331,e=-1,t=!1,i="endless"){i=e<0?hi(i)[0]:"endless",i==="trial"&&(n=71249),i==="style"&&(n=3511);let s=kt.equipped.skill,r={discipline:i,chase:["endless","hard"].includes(i),penalty:0,result:null,sections:[],events:t&&e>=0,rear:0,lookAgain:1.6,x:0,y:Oe(0,0),z:0,d:0,u:0,progress:0,offsetV:0,steering:0,yaw:0,lean:0,pitch:0,bank:0,bend:.075,weather:wg(n),speed:0,start:0,air:0,vy:0,duck:0,boost:0,boostRatio:0,coins:0,hurt:0,slow:0,skill:s,energy:s==="turbo"?10:0,shield:s==="perisai"&&i!=="hard",magnet:s==="magnet"?15:0,trick:0,spin:0,roll:0,flip:0,stunt:null,tricks:0,notice:0,landing:0,gap:ao,items:[],seed:ln(n),next:135,points:0,practice:e,zone:Math.max(0,e),forks:[],runs:[0,0],combo:0,topCombo:0,chain:0,score:0,award:null,grab:0,grabbing:!1,perfect:!1,queued:null,flying:!1,onRamp:!1,grind:null,grindAngle:0,buffer:0,ending:0,drop:0},o=(a,c,l,u=0)=>An(r,a,c,l,u);for(let a=0;a<7;a++)o("coin",2.51+.78*Ni(Md*a/7)-.133*a,2.95+a*3,.88);o("tree",-4.58,12.5,4.65),o("rock",5.83,15.4,1.25),o("rock",-2.43,20,1.22),o("tree",5.7,25.6,5.6),Pl(r,.45,30),o("tree",-5.6,40,6.2),o("rock",5.2,48.5,1.28),o("tree",4.53,59,5.3),o("rock",-4.94,62.5,1.17),o("shield",-3.78,69,1.12);for(let a=0;a<4;a++)o("coin",0,66+a*3,.84);vd(r,0,78),o("tree",-5.25,88,4.94),o("rock",5.6,93,1.13),o("magnet",3.5,105,1.1);for(let a=0;a<5;a++)o("coin",3.5-a*.93,108+a*2.8,.94);if(o("tree",7,120,5.17),o("rock",-6.4,117,1.3),r.items.sort((a,c)=>a.d-c.d),e>0){let a=lp(e),c=r.items;r.d=a,r.progress=r.d*1.25,r.x=Be(a),r.z=-a,r.y=Oe(r.x,r.z),r.next+=a,r.items=[];for(let l of c)An(r,l.type,l.u,l.d+a,l.h)}return r.events&&(r.items=[],Mf(r,r.d,mm[e],e===1?1:-1,o),r.items.sort((a,c)=>a.d-c.d)),r.events||Eg(r),r.outdoors=Gm(r.d),r.lightOffset=0,r.manualLight=!1,r.startY=e>0?r.y:0,r}function An(n,e,t,i,s){e==="shield"&&n.discipline==="hard"&&(e="coin"),e==="tree"&&(Ft(i)===3||Nt(i))&&(e="rock",s=1.08);let r=Be(i)+t;n.items.push({type:e,u:t,d:i,h:s,x:r,y:Oe(r,-i),z:-i,id:Math.floor(i*31+117*t)})}function Pl(n,e,t){An(n,"ramp",e,t,0);for(let i=0;i<7;i++){let s=i/6;An(n,"coin",e,t+1.5+i*3.85,.95+Cl*(1-s)+3.34*Ni(Md*s))}}function vd(n,e,t){An(n,"rail",e,t,_d);for(let i=0;i<6;i++)An(n,"coin",e+.91,t+yd+1.4+i*3.22,_d+.74)}function $S(n,e,t){let i={d:e,expert:t,side:0};n.forks.push(i);let s=n.items.length;for(let r=0;r<5;r++)An(n,"coin",-t*4.65,e+13+r*13,.96);for(let r=0;r<3;r++)An(n,"coin",t*4.65,e+10+r*3,.94);Pl(n,t*4.65,e+24);for(let r=0;r<4;r++)An(n,"coin",t*(4.65+r*.51),e+53+r*3.75,.97);An(n,"rock",t*4.2,e+68,1.13),An(n,"rock",t*7.42,e+18,1);for(let r=s;r<n.items.length;r++)n.items[r].gate=i;n.items.sort((r,o)=>r.d-o.d)}function Eg(n){for(;n.next<n.d+200;){let e=n.points++,t=n.seed,i=n.next,s=ge(i/1350);if(n.discipline==="trial"&&i>=1e3/1.25-76){n.next=1/0;break}if(n.discipline==="style"){let u=[0,0,-2,-2,1.8,1.8,0,0][e%8],h=e%2===1;for(let f=0;f<5;f++)An(n,"coin",u,i-16+3*f,.9);h?vd(n,u,i):Pl(n,u,i),n.next=i+(h?60:71),n.items.sort((f,d)=>f.d-d.d);continue}if(e%8===0){$S(n,i+16,e%16===0?1:-1),n.next=i+116;continue}if(e%8===1||e%8===6){let u=xm(n,e);if(n.discipline==="free"&&u==="slide"&&(u="pass"),u==="bridge"){let h=(i+54-2800)%240;h>115?i+=240-h+32:h<30&&(i+=30-h)}Mf(n,i,u,t()<.5?-1:1,(...h)=>An(n,...h)),n.items.sort((h,f)=>h.d-f.d),n.next=i+118;continue}let r=6*Ni(e*1.245+.37)*(t()*.4+.6),o=e%4===1,a=e%4===3,c=[],l=(u,h,f,d)=>An(n,u,h,f,d);for(let u=0;u<18&&c.length<2+(s>.32?1:0);u++){let h=(t()-.5)*15.7;if(hn(h-r)<(o||a?3.7:2.75)||c.some(d=>hn(d-h)<3.95))continue;c.push(h);let f=t()<.57?"tree":"rock";l(f,h,i-2+5*t(),f==="tree"?4.2+2.21*t():.92+t()*.39)}if(o)Pl(n,r,i),n.next+=53+t()*8;else if(a)vd(n,r,i),n.next+=Il+24+t()*7;else{e%5===3&&l("rock",r,i,1.08);let u=ge(r+t()*6-3,-5,5);for(let h=0;h<6;h++)l(h===3&&e%7===2?"shield":h===3&&e%7===5?"magnet":"coin",Bt(r,u,h/6),i+4+h*2.8,1.02);n.next+=32-s*5+t()*5}n.items.sort((u,h)=>u.d-h.d)}for(;n.items.length&&n.items[0].d+(n.items[0].type==="rail"?Il:0)<n.d-12;)n.items.shift()}function Rg(n,e){let t=n.grabbing&&e!=="grab"&&e!=="rail",i=n.perfect&&e!=="rail";n.tricks++,n.combo=Math.min(5,n.combo+1),n.topCombo=Math.max(n.topCombo,n.combo);let s=e!=="rail"&&n.stunt?.link,r=(bm[e]+(s?300:0)+(t?150:0)+(i?100:0))*n.combo;n.score+=r,n.chain=8;let o=e==="rail"?"":i?"Perfect":"Good";n.award={name:Zr[e]+(s?" + 360\xB0":"")+(t?" + Grab":""),gain:r,perfect:i,grade:o},e!=="rail"&&(n.lastLanding=o,(s||t||n.combo>=3||nl(e)&&i)&&(n.salute={at:n.start})),n.energy=Math.min(10,n.energy+2)}function Ul(n){return n.flying&&n.stunt&&n.vy<0&&n.air>0&&n.air<3.7&&!n.perfect}function Sd(n){if(n.grind)return"rail";if(n.flying||n.onRamp)return"ramp";for(let e of n.items){if(e.d-n.d>26)break;if((e.type==="rail"||e.type==="ramp")&&!e.passed&&e.d>=n.d&&Math.abs(e.u-n.u)<3.8&&(!e.gate||e.gate.side===Math.sign(e.u)))return e.type}return null}function wd(n,e,t,i){if(!n.impact){if(e==="link"){Sm(n,i);return}if(!(!["double","front","grab"].includes(e)&&!nl(e))){if(n.grind){if(n.d-n.grind.d<3.8){n.queued={kind:e,until:n.start+1};return}Ll(n,i,!0,t.steer,e);return}if(n.flying){e==="grab"&&n.vy>-3.7&&!n.grabbing?(n.grabbing=!0,i("grab"),n.stunt||oo(n,t.steer,i,"spin")):!n.stunt&&n.airAge<.55&&oo(n,t.steer,i,e);return}Sd(n)&&(n.queued={kind:e,until:n.start+2.7},i("queue",Zr[e]))}}}function QS(n,e,t,i){e.passed=!0;let s=hn(t)>.1?ro(t):e.u>0?-1:1;n.grind={d:e.d,u:e.u,offset:n.u-e.u,dir:s,entryHeight:n.air},n.offsetV=n.duck=n.vy=n.buffer=n.spin=n.flip=n.roll=n.trick=0,n.stunt=null,n.onRamp=n.flying=!1,i("railStart")}function Ll(n,e,t,i=0,s="spin"){let r=n.grind,o=n.d-r.d>=3.75;if(o&&Rg(n,"rail"),n.queued=null,t){let a=hn(i)>.1?ro(i):r.dir;n.spin=n.grindAngle,n.offsetV=6.2*a,n.stunt={style:s==="grab"?"spin":s,start:0,length:wf(s,1),dir:a,from:n.grindAngle},n.grabbing=s==="grab",n.flying=!0,n.vy=7.4}else n.vy=1.75;n.air=Math.max(.01,n.air),n.airAge=0,n.grind=null,n.grindAngle=0,e(t?"railJump":"railEnd",o?n.award:null)}function da(n,e,t){if(!n.impact){if(Ul(n)){n.perfect=!0,t("balanced");return}if(n.grind){Ll(n,t,!0,e.steer);return}if(n.flying){!n.stunt&&n.airAge<.74&&oo(n,e.steer,t,"flip");return}if(n.onRamp){n.queued=null,n.buffer=.59;return}if(ym(n)){n.duck=0,n.vy=10.6,n.air=.035,n.airAge=0,n.speed=Math.max(n.speed,19),n.flying=!0,t("takeoff");return}n.air>.01||(n.duck=0,n.vy=6.78,n.air=.003,n.airAge=0,t("jump"))}}function Ad(n){n.impact||n.flying||n.grind||n.onRamp||(n.air>0&&(n.vy=-9),n.duck=.97)}function Td(n,e){if(!n.impact&&!n.boost){if(n.energy<10){e("need");return}n.boost=3.6,n.energy=0,n.hurt=0,n.slow=0,e("turbo")}}function oo(n,e,t,i="spin"){n.stunt={start:n.airAge,dir:e<-.12?-1:1,style:i,length:wf(i,Math.min(1.19,1.36-n.airAge))},t(i)}function Tg(n,e,t){if(n.boost&&n.discipline!=="hard"){e.gone=!0,t("smash");return}if(!(n.hurt>0)){if(n.shield){n.shield=!1,e.gone=!0,n.hurt=.21,t("saved");return}md(n,e),t("crash",n.impact)}}function e2(n,e,t){if(e.gone=!0,e.type==="coin"){n.coins++;let i=n.energy;n.energy=Math.min(10,n.energy+1),t("coin",e),i===9&&t("full")}else e.type==="magnet"?n.magnet+=8:n.shield=!0,t(e.type)}function Cg(n,e,t,i){if(n.result)return;n.discipline==="style"&&(t=Math.min(t,90-n.start));for(let w of["duck","hurt","magnet","boost","notice","buffer","landing"])n[w]=Math.max(0,n[w]-t);n.start+=t,Rl(n,t,i),n.zone!==3&&Ag(n.weather,t),n.queued&&n.start>=n.queued.until&&(n.queued=null),n.chain=Math.max(0,n.chain-t),n.chain||(n.combo=0),n.boostRatio=ei(n.boostRatio,n.boost?1:0,6,t),n.slow=Math.max(0,n.slow-t*4.8);let s=ge(ti(n.x,n.z),.095,1.32),r=n.impact?.control??1,o=ge(e.steer,-1,1)*r;n.impact&&(n.duck=0);let a=o*n.offsetV<-.08;n.steering=ei(n.steering,o,n.flying?5.1:a?21:16,t);let c=.0104-.00195*ge(n.d/1400),u=9.81*s/Math.sqrt(1+s*s)+.48+ge(1-n.start/2)*6.5-c*n.speed*n.speed-.95*hn(n.steering),h=ge(13+s*13.8+ge(n.d/1450)*3.8+(n.duck?1.4:0),13.5,27)+8*n.boostRatio;n.speed=ge(n.speed+t*(u+ge((h-n.speed)*.94,-3.2,n.boost?12:3)+(n.boost?4.2:0)),0,32);let f=ge((hn(n.u)-6.5)/2),d=ro(o)===ro(n.u),g=.61*Ni(n.d*.173)+.18*Ni(.52*n.d),x=n.steering*(5.1+n.speed*.245)*(d?1-.92*f:1)+g*(1-hn(o))-f*2.45*ro(n.u);e.drag!=null&&(x=ge((e.drag-n.u)*6.75,-11,11)),n.impact&&(x=Bt(n.impact.side*(1.85+.48*n.impact.severity)*Math.exp(-1.65*n.impact.age),x,r));let m=n.air>.05?3.4:n.onIce?4.15:a?13.1:9.4;n.offsetV=n.grind?0:ei(n.offsetV,x*ge(n.speed/5),m,t);let p=ge(n.offsetV,-n.speed*.64,n.speed*.64),b=Math.sqrt(Math.max(0,n.speed*n.speed-p*p))/Math.sqrt(1+s*s),v=b*t;if(n.discipline==="trial"&&n.d+v>=1e3/1.25&&(n.start-=t-(1e3/1.25-n.d)/Math.max(.1,b),v=1e3/1.25-n.d),n.u=ge(n.u+p*t,-8.4,8.4),n.d+=v,n.progress=n.d*1.25,n.z=-n.d,n.zone=Ft(n.d),up(n,o,t),n.grind){let w=n.grind,L=n.d-w.d,P=ge(L/yd);n.u=w.u+w.offset*(1-xd(P)),n.air=Bt(w.entryHeight,_d,P);let k=xd(L/4)*xd((Il-L)/3.7);n.grindAngle=k*(w.dir*(.48*Md+.056*Ni(L*.59))+.12*n.steering)}n.x=Be(n.d)+n.u;let _=Oe(n.x,n.z);n.drop=Math.max(0,Math.floor(n.startY-_));let A=qr(n.d),S=jS(A+p/Math.max(3.1,b));n.yaw=ei(n.yaw,S,12,t);let T=ge(p/Math.max(6,n.speed*.43)*.85+n.steering*.43+.15*Ni(.171*n.d),-1,1);n.grind&&(T=n.steering*.31+.13*Ni((n.d-n.grind.d)*.72)),n.lean=ei(n.lean,T,10.4,t),n.bend=ei(n.bend,n.duck?1:n.landing>.12?.79:n.boost?.45:.21+.055*Ni(n.d*.47)+hn(n.lean)*.16,16,t);let E=n.air>0&&!n.onRamp&&!n.grind,y=n.onRamp;if(n.onRamp=!1,E){n.airAge+=t;let w=n.flying?13.8:17.4;if(n.air+=n.vy*t-.5*w*t*t,n.vy-=w*t,n.flying&&!n.stunt&&(hn(o)>.28||n.airAge>.47)&&oo(n,o,i),n.stunt&&wm(n,t),n.air<=0){if(n.landing=n.flying?.37:.27,n.stunt&&n.stunt.risk&&n.stunt.unfinished>.145){let L=n.stunt.unfinished;md(n,{type:"landing",u:n.u+(L>.34?.08:.85)*n.stunt.dir,d:n.d}),n.lastLanding="Failed",n.award={name:"Incomplete rotation",gain:0,grade:"Failed",perfect:!1},i("failed",n.award)}else n.stunt?(Rg(n,n.stunt.style),i("landTrick",n.award)):i("land");n.air=n.vy=n.spin=n.roll=n.flip=n.trick=0,n.grab=0,n.perfect=n.grabbing=!1,n.stunt=null,n.flying=!1}}n.grind&&n.queued&&n.d-n.grind.d>=3.8&&Ll(n,i,!0,o,n.queued.kind),n.grind&&n.d-n.grind.d>=Il&&Ll(n,i,!1),Eg(n),vm(n,i,Tg),Wm(n,i);for(let w of n.items){if(n.impact)break;if(w.gone||w.passed||w.secret&&!w.secret.entered||w.gate&&w.gate.side!==ro(w.u))continue;let L=w.d-n.d,P=hn(w.x-n.x);if(L>28)break;if(w.type==="coin"||w.type==="shield"||w.type==="magnet"){(w.type==="coin"&&(n.magnet||n.boost)&&L<4.7&&L>-.9||(P<1.12||n.grind&&hn(w.u-n.u)<1.12)&&L<.92&&L>-.88&&(hn(n.air+.9-w.h)<1.54||n.flying))&&e2(n,w,i);continue}if(w.type==="rail"){L<=0&&L>=-yd&&hn(w.u-n.u)<=1.55&&n.air<1.1&&!n.flying&&!n.grind&&QS(n,w,o,i);continue}if(w.type==="ramp"){if(L>=-.35&&L<gd&&hn(w.u-n.u)<1.78&&!n.flying&&!n.grind){let k=ge(1-L/gd),V=Cl*k*k;if(E&&n.air>V)continue;if(E&&(n.buffer=.59),n.air=V,n.onRamp=!0,n.duck=0,L<=.08)if(n.air=Cl,n.vy=ge(6.15+b*.143,8.6,9.55),n.flying=!0,n.onRamp=!1,n.airAge=0,w.passed=!0,i("takeoff"),n.queued){let{kind:R}=n.queued;n.queued=null,n.grabbing=R==="grab",oo(n,o,i,n.grabbing?"spin":R),n.grabbing&&i("grab")}else n.buffer>0&&oo(n,0,i,"flip")}continue}n.d<157&&hn(w.u-n.u)<1.2&&!w.hint&&L>0&&L<n.speed*(w.type==="rock"?.69:1.08)&&!n.boost&&!n.flying&&(w.hint=!0,!n.notice&&n.air<.4&&!n.duck&&i("hint",w)),L<.54&&L>-.24&&P<(w.type==="tree"?1.05:1.22)&&(w.passed=!0,w.type==="rock"&&n.air>.73||Tg(n,w,i))}y&&!n.onRamp&&!n.flying&&n.air>0&&(n.vy=ge(2*Math.sqrt(n.air*Cl)*b/gd,0,5.5),n.airAge=0),n.y=_+n.air;let M=n.speed<4&&n.start<1?0:1;n.gap=ge(n.gap+t*(.78-(n.impact?(n.impact.hard?8.6:5.8)*(1-r)+2.7:n.slow)+4.1*n.boostRatio-1.15*hn(n.steering)*M),0,ao),n.chase?Mm(n,t,e):(n.gap=ao,n.rear=0),n.missed&&(n.gap=0),Kd(n,i)}var{PI:t2,sin:Ed,cos:Rd,abs:Nl,round:Ig,min:Pg,max:n2}=Math,Cd=n=>n-Math.floor(n);function i2(){let n=document.createElement("canvas"),e=80;n.width=e*13,n.height=e*3;let t=n.getContext("2d");for(let i=0;i<3;i++)for(let s=-6;s<=6;s++){let r=s/6,o=Nl(r),a=1+1.95*o;t.save(),t.translate((6.5+s)*e,(i+.5)*e),t.rotate(-Math.atan(2.65*r)),t.scale(.96-.29*o,a);let c=32/a,l=t.createRadialGradient(0,0,0,0,0,c),u=[.46,.35,.22][i];l.addColorStop(0,"#ffffff"),l.addColorStop(u,"#fcfefffa"),l.addColorStop(u+.16,"#e7f6ffab"),l.addColorStop(u+.31,i===2?"#d9eeff44":"#4264973b"),l.addColorStop(1,"#4569a000"),t.fillStyle=l,t.fillRect(-c,-c,2*c,2*c),t.restore()}return n}function Lg(n,e){let t=ln(17441),i=i2(),s=matchMedia("(prefers-reduced-motion: reduce)").matches,r=Array.from({length:1260},()=>{let h=t(),f=h**5;return{x:t(),y:t(),z:h,angle:2*t2*t(),rate:.092+.073*t()+.255*h*h,size:(.0036+.006*h+.015*f)*(.77+.53*t()),speed:.38+.19*t()+h*.83,glow:.61+t()*.38,depth:h<.63?0:h<.88?1:2,trail:.5+.49*t()}}),o=Array.from({length:18},()=>({phase:t(),freq:.37+.52*t(),y:t(),size:.49+.51*t()})),a,c;function l(h,f){a=n.createLinearGradient(0,0,0,f),a.addColorStop(0,"#536e91a1"),a.addColorStop(.35,"#768fb21c"),a.addColorStop(.67,"#a8bfd500"),a.addColorStop(1,"#82a2c637"),c=n.createLinearGradient(0,0,0,f),c.addColorStop(0,"#90a9c8f8"),c.addColorStop(.33,"#9fb8d3bf"),c.addColorStop(.64,"#5b749239"),c.addColorStop(1,"#6586a945")}function u(h,f,d,g){let x=h.weather,m=s?.46:1,p=(x?.time??h.sceneTime??0)*m,b=(x?.fall??p/m)*m,v=(x?.drift??.043*p/m)*m,_=x?.blizzard||0,A=(x?.gust||0)*m,S=(h.lean||0)*.033,T=ge(f/d,.44,2.22);if(_>.001){n.globalAlpha=_,n.fillStyle=g?c:a,n.fillRect(0,0,f,d);for(let w=0;w<o.length;w++){let L=o[w],P=Cd(L.phase+v*L.freq/(T+1.6)),k=w<12?.022+L.y*.377:.75+L.y*.27,V=(w<12?.98:.68)*L.size,R=(w<12?.215:.062)*L.size,H=(f+2*V*d)*P-V*d;n.globalAlpha=_*(w<12?.17:.1)*(.79+.2*Ed(w+4*p)),n.drawImage(e,H-V*d,(k+.022*Rd(p*2+L.phase*7)-R)*d,2*V*d,2*R*d)}}let E=Ig((86+127*T)*(x?1:.55)),y=Pg(1260,(E+_*(224+319*T))*(s?.52:1)),M=ge(1/Math.sqrt(T),.75,1.11);for(let w=0;w<y;w++){let L=r[w],P=L.angle+p*(.73+L.z),k=Cd(L.x+(v*L.speed+.032*Ed(P)-S*L.z)/T),V=Cd(L.y+b*L.rate+.013*Rd(P*1.3)),R=L.glow*(.78+.19*Ed(P*1.81))*(1-.31*_);R*=ge(Pg(k,1-k,V,1-V)*33)*ge((y-w)*.046);let H=ge((Nl(k-.5)*T+.69*Nl(V-.62)-.045)*6);if(R*=.4+.6*H,R<.018)continue;let F=Ig(6*A*L.trail+.59*Rd(P)),B=ge(F,-6,6),W=n2(3,d*M*L.size)*(1+Nl(B)*.33)*(1-.15*_);n.globalAlpha=R,n.drawImage(i,(B+6)*80,L.depth*80,80,80,k*f-W*.5,V*d-W*.5,W,W)}n.globalAlpha=1}return{resize:l,draw:u}}function Dg(n){let e=n.getContext("2d"),t=0,i=0,s=ln(22105),r=document.createElement("canvas");r.width=r.height=320;let o=r.getContext("2d"),a=r.width,c=o.createImageData(a,a),l=new Float32Array(a*a);for(let d=5,g=1;d<=a;d*=2,g*=.57){let x=a/d,m=d+1,p=Float32Array.from({length:m*m},()=>s()*2-1);for(let b=0;b<a;b++){let v=Math.floor(b/x),_=v*m,A=b/x-v;A*=A*(3-2*A);for(let S=0;S<a;S++){let T=Math.floor(S/x),E=_+T,y=E+m,M=S/x-T;M*=M*(3-2*M),l[b*a+S]+=g*((p[E]*(1-M)+p[E+1]*M)*(1-A)+(p[y]*(1-M)+p[y+1]*M)*A)}}}for(let d=0;d<a;d++)for(let g=0;g<a;g++){let x=d*a+g,m=g*2/a-1,p=d*2/a-1,b=Math.sqrt(m*m+p*p),v=l[x],_=.72-b+.166*v,A=ge(.16+_*2.95)*ge((1-b)*4),S=ge(.47+.28*v-.32*p+.16*m+.24*(s()-.5));c.data[4*x]=123+137*S,c.data[4*x+1]=166+94*S,c.data[4*x+2]=207+54*S,c.data[4*x+3]=253*A*A*(3-2*A)}o.putImageData(c,0,0);let u=Lg(e,r);function h(){let d=Math.min(devicePixelRatio||1,1.55,Math.sqrt(145e4/(innerWidth*innerHeight)));t=n.width=Math.round(innerWidth*d),i=n.height=Math.round(innerHeight*d),u.resize(t,i)}h();function f(d,g,x=!1){let m=d.ending,p=d.rear>0||d.missed?0:ge(1-d.gap/53);if(d.missed&&m>0){e.clearRect(0,0,t,i),e.fillStyle="rgba(7,22,46,"+ge(m*1.23)+")",e.fillRect(0,0,t,i);return}let b=d.start&&d.chase!==!1?ge(d.start*3)*ge(1-d.start*.34):0;if(e.clearRect(0,0,t,i),d.zone!==3&&u.draw(d,t,i,x),p>.02||b>0||m){let v=p*.81+b,_=(1.14-p*.285-b*.13-1.14*ge(m*1.31)**2)*i,A=e.createLinearGradient(0,_-.18*i,0,_+.09*i);A.addColorStop(0,"#a0c9eb00"),A.addColorStop(1,"#cee6f8"),e.globalAlpha=ge((p+b)*4),e.fillStyle=A,e.fillRect(0,_-.18*i,t,2*i);for(let S=0;S<3;S++){let T=i*(S===2?.126:.164);for(let E=-2;E<t/T+2;E++){let y=E+S*87,M=g*(1.8+Ee(y+5)*2.9)+y*4,w=T*E+Math.sin(M)*.042*i,L=_+i*(.077*S+.046*Math.cos(M)-.197*Math.abs(w/t-.5));e.globalAlpha=ge((p+b+m)*4)*(S?.89:.64);let P=i*(.19+Ee(y)*.09+.023*Math.sin(M*1.7));e.drawImage(r,w-P,L-P,2*P,2*P)}}for(let S=0;S<86;S++){let T=Ee(S)*t+Math.sin(g*3+S)*t*.045,E=(Ee(30*S+3)+g*(.88+Ee(S)))%1,y=_-E*i*(.19+Ee(64+S)*.2),M=i*(88e-5+.0047*Ee(26*S+8));e.globalAlpha=(1-E)*ge(v*1.5),e.fillStyle="white",e.beginPath(),e.arc(T,y,M,0,6.29),e.fill()}if(p>.54||m)for(let S=0;S<33;S++){let T=(Ee(S+11)+g*(.71+Ee(S))*.84)%1,E=(.006+.039*Ee(S+283)**2)*i*ge((p-.54)*2.25+m),y=(S%2===0?1:-1)*(.52-.34*T+.15*Ee(S*19)),M=_+i*(.16-.21*T-.18*Ee(S-7)*Math.sin(Math.PI*T));e.save(),e.globalAlpha=.91*Math.sin(Math.PI*T),e.translate((.5+y)*t,M),e.rotate(S*2.1+g*(4+Ee(S)*3)),e.scale(E,E),e.beginPath(),e.moveTo(-1,.01),e.lineTo(-.48,-.73),e.lineTo(.65,-.86),e.lineTo(1,.33),e.lineTo(.12,.8),e.lineTo(-.83,.63),e.closePath(),e.fillStyle="#82a8c9",e.fill(),e.beginPath(),e.moveTo(-1,.01),e.lineTo(-.48,-.73),e.lineTo(.65,-.86),e.lineTo(.19,.09),e.closePath(),e.fillStyle="#e1fcff",e.fill(),e.beginPath(),e.moveTo(.19,.09),e.lineTo(.65,-.86),e.lineTo(1,.33),e.lineTo(.12,.8),e.closePath(),e.fillStyle="#b2d7ef",e.fill(),e.restore()}m>0&&(e.globalAlpha=ge((m-.13)*1.47),e.fillStyle="#e5f5ff",e.fillRect(0,0,t,i))}if(!m&&d.boostRatio>.02){e.strokeStyle="white",e.lineCap="round";for(let v=0;v<45;v++){let _=(Ee(v)+g*2.15)%1,A=v*2.4,S=.25+.34*_,T=t*Math.cos(A),E=i*Math.sin(A);e.globalAlpha=d.boostRatio*_*.8,e.lineWidth=.8+_*2,e.beginPath(),e.moveTo(t*.5+T*S,i*.48+E*S),e.lineTo(t*.5+T*(S+.072),i*.48+E*(S+.072)),e.stroke()}}if(!m&&d.hurt>.45){e.globalAlpha=ge((d.hurt-.45)*2);let v=e.createRadialGradient(t/2,i*.55,i*.21,t/2,i*.55,Math.max(t,i)*.59);v.addColorStop(0,"#ff341200"),v.addColorStop(1,"#ff3c1955"),e.fillStyle=v,e.fillRect(0,0,t,i)}e.globalAlpha=1}return{draw:f,resize:h,mist:r}}function s2(n){if(n.grind)return{rail:1};if(!n.onRamp&&n.air>.015)return{};if(!n.onRamp&&Nt(n.d))return{timber:1};if(!n.onRamp&&(n.zone===3||n.onIce))return{ice:1};let e=n.onRamp?0:Te(5.35,8.16,Math.abs(n.u));return{pack:Math.sqrt(1-e),powder:Math.sqrt(e)}}function r2(n,e=!0){let t=s2(n),i=ge(n.speed/32),s=ge((n.speed-4)/28),r=ge(Math.abs(n.lean)*.68+Math.abs(n.offsetV)*.042),o=n.impact?.skid||0,a=n.focus||0,c=n.zone===3?0:Math.abs(n.weather?.gust||0),l=1-Te(15,46,n.gap),u=1-Te(6,28,n.gap),h=e?1-.37*a:0,f=(.18+.23*i+.18*r+.48*o)*ge(n.speed/5),d=(n.zone===3?.37:1)*(1-.58*a),g=t.pack||t.powder||t.timber||t.ice;return{theme:h*(.62-.14*l-.15*u),chase:h*.74*l,panic:h*.84*u,wind:(.042*i+.68*s**1.65+.32*c)*d,pack:(t.pack||0)*f,powder:(t.powder||0)*f*1.26,ice:(t.ice||0)*f*.86,timber:(t.timber||0)*f*1.22,rail:(t.rail||0)*(.29+.36*i),edge:g?(.53*r**1.54+.18*o)*ge(n.speed/10):0,windRate:(.55+.88*i+.16*c)*(1-.38*a),skiRate:.61+.61*i+.092*r,pan:ge(-.42*n.lean+.11*(n.weather?.gust||0),-.64,.64)}}var o2=[7,8,9,10,11,12,13,14,16,17,19,21,23,25,28,31,34,37,41,45,50,55,60,66,73,80,88,97,107,118,130,143,157,173,190,209,230,253,279,307,337,371,408,449,494,544,598,658,724,796,876,963,1060,1166,1282,1411,1552,1707,1878,2066,2272,2499,2749,3024,3327,3660,4026,4428,4871,5358,5894,6484,7132,7845,8630,9493,10442,11487,12635,13899,15289,16818,18500,20350,22385,24623,27086,29794,32767],a2=[-1,-1,-1,-1,2,4,6,8];function c2(n){let e=new DataView(n.buffer,n.byteOffset,n.byteLength),t=a=>e.getUint32(a,!0),i=t(4),s=t(8),r={};if(t(0)!==826364499||i!==24e3||s!==12)throw Error("Invalid audio bank");let o=12;for(let a=0;a<s;a++){let c=String.fromCharCode(...n.subarray(o,o+8)).replace(/\0/g,""),l=t(o+8),u=t(o+12);if(o+=16,l%2||!l||u<1||u>2||(l+96)*u/2>n.length-o)throw Error("Invalid audio length");let h=r[c]=[];for(let f=0;f<u;f++){let d=new Float32Array(l);h.push(d);let g=0,x=0;for(let m=0;m<l+96;m++){let p=n[o+(m>>1)],b=m&1?p&15:p>>4,v=o2[x],_=(v>>3)+(b&4?v:0)+(b&2?v>>1:0)+(b&1?v>>2:0);g=ge(g+(b&8?-_:_),-32768,32767),x=ge(x+a2[b&7],0,88),m>=96&&(d[m-96]=g/32768)}o+=(l+96)/2}}if(o!==n.length)throw Error("Invalid audio data");return{tracks:r,rate:i}}function Ug(n,e,t,i=()=>e){let{tracks:s,rate:r}=c2(t),o={},a={},c=n.createStereoPanner?.();c&&c.connect(e);for(let[d,g]of Object.entries(s)){let x=n.createBuffer(g.length,g[0].length,r);if(g.forEach((b,v)=>x.getChannelData(v).set(b)),d==="land"||d==="sweep"){a[d]=x;continue}let m=n.createBufferSource(),p=n.createGain();m.buffer=x,m.loop=!0,p.gain.value=0,m.connect(p),p.connect(c&&["pack","ice","edge","powder","rail","timber"].includes(d)?c:e),o[d]={src:m,amp:p,music:["theme","chase","panic"].includes(d)}}let l=n.currentTime+.008;for(let{src:d}of Object.values(o))d.start(l);function u(d,g=1,x=1){let m=n.createBufferSource(),p=n.createGain();m.buffer=a[d],p.gain.value=g,m.playbackRate.value=x,m.connect(p),p.connect(i()),m.start(n.currentTime)}let h=null;function f(d,g=!0){let x=d?r2(d,g):null,m=n.currentTime;for(let[p,b]of Object.entries(o)){let v=x?x[p]:0,_=x?b.music?g?.195:.025:p==="wind"?.069:.021:.019;b.amp.gain.setTargetAtTime(v,m,_),!(!x||b.music)&&b.src.playbackRate.setTargetAtTime(p==="wind"?x.windRate:p==="timber"?.41+d.speed*.036:x.skiRate,m,.082)}c&&c.pan.setTargetAtTime(x?.pan||0,m,.068),d?.stunt&&(d.focus||0)>.12&&h!==d.stunt&&(h=d.stunt,u("sweep",.78))}return{play:u,update:f}}var l2=new URL("./assets/images/collection.webp",document.baseURI).href,u2=new URL("./assets/images/events.webp",document.baseURI).href,kg=new URL("./assets/images/routes.webp",document.baseURI).href,Fg=new URL("./assets/images/gear.webp",document.baseURI).href;document.documentElement.style.setProperty("--collection",'url("'+l2+'")');document.documentElement.style.setProperty("--gear",'url("'+Fg+'")');var ee=n=>document.getElementById(n),xn=ee("world"),Ud=0,Nd=0,Og="",Fe="loading",ci=0,ve,Ys=0,ma=matchMedia("(pointer:coarse)").matches,Bg=0,yn=!1,_n,lo,Kt=null,ki=new Set,Wt={steer:0,drag:null};try{Bg=Number(localStorage.snowRush3DDistance)||0,yn=localStorage.snowRushMuted==="true"}catch{}document.body.classList.toggle("mobile",ma);var Fl=()=>{ki.clear(),Ud=Nd=0,Wt.steer=0,Wt.drag=null,Kt=null},zg=()=>({...kt.equipped,look:ri});function h2(n=-1,e=!1,t=Gl.selectedMode){Fl(),ve=bd(Math.floor(Math.random()*4294967296),n,e,t),ve.look={...ri},_n.reset(zg()),lo.draw(ve,ci,_n.lite)}var Id;async function f2(){try{let n=await fetch("./assets/audio/score.bin");if(!n.ok)throw Error("Audio bank unavailable");Id=new Uint8Array(await n.arrayBuffer())}catch(n){console.warn("Using synthesized sound only",n)}}var vt,qs,co,Vg,Hg,Gg,Wg,Pd,kl,Xg=matchMedia("(prefers-reduced-motion: reduce)"),Zs=!0,Nn=!Xg.matches;try{Zs=localStorage.snowRushMusic!=="false",localStorage.snowRushCinema!=null&&(Nn=localStorage.snowRushCinema==="true")}catch{}function kd(){for(let[n,e]of[["music",Zs],["cinema",Nn]]){let t=ee(n);t.setAttribute("aria-pressed",String(e)),t.querySelector("b").textContent=e?"On":"Off"}ve&&(ve.cinematic=Nn,Nn||(ve.rear=0))}ee("music").onclick=()=>{Zs=!Zs;try{localStorage.snowRushMusic=Zs}catch{}kd()};ee("cinema").onclick=()=>{Nn=!Nn;try{localStorage.snowRushCinema=Nn}catch{}kd(),ve&&!Nn&&(ve.focus=ve.orbit=ve.touchdown=0)};kd();function Ol(){vt&&(co&&co.gain.setTargetAtTime(0,vt.currentTime,.006),co=vt.createGain(),co.connect(qs))}function xa(){if(!vt)return;let n=vt.currentTime;qs.gain.setTargetAtTime(yn||Fe==="paused"||document.hidden?0:.57,n,.008)}function Bl(){if(!yn){if(!vt){let n=window.AudioContext||window.webkitAudioContext;if(!n)return;try{let i=function(s,r,o=.6){let a=vt.createBufferSource(),c=vt.createBiquadFilter(),l=vt.createGain();return a.buffer=e,a.loop=!0,c.type=r,c.frequency.value=s,c.Q.value=o,l.filter=c,l.gain.value=0,a.connect(c),c.connect(l),l.connect(qs),a.start(),l};vt=new n,qs=vt.createGain(),qs.gain.value=.57,qs.connect(vt.destination),Ol();let e=vt.createBuffer(1,vt.sampleRate*2,vt.sampleRate),t=e.getChannelData(0);for(let s=0;s<t.length;s++)t[s]=Math.random()*2-1;Vg=i(700,"bandpass"),Hg=i(125,"lowpass"),Gg=i(1630,"highpass"),Wg=i(360,"lowpass"),Pd=i(935,"bandpass",6.4)}catch{vt=null;return}if(Id)try{kl=Ug(vt,qs,Id,()=>co)}catch(e){console.warn("Soundtrack unavailable",e)}}vt.state==="suspended"&&vt.resume().catch(()=>{}),xa()}}function $e(n,e,t=.13,i=.2,s="sine",r=0){if(!vt||yn)return;let o=vt.currentTime+r,a=vt.createOscillator(),c=vt.createGain();a.type=s,a.frequency.setValueAtTime(n,o),a.frequency.exponentialRampToValueAtTime(e,o+t),c.gain.setValueAtTime(1e-4,o),c.gain.exponentialRampToValueAtTime(i,o+.009),c.gain.exponentialRampToValueAtTime(1e-4,o+t),a.connect(c),c.connect(co),a.start(o),a.stop(o+t+.02)}function ii(){if(!vt)return;let n=ve,e=Fe==="run",t=e&&n.zone!==3?Math.abs(n.weather.gust):0,i=e&&n.zone!==3?n.weather.blizzard:0,s=vt.currentTime;Wg.gain.setTargetAtTime(.55*t+.26*i,s,e?.105:.02),Pd.filter.frequency.setTargetAtTime(560+t*410+i*120*Math.sin(n.start*1.91),s,.123),Pd.gain.setTargetAtTime(.29*t*t,s,e?.085:.02);let r=Fe==="intro",o=r?Un:0,a=Te(.46,2.96,o)*(1-.98*Te(3.62,5.58,o)),c=Te(.39,.45,o)*(1-Te(.46,.72,o))+.55*Te(.64,.69,o)*(1-Te(.69,.91,o));Gg.gain.setTargetAtTime(.145*c+.068*a,vt.currentTime,.019),kl?.update(e&&!yn?n:null,Zs),Vg.gain.setTargetAtTime(r?.017+a*.52+.093*Te(2,4.7,o):e?.16*t+(kl?0:.022+n.speed*.003):0,vt.currentTime,r||e?.12:.02),Hg.gain.setTargetAtTime(r?.04+a*2.1:Fe==="end"?1.7:e&&n.chase?.04+1.12*(1-n.gap/ao)**2:0,vt.currentTime,r||e||Fe==="end"?.16:.02)}function pa(){[523,660,784,1047].forEach((n,e)=>$e(n,n*1.01,.24,.17,"triangle",e*.066))}function Pt(n,e=1){ve.notice=e,ee("msg").classList.toggle("aerial",["360\xB0 spin","Backflip!","Rail slide","Spin out!","Clean slide!"].includes(n)),ee("msg").textContent=n}function Ng(n){Pt(n.perfect?"Perfect landing!":n.grade?"Good landing":n.name,1.25),ee("msg").classList.add("aerial");let e=document.createElement("span");e.className="combo",e.textContent=(n.grade?n.name+"  \u2022  ":"")+"+"+n.gain.toLocaleString("en-US")+" pts  \u2022  "+ve.combo+"\xD7",ee("msg").append(e),pa()}var qg=[...document.querySelectorAll("[data-trick]")];for(let n of qg)n.onclick=()=>{Fe==="run"&&(wd(ve,n.dataset.trick,Wt,Fi),zl()),n.blur()};ee("balance").onclick=()=>{Fe==="run"&&Ul(ve)&&da(ve,Wt,Fi),ee("balance").blur()};function d2(n){ee("practice").hidden=n.practice<0&&n.discipline==="endless",ee("practice").textContent=n.practice>=0?"Practice":hi(n.discipline)[1];let e=ee("objective"),t=n.discipline==="trial",i=n.discipline==="style";e.hidden=n.chase,ee("danger").hidden=!n.chase,n.chase||(e.children[0].textContent=t?fo(n.start+n.penalty):i?fo(Math.max(0,90-n.start)):"Free Ride",e.children[1].textContent=t?Math.max(0,Math.ceil(1e3-n.progress))+" m left":i?"Time left":"No chase",e.children[2].style.width=(t?Math.min(100,n.progress/10):i?Math.max(0,100-100*n.start/90):100)+"%",e.classList.toggle("urgent",i&&n.start>=80)),ee("place").textContent=Wi[n.zone][0],ee("pts").textContent=n.score.toLocaleString("en-US")+" pts",ee("combo").textContent=n.combo?"\xD7"+n.combo:"",ee("timer").style.transform="scaleX("+n.chain/8+")";let s=n.forks[0],r=!!s&&!s.side&&s.d-n.d<=40;ee("routeChoice").hidden=!r,r&&ee("routeChoice").classList.toggle("reverse",s.expert<0),ee("msg").hidden=r&&!ee("msg").querySelector(".combo"),ee("msg").classList.toggle("underFork",r);let o=!!Ul(n),a=!n.impact&&Sd(n),c=_m(n);if(ee("caution").hidden=!c,c){let u=ee("caution");u.dataset.type=c[2],u.querySelector("b").textContent=c[0],u.querySelector("span").textContent=c[1]}ee("rearLabel").hidden=!n.rear,(c||n.rear)&&(ee("msg").hidden=!0),ee("balance").hidden=!o;let l=0;for(let u of qg){let h=u.dataset.trick,f=n.stunt?n.vy>-3.7&&(h==="grab"&&!n.grabbing||h==="link"&&!n.stunt.link):h!=="link";u.hidden=o||!f,f&&l++,u.classList.toggle("queued",h===n.queued?.kind)}ee("freestyle").classList.toggle("rack",!n.stunt),ee("freestyle").hidden=!a||!!n.perfect||!l&&!o||n.rear>0}function zl(){let n=ve,e=Math.floor(n.progress);d2(n),ee("power").disabled=!!n.impact,ee("velocity").textContent=Math.round(n.speed*3.6),ee("speed").style.color=n.boost?"#ffe737":n.slow?"#ffb9a2":"#ffffff",ee("drop").textContent="Drop "+Math.max(0,n.drop)+" m",ee("slope").textContent=Math.round(Math.atan(ti(n.x,n.z))*180/Math.PI)+"\xB0",ee("coins").textContent=n.coins,ee("metres").textContent=e,ee("energy").textContent=n.boost?Math.ceil(n.boost)+"s":n.energy>=10?ma?"Tap":"Space":n.energy+"/10",ee("charge").style.width=(n.boost?n.boost/3.6:n.energy/10)*100+"%",ee("power").classList.toggle("ready",n.energy>=10||n.boost>0),ee("gap").textContent=Math.ceil(n.gap)+" m",ee("gapBar").style.width=n.gap/ao*100+"%",ee("danger").classList.toggle("risk",n.gap<=18);let t=[n.shield?"Shield":"",n.magnet?"Magnet "+Math.ceil(n.magnet)+"s":""].filter(Boolean).join("  \xB7  ");ee("pickup").hidden=!t,ee("pickup").textContent=t,ee("msg").style.opacity=ge(n.notice*5)}function Vl(n){document.activeElement?.blur(),Fl(),ee("shade").hidden=!0,ee("trailMap").hidden=!0,ee("opening").hidden=n!=="intro",ee("hud").hidden=n==="intro",ee("home").hidden=n!=="home",ee("shop").hidden=n!=="shop",ee("run").hidden=n!=="run",ee("tab-play").setAttribute("aria-pressed",String(n==="home")),ee("tab-store").setAttribute("aria-pressed",String(n==="shop"&&!vs.inLocker)),ee("tab-lock").setAttribute("aria-pressed",String(n==="shop"&&vs.inLocker)),ee("modes").hidden=!0,document.body.classList.toggle("shopping",n==="shop"),document.body.classList.toggle("racing",n==="run"||n==="intro"),ee("storage").hidden=Hi||n==="run",ee("coins").parentElement.title=n==="run"?"Coins this run":"Coin balance",ee("coins").textContent=kt.balance,(n==="home"||n==="shop"||n==="intro")&&Ol(),Fe=n,xa()}var Un=0;function Hl(n=!1){Fe==="intro"&&(Vl("run"),ve.cinematic=Nn,ve.speed=vf,ve.bend=.21,n&&_n.reset(zg()),ee("msg").textContent="",zl(),ii(),n&&(Ks(0),Ys=performance.now()))}var Ld="auto",Yg=!1;ee("classic").onclick=()=>Zg(!1);ee("events").onclick=()=>Zg(!0);function Zg(n){Yg=n,ee("zones").style.setProperty("--map",'url("'+(n?u2:kg)+'")'),ee("classic").setAttribute("aria-pressed",String(!n)),ee("events").setAttribute("aria-pressed",String(n)),ee("zones").classList.toggle("special",n);for(let[e,t]of Array.from(ee("zones").children).entries()){let[i,s]=Wi[e];t.querySelector("span").textContent=n?i:s.toLocaleString("en-US")+" m",t.querySelector("b").textContent=n?gm[e]:i}}for(let n of document.querySelectorAll("[data-time]"))n.onclick=()=>{Ld=n.dataset.time;for(let e of document.querySelectorAll("[data-time]"))e.setAttribute("aria-pressed",String(e===n))};function ya(n=-1){if(Fe==="run"||Fe==="intro")return;let e=Fe==="lost",t=e?ve.practice:Number.isInteger(n)?n:-1;if(Vl("intro"),h2(t,e?ve.events:Yg,e?ve.discipline:Gl.selectedMode),Un=0,t>=0&&(ve.manualLight=Ld!=="auto",ve.lightOffset=ve.manualLight?Number(Ld):[0,10,27,33,15,47][t]),Bl(),!ve.chase||t>=0||e||matchMedia("(prefers-reduced-motion: reduce)").matches){Hl(!0);return}ii(),Ks(0),Ys=performance.now()}ee("skip").onclick=()=>Hl(!0);function p2(n){let e=Un;Un=Math.min(Vs,Un+n);let t=i=>e<i&&Un>=i;t(.42)&&($e(241,46,.29,.5,"triangle"),$e(977,123,.135,.107,"sawtooth")),t(.65)&&($e(183,34,.48,.51,"triangle"),$e(87,38,.68,.42)),t(1.71)&&($e(262,73,.21,.18,"triangle"),$e(311,92,.18,.13,"triangle",.079)),t(4.32)&&$e(143,470,.25,.084,"triangle"),t(5.24)&&($e(124,39,.29,.55,"triangle"),$e(215,93,.14,.14)),Un>=Vs?Hl():ii()}function Ms(){Vl("home"),ve||(ve=bd()),ii(),_2()}function m2(){let n=ve;Fe="end",n.ending=0,n.gap=0,ii(),zl(),ee("run").hidden=!0,$e(280,38,.75,.42,"triangle")}function Oi(n){Fl(),Fe=n,Ol(),ii(),xa();let e=n==="lost",t=n==="help";ee("heading").textContent=t?"How to play":e?ve.missed?"Missed the jump!":"Avalanche!":"Paused";let i=t?Gl.selectedMode:ve.discipline,s=i==="free"&&n==="paused";if(ee("modeHelp").textContent=hi(i)[1]+" \u2014 "+hi(i)[2],ee("secondary").textContent=s?"End ride":"Main menu",e&&ve.result&&(ee("heading").textContent={time:"Time\u2019s up!",ride:"Ride complete",finish:"Finish!",crash:"Run over!"}[ve.result]),ee("instructions").hidden=e,ee("result").hidden=!e,ee("close").hidden=e,ee("primary").textContent=t?"Start":e?"Try again":"Resume",ee("secondary").hidden=t,ee("endShop").hidden=!e,ee("downloads").hidden=!t||document.documentElement.hasAttribute("data-offline"),ee("shade").hidden=!1,ee("hud").hidden=!0,ee("home").hidden=ee("run").hidden=!0,e){let r=Math.floor(ve.progress),o=Zd(ve);i==="endless"&&ve.practice<0&&(Bg=o.best);let a=0;try{a=Number(localStorage.snowRushStyle)||0,i==="endless"&&ve.practice<0&&ve.score>a&&(a=ve.score,localStorage.snowRushStyle=String(a))}catch{}if(ee("styleResult").textContent=ve.score.toLocaleString("en-US")+" pts  \u2022  Best combo \xD7"+ve.topCombo,ve.practice<0&&i==="endless"){let c=document.createElement("small");c.textContent="Style record   "+a.toLocaleString("en-US")+" pts",ee("styleResult").append(c)}ee("record").textContent=ve.practice>=0?"Practice  \u2022  "+Wi[ve.practice][0]:hi(i)[1]+"  \u2022  "+(o.record?"New record!":"Best  "+js(i,o.best)),ee("resultLabel").textContent=i==="trial"?"Time":i==="style"?"Score":"Distance",ee("trickCount").textContent="Drop "+ve.drop+" m  \u2022  "+ve.tricks+(ve.tricks===1?" trick":" tricks")+"  \u2022  Balance "+kt.balance,ee("finalDist").textContent=r-(Wi[ve.practice]?.[1]||0)+" m",ee("finalCoin").textContent=ve.coins,ee("tip").textContent=ve.missed?"Jump on the blue strip or follow the right-hand trail.":ve.practice>=0?"Practice coins and records are separate. Choose Start on the main menu to earn coins.":ve.energy===10?"When Turbo is ready, "+(ma?"tap Turbo":"press Space")+" to pull ahead of the avalanche.":{rock:"Jump just before you reach a rock.",tree:"Start your turn early to carve around trees."}[ve.lastHit]||"Follow the coins over snow jumps to charge Turbo.",(i==="trial"||i==="style")&&(ee("finalDist").textContent=js(i,o.value),ee("tip").textContent=i==="trial"?"1,000 m  \u2022  "+fo(ve.start)+"  +  "+ve.penalty+" s in penalties":"90 seconds  \u2022  "+r.toLocaleString("en-US")+" m skied",i==="style"&&(ee("styleResult").textContent="Best combo \xD7"+ve.topCombo)),i==="free"&&(ee("tip").textContent="Explore another route, or take your coins to the shop."),i==="hard"&&ve.result==="crash"&&(ee("tip").textContent=ve.missed?"Jump on blue or take the right edge.":ve.lastHit==="landing"?"Incomplete rotation. Link your spin earlier.":"First collision. Try carving earlier next time."),["finish","time","ride"].includes(ve.result)||[392,330,262].forEach((c,l)=>$e(c,c,.4,.19,"triangle",.16*l))}ee("panel").scrollTop=0,ee("primary").focus({preventScroll:!0})}function ga(){if(Fe==="help"||Fe==="shop"){Ms();return}Fe==="paused"&&(Fe="run",ee("shade").hidden=!0,ee("hud").hidden=ee("run").hidden=!1,Ys=performance.now(),Bl(),ii())}function Kg(){ee("soundIcon").setAttribute("href",yn?"#soundOff":"#soundOn"),ee("sound").setAttribute("aria-label",yn?"Unmute sound":"Mute sound"),ee("sound").setAttribute("aria-pressed",String(!yn))}ee("sound").onclick=()=>{yn=!yn;try{localStorage.snowRushMuted=String(yn)}catch{}vt&&(yn&&Ol(),xa()),yn||(Bl(),$e(619,880,.21,.19)),ii(),Kg(),ee("sound").blur()};ee("play").onclick=()=>ya();ee("zones").style.setProperty("--map",'url("'+kg+'")');for(let n=0;n<Wi.length;n++){let[e,t]=Wi[n],i=document.createElement("button");i.innerHTML="<span>"+t.toLocaleString("en-US")+" m</span><b>"+e+"</b>",i.style.backgroundPosition=n%2*100+"% "+Math.floor(n/2)*50+"%",i.onclick=()=>ya(n),i.dataset.zone=n,ee("zones").append(i)}ee("openMap").onclick=()=>{Fe="map",ee("trailMap").hidden=!1,ee("hud").hidden=!0,ee("home").hidden=!0,ee("closeMap").focus({preventScroll:!0})};function Fd(){Ms(),ee("openMap").focus({preventScroll:!0})}ee("closeMap").onclick=Fd;ee("trailMap").onclick=n=>{n.target===ee("trailMap")&&Fd()};ee("fullRun").onclick=()=>ya();ee("more").onclick=()=>Oi("help");ee("pauseBtn").onclick=()=>Oi("paused");ee("primary").onclick=()=>Fe==="paused"?ga():ya();ee("secondary").onclick=()=>{Fe==="paused"&&ve.discipline==="free"?(ve.result="ride",Oi("lost")):Ms()};ee("close").onclick=ga;ee("tab-play").onclick=Ms;ee("expandBtn").hidden=!document.fullscreenEnabled;ee("expandBtn").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{ee("expandBtn").hidden=!0}ee("expandBtn").blur()};document.addEventListener("fullscreenchange",()=>{let n=!!document.fullscreenElement;ee("fullIcon").setAttribute("href",n?"#contract":"#expand"),ee("expandBtn").setAttribute("aria-label",ee("expandBtn").title=n?"Exit full screen":"Full screen")});var Gl=Jd({home:Ms,motionPref:Xg,onOpen(){Fe="modes"},preferences:()=>({sound:!yn,music:Zs,cinema:Nn})}),{settingsPanel:g2,cycleMode:x2,closeModes:y2,showMode:_2}=Gl,vs=rp({screen:()=>Fe,renderer:()=>_n,home:Ms,switchMenu:Vl,ambience:ii,render:Ks,enableAudio:Bl,chime:pa,touchButton:jg});vs.wireShop(xn);function Fi(n,e){let t=ve;switch((n==="land"||n==="landTrick")&&(t.landAge=0,t.landForce=ge(-t.vy/11,.29,1.15),yn||kl?.play("land",.5+.54*t.landForce,t.zone===3?1.29:.93)),n){case"cork":case"rodeo":case"back2":Pt(Zr[n],.91);break;case"link":Pt("Linked 360\xB0",.72),$e(470,1090,.25,.15,"triangle");break;case"failed":Pt("Failed landing",1.05),$e(187,33,.43,.41,"triangle");break;case"ice":$e(810,97,.11,.064,"triangle"),$e(1290,83,.12,.052,"triangle",.07);break;case"warning":$e(330,500,.18,.13),$e(330,660,.18,.13,"sine",.21);break;case"clear":Pt(e.kind==="cliff"?"Gap cleared!":"Clear!",.61);break;case"secret":Pt("Secret pass!",.94),pa();break;case"fracture":case"break":if(e.kind!=="pass")for(let i=0;i<4;i++)$e(e.kind==="lake"?1180:260,62+i*19,.18+i*.046,.083,"triangle",i*.103),$e(106,37,.42,.22,"sine",i*.14);break;case"penalty":Pt("Rescue jump  +3 s",1.24),$e(230,136,.37,.21);break;case"complete":Fe="podium",Fl(),t.finishAge=0,ee("run").hidden=!0,ii(),e==="crash"?$e(190,31,.45,.26,"triangle"):pa();break;case"end":m2();break;case"flock":if(t.zone!==3)for(let i=0;i<3;i++)$e(1960+i*170,1170+i*220,.19,.025,"sine",.14*i);break;case"jump":$e(230,552,.17,.14);break;case"need":Pt("Turbo "+t.energy+"/10",.85);break;case"turbo":Pt("TURBO!",1.1),$e(88,760,.5,.28,"triangle"),$e(165,1420,.46,.085,"sine",.12);break;case"coin":{t.practice<0&&tp(1);let i=784*2**([0,2,4,7,9,12][(t.coins-1)%6]/12);$e(i,1.04*i,.17,.15),$e(i*1.5,i*1.55,.16,.05,"sine",.03);break}case"full":if(t.grind||t.flying)break;Pt(ma?"Tap Turbo!":"Turbo ready \u2022 Space",1.21),pa();break;case"shield":case"magnet":Pt(n==="shield"?"Shield up!":"Magnet on!"),$e(310,660,.21,.24),$e(660,990,.23,.17,"sine",.1);break;case"saved":Pt("Shield used!",.8),$e(990,330,.26,.16);break;case"stand":$e(175,389,.16,.056,"triangle");break;case"tumble":$e(110,33,.34,.41,"triangle"),$e(152,46,.19,.17,"triangle",.34);break;case"crash":Pt(e.hard?"Wipeout!":"Off balance!",.87),$e(164,38,.32,.4,"triangle"),$e(95,44,.32,.16,"sawtooth");break;case"smash":$e(242,110,.13,.17);break;case"hint":Pt({tree:"Turn!",rock:"Jump!"}[e.type],.65);break;case"railStart":if(Pt("Rail slide",1.05),t.d<101){let i=document.createElement("span");i.className="combo",i.textContent=ma?"Tap to spin out":"W or \u2191 to spin out",ee("msg").append(i)}$e(460,920,.18,.15,"triangle");break;case"railJump":Pt((t.stunt.style!=="spin"?Zr[t.stunt.style]:null)||(t.grabbing?"Rail grab":"Spin out!"),.91),$e(510,1210,.27,.14,"triangle");break;case"railEnd":e?Ng(e):Pt("Rail exit",.6);break;case"queue":Pt(e+" ready",.64),$e(540,690,.09,.09);break;case"double":Pt("720\xB0 spin",.91);break;case"front":Pt("Frontflip",.88);break;case"grab":Pt("Ski grab",.86);break;case"balanced":$e(840,1190,.12,.16);break;case"takeoff":$e(160,630,.28,.17,"triangle");break;case"spin":Pt("360\xB0 spin",.94);break;case"flip":Pt("Backflip!",.95);break;case"landTrick":Ng(e);break;case"land":$e(154,50,.18,.21,"triangle");break}}var Jg=-1e5;function jg(n){let e=null;n.addEventListener("pointerdown",t=>{t.pointerType==="touch"&&(e={x:t.clientX,y:t.clientY,id:t.pointerId})}),n.addEventListener("pointercancel",()=>e=null),n.addEventListener("pointerup",t=>{if(!e||t.pointerId!==e.id)return;let{x:i,y:s}=e;e=null,!(Math.hypot(i-t.clientX,s-t.clientY)>24)&&(Jg=performance.now(),t.preventDefault(),n.click())})}for(let n of document.querySelectorAll("button"))jg(n);document.addEventListener("click",n=>{n.isTrusted&&n.detail>0&&performance.now()-Jg<400&&(n.pointerType==="touch"||n.sourceCapabilities?.firesTouchEvents)&&(n.preventDefault(),n.stopImmediatePropagation())},!0);function Wl(){!Kt&&ci>=Ud&&(Wt.drag=null);let n=ki.has("KeyA")||ki.has("ArrowLeft"),e=ki.has("KeyD")||ki.has("ArrowRight");!n&&!e&&Nd>ci&&(n=Og==="left",e=!n),Wt.steer=Number(e)-Number(n),(n||e)&&(Wt.drag=null),Wt.drag!==null&&(Wt.steer=ge((Wt.drag-ve.u)*.48,-1,1))}ee("power").onclick=()=>{Fe==="run"&&Td(ve,Fi),ee("power").blur()};ee("shade").addEventListener("click",n=>{n.target===ee("shade")&&ga()});function Od(){if(Fe==="run"){if(ve.rear>0){ve.rear=0;return}bf(ve,!0)||Pt(Nn?"Wait for a clear stretch":"Enable Cinematic",.81)}}ee("danger").onclick=()=>{Od(),ee("danger").blur()};ee("danger").onkeydown=n=>{["Enter","Space"].includes(n.code)&&(n.preventDefault(),n.stopPropagation(),Od())};window.addEventListener("keydown",n=>{if(n.metaKey||n.ctrlKey||n.altKey||Fe==="loading"||g2.open)return;let e=n.code;if(Fe==="home"){if(e==="ArrowLeft"||e==="ArrowRight"){n.preventDefault(),n.repeat||x2(e==="ArrowRight"?1:-1);return}let t={KeyH:"more",KeyM:"openMap",KeyL:"tab-lock",KeyT:"tab-store"}[e];if(t){n.preventDefault(),n.repeat||ee(t).click();return}}if(Fe==="modes"){e==="Escape"&&y2();return}if(Fe==="map"){e==="Escape"&&(n.preventDefault(),Fd());return}if(Fe==="intro"){["Escape","Space","Enter"].includes(e)&&(n.preventDefault(),n.repeat||Hl(!0));return}if(Fe==="shop"&&(e==="ArrowLeft"||e==="ArrowRight")){n.preventDefault(),vs.rotate(e==="ArrowLeft"?-.18:.18);return}if(e==="Escape"||e==="KeyP"){if(n.preventDefault(),n.repeat)return;Fe==="run"?Oi("paused"):Fe==="lost"?Ms():ga();return}if(!((e==="Space"||e==="Enter")&&n.target.closest("button,a")&&n.target.getClientRects().length&&!n.repeat&&Fe!=="run")){if(Fe==="run"&&e==="KeyV"){n.preventDefault(),n.repeat||Od();return}if(Fe==="run"&&["KeyQ","KeyE","KeyG","KeyZ","KeyX","KeyB","KeyR"].includes(e)){n.preventDefault(),n.repeat||wd(ve,{KeyQ:"double",KeyE:"front",KeyG:"grab",KeyZ:"cork",KeyX:"rodeo",KeyB:"back2",KeyR:"link"}[e],Wt,Fi);return}if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","KeyW","KeyA","KeyS","KeyD","Enter","Space"].includes(e)&&(n.preventDefault(),!n.repeat)){if(e==="Space"||e==="Enter"){if(Fe==="home"||Fe==="lost"||Fe==="help"){ya();return}if(Fe==="paused"){ga();return}}Fe==="run"&&(ki.add(e),["ArrowLeft","KeyA","ArrowRight","KeyD"].includes(e)&&(Og=e==="ArrowLeft"||e==="KeyA"?"left":"right",Nd=ci+.112),Wl(),(e==="ArrowUp"||e==="KeyW")&&da(ve,Wt,Fi),(e==="ArrowDown"||e==="KeyS")&&Ad(ve),e==="Space"&&Td(ve,Fi))}}});window.addEventListener("keyup",n=>{ki.delete(n.code),Wl()});$g();function $g(){xn.addEventListener("pointerdown",t=>{Fe!=="run"||Kt||(Wt.drag=null,Kt={id:t.pointerId,x:t.clientX,y:t.clientY,u:ve.u,moved:!1},xn.setPointerCapture(t.pointerId))});function n(t){if(!Kt||Kt.id!==t.pointerId||Fe!=="run")return;let i=t.clientX-Kt.x,s=t.clientY-Kt.y;if(Math.abs(s)>ge(innerHeight*.058,22,46)&&Math.abs(s)>Math.abs(i)*.82){s<0?da(ve,Wt,Fi):Ad(ve),Kt.y=t.clientY,Kt.x=t.clientX,Kt.u=ve.u,Kt.moved=!0;return}Math.abs(i)>4&&(Kt.moved=!0,Wt.drag=ge(Kt.u+i*18/Math.min(innerWidth,innerHeight),-8.25,8.25))}xn.addEventListener("pointermove",n);function e(t){!Kt||Kt.id!==t.pointerId||(!Kt.moved&&t.type==="pointerup"&&da(ve,Wt,Fi),Wt.drag!==null&&(Ud=ci+ge(Math.abs(Wt.drag-ve.u)/9,.1,.41)),Kt=null,Wl())}xn.addEventListener("pointerup",e),xn.addEventListener("pointercancel",e)}window.addEventListener("blur",()=>{Fe==="run"&&Oi("paused")});document.addEventListener("visibilitychange",()=>{document.hidden&&Fe==="run"&&Oi("paused"),Fe==="intro"&&(Ys=performance.now()),xa()});var Dd=0;function v2(n){if(Dd=Fe==="run"?0:n,Fe!=="run"&&Fe!=="paused"&&(ci+=n),Fe==="intro")p2(n);else if(Fe==="podium"){let e=ve;e.finishAge+=n;let t=e.result==="crash";t&&e.impact?(e.air=Math.max(0,e.air-6*n),e.y=Oe(e.x,e.z)+e.air,Rl(e,n,()=>{})):t||(e.air=Math.max(0,e.air-10*n),e.y=Oe(e.x,e.z)+e.air,e.impact=e.grind=null,e.onRamp=e.flying=!1,e.spin=e.grab=e.trick=e.flip=e.grindAngle=e.roll=e.bend=e.lean=0,e.podium=Te(.03,.32,e.finishAge)),e.finishAge>(t?.68:1.12)&&Oi("lost")}else if(Fe==="end")ve.ending+=n,ve.ending>.98&&Oi("lost");else if(Fe==="run"){let e=Math.max(1,Math.ceil(n*110));for(let t=0;t<e&&Fe==="run";t++){Wl(),!ve.flying&&(ki.has("ArrowDown")||ki.has("KeyS"))&&(ve.duck=Math.max(ve.duck,.18));let i=n/e*Tm(ve,Nn);Cg(ve,Wt,i,Fi),Em(ve,i,Nn),ci+=i,Dd+=i}zl(),ii()}}function Ks(n=0){if(Fe==="shop"){vs.drawShop(_n,ci);return}if(Fe==="intro"){let e=dm(Un);e.items=ve.items,e.outdoors=ve.outdoors,e.forks=ve.forks,e.sections=ve.sections;let t=Te(4.78,Vs,Un);ee("opening").style.setProperty("--bars",(1-t)*6+"vh"),ee("opening").style.opacity=1-t,ee("summit").style.opacity=Te(0,.27,Un)*(1-Te(1.36,2.27,Un)),_n.draw(e,Un,n,!1),lo.draw(e,Un,_n.lite);return}Fe==="home"||Fe==="help"||Fe==="loading"||(_n.draw(ve,ci,n>0?Dd:0,Fe==="run"),lo.draw(ve,ci,_n.lite))}function Qg(n){if(requestAnimationFrame(Qg),document.hidden||Fe!=="shop"&&Fe!=="run"&&Fe!=="end"&&Fe!=="podium"&&Fe!=="intro"||Fe==="shop"&&(n-Ys<(_n.slow?76:42)||_n.slow&&vs.category!=="cheer"&&vs.category!=="trail"))return;let e=ge((n-Ys)/1e3,0,Fe==="intro"?.42:.093);Ys=n,v2(e),Ks(e)}async function M2(){let n=f2(),e=document.createElement("canvas").getContext("webgl2"),t=e?.getExtension("WEBGL_debug_renderer_info"),i=t&&/swiftshader|llvmpipe|software/i.test(e.getParameter(t.UNMASKED_RENDERER_WEBGL));e?.getExtension("WEBGL_lose_context")?.loseContext();let s=xn.getContext("webgl2",{antialias:!i,alpha:!0,powerPreference:"high-performance"});if(lo=Dg(ee("weather")),s)try{_n=await vg(xn,s)}catch(r){console.warn("3D unavailable",r);let o=xn.cloneNode();xn.replaceWith(o),xn=o,$g(),vs.wireShop(xn)}_n||(_n=await qm(xn,Fg,lo.mist),document.body.classList.add("lightweight"),ee("rotation").querySelector("span").lastChild.textContent=" Drag to turn"),await n,Ms(),Kg(),Ks(),ee("loading").hidden=!0,xn.addEventListener("webglcontextlost",r=>{r.preventDefault(),Fe==="run"&&Oi("paused")}),xn.addEventListener("webglcontextrestored",()=>Ks()),window.addEventListener("resize",()=>{Fe!=="shop"&&_n.resize(),lo.resize(),Ks()}),requestAnimationFrame(Qg)}M2().catch(n=>{console.error(n),ee("loading").innerHTML='<span>Unable to load the slope.</span><button id="retry" class="outline">Try again</button>',ee("retry").onclick=()=>location.reload()});})();
