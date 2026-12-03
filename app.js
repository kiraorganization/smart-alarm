"use strict";
/* Smart Alarm web — mirrors the Android app (same strings, screens and backend). */
const $=(s,r=document)=>r.querySelector(s);
const el=(t,c,txt)=>{const e=document.createElement(t);if(c)e.className=c;if(txt!=null)e.textContent=txt;return e;};
const LS={get:(k,d)=>{try{const v=localStorage.getItem("sa_"+k);return v==null?d:JSON.parse(v);}catch(e){return d;}},
          set:(k,v)=>localStorage.setItem("sa_"+k,JSON.stringify(v))};

/* ---------- strings (same keys/wording as the Android app; web-only keys start with w_) ---------- */
const STR={
ar:{
app_name:"المنبه الذكي",main_title:"⏰ المنبه الذكي",
main_subtitle:"المنبه مبيقفش غير لما تحل مسائل حساب أو تعمل رياضة.",
add_alarm:"＋ إضافة منبه",leaderboard_btn:"🏆 الترتيب العالمي",room_btn:"💬 الغرفة العامة",lang_toggle:"🌐 English",
saved_alarms:"المنبهات المحفوظة",time_am:"ص",time_pm:"م",once:"مرة واحدة",every_day:"كل يوم",
no_alarms:"مفيش منبهات. اضغط \"إضافة منبه\".",delete:"🗑 حذف",delete_confirm:"تحذف المنبه ده؟",
days:["الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت"],
modes:["حساب","رياضة","حساب + رياضة"],
edit_new:"منبه جديد",edit_edit:"تعديل المنبه",label_hint:"اسم المنبه (اختياري)",
repeat_title:"التكرار (لو مفيش يوم مختار يرن مرة واحدة)",mode_title:"طريقة إيقاف المنبه",diff_title:"صعوبة الحساب",
save:"حفظ",test_btn:"تجربة: يرن بعد ١٠ ثواني",delete_alarm:"حذف المنبه",saved:"اتحفظ ✅",saved_test:"اتحفظ، وهيرن بعد ١٠ ثواني",
mode_opts:["مسائل حساب (٣ مسائل)","رياضة: هز الموبايل ٣٠ مرة","الاتنين: حساب ثم رياضة"],
diff_opts:["سهل (جمع)","متوسط (ضرب وجمع)","صعب (ضرب وطرح)"],
notif_title:"المنبه شغال",notif_text:"حل المطلوب عشان يقف",
ring_title:"⏰ صحصح! المنبه مش هيقف",answer_hint:"اكتب الإجابة",confirm:"تأكيد",no_sensor:"الجهاز ما فيهوش حساس حركة",
wrong:"غلط، جرب مسألة تانية",type_number:"اكتب رقم",shake_progress:"هز الموبايل بقوة (أو اعمل نطّ) %1$d / %2$d",
q_progress:"مسألة %1$d من %2$d",equals_q:" = ؟",woke:"تمام، صحيت ✅",
setup_title:"⏰ إعداد المنبه الذكي",go:"ابدأ",missing_prefix:"الخطوات الناقصة: ",missing_suffix:". التطبيق مش هيفتح قبل ما تخلصها كلها.",
setup_btn:"⚙️ خطوات الإعداد",
lb_title:"🏆 الترتيب العالمي",lb_sub:"مين بيصحى ويحل المنبه كل يوم من غير ما يفشل؟",
reg_why:"اختار اسم مستعار يظهر في الترتيب العالمي. مفيش إيميل ولا تسجيل دخول ولا بيانات شخصية، الاسم ده بس.",
nick_hint:"اسمك في الترتيب",reg_btn:"سجّل وشوف الترتيب",nick_empty:"اكتب اسم الأول",registering:"بيتم التسجيل...",
reg_bad_name:"الاسم ده مش مناسب، جرب اسم تاني",reg_rejected:"السيرفر رفض التسجيل، جرب تاني",no_server:"مش قادر أوصل للسيرفر",
no_server_x:"مش قادر أوصل للسيرفر (%1$s)",tab_streak:"أطول سلسلة",tab_week:"أسرع حل الأسبوع",refresh:"🔄 تحديث",
loading:"بيتم التحميل...",empty_lb:"لسه مفيش حد في الترتيب. كن أول واحد! 🌅",
streak_header:"أطول سلسلة أيام متتالية من غير فشل",week_header:"أسرع حل للمنبه هالأسبوع",days_count:"%1$d يوم",secs:"%1$s ث",
room_title:"💬 الغرفة العامة",
room_rules:"دي غرفة عامة لكل مستخدمين المنبه.\n\n• كل الرسائل عامة، أي حد يقدر يشوفها.\n• الرسائل بتتحفظ ٧ أيام بس وبعدها بتتمسح.\n• احترم الناس: ممنوع السب أو السبام.\n• تقدر تبلّغ عن أي رسالة بالضغط المطوّل عليها.",
ok:"موافق",room_reg_why:"عشان تشارك في الغرفة، اختار اسم مستعار يظهر للناس. مفيش إيميل ولا تسجيل دخول ولا بيانات شخصية، الاسم ده بس.",
room_nick_hint:"اسمك في الغرفة",room_reg_btn:"سجّل وادخل الغرفة",msg_hint:"اكتب رسالة...",send:"إرسال",you:" (أنت)",
report_q:"تبلّغ عن الرسالة دي؟",report_ok:"وصل البلاغ، شكراً",no_msgs:"لسه مفيش رسايل. كن أول واحد يكتب! 👋",
slow_down:"استنى ثانيتين بين كل رسالة والتانية",msg_rejected:"الرسالة مرفوضة: طويلة أو فيها كلام ممنوع",server_rejected:"السيرفر رفض الرسالة",
req:"  (مطلوب)",
w_intro:"٣ خطوات ضرورية عشان المنبه يشتغل صح في المتصفح. مرة واحدة بس، وتقدر ترجعلهم من الشاشة الرئيسية.",
w_card1_t:"١) الإشعارات",w_card1_w:"عشان يقدر ينبّهك لما يرن. اضغط الزرار واسمح بالإشعارات.",w_card1_b:"اسمح بالإشعارات",
w_card2_t:"٢) الصوت",w_card2_w:"المتصفح لازم يسمع الصوت مرة واحدة قبل ما يقدر يشغّله لوحده وقت الرنين.",w_card2_b:"جرّب الصوت",
w_card3_t:"٣) إضافة للشاشة الرئيسية",w_card3_w:"ثبّت الصفحة على الشاشة الرئيسية عشان تفتحها زي التطبيق وتفضل شغالة.",w_card3_b:"إضافة للشاشة الرئيسية",
w_install_ios:"من زرار «مشاركة» في المتصفح اختار «إضافة إلى الشاشة الرئيسية».",
w_m_notif:"الإشعارات",w_m_sound:"الصوت",w_m_install:"إضافة للشاشة الرئيسية",
w_tab_hint:"⚠️ منبه الويب بيرن والصفحة مفتوحة بس. سيب التاب مفتوح قبل ما تنام، والأفضل تضيفه للشاشة الرئيسية.",
w_shake_enable:"فعّل حساس الحركة",
w_notif_denied:"الإشعارات مرفوضة من المتصفح. تقدر تفعّلها من إعدادات الموقع، أو اضغط تاني للتخطي."
},
en:{
app_name:"Smart Alarm",main_title:"⏰ Smart Alarm",
main_subtitle:"The alarm won't stop until you solve math problems or do some exercise.",
add_alarm:"＋ Add alarm",leaderboard_btn:"🏆 World leaderboard",room_btn:"💬 Public room",lang_toggle:"🌐 عربي",
saved_alarms:"Saved alarms",time_am:"AM",time_pm:"PM",once:"Once",every_day:"Every day",
no_alarms:"No alarms. Tap \"Add alarm\".",delete:"🗑 Delete",delete_confirm:"Delete this alarm?",
days:["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],
modes:["Math","Exercise","Math + exercise"],
edit_new:"New alarm",edit_edit:"Edit alarm",label_hint:"Alarm name (optional)",
repeat_title:"Repeat (if no day is picked it rings once)",mode_title:"How to stop the alarm",diff_title:"Math difficulty",
save:"Save",test_btn:"Test: rings in 10 seconds",delete_alarm:"Delete alarm",saved:"Saved ✅",saved_test:"Saved, it will ring in 10 seconds",
mode_opts:["Math problems (3)","Exercise: shake the phone 30 times","Both: math then exercise"],
diff_opts:["Easy (addition)","Medium (multiplication and addition)","Hard (multiplication and subtraction)"],
notif_title:"Alarm ringing",notif_text:"Solve the task to stop it",
ring_title:"⏰ Wake up! The alarm won't stop",answer_hint:"Type the answer",confirm:"OK",no_sensor:"This device has no motion sensor",
wrong:"Wrong, try another one",type_number:"Type a number",shake_progress:"Shake the phone hard (or jump) %1$d / %2$d",
q_progress:"Problem %1$d of %2$d",equals_q:" = ?",woke:"Done, you're awake ✅",
setup_title:"⏰ Smart Alarm setup",go:"Start",missing_prefix:"Missing steps: ",missing_suffix:". The app won't open until you finish them all.",
setup_btn:"⚙️ Setup steps",
lb_title:"🏆 World leaderboard",lb_sub:"Who wakes up and solves the alarm every day without failing?",
reg_why:"Pick a nickname to show on the world leaderboard. No email, no sign-in, no personal data, just the name.",
nick_hint:"Your leaderboard name",reg_btn:"Sign up and see the leaderboard",nick_empty:"Type a name first",registering:"Signing up...",
reg_bad_name:"That name won't work, try another",reg_rejected:"The server rejected the sign-up, try again",no_server:"Can't reach the server",
no_server_x:"Can't reach the server (%1$s)",tab_streak:"Longest streak",tab_week:"Fastest solve this week",refresh:"🔄 Refresh",
loading:"Loading...",empty_lb:"No one on the leaderboard yet. Be the first! 🌅",
streak_header:"Longest streak of days without failing",week_header:"Fastest alarm solve this week",days_count:"%1$d days",secs:"%1$s s",
room_title:"💬 Public room",
room_rules:"This is a public room for all alarm users.\n\n• All messages are public, anyone can see them.\n• Messages are kept for 7 days only, then deleted.\n• Be respectful: no insults or spam.\n• You can report any message by long-pressing it.",
ok:"OK",room_reg_why:"To join the room, pick a nickname people will see. No email, no sign-in, no personal data, just the name.",
room_nick_hint:"Your room name",room_reg_btn:"Sign up and enter the room",msg_hint:"Type a message...",send:"Send",you:" (you)",
report_q:"Report this message?",report_ok:"Report received, thanks",no_msgs:"No messages yet. Be the first to write! 👋",
slow_down:"Wait two seconds between messages",msg_rejected:"Message rejected: too long or contains banned words",server_rejected:"The server rejected the message",
req:"  (required)",
w_intro:"3 steps needed for the alarm to work properly in the browser. Once only, and you can come back to them from the main screen.",
w_card1_t:"1) Notifications",w_card1_w:"So it can alert you when it rings. Tap the button and allow notifications.",w_card1_b:"Allow notifications",
w_card2_t:"2) Sound",w_card2_w:"The browser needs to hear the sound once before it can play it on its own when the alarm rings.",w_card2_b:"Test the sound",
w_card3_t:"3) Add to home screen",w_card3_w:"Pin the page to your home screen so it opens like an app and stays running.",w_card3_b:"Add to home screen",
w_install_ios:"From the browser's Share button choose \"Add to Home Screen\".",
w_m_notif:"Notifications",w_m_sound:"Sound",w_m_install:"Add to home screen",
w_tab_hint:"⚠️ The web alarm rings only while the page is open. Keep the tab open before you sleep, or better add it to your home screen.",
w_shake_enable:"Enable motion sensor",
w_notif_denied:"Notifications are blocked by the browser. You can enable them in the site settings, or tap again to skip."
}};
function lang(){const l=LS.get("lang","");if(l)return l;return (navigator.language||"").toLowerCase().startsWith("ar")?"ar":"en";}
function t(k){return STR[lang()][k]||STR.en[k]||k;}
function fmt(k,...a){let s=t(k);a.forEach((v,i)=>{s=s.replace("%1$d",String(v)).replace("%1$s",String(v));});return s;}

/* ---------- worker API (same backend as the Android app) ---------- */
const BASE="https://smart-alarm-leaderboard.smartalarm-kira.workers.dev";
function deviceId(){let id=LS.get("lb_device",null);if(!id){const a="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";id="";const r=crypto.getRandomValues(new Uint8Array(24));for(let i=0;i<24;i++)id+=a[r[i]%a.length];LS.set("lb_device",id);}return id;}
async function api(method,path,body){
  const opt={method,headers:{Accept:"application/json"}};
  if(body!=null){opt.headers["Content-Type"]="application/json";opt.body=JSON.stringify(body);}
  const res=await fetch(BASE+path,opt);
  if(res.status>=400){const e=new Error("http "+res.status);e.code=res.status;throw e;}
  return res.json();
}
async function lbRegister(nick){const r=await api("POST","/register",{device_id:deviceId(),nickname:nick});LS.set("lb_token",r.token);LS.set("lb_nick",nick);}
async function lbSubmit(ms){const tk=LS.get("lb_token",null);if(!tk)return false;try{await api("POST","/submit",{device_id:deviceId(),token:tk,solve_ms:ms});return true;}catch(e){return false;}}
function lbSubmitAsync(ms){if(!LS.get("lb_token",null))return;lbSubmit(ms).then(ok=>{if(!ok)LS.set("lb_retry",ms);});}
function lbRetryOnce(){const v=LS.get("lb_retry",0);if(!v||!LS.get("lb_token",null))return;LS.set("lb_retry",0);lbSubmit(v);}

/* ---------- alarm store ---------- */
function list(){return LS.get("alarms",[]);}
function save(l){LS.set("alarms",l);}
function getAlarm(id){return list().find(o=>o.id===id)||null;}
function nextOcc(a,after){
  const days=a.days||0;
  for(let d=0;d<=8;d++){
    const t=new Date();t.setDate(t.getDate()+d);t.setHours(a.h,a.m,0,0);
    if(t.getTime()<=after)continue;
    if(days===0||(days&(1<<t.getDay())))return t.getTime();
  }
  return after+86400000;
}
function put(a){if(a.on)a.next=nextOcc(a,Date.now()+1000);const l=list();const i=l.findIndex(o=>o.id===a.id);if(i>=0)l[i]=a;else l.push(a);save(l);}
function del(id){save(list().filter(o=>o.id!==id));}
function setOn(id,on){const o=getAlarm(id);if(o){o.on=on;put(o);}}
function timeStr(h,m){const ap=h<12?t("time_am"):t("time_pm");let hh=h%12;if(hh===0)hh=12;return hh+":"+String(m).padStart(2,"0")+" "+ap;}
function daysStr(d){if(d===0)return t("once");if(d===127)return t("every_day");const dn=t("days");const p=[];for(let i=0;i<7;i++)if(d&(1<<i))p.push(dn[i]);return p.join("، ");}
/* fire due alarms; returns the alarm to ring or null */
function fireDue(slack,maxLate){
  const l=list();const now=Date.now();let ring=null;
  for(const o of l){
    if(!o.on)continue;
    const nx=o.next||0;
    if(nx>0&&nx<=now+slack){
      if(now-nx<maxLate&&!ring)ring=o;
      if(o.days===0)o.on=false;else o.next=nextOcc(o,now+60000);
    }else if(nx<=0)o.next=nextOcc(o,now+1000);
  }
  save(l);
  return ring;
}

/* ---------- sound / wake ---------- */
let AC=null,ringNodes=null;
function audio(){if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)();}catch(e){}}if(AC&&AC.state==="suspended")AC.resume();return AC;}
function beepOnce(){const ac=audio();if(!ac)return;const o=ac.createOscillator(),g=ac.createGain();o.type="sine";o.frequency.value=880;g.gain.setValueAtTime(.25,ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+.4);o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+.45);}
function ringStart(){
  const ac=audio();if(!ac)return;
  if(ringNodes)return;
  const o=ac.createOscillator(),g=ac.createGain();o.type="square";g.gain.value=.18;o.connect(g).connect(ac.destination);o.start();
  let hi=false;const iv=setInterval(()=>{o.frequency.value=hi?880:1175;hi=!hi;},450);
  ringNodes={o,iv};
  if(navigator.vibrate)navigator.vibrate([500,300,500,300,500]);
}
function ringStop(){if(ringNodes){clearInterval(ringNodes.iv);try{ringNodes.o.stop();}catch(e){}ringNodes=null;}if(navigator.vibrate)navigator.vibrate(0);}
let wl=null;
async function wakeLock(on){try{if(on&&"wakeLock" in navigator)wl=await navigator.wakeLock.request("screen");else if(wl){wl.release();wl=null;}}catch(e){}}

/* ---------- shared UI helpers ---------- */
const app=$("#app");
let toastTm=null;
function toast(s){const d=$("#toast");d.textContent=s;d.style.display="block";clearTimeout(toastTm);toastTm=setTimeout(()=>d.style.display="none",2500);}
function tv(tag,cls,txt){return el(tag,cls,txt);}
function btn(txt,cls){const b=el("button",cls||"");b.textContent=txt;return b;}
let screen="main",ringState=null,pollTimer=null,schedTimer=null;

function render(){
  document.documentElement.lang=lang();
  document.documentElement.dir=lang()==="ar"?"rtl":"ltr";
  document.title=t("app_name");
  stopPoll();
  if(!LS.get("setup_done",false)&&screen!=="ring"){showSetup();return;}
  if(screen==="main")showMain();
  else if(screen==="edit")showEdit();
  else if(screen==="leaderboard")showLeaderboard();
  else if(screen==="room")showRoom();
  else if(screen==="ring")showRing();
}
function go(s){screen=s;render();window.scrollTo(0,0);}

/* ---------- setup wizard (web steps: notifications, sound, home screen) ---------- */
let deferredPrompt=null;
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredPrompt=e;});
function setupOk(){const s=LS.get("setup_steps",{});return !!(s.notif&&s.sound&&s.install);}
function markStep(k){const s=LS.get("setup_steps",{});s[k]=true;LS.set("setup_steps",s);}
function showSetup(){
  app.innerHTML="";const wrap=el("div","scroll");
  wrap.appendChild(tv("h1",null,t("setup_title")));
  const intro=tv("div","sub",t("w_intro"));wrap.appendChild(intro);
  const steps=LS.get("setup_steps",{});
  const cards=[
    {k:"notif",t:"w_card1_t",w:"w_card1_w",b:"w_card1_b",act:async(b,err)=>{
      if(!("Notification" in window)){markStep("notif");showSetup();return;}
      const s=LS.get("setup_steps",{});
      if(("Notification" in window&&Notification.permission==="granted")||s.notifTap){markStep("notif");showSetup();return;}
      let r="unsupported";
      try{r=await Notification.requestPermission();}catch(e){}
      if(r==="granted"){markStep("notif");showSetup();}
      else{s.notifTap=true;LS.set("setup_steps",s);err.textContent=t("w_notif_denied");}
    }},
    {k:"sound",t:"w_card2_t",w:"w_card2_w",b:"w_card2_b",act:async()=>{beepOnce();setTimeout(()=>{markStep("sound");showSetup();},500);}},
    {k:"install",t:"w_card3_t",w:"w_card3_w",b:"w_card3_b",act:async(b,err)=>{
      if(deferredPrompt){deferredPrompt.prompt();}
      else err.textContent=t("w_install_ios");
      markStep("install");setTimeout(showSetup,400);
    }}
  ];
  for(const c of cards){
    const card=el("div","card");
    const top=el("div","top");
    top.appendChild(tv("span","t",t(c.t)+t("req")));
    top.appendChild(tv("span","mark",steps[c.k]?"✅":"⬜"));
    card.appendChild(top);
    card.appendChild(tv("div","why",t(c.w)));
    const b=btn(t(c.b));const err=tv("div","err","");
    b.onclick=()=>c.act(b,err);
    card.appendChild(b);card.appendChild(err);
    wrap.appendChild(card);
  }
  const ok=setupOk();
  const goB=btn(t("go"),"go");goB.disabled=!ok;
  goB.onclick=()=>{if(!setupOk())return;LS.set("setup_done",true);go("main");};
  wrap.appendChild(goB);
  const miss=tv("div","hint center","");
  if(!ok){
    const s=LS.get("setup_steps",{});const m=[];
    if(!s.notif)m.push(t("w_m_notif"));if(!s.sound)m.push(t("w_m_sound"));if(!s.install)m.push(t("w_m_install"));
    miss.textContent=t("missing_prefix")+m.join(lang()==="ar"?"، ":", ")+t("missing_suffix");
  }
  wrap.appendChild(miss);
  app.appendChild(wrap);
}

/* ---------- main screen ---------- */
function showMain(){
  app.innerHTML="";const wrap=el("div","scroll");
  wrap.appendChild(tv("h1",null,t("main_title")));
  wrap.appendChild(tv("div","sub",t("main_subtitle")));
  const add=btn(t("add_alarm"));add.onclick=()=>{editId=-1;go("edit");};wrap.appendChild(add);
  const lb=btn(t("leaderboard_btn"));lb.onclick=()=>go("leaderboard");wrap.appendChild(lb);
  const rm=btn(t("room_btn"));rm.onclick=()=>go("room");wrap.appendChild(rm);
  const lg=btn(t("lang_toggle"));lg.onclick=()=>{LS.set("lang",lang()==="ar"?"en":"ar");render();};wrap.appendChild(lg);
  wrap.appendChild(tv("div","sec",t("saved_alarms")));
  const box=el("div");wrap.appendChild(box);
  const l=list();
  if(l.length===0)box.appendChild(tv("div","empty",t("no_alarms")));
  for(const o of l){
    const row=el("div","row");
    const col=el("div","col");
    col.appendChild(tv("div","tm",timeStr(o.h,o.m)));
    const lb2=(o.label?o.label+" · ":"")+daysStr(o.days)+" · "+t("modes")[Math.max(0,Math.min(2,o.mode))];
    col.appendChild(tv("div","inf",lb2));
    row.appendChild(col);
    const sw=el("label","sw");const cb=el("input");cb.type="checkbox";cb.checked=!!o.on;
    cb.onchange=()=>setOn(o.id,cb.checked);
    sw.appendChild(cb);sw.appendChild(el("span","sl"));row.appendChild(sw);
    const d=btn(t("delete"),"del");
    d.onclick=e=>{e.stopPropagation();if(confirm(t("delete_confirm"))){del(o.id);render();}};
    row.appendChild(d);
    row.onclick=()=>{editId=o.id;go("edit");};
    box.appendChild(row);
  }
  wrap.appendChild(tv("div","hint",t("w_tab_hint")));
  const su=btn(t("setup_btn"));su.onclick=()=>{LS.set("setup_done",false);go("main");};wrap.appendChild(su);
  app.appendChild(wrap);
  lbRetryOnce();
}

/* ---------- add/edit alarm ---------- */
let editId=-1;
function showEdit(){
  app.innerHTML="";const wrap=el("div","scroll");
  const o=editId>0?getAlarm(editId):null;
  wrap.appendChild(tv("h2",null,o?t("edit_edit"):t("edit_new")));
  const tp=el("input");tp.type="time";
  const h0=o?o.h:7,m0=o?o.m:0;
  tp.value=String(h0).padStart(2,"0")+":"+String(m0).padStart(2,"0");
  wrap.appendChild(tp);
  const label=el("input");label.type="text";label.placeholder=t("label_hint");label.value=o?(o.label||""):"";
  wrap.appendChild(label);
  wrap.appendChild(tv("div","sec",t("repeat_title")));
  const dayCbs=[];
  const every=el("input");every.type="checkbox";
  const le=el("label","chk");le.appendChild(every);le.appendChild(document.createTextNode(t("every_day")));wrap.appendChild(le);
  const dn=t("days");
  for(let i=0;i<7;i++){
    const c=el("input");c.type="checkbox";if(o&&(o.days&(1<<i)))c.checked=true;dayCbs.push(c);
    const l2=el("label","chk");l2.appendChild(c);l2.appendChild(document.createTextNode(dn[i]));wrap.appendChild(l2);
  }
  every.onchange=()=>dayCbs.forEach(c=>c.checked=every.checked);
  wrap.appendChild(tv("div","sec",t("mode_title")));
  const modeR=[];t("mode_opts").forEach((m,i)=>{
    const r=el("input");r.type="radio";r.name="mode";r.checked=(o?o.mode:0)===i;modeR.push(r);
    const l2=el("label","chk");l2.appendChild(r);l2.appendChild(document.createTextNode(m));wrap.appendChild(l2);
  });
  wrap.appendChild(tv("div","sec",t("diff_title")));
  const diffR=[];t("diff_opts").forEach((m,i)=>{
    const r=el("input");r.type="radio";r.name="diff";r.checked=(o?(o.diff||1):1)===i+1;diffR.push(r);
    const l2=el("label","chk");l2.appendChild(r);l2.appendChild(document.createTextNode(m));wrap.appendChild(l2);
  });
  function build(){
    let days=0;dayCbs.forEach((c,i)=>{if(c.checked)days|=1<<i;});
    const parts=tp.value.split(":");const h=+parts[0]||0,m=+parts[1]||0;
    return {id:editId>0?editId:Date.now(),h,m,label:label.value.trim(),days,
      mode:modeR.findIndex(r=>r.checked),diff:diffR.findIndex(r=>r.checked)+1,on:true,next:0};
  }
  const sv=btn(t("save"),"big");sv.onclick=()=>{put(build());toast(t("saved"));go("main");};wrap.appendChild(sv);
  const tst=btn(t("test_btn"));tst.onclick=()=>{const a=build();put(a);editId=a.id;
    LS.set("pend",{mode:a.mode,diff:a.diff,label:a.label||""});LS.set("testAt",Date.now()+10000);
    toast(t("saved_test"));};wrap.appendChild(tst);
  if(o){
    const d=btn(t("delete_alarm"));d.onclick=()=>{if(confirm(t("delete_confirm"))){del(editId);go("main");}};
    wrap.appendChild(d);
  }
  const back=btn("←");back.onclick=()=>go("main");wrap.appendChild(back);
  app.appendChild(wrap);
}

/* ---------- ring screen ---------- */
function showRing(){
  const pend=LS.get("pend",{mode:0,diff:1,label:""});
  ringState={mode:pend.mode,diff:pend.diff,stage:pend.mode===1?1:0,mathDone:0,shakes:0,answer:0,lastShake:0,
    ringStart:LS.get("ring_start",0)};
  if(!ringState.ringStart){ringState.ringStart=Date.now();LS.set("ring_start",ringState.ringStart);}
  app.innerHTML="";
  const root=el("div","ring");
  const title=tv("div","rt",t("ring_title")+(pend.label?"\n"+pend.label:""));
  const q=tv("div","q","");
  const prog=tv("div","prog","");
  const inp=el("input");inp.type="number";inp.placeholder=t("answer_hint");inp.inputMode="numeric";
  const ok=btn(t("confirm"));
  root.appendChild(title);root.appendChild(q);root.appendChild(prog);root.appendChild(inp);root.appendChild(ok);
  app.appendChild(root);
  ringStart();wakeLock(true);
  try{if(document.documentElement.requestFullscreen)document.documentElement.requestFullscreen().catch(()=>{});}catch(e){}
  function next(){
    const r=(n)=>1+Math.floor(Math.random()*n);
    let a,b,text;
    if(ringState.diff===1){a=10+r(89);b=10+r(89);ringState.answer=a+b;text=a+" + "+b;}
    else if(ringState.diff===2){a=2+r(10);b=2+r(10);const c=r(50);ringState.answer=a*b+c;text=a+" × "+b+" + "+c;}
    else{a=3+r(9);b=2+r(10);const c=r(a*b-1);ringState.answer=a*b-c;text=a+" × "+b+" − "+c;}
    q.textContent=text+t("equals_q");
    prog.textContent=fmt("q_progress",ringState.mathDone+1,3);
  }
  function startStage(){
    if(ringState.stage===0){inp.style.display="";ok.style.display="";next();inp.focus();}
    else{
      inp.style.display="none";ok.style.display="none";
      q.textContent="🏋️";updShake();
      const onMotion=e=>{
        if(ringState.stage!==1)return;
        const a=e.accelerationIncludingGravity;if(!a)return;
        const g=Math.sqrt((a.x||0)**2+(a.y||0)**2+(a.z||0)**2);
        const now=Date.now();
        if(Math.abs(g-9.81)>12&&now-ringState.lastShake>350){
          ringState.lastShake=now;ringState.shakes++;updShake();
          if(ringState.shakes>=30){window.removeEventListener("devicemotion",onMotion);finishAlarm();}
        }
      };
      if(typeof DeviceMotionEvent!=="undefined"&&typeof DeviceMotionEvent.requestPermission==="function"){
        const mb=btn(t("w_shake_enable"));root.appendChild(mb);
        mb.onclick=async()=>{try{await DeviceMotionEvent.requestPermission();}catch(e){}mb.remove();window.addEventListener("devicemotion",onMotion);};
      }else if("DeviceMotionEvent" in window){window.addEventListener("devicemotion",onMotion);}
      else{title.textContent=t("no_sensor");ringState.stage=0;startStage();}
      ringState._motion=onMotion;
    }
  }
  function updShake(){prog.textContent=fmt("shake_progress",ringState.shakes,30);}
  function check(){
    const s=inp.value.trim();
    if(s===""||isNaN(+s)){toast(t("type_number"));next();return;}
    if(parseInt(s,10)===ringState.answer){
      ringState.mathDone++;
      if(ringState.mathDone>=3){
        if(ringState.mode===2){ringState.stage=1;startStage();return;}
        finishAlarm();return;
      }
    }else toast(t("wrong"));
    inp.value="";next();
  }
  ok.onclick=check;
  inp.onkeydown=e=>{if(e.key==="Enter")check();};
  startStage();
}
function finishAlarm(){
  if(ringState&&ringState._motion)window.removeEventListener("devicemotion",ringState._motion);
  ringStop();wakeLock(false);
  try{if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});}catch(e){}
  LS.set("pend",null);LS.set("pending",false);
  const solveMs=Date.now()-(ringState?ringState.ringStart:Date.now());
  LS.set("ring_start",0);
  if(solveMs>=1500&&solveMs<3600000)lbSubmitAsync(solveMs);
  ringState=null;
  toast(t("woke"));
  go("main");
}

/* ---------- leaderboard ---------- */
let lbView="streak";
function showLeaderboard(){
  app.innerHTML="";const wrap=el("div","scroll");
  wrap.appendChild(tv("h1",null,t("lb_title")));
  wrap.appendChild(tv("div","sub",t("lb_sub")));
  if(!LS.get("lb_token",null)){buildRegister(wrap,false);app.appendChild(wrap);return;}
  const tabs=el("div","tabs");
  const bS=btn(t("tab_streak")),bW=btn(t("tab_week"));
  tabs.appendChild(bS);tabs.appendChild(bW);wrap.appendChild(tabs);
  const ref=btn(t("refresh"));wrap.appendChild(ref);
  const status=tv("div","status","");wrap.appendChild(status);
  const listBox=el("div");wrap.appendChild(listBox);
  const back=btn("←");back.onclick=()=>go("main");wrap.appendChild(back);
  app.appendChild(wrap);
  async function load(){
    bS.style.opacity=lbView==="streak"?1:.55;bW.style.opacity=lbView==="fastest_week"?1:.55;
    status.textContent=t("loading");listBox.innerHTML="";
    try{
      const r=await api("GET","/top?view="+lbView);
      const e=r.entries||[];
      const my=LS.get("lb_nick",null);
      if(e.length===0){status.textContent=t("empty_lb");return;}
      status.textContent=lbView==="streak"?t("streak_header"):t("week_header");
      e.forEach((o,i)=>{
        const mine=my&&o.nickname===my;
        const num=lbView==="streak"?fmt("days_count",o.streak):fmt("secs",(o.week_best_ms/1000).toFixed(1));
        const row=tv("div","lbrow",(i+1)+".  "+o.nickname+(mine?t("you"):"")+"  —  "+num);
        if(mine)row.style.fontWeight="700";
        row.style.background=mine?"#FFF59D":(i%2===0?"#F1F3F5":"#FFFFFF");
        listBox.appendChild(row);
      });
    }catch(ex){status.textContent=fmt("no_server_x",ex.message||"error");}
  }
  bS.onclick=()=>{lbView="streak";load();};
  bW.onclick=()=>{lbView="fastest_week";load();};
  ref.onclick=load;
  load();lbRetryOnce();
}
function buildRegister(wrap,isRoom){
  wrap.appendChild(tv("div","sub",isRoom?t("room_reg_why"):t("reg_why")));
  const nick=el("input");nick.type="text";nick.placeholder=isRoom?t("room_nick_hint"):t("nick_hint");nick.style.textAlign="center";
  wrap.appendChild(nick);
  const reg=btn(isRoom?t("room_reg_btn"):t("reg_btn"),"big");
  const err=tv("div","err","");
  reg.onclick=async()=>{
    const n=nick.value.trim();
    if(!n){err.textContent=t("nick_empty");return;}
    reg.disabled=true;err.textContent=t("registering");
    try{await lbRegister(n);render();}
    catch(e){reg.disabled=true;err.textContent=e.code===400?t("reg_bad_name"):(e.code?t("reg_rejected"):t("no_server"));}
  };
  wrap.appendChild(reg);wrap.appendChild(err);
}

/* ---------- public room ---------- */
let lastId=0;
function stopPoll(){if(pollTimer){clearInterval(pollTimer);pollTimer=null;}}
function showRoom(){
  if(!LS.get("room_rules_ok",false)){showRules();return;}
  if(!LS.get("lb_token",null)){
    app.innerHTML="";const wrap=el("div","scroll");
    wrap.appendChild(tv("h1",null,t("room_title")));
    buildRegister(wrap,true);app.appendChild(wrap);return;
  }
  app.innerHTML="";
  const root=el("div","chatbox");
  root.appendChild(tv("h2",null,t("room_title")));
  const status=tv("div","err","");root.appendChild(status);
  const scroll=el("div","chatlog");root.appendChild(scroll);
  const msgBox=el("div");scroll.appendChild(msgBox);
  const row=el("div","chatrow");
  const inp=el("input");inp.type="text";inp.placeholder=t("msg_hint");
  const send=btn(t("send"));
  row.appendChild(inp);row.appendChild(send);root.appendChild(row);
  const back=btn("←");back.onclick=()=>go("main");root.appendChild(back);
  app.appendChild(root);
  const fmtTime=ms=>{const d=new Date(ms);return String(d.getHours()).padStart(2,"0")+":"+String(d.getMinutes()).padStart(2,"0");};
  function append(ms){
    const my=LS.get("lb_nick",null);
    for(const m of ms){
      if(m.id>lastId)lastId=m.id;
      const mine=my&&m.nickname===my;
      const one=el("div","msg"+(mine?" mine":""));
      one.appendChild(tv("div","head",m.nickname+(mine?t("you"):"")+"  ·  "+fmtTime(m.ts)));
      one.appendChild(tv("div","body",m.body));
      if(!mine){
        let press=null;
        const ask=()=>{if(confirm(t("report_q")))report(m.id);};
        one.addEventListener("contextmenu",e=>{e.preventDefault();ask();});
        one.addEventListener("touchstart",()=>{press=setTimeout(ask,600);},{passive:true});
        one.addEventListener("touchend",()=>clearTimeout(press));
        one.addEventListener("touchmove",()=>clearTimeout(press));
      }
      msgBox.appendChild(one);
    }
    if(ms.length>0){status.textContent="";scroll.scrollTop=scroll.scrollHeight;}
    if(lastId===0&&ms.length===0&&!status.textContent){status.textContent=t("no_msgs");status.style.color="#444";}
  }
  async function load(){
    try{const r=await api("GET","/room?since="+lastId+"&limit=100");append(r.messages||[]);}
    catch(e){status.textContent=fmt("no_server_x",e.message||"error");}
  }
  async function report(id){
    try{await api("POST","/report",{device_id:deviceId(),token:LS.get("lb_token",null),message_id:id});toast(t("report_ok"));}
    catch(e){toast(t("no_server"));}
  }
  async function doSend(){
    const text=inp.value.trim();if(!text)return;
    send.disabled=true;
    try{await api("POST","/room",{device_id:deviceId(),token:LS.get("lb_token",null),body:text});
      inp.value="";send.disabled=false;status.textContent="";load();}
    catch(e){send.disabled=false;
      if(e.code===429)status.textContent=t("slow_down");
      else if(e.code===400)status.textContent=t("msg_rejected");
      else status.textContent=e.code?t("server_rejected"):fmt("no_server_x",e.message||"error");}
  }
  send.onclick=doSend;
  inp.onkeydown=e=>{if(e.key==="Enter")doSend();};
  load();
  pollTimer=setInterval(()=>{if(document.visibilityState==="visible")load();},8000);
}
function showRules(){
  app.innerHTML="";const wrap=el("div","scroll");
  wrap.appendChild(tv("h1",null,t("room_title")));
  wrap.appendChild(tv("div","sub",t("room_rules"))).style.whiteSpace="pre-line";
  const ok=btn(t("ok"),"big");
  ok.onclick=()=>{LS.set("room_rules_ok",true);showRoom();};
  wrap.appendChild(ok);
  const back=btn("←");back.onclick=()=>go("main");wrap.appendChild(back);
  app.appendChild(wrap);
}

/* ---------- scheduler ---------- */
function tick(){
  if(screen==="ring")return;
  const testAt=LS.get("testAt",0);
  if(testAt&&Date.now()>=testAt){LS.set("testAt",0);LS.set("pending",true);go("ring");return;}
  const ring=fireDue(1000,12*3600*1000);
  if(ring){LS.set("pend",{mode:ring.mode,diff:ring.diff||1,label:ring.label||""});LS.set("pending",true);go("ring");}
}
schedTimer=setInterval(tick,5000);
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible"){tick();if(screen==="room"&&!pollTimer)render();}});
document.addEventListener("pointerdown",()=>{if(AC&&AC.state==="suspended")AC.resume();},{passive:true});

/* ---------- boot ---------- */
if("serviceWorker" in navigator)navigator.serviceWorker.register("sw.js").catch(()=>{});
if(LS.get("pending",false)&&LS.get("setup_done",false)){screen="ring";}
if(!LS.get("setup_done",false))screen="setup";
render();
if(screen==="setup")showSetup();
