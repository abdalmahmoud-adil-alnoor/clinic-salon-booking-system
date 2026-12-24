// Developed by Abdalmahmoud Adil Alnoor Suliman
const $ = (id) => document.getElementById(id);
let token = localStorage.getItem("bookingToken") || "";
let user = null, catalog = null, selectedSlot = "";
let lang = localStorage.getItem("bookingLang") || "en";
const text = {
  en:{eyebrow:"Clinics and salons in one place",title:"Book your appointment in minutes",subtitle:"Choose a service, provider, date and available time. No double booking.",login:"Login",password:"Password",createAccount:"Create account",name:"Name",phone:"Phone",register:"Register",book:"New booking",service:"Service",provider:"Provider",date:"Date",showTimes:"Show available times",notes:"Notes",confirm:"Confirm booking",myBookings:"My bookings"},
  ar:{eyebrow:"العيادات والصالونات في مكان واحد",title:"احجز موعدك في دقائق",subtitle:"اختر الخدمة ومقدم الخدمة والتاريخ والوقت المتاح. بدون حجز مكرر.",login:"تسجيل الدخول",password:"كلمة المرور",createAccount:"إنشاء حساب",name:"الاسم",phone:"الهاتف",register:"تسجيل",book:"حجز جديد",service:"الخدمة",provider:"مقدم الخدمة",date:"التاريخ",showTimes:"عرض الأوقات المتاحة",notes:"ملاحظات",confirm:"تأكيد الحجز",myBookings:"حجوزاتي"}
};
function applyLang(){
  document.documentElement.lang=lang; document.documentElement.dir=lang==="ar"?"rtl":"ltr";
  document.querySelectorAll("[data-i18n]").forEach(el=>el.textContent=text[lang][el.dataset.i18n]||el.textContent);
  $("langBtn").textContent=lang==="ar"?"English":"العربية"; localStorage.setItem("bookingLang",lang);
}
async function api(path, options={}){
  const headers={"Content-Type":"application/json",...(options.headers||{})};
  if(token) headers.Authorization=`Bearer ${token}`;
  const res=await fetch(path,{...options,headers});
  const data=await res.json().catch(()=>({}));
  if(!res.ok) throw new Error(data.error||`HTTP ${res.status}`);
  return data;
}
function message(value){$("message").textContent=value}
function esc(value){return String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
async function loadCatalog(){
  catalog=await api("/api/catalog");
  $("serviceSelect").innerHTML=catalog.services.map(s=>`<option value="${s.id}">${esc(lang==="ar"&&s.name_ar?s.name_ar:s.name)} · ${s.duration_minutes} min · ${s.price_sar} SAR · ${esc(s.business_name)}</option>`).join("");
  syncProviders();
}
function syncProviders(){
  const serviceId=Number($("serviceSelect").value);
  const ids=new Set(catalog.provider_services.filter(x=>x.service_id===serviceId).map(x=>x.provider_id));
  $("providerSelect").innerHTML=catalog.providers.filter(p=>ids.has(p.id)).map(p=>`<option value="${p.id}">${esc(p.name)} · ${esc(p.title)} · ${esc(p.city)}</option>`).join("");
  selectedSlot=""; $("slots").innerHTML=""; $("bookBtn").disabled=true;
}
async function loadMe(){
  if(!token){user=null;renderUser();return}
  try{user=(await api("/api/auth/me")).user}catch{token="";localStorage.removeItem("bookingToken");user=null}
  renderUser(); if(user){await loadBookings(); await loadStats();}
}
function renderUser(){
  $("userLabel").textContent=user?`${user.name} (${user.role})`:"";
  $("logoutBtn").classList.toggle("hidden",!user);
  $("authCard").classList.toggle("hidden",Boolean(user));
}
async function loadSlots(){
  const date=$("dateInput").value; if(!date)return message("Choose a date");
  const q=new URLSearchParams({provider_id:$("providerSelect").value,service_id:$("serviceSelect").value,date});
  const {slots}=await api(`/api/availability?${q}`);
  selectedSlot=""; $("bookBtn").disabled=true;
  $("slots").innerHTML=slots.length?slots.map(s=>`<button type="button" class="slot" data-time="${s.starts_at}">${s.label}</button>`).join(""):"<p>No available times.</p>";
  document.querySelectorAll(".slot").forEach(btn=>btn.onclick=()=>{
    document.querySelectorAll(".slot").forEach(x=>x.classList.remove("selected"));
    btn.classList.add("selected"); selectedSlot=btn.dataset.time; $("bookBtn").disabled=!user;
    if(!user)message("Login first to confirm");
  });
}
async function loadBookings(){
  if(!user){$("bookings").innerHTML="<p>Login to see bookings.</p>";return}
  const {bookings}=await api("/api/bookings");
  $("bookings").innerHTML=bookings.length?bookings.map(b=>`
    <article class="booking"><div><strong>${esc(b.service_name)}</strong> · ${esc(b.business_name)}<br>
    <small>${esc(b.provider_name)} · ${esc(b.starts_at.replace("T"," "))} · ${b.price_sar} SAR</small></div>
    <div><span class="status">${esc(b.status)}</span>
    ${b.status==="confirmed"?`<button class="cancel" data-cancel="${b.id}">Cancel</button>`:""}</div></article>`).join("")
    :"<p>No bookings yet.</p>";
  document.querySelectorAll("[data-cancel]").forEach(btn=>btn.onclick=async()=>{
    await api(`/api/bookings/${btn.dataset.cancel}/cancel`,{method:"POST",body:"{}"});
    message("Booking cancelled"); await loadBookings();
  });
}
async function loadStats(){
  $("adminCard").classList.toggle("hidden",user?.role!=="admin");
  if(user?.role!=="admin")return;
  const {stats}=await api("/api/admin/stats");
  $("stats").innerHTML=Object.entries(stats).filter(([,v])=>typeof v!=="object")
    .map(([k,v])=>`<div class="stat"><b>${esc(v)}</b>${esc(k.replaceAll("_"," "))}</div>`).join("");
}
$("serviceSelect").onchange=syncProviders;
$("slotsBtn").onclick=()=>loadSlots().catch(e=>message(e.message));
$("refreshBtn").onclick=()=>loadBookings().catch(e=>message(e.message));
$("langBtn").onclick=async()=>{lang=lang==="ar"?"en":"ar";applyLang();await loadCatalog()};
$("loginForm").onsubmit=async(e)=>{e.preventDefault();const f=new FormData(e.target);
  try{const data=await api("/api/auth/login",{method:"POST",body:JSON.stringify(Object.fromEntries(f))});
  token=data.token;user=data.user;localStorage.setItem("bookingToken",token);renderUser();await loadBookings();await loadStats();message("Welcome "+user.name)}
  catch(err){message(err.message)}};
$("registerForm").onsubmit=async(e)=>{e.preventDefault();const f=new FormData(e.target);
  try{await api("/api/auth/register",{method:"POST",body:JSON.stringify(Object.fromEntries(f))});message("Account created. Login now.")}
  catch(err){message(err.message)}};
$("logoutBtn").onclick=async()=>{await api("/api/auth/logout",{method:"POST",body:"{}"}).catch(()=>{});
  token="";user=null;localStorage.removeItem("bookingToken");renderUser();loadBookings();loadStats()};
$("bookBtn").onclick=async()=>{try{
  const data=await api("/api/bookings",{method:"POST",body:JSON.stringify({
    provider_id:Number($("providerSelect").value),service_id:Number($("serviceSelect").value),
    starts_at:selectedSlot,notes:$("notesInput").value})});
  message(`Booked: ${data.booking.service_name} at ${data.booking.starts_at}`);await loadBookings();await loadSlots();
}catch(err){message(err.message)}};
(function init(){
  const d=new Date(Date.now()+86400000); $("dateInput").value=d.toISOString().slice(0,10);
  $("dateInput").min=new Date().toISOString().slice(0,10); applyLang();
  loadCatalog().then(loadMe).catch(e=>message(e.message));
})();
