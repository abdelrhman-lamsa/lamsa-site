/* LAMSA core: share-link encoding, draft storage, card renderer (no framework). */
(function(root){
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function enc(o){const j=JSON.stringify(o);const b=typeof btoa==="function"?btoa(unescape(encodeURIComponent(j))):Buffer.from(j).toString("base64");return encodeURIComponent(b)}
function dec(s){try{const b=decodeURIComponent(s);const j=typeof atob==="function"?decodeURIComponent(escape(atob(b))):Buffer.from(b,"base64").toString();return JSON.parse(j)}catch(e){return null}}
const SH={star:'<path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.7 7-6.3-3.8-6.3 3.8 1.7-7L2 9.2l7.1-.6z"/>',heart:'<path d="M12 21s-8-5.2-8-11a4.5 4.5 0 018-2.8A4.5 4.5 0 0120 10c0 5.8-8 11-8 11z"/>',moon:'<path d="M20 14.5A8.5 8.5 0 119.5 4a7 7 0 0010.5 10.5z"/>',circ:'<circle cx="12" cy="12" r="10"/>',dia:'<path d="M12 2l9 10-9 10-9-10z"/>'};
const FONTS={serif:"Amiri,'Noto Naskh Arabic',Tahoma,serif",sans:"Cairo,Tahoma,'Noto Sans Arabic',Arial,sans-serif"};
function isColor(c){return /^#[0-9a-fA-F]{6}$/.test(c)}
function sanitize(d){const c=x=>isColor(x)?x:"#888888";
 return {...d,bg:c(d.bg),bg2:c(d.bg2),ac:c(d.ac),tx:c(d.tx),shape:SH[d.shape]?d.shape:"star",font:FONTS[d.font]?d.font:"serif",align:["center","start","end"].includes(d.align)?d.align:"center",size:Math.min(140,Math.max(70,+d.size||100)),anim:d.anim!==false&&d.anim!=="0"}}
function deco(d){const pos=[[8,8,26],[80,10,18],[14,84,20],[84,80,28],[50,3,14],[92,48,14],[4,50,16]];
 return `<div class="deco">${pos.map((q,i)=>`<svg viewBox="0 0 24 24" style="left:${q[0]}%;top:${q[1]}%;width:${q[2]}px;opacity:${i%2?.35:.6};${d.anim?`animation-delay:${i*.4}s`:"animation:none"}" fill="${d.ac}">${SH[d.shape]}</svg>`).join("")}</div>`}
function card(d0,size,dir){const d=sanitize(d0);
 return `<div class="card ${size||""}" dir="${dir||"rtl"}" style="background:linear-gradient(160deg,${d.bg},${d.bg2});--tx:${d.tx};--ac:${d.ac};--fs:${d.size/100};--font:${FONTS[d.font]};--al:${d.align}">${deco(d)}
 <div class="t">${esc(d.title)}</div>${d.to?`<div class="n">${esc(d.to)}</div>`:""}<div class="m">${esc(d.msg)}</div>
 ${(d.date||d.place)?`<div class="d">${esc([d.date,d.place].filter(Boolean).join(" . "))}</div>`:""}${d.from?`<div class="f">${esc(d.from)}</div>`:""}</div>`}

// PNG export: draws the card on a canvas (browser only). Returns canvas.
function toCanvas(d0,W,H){W=W||1080;H=H||1440;const d=sanitize(d0),cv=document.createElement("canvas");cv.width=W;cv.height=H;const x=cv.getContext("2d");
 const g=x.createLinearGradient(0,0,W*0.35,H);g.addColorStop(0,d.bg);g.addColorStop(1,d.bg2);x.fillStyle=g;x.fillRect(0,0,W,H);
 const pos=[[8,8,26],[80,10,18],[14,84,20],[84,80,28],[50,3,14],[92,48,14],[4,50,16]];
 pos.forEach((q,i)=>{const sz=q[2]*W/380,px=q[0]/100*W,py=q[1]/100*H;x.save();x.globalAlpha=i%2?.35:.6;x.fillStyle=d.ac;x.translate(px,py);x.scale(sz/24,sz/24);
  if(d.shape==="circ"){x.beginPath();x.arc(12,12,10,0,7);x.fill()}else x.fill(new Path2D(SH_D[d.shape]));x.restore()});
 const rtl=/[\u0600-\u06FF]/.test([d.title,d.to,d.msg].join(""));x.direction=rtl?"rtl":"ltr";
 const fam=d.font==="serif"?"Amiri, serif":"Cairo, sans-serif",f=d.size/100,ax=d.align==="center"?W/2:(d.align==="start"?(rtl?W*.92:W*.08):(rtl?W*.08:W*.92));
 x.textAlign=d.align==="center"?"center":(d.align==="start"?(rtl?"right":"left"):(rtl?"left":"right"));x.textBaseline="alphabetic";
 const wrap=(t,max)=>{const out=[];String(t||"").split("\n").forEach(par=>{let line="";par.split(" ").forEach(w=>{const tt=line?line+" "+w:w;if(x.measureText(tt).width>max&&line){out.push(line);line=w}else line=tt});out.push(line)});return out};
 const blocks=[];const add=(t,px,wt,col,gap,op)=>{if(!t)return;x.font=`${wt} ${px}px ${fam}`;wrap(t,W*.84).forEach(l=>blocks.push({l,px,wt,col,gap,op}))};
 add(d.title,86*f,700,d.tx,0,1);add(d.to,80*f,800,d.ac,18,1);add(d.msg,44*f,400,d.tx,18,.9);add([d.date,d.place].filter(Boolean).join(" . "),40*f,600,d.tx,22,1);add(d.from,40*f,400,d.tx,22,.85);
 const lh=b=>b.px*1.35+(b.gap||0);const total=blocks.reduce((a,b)=>a+lh(b),0);let y=(H-total)/2;
 blocks.forEach(b=>{y+=lh(b);x.globalAlpha=b.op;x.fillStyle=b.col;x.font=`${b.wt} ${b.px}px ${fam}`;x.fillText(b.l,ax,y-(b.gap||0)-b.px*.25)});x.globalAlpha=.5;x.font=`400 28px Cairo, sans-serif`;x.fillStyle=d.tx;x.textAlign="center";x.direction="ltr";x.fillText("Lamsa",W/2,H-40);
 return cv}
function downloadPNG(d,name){const run=()=>{const cv=toCanvas(d);cv.toBlob(b=>{const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=(name||"lamsa-card")+".png";document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),2000)},"image/png")};
 (document.fonts&&document.fonts.load?Promise.all([document.fonts.load("700 40px Amiri"),document.fonts.load("800 40px Cairo"),document.fonts.load("400 40px Cairo")]).then(run,run):run())}
const SH_D={star:"M12 2l2.9 6.6 7.1.6-5.4 4.7 1.7 7-6.3-3.8-6.3 3.8 1.7-7L2 9.2l7.1-.6z",heart:"M12 21s-8-5.2-8-11a4.5 4.5 0 018-2.8A4.5 4.5 0 0120 10c0 5.8-8 11-8 11z",moon:"M20 14.5A8.5 8.5 0 119.5 4a7 7 0 0010.5 10.5z",dia:"M12 2l9 10-9 10-9-10z",circ:""};
// drafts / favorites on localStorage (injectable store for tests)
function safeLS(){const m={};let real=null;try{real=root.localStorage;real.setItem("__t","1");real.removeItem("__t")}catch(e){real=null}
 return {getItem:k=>{try{if(real)return real.getItem(k)}catch(e){}return Object.prototype.hasOwnProperty.call(m,k)?m[k]:null},setItem:(k,v)=>{try{if(real){real.setItem(k,v);return}}catch(e){}m[k]=String(v)}}}
function store(ls){ls=ls||safeLS();
 const g=(k,def)=>{try{return JSON.parse(ls.getItem(k))||def}catch(e){return def}};
 const s=(k,v)=>{try{ls.setItem(k,JSON.stringify(v))}catch(e){}};
 return {drafts:()=>g("lamsa.drafts",[]),
  saveDraft(d){const a=g("lamsa.drafts",[]);d={...d,id:d.id||"d"+Date.now().toString(36)+Math.random().toString(36).slice(2,5),updated:Date.now()};const i=a.findIndex(x=>x.id===d.id);i>=0?a[i]=d:a.unshift(d);s("lamsa.drafts",a);return d},
  deleteDraft(id){s("lamsa.drafts",g("lamsa.drafts",[]).filter(x=>x.id!==id))},
  duplicateDraft(id){const d=g("lamsa.drafts",[]).find(x=>x.id===id);if(!d)return null;const c={...JSON.parse(JSON.stringify(d)),id:null,name:(d.name||"")+" (copy)"};return this.saveDraft(c)},
  favs:()=>g("lamsa.favs",[]),
  toggleFav(id){let a=g("lamsa.favs",[]);a=a.includes(id)?a.filter(x=>x!==id):[...a,id];s("lamsa.favs",a);return a.includes(id)}};}
const api={esc,enc,dec,card,sanitize,store,safeLS,SH,toCanvas,downloadPNG};
if(typeof module!=="undefined")module.exports=api;else root.LCore=api;
})(this);
