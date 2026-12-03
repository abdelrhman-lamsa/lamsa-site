/* LAMSA catalog: occasions, recipients, styles, templates (data-driven). Pure data + helpers, no DOM. */
(function(root){
const OCC=[
 // id, group, ar, en, title ar, title en, message ar, message en
 ["newyear","seasonal","رأس السنة","New Year","سنة جديدة سعيدة","Happy New Year","كل سنة وأنت بخير وأحلامك كلها تتحقق","Wishing you a year full of joy"],
 ["christmas","seasonal","الكريسماس","Christmas","كريسماس مجيد","Merry Christmas","أجمل التهاني بالأعياد المجيدة","Warm wishes this season"],
 ["valentine","seasonal","عيد الحب","Valentine's Day","كل سنة وأنت حبيبي","Happy Valentine's","إنت أحلى حاجة حصلتلي","You are my favorite person"],
 ["eg-valentine","seasonal","عيد الحب المصري","Egyptian Valentine's","عيد الحب المصري","Egyptian Love Day","كل 4 نوفمبر وإحنا مع بعض","Every day with you is a gift"],
 ["ramadan","seasonal","رمضان كريم","Ramadan Kareem","رمضان كريم","Ramadan Kareem","أعاده الله علينا بالخير واليمن والبركات","May this month bring you peace"],
 ["eid-fitr","seasonal","عيد الفطر","Eid Al-Fitr","عيد فطر مبارك","Eid Mubarak","كل سنة وأنتم طيبين وعساكم من عواده","Eid Mubarak to you and your family"],
 ["eid-adha","seasonal","عيد الأضحى","Eid Al-Adha","عيد أضحى مبارك","Eid Al-Adha Mubarak","تقبل الله منا ومنكم صالح الأعمال","May your Eid be blessed"],
 ["hijri","seasonal","رأس السنة الهجرية","Islamic New Year","كل عام هجري وأنتم بخير","Happy Hijri New Year","عام هجري جديد مليان خير","A blessed new Hijri year"],
 ["mawlid","seasonal","المولد النبوي","Mawlid","المولد النبوي الشريف","Mawlid al-Nabi","اللهم صلّ وسلم على نبينا محمد","Peace and blessings upon the Prophet"],
 ["mothers","seasonal","عيد الأم","Mother's Day","إلى أغلى ست في الدنيا","To the best mom","كل سنة وإنتي نور حياتنا","Thank you for everything, Mom"],
 ["fathers","seasonal","عيد الأب","Father's Day","إلى سندي وقدوتي","To my hero","شكرًا إنك دايمًا جنبي","Thank you for always being there"],
 ["teachers","seasonal","يوم المعلم","Teacher's Day","شكرًا يا أستاذي","Thank you, teacher","فضلك علينا ما بيتنسيش","You made a difference"],
 ["friendship","seasonal","يوم الصداقة","Friendship Day","إلى صديقي","To my friend","الدنيا أحلى بيك","Life is better with you"],
 ["national","seasonal","مناسبة وطنية","National Day","كل عام وبلادنا بخير","Happy National Day","عاش الوطن","Long live our homeland"],
 ["birthday","personal","عيد ميلاد","Birthday","عيد ميلاد سعيد","Happy Birthday","سنة جديدة مليانة فرح ونجاح","Wishing you a wonderful year"],
 ["wedding-anniv","personal","ذكرى زواج","Wedding Anniversary","ذكرى زواجنا","Happy Anniversary","كل سنة وإحنا أحسن","Another year of love"],
 ["engage-anniv","personal","ذكرى خطوبة","Engagement Anniversary","ذكرى خطوبتنا","Engagement Anniversary","أول خطوة في أحلى حكاية","The beginning of our story"],
 ["graduation","personal","تخرج","Graduation","مبروك التخرج","Congratulations, Graduate","تعبك ما راحش على الفاضي","Your hard work paid off"],
 ["success","personal","نجاح","Success","مبروك النجاح","Congratulations","فرحانين بيك جدًا","So proud of you"],
 ["promotion","personal","ترقية","Promotion","مبروك الترقية","Congrats on the promotion","تستاهل كل خير","Well deserved"],
 ["newjob","personal","وظيفة جديدة","New Job","مبروك الوظيفة الجديدة","Congrats on the new job","بداية موفقة بإذن الله","Best of luck in your new role"],
 ["newbaby","personal","مولود جديد","New Baby","مبروك المولود","Welcome, baby","ربنا يبارك لكم فيه","Congratulations to the new parents"],
 ["newhome","personal","بيت جديد","New Home","مبروك البيت الجديد","Happy new home","بيت عامر بالخير","Wishing you happiness at home"],
 ["bizopen","personal","افتتاح مشروع","Business Opening","مبروك الافتتاح","Congrats on the opening","بداية مشروع ناجح","Wishing you great success"],
 ["travel","personal","سفر وعودة","Travel","حمدلله على السلامة","Welcome back","نورت بلدك","Safe travels"],
 ["thanks","personal","شكر","Thank You","شكرًا من القلب","Thank you","مقدّرين وقفتك","We truly appreciate you"],
 ["sorry","personal","اعتذار","Apology","آسف","I'm sorry","سامحني، إنت غالي عندي","Please forgive me"],
 ["congrats","personal","تهنئة","Congratulations","ألف مبروك","Congratulations","فرحتنا بيك كبيرة","Happy for you"],
 ["getwell","personal","شفاء","Get Well Soon","سلامتك","Get well soon","ألف سلامة عليك","Wishing you a speedy recovery"],
 ["condolences","personal","عزاء","Condolences","البقاء لله","With deepest sympathy","عظّم الله أجركم","Our thoughts are with you"],
 ["laylat-qadr","seasonal","ليلة القدر","Laylat al-Qadr","ليلة القدر","Laylat al-Qadr","اللهم بلغنا ليلة القدر وتقبل منا الدعاء","May your prayers be answered"],
 ["israa","seasonal","الإسراء والمعراج","Isra and Miraj","ذكرى الإسراء والمعراج","Isra and Miraj","كل سنة وأنتم قريبين من ربنا","A blessed remembrance"],
 ["jumuah","seasonal","جمعة مباركة","Blessed Friday","جمعة مباركة","Blessed Friday","اللهم اجعلها جمعة خير وبركة علينا كلنا","Wishing you a blessed Friday"],
 ["hajj","seasonal","حج مبرور","Hajj","حج مبرور وذنب مغفور","Hajj Mabrour","ربنا يتقبل منك ويرجعك بالسلامة","May your Hajj be accepted"],
 ["umrah","seasonal","عمرة مقبولة","Umrah","عمرة مقبولة","Umrah Mubarak","تقبل الله منك ورجعت بالسلامة","May your Umrah be accepted"],
 ["shamelnessim","seasonal","شم النسيم","Sham El-Nessim","شم النسيم","Sham El-Nessim","كل سنة وانتم طيبين ومليانين فرحة","Happy Sham El-Nessim"],
 ["easter","seasonal","عيد القيامة","Easter","المسيح قام","Happy Easter","كل سنة وانتم طيبين بعيد القيامة المجيد","Happy Easter to you and yours"],
 ["coptic-xmas","seasonal","عيد الميلاد المجيد","Coptic Christmas","عيد ميلاد مجيد","Merry Christmas","كل سنة وانتم طيبين وبكل خير","Merry Christmas, 7 January"],
 ["oct6","seasonal","نصر أكتوبر","October 6","كل سنة ومصر بخير","Happy October 6","تحيا مصر وجيشها العظيم","Proud of our heroes"],
 ["womens","seasonal","يوم المرأة","Women's Day","كل سنة وإنتي بخير","Happy Women's Day","إنتي أقوى من اللي بتفتكريه","You are stronger than you know"],
 ["backschool","seasonal","بداية الدراسة","Back to School","سنة دراسية سعيدة","Happy new school year","بالتوفيق والنجاح يا بطل","Best of luck this year"],
 ["bday-kids","personal","عيد ميلاد طفل","Kid's Birthday","عيد ميلاد سعيد يا بطل","Happy Birthday champ","كل سنة وإنت أحلى وأشطر","You make every day fun"],
 ["bday-first","personal","أول عيد ميلاد","First Birthday","أول سنة في حياتك","Happy 1st Birthday","سنة أولى مليانة ضحك ولعب","One year of joy"],
 ["bday-partner","personal","عيد ميلاد حبيبي","Partner's Birthday","كل سنة وإنت حبيبي","Happy Birthday my love","وجودك في حياتي أحلى هدية","You are my best gift"],
 ["bday-mom","personal","عيد ميلاد ماما","Mom's Birthday","كل سنة وإنتي ست الكل","Happy Birthday Mom","ربنا يخليكي لينا ويديكي الصحة","Thank you for everything, Mom"],
 ["bday-dad","personal","عيد ميلاد بابا","Dad's Birthday","كل سنة وإنت سندنا","Happy Birthday Dad","ربنا يخليك لينا يا أغلى أب","You are our hero, Dad"],
 ["missyou","personal","وحشتني","I Miss You","وحشتني جدًا","I miss you","الدنيا مش هي من غيرك","It's not the same without you"],
 ["iloveyou","personal","بحبك","I Love You","بحبك","I love you","إنت أحلى حاجة في حياتي","You are everything to me"],
 ["goodluck","personal","بالتوفيق","Good Luck","بالتوفيق يا بطل","Good luck","ربنا يوفقك ويسهلك كل حاجة","Wishing you all the best"],
 ["exams","personal","امتحانات","Exams","ربنا يوفقك في الامتحانات","Good luck on your exams","ذاكر كويس ومتقلقش، إنت قدها","You've got this"],
 ["engaged","personal","مبروك الخطوبة","Engagement","مبروك الخطوبة","Congrats on your engagement","ربنا يتمم لكم على خير","Wishing you a lifetime of love"],
 ["married","personal","مبروك الجواز","Newlyweds","ألف مبروك يا عرسان","Congrats newlyweds","ربنا يجمع بينكم في خير","Wishing you a happy marriage"],
 ["pregnancy","personal","حمل","Pregnancy","مبروك الحمل","Congrats on the pregnancy","ربنا يتمم لك على خير ويقومك بالسلامة","Wishing you a healthy pregnancy"],
 ["sebou","personal","سبوع","Sebou","مبروك السبوع","Congrats on the Sebou","ربنا يبارك لكم فيه ويجعله من الصالحين","Congratulations on the baby's first week"],
 ["newcar","personal","عربية جديدة","New Car","مبروك العربية الجديدة","Congrats on the new car","تتهني بيها وسواقة سعيدة","Enjoy the ride"],
 ["retire","personal","معاش","Retirement","مبروك المعاش","Happy retirement","تستاهل ترتاح بعد السنين دي كلها","You earned it"],
 ["farewell","personal","وداع","Farewell","هتوحشنا","We'll miss you","ربنا يوفقك في كل خطوة جاية","Good luck on your next chapter"],
 ["surgery","personal","بعد عملية","After Surgery","حمدلله على سلامتك","Glad you're okay","العملية عدّت على خير والباقي أهون","Wishing you a smooth recovery"],
 ["quran","personal","ختم القرآن","Quran Completion","مبروك ختم القرآن","Congrats on completing the Quran","ربنا يجعله نور لك في الدنيا والآخرة","May it be a light for you"],
 ["workanniv","personal","سنة في الشغل","Work Anniversary","سنة جديدة من النجاح","Happy work anniversary","شكرًا على مجهودك الجميل","Thank you for all your hard work"],
 ["goodmorning","personal","صباح الخير","Good Morning","صباح الخير","Good morning","يوم جميل ومليان خير ليك","Have a wonderful day"],
 ["dua","personal","دعاء","Dua","دعوة من القلب","A prayer for you","ربنا يحفظك ويرزقك ويسعدك","May God protect and bless you"],
 ["wedding-invite","invite","دعوة زفاف","Wedding Invitation","نتشرف بدعوتكم لحضور زفافنا","You are invited to our wedding","يسعدنا حضوركم ومشاركتنا فرحتنا","Join us as we celebrate"],
 ["engage-invite","invite","دعوة خطوبة","Engagement Invitation","دعوة حفل خطوبة","You are invited to our engagement","فرحتنا مش هتكمل من غير وجودكم","Celebrate our engagement with us"],
 ["katb-invite","invite","دعوة كتب كتاب","Katb Ketab Invitation","دعوة كتب كتاب","You are invited to our katb ketab","يشرفنا حضوركم عقد القران","Join us for our katb ketab"],
 ["henna-invite","invite","دعوة ليلة الحنة","Henna Night Invitation","دعوة ليلة الحنة","You are invited to the henna night","ليلة حنة وفرح وغنا، ماتفوتوهاش","A night of joy and henna"],
 ["sebou-invite","invite","دعوة سبوع","Sebou Invitation","دعوة سبوع","You are invited to the Sebou","تعالوا نفرح بالمولود الجديد","Come celebrate the new baby"],
 ["bday-invite","invite","دعوة عيد ميلاد","Birthday Invitation","هتيجي حفلة عيد ميلادي؟","Come to my birthday party","هتكون أحلى لما تيجي","The party won't be the same without you"],
 ["babyshower-invite","invite","دعوة بيبي شاور","Baby Shower Invitation","دعوة بيبي شاور","You are invited to our baby shower","شاركونا فرحة استقبال البيبي","Celebrate our little one with us"],
 ["grad-invite","invite","دعوة حفل تخرج","Graduation Party Invitation","دعوة حفل تخرج","You are invited to my graduation party","فرحتي مش هتكمل من غيركم","Celebrate with me"],
 ["iftar-invite","invite","دعوة إفطار","Iftar Invitation","عزومة إفطار","You are invited to iftar","تشرفونا على الفطار ولمّة رمضان","Join us for iftar"],
 ["house-invite","invite","دعوة بيت جديد","Housewarming Invitation","دعوة تحية البيت الجديد","You are invited to our housewarming","تعالوا نفرح ببيتنا الجديد","Come celebrate our new home"],
 ["biz-invite","invite","دعوة افتتاح","Opening Invitation","دعوة افتتاح","You are invited to our opening","يشرفنا وجودكم في أول يوم","Join us for our grand opening"],
 ["family-invite","invite","دعوة لمة عائلية","Family Gathering Invitation","لمة العيلة","Family gathering","وحشتنا لمتكم، تعالوا نتجمع","Come and gather with us"]
];
const RECIP=[["partner","شريك/ة الحياة","Partner"],["parent","أب / أم","Parent"],["sibling","أخ / أخت","Sibling"],["friend","صديق","Friend"],["colleague","زميل","Colleague"],["teacher","معلم","Teacher"],["business","شريك عمل","Business partner"],["any","أي شخص","Anyone"]];
const STYLES=[
 {id:"night",ar:"ليلي",en:"Night",bg:"#0f2a4a",bg2:"#1e4d7b",ac:"#f5b942",tx:"#ffffff"},
 {id:"gold",ar:"ذهبي فاخر",en:"Luxe gold",bg:"#1d1d2b",bg2:"#34344d",ac:"#d9b36c",tx:"#f3ead6"},
 {id:"rose",ar:"وردي",en:"Rose",bg:"#fdf0ee",bg2:"#f8d7d2",ac:"#b5485d",tx:"#5a2a33"},
 {id:"candy",ar:"مرح",en:"Playful",bg:"#ff7eb6",bg2:"#ffb86b",ac:"#ffffff",tx:"#4a1a3a"},
 {id:"mint",ar:"هادئ",en:"Calm",bg:"#e0f4f1",bg2:"#a8e0d6",ac:"#0b7a6e",tx:"#14403b"},
 {id:"royal",ar:"بنفسجي",en:"Royal",bg:"#2d1b4e",bg2:"#5b3a8c",ac:"#ffd166",tx:"#ffffff"}
];
const SHAPE_BY_GROUP={seasonal:["star","moon","heart"],personal:["star","heart","dia","circ"],invite:["heart","star","dia"]};
const SHAPE_OVERRIDE={"laylat-qadr":"moon",israa:"moon",jumuah:"moon",hajj:"moon",umrah:"moon",quran:"moon",dua:"moon","iftar-invite":"moon",missyou:"heart",iloveyou:"heart","bday-partner":"heart",engaged:"heart",married:"heart","wedding-invite":"heart","katb-invite":"heart",ramadan:"moon","eid-fitr":"moon","eid-adha":"moon",hijri:"moon",mawlid:"moon",valentine:"heart","eg-valentine":"heart",mothers:"heart",fathers:"dia","wedding-anniv":"heart","engage-anniv":"heart",thanks:"heart",condolences:"circ",sorry:"heart"};
const RECIP_BY_OCC={"bday-mom":"parent","bday-dad":"parent","bday-partner":"partner",missyou:"partner",iloveyou:"partner",womens:"any",goodluck:"friend",farewell:"colleague",workanniv:"colleague",retire:"colleague",mothers:"parent",fathers:"parent",teachers:"teacher",friendship:"friend",valentine:"partner","eg-valentine":"partner","wedding-anniv":"partner","engage-anniv":"partner",bizopen:"business",promotion:"colleague",newjob:"colleague"};
const TYPES=["static","animated","interactive"];
// Prices (EGP, approved Dec 3 2026): cards 70/99/199, invitations 299/299/399 (wedding-type 299/399/399)
function price(occ,group,k){if(group==="invite"){const w=occ==="wedding-invite"||occ==="katb-invite";return w?[299,399,399][k]:[299,299,399][k]}return [70,99,199][k]}
function build(){
 const out=[];
 OCC.forEach((o,oi)=>{
  [0,1,2].forEach(k=>{ // 3 style variants per occasion; spread styles deterministically
   const si=(oi+k*2)%STYLES.length,s=STYLES[si];
   out.push({id:o[0]+"-"+(k+1),occasion:o[0],group:o[1],style:s.id,recipient:RECIP_BY_OCC[o[0]]||"any",
    type:TYPES[k],shape:SHAPE_OVERRIDE[o[0]]||SHAPE_BY_GROUP[o[1]][(oi+k)%SHAPE_BY_GROUP[o[1]].length],
    price:price(o[0],o[1],k),
    colors:{bg:s.bg,bg2:s.bg2,ac:s.ac,tx:s.tx},
    title:{ar:o[4],en:o[5]},msg:{ar:o[6],en:o[7]}});
  });
 });
 return out;
}
const TEMPLATES=build();
function search(list,q,lang){q=(q||"").trim().toLowerCase();if(!q)return list;
 return list.filter(t=>{const o=OCC.find(x=>x[0]===t.occasion);return [t.title.ar,t.title.en,t.msg.ar,t.msg.en,o[2],o[3],t.style].join(" ").toLowerCase().includes(q)})}
function filter(list,f){f=f||{};return list.filter(t=>
 (!f.occasion||t.occasion===f.occasion)&&(!f.recipient||t.recipient===f.recipient||t.recipient==="any")&&
 (!f.style||t.style===f.style)&&(!f.type||t.type===f.type)&&(!f.maxPrice||t.price<=f.maxPrice)&&(!f.group||t.group===f.group))}
const api={OCC,RECIP,STYLES,TEMPLATES,search,filter};
if(typeof module!=="undefined")module.exports=api;else root.LCat=api;
})(this);
