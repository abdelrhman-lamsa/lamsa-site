/* LAMSA app shell: routing + views. Depends on LCat, LCore, LExp. */
(function(){
const {OCC,RECIP,STYLES,TEMPLATES}=LCat,{esc,enc,dec,card,store}=LCore,X=LExp;
const LS=LCore.safeLS();const ST=store(LS);let lang=LS.getItem("lamsa.lang")||"ar";
const WA_NUMBER="201016183887"; // order WhatsApp number (approved by owner Dec 3 2026)
const U={
 ar:{cards:"البطاقات",exp:"التجارب",drafts:"مسوداتي",checkout:"الطلب والدفع",home:"الرئيسية",tag:"لمسة.. مش مجرد تهنئة، دي ذكرى بتعيش.",h1:"هدايا رقمية بتفرّح القلب",browse:"تصفح البطاقات",mkexp:"اصنع تجربة",
  occ:"المناسبة",rec:"لمن؟",sty:"الأسلوب",typ:"النوع",all:"الكل",q:"ابحث عن قالب...",maxp:"أقصى سعر",none:"مفيش قوالب مطابقة. جرّب تغيّر الفلتر.",
  title:"العنوان",to:"الاسم (إلى)",msg:"الرسالة",from:"من",date:"التاريخ",place:"المكان",bg:"خلفية",bg2:"لون ثانٍ",ac:"لون مميز",tx:"لون النص",font:"الخط",serif:"زخرفي",sans:"عصري",size:"حجم النص",align:"المحاذاة",anim:"حركة",
  open:"افتح الصفحة",copy:"انسخ الرابط",copied:"تم النسخ",dl:"تحميل PNG",wa:"شارك على واتساب",save:"احفظ كمسودة",saved:"تم الحفظ",dup:"نسخة",del:"حذف",edit:"تعديل",order:"اطلب النسخة النهائية",
  noDrafts:"لا توجد مسودات بعد. اصنع بطاقة أو تجربة واحفظها.",egp:"ج.م",price:"الأسعار بالجنيه المصري. الطلب والدفع على واتساب",
  types:{static:"ثابتة",animated:"متحركة",interactive:"تفاعلية"},groups:{seasonal:"مواسم",personal:"شخصية",invite:"دعوات"},
  popular:"مناسبات مميزة",how:"إزاي بتشتغل؟",steps:["اختار قالب","خصّصه","شاركه بلينك"],
  add:"أضف مكوّن",up:"أعلى",dn:"أسفل",on:"مفعّل",expName:"اسم التجربة",preview:"معاينة",starters:"قوالب تجارب جاهزة",
  co:"الطلب والدفع",coMsg:"جهّز بطاقتك أو دعوتك واضغط اطلب، وهتفتح لك محادثة واتساب جاهزة بالتفاصيل. هنأكد معاك الطلب والسعر وطريقة الدفع على واتساب.",
  nothing:"مفيش حاجة في الطلب. افتح مسودة واضغط اطلب.",other:"English",
  gaps:"الدفع الأونلاين ورفع الصور والصوت والذكاء الاصطناعي مش متاحين دلوقتي"},
 en:{cards:"Cards",exp:"Experiences",drafts:"My drafts",checkout:"Order & payment",home:"Home",tag:"Lamsa. More than a greeting, a memory that lasts.",h1:"Digital gifts that touch the heart",browse:"Browse cards",mkexp:"Build an experience",
  occ:"Occasion",rec:"For",sty:"Style",typ:"Type",all:"All",q:"Search templates...",maxp:"Max price",none:"No matching templates. Try different filters.",
  title:"Title",to:"Name (to)",msg:"Message",from:"From",date:"Date",place:"Place",bg:"Background",bg2:"Second color",ac:"Accent",tx:"Text color",font:"Font",serif:"Decorative",sans:"Modern",size:"Text size",align:"Alignment",anim:"Animation",
  open:"Open page",copy:"Copy link",copied:"Copied",dl:"Download PNG",wa:"Share on WhatsApp",save:"Save draft",saved:"Saved",dup:"Duplicate",del:"Delete",edit:"Edit",order:"Order final version",
  noDrafts:"No drafts yet. Make a card or experience and save it.",egp:"EGP",price:"Prices in EGP. Order and pay via WhatsApp",
  types:{static:"Static",animated:"Animated",interactive:"Interactive"},groups:{seasonal:"Seasonal",personal:"Personal",invite:"Invitations"},
  popular:"Featured occasions",how:"How it works",steps:["Pick a template","Customize it","Share the link"],
  add:"Add component",up:"Up",dn:"Down",on:"Enabled",expName:"Experience name",preview:"Preview",starters:"Starter experiences",
  co:"Order & payment",coMsg:"Prepare your card or invitation and press Order. A WhatsApp chat opens with the details. We confirm the order, price and payment method there.",
  nothing:"Nothing to order. Open a draft and press Order.",other:"العربية",
  gaps:"Online payment, photo/audio upload and AI are not available yet"}
};
const T=()=>U[lang],occN=id=>{const o=OCC.find(x=>x[0]===id);return lang==="ar"?o[2]:o[3]};
const L2=a=>lang==="ar"?a[1]:a[2];
const $=s=>document.querySelector(s),app=$("#app");
function toast(t){const e=$("#toast");e.innerHTML=`<div class="toast">${esc(t)}</div>`;setTimeout(()=>e.innerHTML="",1600)}
function nav(){const t=T();return `<nav><div class="logo" onclick="location.hash=''">${lang==="ar"?"لمسة":"Lamsa"}</div><div class="links"><a href="#/cards">${t.cards}</a><a href="#/exp">${t.exp}</a><a href="#/drafts">${t.drafts}</a><a href="#/checkout">${t.checkout}</a></div><button class="pill" id="lg">${t.other}</button></nav>`}
let cur=null,filt={},q="";
const dirv=()=>lang==="ar"?"rtl":"ltr";
function tdata(t){return {kind:"card",tpl:t.id,title:t.title[lang],msg:t.msg[lang],to:lang==="ar"?"اسم الشخص":"Their name",from:"",date:"",place:"",...t.colors,shape:t.shape,font:"serif",align:"center",size:100,anim:t.type!=="static"}}
function tcard(t){const fav=ST.favs().includes(t.id);const t_=T();
 return `<div class="tcard"><button class="fav ${fav?"on":""}" data-fav="${t.id}" aria-label="favorite">&#9829;</button><div class="cl" data-open="${t.id}">${card(tdata(t),"small",dirv())}</div><div class="meta"><span>${esc(occN(t.occasion))}</span><span class="tag2">${t_.types[t.type]} . ${t.price} ${t_.egp}*</span></div></div>`}
function home(){const t=T();const feat=["wedding-invite","birthday","eid-fitr","ramadan","mothers","graduation","engaged","newbaby","sebou-invite"].map(o=>TEMPLATES.find(x=>x.occasion===o)).filter(Boolean);
 return `<div class="wrap">${nav()}<section class="hero"><h1>${t.h1}</h1><p class="tag">${t.tag}</p><div class="row" style="justify-content:center"><a class="btn" href="#/cards">${t.browse}</a><a class="btn alt" href="#/exp">${t.mkexp}</a></div></section>
 <h2 class="s">${t.popular}</h2><div class="grid">${feat.map(tcard).join("")}</div>
 <h2 class="s">${t.how}</h2><div class="chips">${t.steps.map((s,i)=>`<button class="on">${i+1}. ${s}</button>`).join("")}</div>
 <h2 class="s">${t.starters}</h2><div class="chips">${X.STARTERS.map(s=>`<button onclick="location.hash='#/xb/${s.id}'">${lang==="ar"?s.ar:s.en}</button>`).join("")}</div>
 <p class="note">* ${t.price}. ${t.gaps}</p></div>`}
function cards(){const t=T();
 let list=LCat.filter(TEMPLATES,filt);list=LCat.search(list,q,lang);if(filt.fav)list=list.filter(x=>ST.favs().includes(x.id));
 const sel=(k,lab,opts)=>`<select data-f="${k}"><option value="">${lab}: ${t.all}</option>${opts.map(o=>`<option value="${o[0]}" ${String(filt[k]||"")===String(o[0])?"selected":""}>${esc(o[1])}</option>`).join("")}</select>`;
 return `<div class="wrap">${nav()}<h2 class="s">${t.cards}</h2><div class="bar"><input id="q" value="${esc(q)}" placeholder="${t.q}">
 ${sel("occasion",t.occ,OCC.map(o=>[o[0],lang==="ar"?o[2]:o[3]]))}${sel("recipient",t.rec,RECIP.map(r=>[r[0],L2(r)]))}${sel("style",t.sty,STYLES.map(s=>[s.id,s[lang]]))}${sel("type",t.typ,Object.entries(t.types))}${sel("maxPrice",t.maxp,[[70,"70"],[99,"99"],[199,"199"],[299,"299"],[399,"399"]])}
 <button class="pill ${filt.fav?"on":""}" data-f="fav">&#9829; ${filt.fav?"x":""}</button></div>
 <p class="note">${list.length} / ${TEMPLATES.length}</p>
 ${list.length?`<div class="grid">${list.map(tcard).join("")}</div>`:`<div class="empty">${t.none}</div>`}<p class="note">* ${t.price}</p></div>`}
function maker(arg){const t=T();
 if(!cur||cur._route!==arg){let d;if(arg.startsWith("draft:")){d=ST.drafts().find(x=>x.id===arg.slice(6));}else{const tp=TEMPLATES.find(x=>x.id===arg);if(tp)d=tdata(tp)}
  if(!d){return `<div class="wrap">${nav()}<div class="empty">${t.none}</div></div>`}cur={...d,_route:arg}}
 const f=(k,lab,type)=>`<div><label>${lab}</label>${type==="area"?`<textarea rows="3" data-k="${k}">${esc(cur[k])}</textarea>`:`<input type="${type||"text"}" data-k="${k}" value="${esc(cur[k])}">`}</div>`;
 const seg=(k,vals)=>`<div class="seg">${vals.map(v=>`<button data-s="${k}:${v[0]}" class="${String(cur[k])===String(v[0])?"on":""}">${v[1]}</button>`).join("")}</div>`;
 return `<div class="wrap">${nav()}<div class="maker"><div class="panel">
 ${f("name",lang==="ar"?"اسم المسودة":"Draft name")}${f("title",t.title)}${f("to",t.to)}${f("msg",t.msg,"area")}${f("from",t.from)}<div class="cols">${f("date",t.date)}${f("place",t.place)}</div>
 <div class="cols">${f("bg",t.bg,"color")}${f("bg2",t.bg2,"color")}${f("ac",t.ac,"color")}${f("tx",t.tx,"color")}</div>
 <div><label>${t.font}</label>${seg("font",[["serif",t.serif],["sans",t.sans]])}</div>
 <div><label>${t.align}</label>${seg("align",[["start","&#8676;"],["center","&#8596;"],["end","&#8677;"]])}</div>
 <div><label>${t.size} (${cur.size||100}%)</label><input type="range" min="70" max="140" data-k="size" value="${cur.size||100}"></div>
 <div><label>${t.anim}</label>${seg("anim",[[true,"ON"],[false,"OFF"]])}</div>
 <div class="row"><button class="btn" id="sv">${t.save}</button><button class="btn alt" id="op">${t.open}</button><button class="btn alt" id="cp">${t.copy}</button><button class="btn alt" id="wa">${t.wa}</button><button class="btn alt" id="dl">${t.dl}</button><button class="btn" id="od">${t.order}</button><button hidden></button></div>
 <span class="status">${t.gaps}</span></div>
 <div><div class="prev" id="pv">${card(cur,"big",dirv())}</div></div></div></div>`}
function cleanCur(){const d={...cur};delete d._route;return d}
function cardLink(){return location.href.split("#")[0]+"#/c/"+enc({...cleanCur(),l:lang})}
function drafts(){const t=T();const a=ST.drafts();
 return `<div class="wrap">${nav()}<h2 class="s">${t.drafts}</h2>${a.length?`<div class="grid">${a.map(d=>`<div class="tcard">${d.kind==="experience"?`<div class="cl" style="padding:30px 12px;text-align:center;background:${d.theme.bg};color:${d.theme.tx}">${esc(d.name)}<br><small>${d.comps.length} comp</small></div>`:`<div class="cl">${card(d,"small",dirv())}</div>`}<div class="meta"><span>${esc(d.name||d.title||"")}</span></div><div class="row" style="padding:0 10px 10px"><button class="btn sm" data-ed="${d.id}" data-kind="${d.kind}">${t.edit}</button><button class="btn sm alt" data-dup="${d.id}">${t.dup}</button><button class="btn sm alt" data-del="${d.id}">${t.del}</button></div></div>`).join("")}</div>`:`<div class="empty">${t.noDrafts}</div>`}</div>`}
// experiences
function exps(){const t=T();return `<div class="wrap">${nav()}<h2 class="s">${t.starters}</h2><div class="grid">${X.STARTERS.map(s=>`<div class="tcard"><div class="cl" data-xb="${s.id}" style="padding:36px 14px;text-align:center;background:linear-gradient(160deg,${s.theme.bg},${s.theme.bg2});color:${s.theme.tx};font-weight:800">${lang==="ar"?s.ar:s.en}<br><small style="font-weight:400">${s.comps.length} ${lang==="ar"?"مكوّن":"components"}</small></div></div>`).join("")}</div></div>`}
let xc=null;
function xbuilder(arg){const t=T();
 if(!xc||xc._route!==arg){if(arg.startsWith("draft:")){const d=ST.drafts().find(x=>x.id===arg.slice(6));if(d)xc={...d,_route:arg}}else xc={...X.starter(arg),_route:arg}}
 if(!xc)return `<div class="wrap">${nav()}<div class="empty">${t.none}</div></div>`;
 const compUI=xc.comps.map((c,i)=>{const r=X.REG[c.type];return `<div class="comp ${c.on?"":"off"}"><h4><span>${i+1}. ${lang==="ar"?r.ar:r.en}</span><span class="row"><button class="btn sm alt" data-mv="${c.id}:-1">${t.up}</button><button class="btn sm alt" data-mv="${c.id}:1">${t.dn}</button><button class="btn sm alt" data-tg="${c.id}">${t.on}: ${c.on?"✓":"✗"}</button><button class="btn sm alt" data-rm="${c.id}">${t.del}</button></span></h4>
  ${r.fields.map(([k,ty])=>ty==="area"?`<textarea rows="2" data-cs="${c.id}:${k}">${esc(c.s[k])}</textarea>`:`<input type="${ty}" data-cs="${c.id}:${k}" value="${esc(c.s[k])}">`).join("")}</div>`}).join("");
 return `<div class="wrap">${nav()}<div class="maker"><div class="panel"><div><label>${t.expName}</label><input data-xn value="${esc(xc.name)}"></div>
 <div class="cols">${["bg","bg2","ac","tx"].map(k=>`<div><label>${t[k]}</label><input type="color" data-xt="${k}" value="${xc.theme[k]}"></div>`).join("")}</div>
 <div class="seg"><button data-xf="serif" class="${xc.theme.font==="serif"?"on":""}">${t.serif}</button><button data-xf="sans" class="${xc.theme.font!=="serif"?"on":""}">${t.sans}</button></div>
 ${compUI}<div class="row"><select id="addt">${Object.entries(X.REG).map(([k,r])=>`<option value="${k}">${lang==="ar"?r.ar:r.en}</option>`).join("")}</select><button class="btn sm" id="adc">${t.add}</button></div>
 <div class="row"><button class="btn" id="xsv">${t.save}</button><button class="btn alt" id="xop">${t.open}</button><button class="btn alt" id="xcp">${t.copy}</button></div><span class="status">${t.gaps}</span></div>
 <div><div class="xwrap" id="xpv">${X.render(xc)}</div></div></div></div>`}
function cleanX(){const d={...xc};delete d._route;return d}
function xLink(){return location.href.split("#")[0]+"#/x/"+enc({...cleanX(),l:lang})}
function checkout(){const t=T();return `<div class="wrap">${nav()}<h2 class="s">${t.co}</h2><div class="panel"><p>${t.coMsg}</p>${cur?`<div class="prev" style="max-width:240px">${card(cur,"small",dirv())}</div><button class="btn" id="od2">${t.order}</button><button hidden></button>`:`<div class="empty">${t.nothing}</div>`}</div></div>`}
function viewC(s){const d=dec(s);if(!d)return `<div class="gpage"><div class="empty">Invalid link</div></div>`;lang=d.l||lang;document.documentElement.dir=dirv();return `<div class="gpage" style="background:${LCore.sanitize(d).bg}">${card(d,"big",dirv())}</div>`}
let tmr=null;
function viewX(s){const d=dec(s);if(!d||!Array.isArray(d.comps))return `<div class="gpage"><div class="empty">Invalid link</div></div>`;lang=d.l||lang;document.documentElement.dir=dirv();return `<div class="xwrap" style="max-height:none;border-radius:0;min-height:100vh">${X.render(d)}</div>`}
function route(){clearInterval(tmr);document.documentElement.lang=lang;document.documentElement.dir=dirv();const h=location.hash||"#/";let m;
 if(m=h.match(/^#\/c\/(.+)/))app.innerHTML=viewC(m[1]);
 else if(m=h.match(/^#\/x\/(.+)/)){app.innerHTML=viewX(m[1]);tmr=X.wire(app,()=>location.href)}
 else if(m=h.match(/^#\/make\/(.+)/))app.innerHTML=maker(decodeURIComponent(m[1]));
 else if(m=h.match(/^#\/xb\/(.+)/)){app.innerHTML=xbuilder(decodeURIComponent(m[1]));tmr=X.wire($("#xpv"),xLink)}
 else if(h.startsWith("#/cards"))app.innerHTML=cards();
 else if(h.startsWith("#/exp"))app.innerHTML=exps();
 else if(h.startsWith("#/drafts"))app.innerHTML=drafts();
 else if(h.startsWith("#/checkout"))app.innerHTML=checkout();
 else app.innerHTML=home()}
function orderCard(){const d=cleanCur();const tp=TEMPLATES.find(x=>x.id===d.tpl);const pr=tp?` (${tp.price} ${U.ar.egp})`:"";window.open(`https://wa.me/${WA_NUMBER}?text=`+encodeURIComponent(`طلب جديد من لمسة\nالقالب: ${d.tpl||""}${pr}\nالعنوان: ${d.title||""}\nالاسم: ${d.to||""}\nالمعاينة: ${cardLink()}`),"_blank")}
document.addEventListener("click",e=>{const g=s=>e.target.closest(s);let b;
 if(g("#lg")){lang=lang==="ar"?"en":"ar";LS.setItem("lamsa.lang",lang);cur=null;xc=null;route();return}
 if(b=g("[data-fav]")){ST.toggleFav(b.dataset.fav);route();return}
 if(b=g("[data-open]")){location.hash="#/make/"+b.dataset.open;return}
 if(b=g("[data-xb]")){location.hash="#/xb/"+b.dataset.xb;return}
 if(b=g("[data-f='fav']")){filt.fav=!filt.fav;route();return}
 if(b=g("[data-s]")){const [k,v]=b.dataset.s.split(":");cur[k]=k==="anim"?v==="true":v;route();return}
 if(g("#sv")){const d=ST.saveDraft({...cleanCur(),name:cur.name||cur.title});cur.id=d.id;toast(T().saved);return}
 if(g("#dl")){LCore.downloadPNG(cleanCur(),cur.tpl||"lamsa-card");return}
 if(g("#op")){window.open(cardLink(),"_blank");return}
 if(g("#cp")){navigator.clipboard&&navigator.clipboard.writeText(cardLink());toast(T().copied);return}
 if(g("#wa")){window.open("https://wa.me/?text="+encodeURIComponent(cardLink()),"_blank");return}
 if(g("#od")||g("#od2")){orderCard();return}
 if(b=g("[data-ed]")){location.hash=(b.dataset.kind==="experience"?"#/xb/draft:":"#/make/draft:")+b.dataset.ed;cur=null;xc=null;return}
 if(b=g("[data-dup]")){ST.duplicateDraft(b.dataset.dup);route();return}
 if(b=g("[data-del]")){ST.deleteDraft(b.dataset.del);route();return}
 if(b=g("[data-mv]")){const [id,d]=b.dataset.mv.split(":");X.ops.move(xc,id,+d);route();return}
 if(b=g("[data-tg]")){X.ops.toggle(xc,b.dataset.tg);route();return}
 if(b=g("[data-rm]")){X.ops.remove(xc,b.dataset.rm);route();return}
 if(g("#adc")){X.ops.add(xc,$("#addt").value);route();return}
 if(b=g("[data-xf]")){xc.theme.font=b.dataset.xf;route();return}
 if(g("#xsv")){const d=ST.saveDraft({...cleanX(),name:xc.name});xc.id=d.id;toast(T().saved);return}
 if(g("#xop")){window.open(xLink(),"_blank");return}
 if(g("#xcp")){navigator.clipboard&&navigator.clipboard.writeText(xLink());toast(T().copied);return}
});
document.addEventListener("input",e=>{const t=e.target;
 if(t.id==="q"){q=t.value;const p=t.selectionStart;route();const n=$("#q");n.focus();n.setSelectionRange(p,p);return}
 if(t.dataset.k){cur[t.dataset.k]=t.dataset.k==="size"?+t.value:t.value;$("#pv").innerHTML=card(cur,"big",dirv());return}
 if(t.dataset.cs){const [id,k]=t.dataset.cs.split(":");X.ops.set(xc,id,k,t.value);const w=$("#xpv"),sc=w.scrollTop;w.innerHTML=X.render(xc);w.scrollTop=sc;return}
 if(t.dataset.xt){xc.theme[t.dataset.xt]=t.value;$("#xpv").innerHTML=X.render(xc);return}
 if(t.hasAttribute("data-xn")){xc.name=t.value;return}});
document.addEventListener("change",e=>{const t=e.target;if(t.dataset.f){const k=t.dataset.f;t.value===""?delete filt[k]:filt[k]=k==="maxPrice"?+t.value:t.value;route()}});
addEventListener("hashchange",route);route();
})();
