/* LAMSA experience engine: component registry + config-driven renderer. New experience = new config, no new renderer. */
(function(root){
const esc=(root.LCore&&root.LCore.esc)||(s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])));
const safeUrl=u=>/^https?:\/\//i.test(u||"")?u:"";
// each component: label, default settings, fields (for the builder form), render(settings, theme) -> html
const REG={
 envelope:{ar:"ظرف متحرك",en:"Animated envelope",def:{text:"اضغط لفتح الرسالة"},fields:[["text","text"]],
  render:s=>`<div class="xc env" data-act="env"><div class="envbox"><div class="flap"></div><div class="paper"></div></div><p>${esc(s.text)}</p></div>`},
 gift:{ar:"علبة هدية",en:"Gift box",def:{text:"افتح هديتك",reveal:"مفاجأة!"},fields:[["text","text"],["reveal","text"]],
  render:s=>`<div class="xc gift" data-act="gift"><div class="gbox"><div class="lid"></div><div class="body"></div></div><p>${esc(s.text)}</p><div class="reveal" hidden>${esc(s.reveal)}</div></div>`},
 hero:{ar:"غلاف رئيسي",en:"Hero",def:{title:"مفاجأة لك",sub:"اتعملت مخصوص عشانك"},fields:[["title","text"],["sub","text"]],
  render:s=>`<div class="xc hero"><h1>${esc(s.title)}</h1><p>${esc(s.sub)}</p></div>`},
 message:{ar:"رسالة",en:"Message",def:{title:"رسالتي ليك",body:"اكتب رسالتك هنا"},fields:[["title","text"],["body","area"]],
  render:s=>`<div class="xc msg"><h2>${esc(s.title)}</h2><p>${esc(s.body)}</p></div>`},
 gallery:{ar:"معرض صور",en:"Gallery",def:{urls:"",caption:""},fields:[["urls","area"],["caption","text"]],
  render:s=>{const u=String(s.urls||"").split(/\s+/).map(safeUrl).filter(Boolean).slice(0,12);
   return `<div class="xc gal"><div class="gl">${u.length?u.map(x=>`<img src="${esc(x)}" alt="" loading="lazy">`).join(""):`<div class="empty">لا توجد صور بعد. الصق روابط صور (https). رفع الصور: غير مفعّل (التخزين NOT CONFIGURED)</div>`}</div><p>${esc(s.caption)}</p></div>`}},
 video:{ar:"فيديو",en:"Video",def:{url:""},fields:[["url","text"]],
  render:s=>{const u=safeUrl(s.url);return `<div class="xc vid">${u?`<video controls src="${esc(u)}" preload="none"></video>`:`<div class="empty">الصق رابط فيديو مباشر (https). الرفع غير مفعّل.</div>`}</div>`}},
 audio:{ar:"موسيقى",en:"Music",def:{url:"",label:"موسيقى الخلفية"},fields:[["url","text"],["label","text"]],
  render:s=>{const u=safeUrl(s.url);return `<div class="xc aud"><p>${esc(s.label)}</p>${u?`<audio controls src="${esc(u)}" preload="none"></audio>`:`<div class="empty">الصق رابط ملف صوتي (https). الرفع غير مفعّل.</div>`}</div>`}},
 countdown:{ar:"عد تنازلي",en:"Countdown",def:{label:"باقي على المناسبة",date:""},fields:[["label","text"],["date","datetime-local"]],
  render:s=>`<div class="xc cd" data-act="cd" data-date="${esc(s.date)}"><p>${esc(s.label)}</p><div class="cdv">--</div></div>`},
 timeline:{ar:"خط زمني",en:"Timeline",def:{items:"2020|بداية الحكاية\n2022|أول سفرية\n2026|النهارده"},fields:[["items","area"]],
  render:s=>`<div class="xc tl">${String(s.items||"").split("\n").filter(Boolean).slice(0,20).map(l=>{const [a,...b]=l.split("|");return `<div class="tli"><b>${esc(a)}</b><span>${esc(b.join("|"))}</span></div>`}).join("")}</div>`},
 quiz:{ar:"سؤال",en:"Quiz",def:{q:"إنت عارف أحلى حاجة فيك إيه؟",opts:"ضحكتك\nقلبك\nكل اللي فات",answer:"1",win:"إجابة صحيحة، كلهم!"},fields:[["q","text"],["opts","area"],["answer","text"],["win","text"]],
  render:s=>`<div class="xc quiz" data-act="quiz" data-ans="${esc(s.answer)}" data-win="${esc(s.win)}"><h3>${esc(s.q)}</h3>${String(s.opts||"").split("\n").filter(Boolean).slice(0,6).map((o,i)=>`<button data-i="${i+1}">${esc(o)}</button>`).join("")}<div class="res"></div></div>`},
 reveal:{ar:"كشف مفاجأة",en:"Scratch reveal",def:{hint:"اضغط عشان تكشف",secret:"ماشي، المفاجأة هي..."},fields:[["hint","text"],["secret","text"]],
  render:s=>`<div class="xc rev" data-act="rev"><div class="cover">${esc(s.hint)}</div><div class="secret">${esc(s.secret)}</div></div>`},
 cake:{ar:"تورتة وشموع",en:"Cake & candles",def:{count:"5",text:"اطفي الشموع واتمنى أمنية"},fields:[["count","number"],["text","text"]],
  render:s=>{const n=Math.min(12,Math.max(1,parseInt(s.count)||5));return `<div class="xc cake" data-act="cake"><p>${esc(s.text)}</p><div class="candles">${Array.from({length:n},()=>'<i class="fl"></i>').join("")}</div><div class="cakeb"></div><div class="res"></div></div>`}},
 letter:{ar:"الخطاب الأخير",en:"Final letter",def:{title:"خطاب أخير",body:""},fields:[["title","text"],["body","area"]],
  render:s=>`<div class="xc letter"><h2>${esc(s.title)}</h2><p>${esc(s.body)}</p></div>`},
 share:{ar:"مشاركة",en:"Share",def:{text:"شارك الفرحة"},fields:[["text","text"]],
  render:s=>`<div class="xc shr" data-act="share"><p>${esc(s.text)}</p><button class="b">WhatsApp</button></div>`}
};
let uid=0;const nid=()=>"c"+Date.now().toString(36)+(uid++);
function mk(type,over){return {id:nid(),type,on:true,s:{...REG[type].def,...(over||{})}}}
const STARTERS=[
 {id:"birthday",ar:"مفاجأة عيد ميلاد",en:"Birthday Surprise",theme:{bg:"#ff7eb6",bg2:"#ffb86b",ac:"#ffffff",tx:"#4a1a3a"},
  comps:[["envelope"],["hero",{title:"كل سنة وانت طيب",sub:"يوم ميلادك أحلى يوم"}],["cake"],["message",{title:"أمنية من القلب",body:"اتمنى لك سنة مليانة فرح"}],["gift",{text:"فيه هدية كمان",reveal:"عزومة عشا على حسابي!"}],["share"]]},
 {id:"love",ar:"قصة حب",en:"Romantic Love Story",theme:{bg:"#2d1b4e",bg2:"#8a2b5c",ac:"#ffd1dc",tx:"#ffffff"},
  comps:[["envelope",{text:"رسالة ليكي"}],["hero",{title:"حكايتنا",sub:"من أول يوم لحد النهارده"}],["timeline"],["quiz"],["letter",{title:"خطاب لك",body:"كل يوم بحبك أكتر."}],["share"]]},
 {id:"anniv",ar:"ذكرى سنوية",en:"Anniversary",theme:{bg:"#1d1d2b",bg2:"#34344d",ac:"#d9b36c",tx:"#f3ead6"},
  comps:[["hero",{title:"سنة كمان معاك",sub:"كل سنة وإحنا أحسن"}],["countdown",{label:"باقي على ذكرانا"}],["timeline"],["gallery"],["letter"],["share"]]},
 {id:"ramadan",ar:"تهنئة رمضان",en:"Ramadan Greeting",theme:{bg:"#2d1b4e",bg2:"#5b3a8c",ac:"#ffd166",tx:"#ffffff"},
  comps:[["hero",{title:"رمضان كريم",sub:"أعاده الله علينا بالخير"}],["countdown",{label:"باقي على الإفطار"}],["message",{title:"دعاء",body:"اللهم تقبل منا ومنكم"}],["audio"],["share"]]},
 {id:"eid",ar:"تهنئة العيد",en:"Eid Greeting",theme:{bg:"#0b6b4f",bg2:"#16a085",ac:"#ffe08a",tx:"#ffffff"},
  comps:[["envelope",{text:"عيدية ليك"}],["hero",{title:"عيد مبارك",sub:"كل سنة وانتم طيبين"}],["gift",{text:"العيدية",reveal:"عيدية 100 جنيه (مزحة)"}],["share"]]},
 {id:"graduation",ar:"مفاجأة تخرج",en:"Graduation Surprise",theme:{bg:"#0f2a4a",bg2:"#1e4d7b",ac:"#f5b942",tx:"#ffffff"},
  comps:[["hero",{title:"مبروك التخرج",sub:"تعبك ما راحش على الفاضي"}],["timeline",{items:"2022|أول يوم\n2024|أصعب سنة\n2026|التخرج"}],["reveal",{hint:"اكشف نتيجتك",secret:"تقدير امتياز"}],["share"]]},
 {id:"mothers",ar:"عيد الأم",en:"Mother's Day",theme:{bg:"#fdf0ee",bg2:"#f8d7d2",ac:"#b5485d",tx:"#5a2a33"},
  comps:[["envelope",{text:"رسالة لماما"}],["hero",{title:"إلى أغلى ست",sub:"كل سنة وإنتي نور حياتنا"}],["gallery"],["letter",{title:"شكرًا يا ماما"}],["share"]]},
 {id:"friends",ar:"ذكريات الأصدقاء",en:"Friendship Memories",theme:{bg:"#e0f4f1",bg2:"#a8e0d6",ac:"#0b7a6e",tx:"#14403b"},
  comps:[["hero",{title:"إحنا الشلة",sub:"الدنيا أحلى بيكم"}],["gallery"],["timeline"],["quiz"],["share"]]}
];
function starter(id){const t=STARTERS.find(x=>x.id===id)||STARTERS[0];return {id:null,kind:"experience",tpl:t.id,name:t.ar,theme:{...t.theme,font:"sans"},comps:t.comps.map(c=>mk(c[0],c[1]))}}
// builder ops (pure)
const ops={
 add:(x,type)=>{if(!REG[type])return x;x.comps.push(mk(type));return x},
 remove:(x,id)=>{x.comps=x.comps.filter(c=>c.id!==id);return x},
 move:(x,id,dir)=>{const i=x.comps.findIndex(c=>c.id===id),j=i+dir;if(i<0||j<0||j>=x.comps.length)return x;[x.comps[i],x.comps[j]]=[x.comps[j],x.comps[i]];return x},
 toggle:(x,id)=>{const c=x.comps.find(c=>c.id===id);if(c)c.on=!c.on;return x},
 set:(x,id,k,v)=>{const c=x.comps.find(c=>c.id===id);if(c&&Object.prototype.hasOwnProperty.call(REG[c.type].def,k))c.s[k]=String(v).slice(0,2000);return x}
};
function render(x){const th=x.theme||{};const col=c=>/^#[0-9a-fA-F]{6}$/.test(c)?c:"#888888";
 const body=(x.comps||[]).filter(c=>c.on&&REG[c.type]).map(c=>`<section data-cid="${esc(c.id)}">${REG[c.type].render(c.s||{},th)}</section>`).join("");
 return `<div class="xroot" style="--xb:${col(th.bg)};--xb2:${col(th.bg2)};--xa:${col(th.ac)};--xt:${col(th.tx)};--xf:${th.font==="serif"?"Amiri,serif":"Cairo,sans-serif"}">${body||'<div class="empty">فاضي</div>'}</div>`}
// runtime behaviours, attach once on a root element
function wire(el,shareUrl){
 el.addEventListener("click",e=>{const b=e.target.closest("[data-act]");if(!b)return;const a=b.dataset.act;
  if(a==="env")b.classList.toggle("open");
  if(a==="gift"){b.classList.add("open");b.querySelector(".reveal").hidden=false}
  if(a==="rev")b.classList.add("done");
  if(a==="quiz"&&e.target.dataset.i){const ok=e.target.dataset.i===b.dataset.ans;b.querySelector(".res").textContent=ok?b.dataset.win:"جرب تاني";}
  if(a==="cake"&&e.target.closest(".candles")){const f=b.querySelectorAll(".fl:not(.off)");if(f.length)f[0].classList.add("off");if(f.length<=1)b.querySelector(".res").textContent="تمنيت؟ كل سنة وانت طيب"}
  if(a==="share"&&e.target.closest("button"))window.open("https://wa.me/?text="+encodeURIComponent(shareUrl()),"_blank")});
 const tick=()=>el.querySelectorAll('[data-act="cd"]').forEach(c=>{const d=Date.parse(c.dataset.date);const v=c.querySelector(".cdv");if(isNaN(d)){v.textContent="حدد التاريخ";return}let s=Math.max(0,Math.floor((d-Date.now())/1000));const D=Math.floor(s/86400);s%=86400;v.textContent=`${D} يوم ${Math.floor(s/3600)} س ${Math.floor(s%3600/60)} د ${s%60} ث`});
 tick();return setInterval(tick,1000)}
const api={REG,STARTERS,starter,ops,render,wire,mk};
if(typeof module!=="undefined")module.exports=api;else root.LExp=api;
})(this);
