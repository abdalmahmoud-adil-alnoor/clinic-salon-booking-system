// BookCare premium live demo
// Developed by Abdalmahmoud Adil Alnoor Suliman
// عبدالمحمود عادل النور سليمان
"use strict";

const $ = (id) => document.getElementById(id);
const DB_KEY = "bookcarePremiumDemoDbV2";
const SESSION_KEY = "bookcarePremiumDemoSessionV2";
const LANG_KEY = "bookcarePremiumDemoLangV2";

const text = {
  en: {
    brandSub:"Premium care booking", navDiscover:"Discover", navProviders:"Specialists", navBookings:"My bookings", navLoyalty:"Loyalty",
    login:"Login", logout:"Logout", notifications:"Notifications", markAllRead:"Mark all read", noNotifications:"No notifications yet.",
    eyebrow:"Live premium demo", heroTitle1:"Care that fits", heroTitle2:"your day, beautifully.",
    heroSub:"Discover top rated clinics and salons, get smart recommendations, pick a time on an interactive calendar, and earn loyalty points on every visit.",
    searchPh:"Search service, specialist, clinic or city", search:"Search",
    demoNotice:"Demo data is saved only in this browser. The full project includes a secure backend and database.",
    nextAvailable:"Next available today", earnPoints:"Earn 20 loyalty points", favSaved:"Favorite saved",
    fromReviews:"from verified reviews", smartPick:"Smart pick for you", basedOnHistory:"Based on your visits",
    statServices:"Services", statSpecialists:"Specialists", statRating:"Average rating", statCities:"Cities",
    smartKicker:"Smart recommendations", smartTitle:"Picked for you",
    smartSub:"Ranked by rating, your favorites, visit history and earliest availability.", aiRanked:"AI ranked live",
    reasonFav:"Because you favorited this", reasonHistory:"Based on your visits", reasonTop:"Top rated near you", reasonSoon:"Earliest availability",
    discoverKicker:"Discover", discoverTitle:"Services and experiences", category:"Category", maxPrice:"Max price",
    minRating:"Min rating", sortBy:"Sort by", favoritesOnly:"Favorites only", clear:"Clear",
    sortRecommended:"Recommended", sortRating:"Highest rated", sortPriceLow:"Price low to high", sortPriceHigh:"Price high to low", sortSoonest:"Soonest available",
    allCategories:"All", allCities:"All cities", results:"results", noResults:"Nothing matches those filters yet. Try widening the price or clearing the search.",
    providersKicker:"Specialists", providersTitle:"Meet the experts", yearsExp:"years experience", reviewsWord:"reviews",
    bookNow:"Book now", book:"Book", minutes:"min", currency:"SAR", nextSlot:"Next", today:"Today", tomorrow:"Tomorrow",
    bookingsKicker:"Your schedule", myBookings:"My bookings", providerBookings:"Provider appointments", allBookings:"All bookings",
    tabUpcoming:"Upcoming", tabPast:"Past", tabCancelled:"Cancelled", tabWaitlist:"Waitlist",
    loginToSee:"Login to see your bookings, favorites and rewards.", noBookings:"No bookings here yet. Your next appointment will appear in this space.",
    cancel:"Cancel", reschedule:"Reschedule", review:"Write a review", joinWaitlist:"Join waitlist", leaveWaitlist:"Leave waitlist",
    confirmed:"confirmed", cancelled:"cancelled", completed:"completed", waiting:"waiting",
    loyaltyKicker:"BookCare Rewards", loyaltyTitle:"Loyalty points", points:"points", tier:"Tier",
    pointsToNext:"points to", earnRule:"Earn 1 point for every 10 SAR. Redeem 100 points for 20 SAR off.",
    loginForLoyalty:"Login to see your points, tier and rewards history.", noHistory:"No points activity yet.",
    waitlistKicker:"Waitlist", waitlistTitle:"Waiting for a slot",
    waitlistEmpty:"No waitlist entries. If a time you love is full, join its waitlist and we will notify you when it opens.",
    waitlistJoined:"You joined the waitlist. We will notify you if this slot opens.",
    waitlistLeft:"Removed from the waitlist.", slotOpened:"A waitlist slot opened for you. Book it before it goes.",
    reviewsKicker:"Reviews", reviewsTitle:"Loved by customers", verifiedVisit:"Verified visit",
    dashboardKicker:"Operations", dashboard:"Dashboard", bookingsByService:"Bookings by service",
    customers:"Customers", providers:"Providers", services:"Services", activeBookings:"Active bookings", revenue:"Booked value SAR",
    ctaTitle:"Your next appointment is one tap away", ctaSub:"Smart picks, real availability, instant confirmation and rewards on every visit.",
    resetHint:"Reset this browser demo to its starting sample data.", reset:"Reset demo", resetDone:"Demo data reset.",
    developedBy:"Developed by",
    welcomeBack:"Welcome back", createAccount:"Create account", name:"Name", phone:"Phone", email:"Email", password:"Password",
    register:"Register", quickDemo:"One tap demo login", customer:"Customer", provider:"Provider", admin:"Admin",
    orEmail:"or continue with email", invalidLogin:"Invalid email or password.", emailExists:"This email is already registered.",
    accountCreated:"Account created. Welcome to BookCare.", loginFirst:"Login first to continue.",
    chooseProvider:"Choose your specialist", chooseDateTime:"Choose date and time", confirmStep:"Review and confirm",
    stepProvider:"Specialist", stepDate:"Date and time", stepConfirm:"Confirm",
    morning:"Morning", afternoon:"Afternoon", evening:"Evening", closedSunday:"Closed on Sundays. Pick another day.",
    noTimes:"Every slot is full on this day. Join the waitlist and we will notify you.",
    fullDayWaitlist:"Join waitlist for this day", notes:"Notes for the specialist", notesPh:"Anything we should know? Optional",
    servicePrice:"Service price", loyaltyDiscount:"Loyalty discount", totalToPay:"Total at visit",
    redeemPoints:"Redeem 100 points for 20 SAR off", pointsBalance:"Your balance",
    youWillEarn:"You will earn", back:"Back", continueBtn:"Continue", confirmBooking:"Confirm booking",
    bookingConfirmed:"Booking confirmed", bookingConfirmedSub:"We sent a confirmation to your notifications. See you soon.",
    bookingCancelled:"Booking cancelled. The slot is open again.", slotTaken:"That time was just booked. Pick another slot or join the waitlist.",
    reminderSet:"Reminder set for 2 hours before your visit.", pointsEarned:"loyalty points added to your account.",
    favAdded:"Saved to favorites.", favRemoved:"Removed from favorites.",
    reviewTitle:"Rate your visit", reviewPh:"Share what made this visit great", submitReview:"Publish review",
    reviewThanks:"Thank you. Your review is now live.", pickStars:"Tap the stars to rate",
    notifWelcome:"Welcome to BookCare Premium", notifWelcomeBody:"Smart recommendations, favorites, waitlist alerts and loyalty rewards are ready for you.",
    notifBooking:"Booking confirmed", notifReminder:"Visit reminder", notifLoyalty:"Loyalty points earned",
    notifWaitlist:"Waitlist update", notifReview:"Review published", notifPromo:"Members treat",
    notifPromoBody:"Double points this week on salon and wellness visits.",
    sampleNote:"Sample appointment", atWord:"at", withWord:"with",
    tierBronze:"Bronze", tierSilver:"Silver", tierGold:"Gold", tierPlatinum:"Platinum", topTier:"Top tier unlocked",
    searchCity:"City", done:"Done", availableSlots:"slots open", almostFull:"Almost full", wideOpen:"Wide open"
  },
  ar: {
    brandSub:"حجز رعاية فاخر", navDiscover:"اكتشف", navProviders:"المختصون", navBookings:"حجوزاتي", navLoyalty:"الولاء",
    login:"تسجيل الدخول", logout:"تسجيل الخروج", notifications:"التنبيهات", markAllRead:"تعليم الكل كمقروء", noNotifications:"لا توجد تنبيهات بعد.",
    eyebrow:"تجربة فاخرة حية", heroTitle1:"رعاية تناسب", heroTitle2:"يومك، بكل جمال.",
    heroSub:"اكتشف أفضل العيادات والصالونات تقييما، واحصل على توصيات ذكية، واختر موعدك من تقويم تفاعلي، واجمع نقاط ولاء مع كل زيارة.",
    searchPh:"ابحث عن خدمة أو مختص أو عيادة أو مدينة", search:"بحث",
    demoNotice:"بيانات التجربة محفوظة في هذا المتصفح فقط. المشروع الكامل يشمل خادما آمنا وقاعدة بيانات.",
    nextAvailable:"أقرب موعد اليوم", earnPoints:"اكسب 20 نقطة ولاء", favSaved:"تم حفظ المفضلة",
    fromReviews:"من تقييمات موثقة", smartPick:"اختيار ذكي لك", basedOnHistory:"بناء على زياراتك",
    statServices:"خدمة", statSpecialists:"مختص", statRating:"متوسط التقييم", statCities:"مدينة",
    smartKicker:"توصيات ذكية", smartTitle:"مختارة لك",
    smartSub:"مرتبة حسب التقييم ومفضلتك وسجل زياراتك وأقرب موعد متاح.", aiRanked:"ترتيب ذكي مباشر",
    reasonFav:"لأنك أضفتها للمفضلة", reasonHistory:"بناء على زياراتك السابقة", reasonTop:"الأعلى تقييما بالقرب منك", reasonSoon:"أقرب موعد متاح",
    discoverKicker:"اكتشف", discoverTitle:"الخدمات والتجارب", category:"التصنيف", maxPrice:"أعلى سعر",
    minRating:"أقل تقييم", sortBy:"الترتيب", favoritesOnly:"المفضلة فقط", clear:"مسح",
    sortRecommended:"الموصى بها", sortRating:"الأعلى تقييما", sortPriceLow:"السعر من الأقل", sortPriceHigh:"السعر من الأعلى", sortSoonest:"الأقرب موعدا",
    allCategories:"الكل", allCities:"كل المدن", results:"نتيجة", noResults:"لا توجد نتائج مطابقة بعد. جرّب توسيع السعر أو مسح البحث.",
    providersKicker:"المختصون", providersTitle:"تعرف على الخبراء", yearsExp:"سنوات خبرة", reviewsWord:"تقييم",
    bookNow:"احجز الآن", book:"احجز", minutes:"دقيقة", currency:"ريال", nextSlot:"الأقرب", today:"اليوم", tomorrow:"غدا",
    bookingsKicker:"جدولك", myBookings:"حجوزاتي", providerBookings:"مواعيد مقدم الخدمة", allBookings:"كل الحجوزات",
    tabUpcoming:"القادمة", tabPast:"السابقة", tabCancelled:"الملغية", tabWaitlist:"قائمة الانتظار",
    loginToSee:"سجل الدخول لعرض حجوزاتك ومفضلتك ومكافآتك.", noBookings:"لا توجد حجوزات هنا بعد. موعدك القادم سيظهر في هذا المكان.",
    cancel:"إلغاء", reschedule:"إعادة جدولة", review:"اكتب تقييما", joinWaitlist:"انضم لقائمة الانتظار", leaveWaitlist:"غادر القائمة",
    confirmed:"مؤكد", cancelled:"ملغي", completed:"مكتمل", waiting:"بالانتظار",
    loyaltyKicker:"مكافآت BookCare", loyaltyTitle:"نقاط الولاء", points:"نقطة", tier:"المستوى",
    pointsToNext:"نقطة للوصول إلى", earnRule:"اكسب نقطة مقابل كل 10 ريال. استبدل 100 نقطة بخصم 20 ريال.",
    loginForLoyalty:"سجل الدخول لعرض نقاطك ومستواك وسجل مكافآتك.", noHistory:"لا يوجد نشاط نقاط بعد.",
    waitlistKicker:"قائمة الانتظار", waitlistTitle:"بانتظار موعد",
    waitlistEmpty:"لا توجد طلبات انتظار. إذا كان موعدك المفضل ممتلئا، انضم لقائمته وسنعلمك عند توفره.",
    waitlistJoined:"انضممت لقائمة الانتظار. سنعلمك إذا توفر هذا الموعد.",
    waitlistLeft:"تمت إزالتك من قائمة الانتظار.", slotOpened:"توفر موعد من قائمة الانتظار لك. احجزه قبل أن يذهب.",
    reviewsKicker:"التقييمات", reviewsTitle:"محبوبة من العملاء", verifiedVisit:"زيارة موثقة",
    dashboardKicker:"العمليات", dashboard:"لوحة المعلومات", bookingsByService:"الحجوزات حسب الخدمة",
    customers:"العملاء", providers:"المختصون", services:"الخدمات", activeBookings:"الحجوزات النشطة", revenue:"قيمة الحجوزات بالريال",
    ctaTitle:"موعدك القادم على بعد لمسة واحدة", ctaSub:"اختيارات ذكية ومواعيد حقيقية وتأكيد فوري ومكافآت مع كل زيارة.",
    resetHint:"إعادة بيانات التجربة في هذا المتصفح إلى حالتها الأولى.", reset:"إعادة التجربة", resetDone:"تمت إعادة بيانات التجربة.",
    developedBy:"تطوير",
    welcomeBack:"مرحبا بعودتك", createAccount:"إنشاء حساب", name:"الاسم", phone:"الهاتف", email:"البريد الإلكتروني", password:"كلمة المرور",
    register:"تسجيل", quickDemo:"دخول تجريبي بلمسة واحدة", customer:"عميل", provider:"مقدم خدمة", admin:"مدير",
    orEmail:"أو تابع بالبريد الإلكتروني", invalidLogin:"البريد أو كلمة المرور غير صحيحة.", emailExists:"هذا البريد مسجل من قبل.",
    accountCreated:"تم إنشاء الحساب. مرحبا بك في BookCare.", loginFirst:"سجل الدخول أولا للمتابعة.",
    chooseProvider:"اختر المختص", chooseDateTime:"اختر التاريخ والوقت", confirmStep:"راجع وأكد",
    stepProvider:"المختص", stepDate:"التاريخ والوقت", stepConfirm:"التأكيد",
    morning:"الصباح", afternoon:"بعد الظهر", evening:"المساء", closedSunday:"مغلق أيام الأحد. اختر يوما آخر.",
    noTimes:"كل المواعيد ممتلئة في هذا اليوم. انضم لقائمة الانتظار وسنعلمك.",
    fullDayWaitlist:"انضم لقائمة انتظار هذا اليوم", notes:"ملاحظات للمختص", notesPh:"أي شيء يجب أن نعرفه؟ اختياري",
    servicePrice:"سعر الخدمة", loyaltyDiscount:"خصم الولاء", totalToPay:"الإجمالي عند الزيارة",
    redeemPoints:"استبدل 100 نقطة بخصم 20 ريال", pointsBalance:"رصيدك",
    youWillEarn:"ستكسب", back:"رجوع", continueBtn:"متابعة", confirmBooking:"تأكيد الحجز",
    bookingConfirmed:"تم تأكيد الحجز", bookingConfirmedSub:"أرسلنا التأكيد إلى تنبيهاتك. نراك قريبا.",
    bookingCancelled:"تم إلغاء الحجز. الموعد متاح من جديد.", slotTaken:"تم حجز هذا الوقت للتو. اختر موعدا آخر أو انضم لقائمة الانتظار.",
    reminderSet:"تم ضبط تذكير قبل زيارتك بساعتين.", pointsEarned:"نقطة ولاء أضيفت إلى حسابك.",
    favAdded:"تم الحفظ في المفضلة.", favRemoved:"تمت الإزالة من المفضلة.",
    reviewTitle:"قيّم زيارتك", reviewPh:"شارك ما جعل هذه الزيارة رائعة", submitReview:"نشر التقييم",
    reviewThanks:"شكرا لك. تقييمك ظاهر الآن.", pickStars:"المس النجوم للتقييم",
    notifWelcome:"مرحبا بك في BookCare الفاخر", notifWelcomeBody:"التوصيات الذكية والمفضلة وتنبيهات الانتظار ومكافآت الولاء جاهزة لك.",
    notifBooking:"تم تأكيد الحجز", notifReminder:"تذكير بالزيارة", notifLoyalty:"نقاط ولاء مكتسبة",
    notifWaitlist:"تحديث قائمة الانتظار", notifReview:"تم نشر التقييم", notifPromo:"هدية الأعضاء",
    notifPromoBody:"نقاط مضاعفة هذا الأسبوع على زيارات الصالون والعافية.",
    sampleNote:"موعد تجريبي", atWord:"الساعة", withWord:"مع",
    tierBronze:"برونزي", tierSilver:"فضي", tierGold:"ذهبي", tierPlatinum:"بلاتيني", topTier:"أعلى مستوى مفتوح",
    searchCity:"المدينة", done:"تم", availableSlots:"موعد متاح", almostFull:"شبه ممتلئ", wideOpen:"متاح بكثرة"
  }
};

const CATEGORIES = [
  { id:"all", en:"All", ar:"الكل" },
  { id:"clinic", en:"Clinics", ar:"عيادات" },
  { id:"dental", en:"Dental", ar:"أسنان" },
  { id:"derma", en:"Dermatology", ar:"جلدية" },
  { id:"salon", en:"Salon", ar:"صالون" },
  { id:"wellness", en:"Wellness", ar:"عافية" }
];
const ART = {
  clinic:"linear-gradient(135deg,#0f766e,#14b8a6 60%,#2dd4bf)",
  dental:"linear-gradient(135deg,#0369a1,#38bdf8 60%,#7dd3fc)",
  derma:"linear-gradient(135deg,#be185d,#ec4899 60%,#f9a8d4)",
  salon:"linear-gradient(135deg,#7c3aed,#a855f7 60%,#ec4899)",
  wellness:"linear-gradient(135deg,#b45309,#f59e0b 55%,#fbbf24)"
};
const ICONS = {
  clinic:'<path d="M12 4v16M6 9h12M12 4a3 3 0 0 1 3 3H9a3 3 0 0 1 3-3Z"/><path d="M5 21h14"/>',
  dental:'<path d="M7 4h10a4 4 0 0 1 4 4c0 4-2 5-2.5 9-.3 2.4-2.7 2.6-3.3.4-.4-1.6-1-3.4-3.2-3.4S8.2 15.8 7.8 17.4C7.2 19.6 4.8 19.4 4.5 17 4 13 3 12 3 8a4 4 0 0 1 4-4Z" transform="translate(0.5 0)"/>',
  derma:'<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.5 4.5l2 2M17.5 17.5l2 2M19.5 4.5l-2 2M6.5 17.5l-2 2"/>',
  salon:'<circle cx="6" cy="7" r="3"/><circle cx="6" cy="17" r="3"/><path d="M8.5 9.5 20 19M8.5 14.5 20 5"/>',
  wellness:'<path d="M12 21c-5-3.5-8-7-8-11a5 5 0 0 1 8-3.4A5 5 0 0 1 20 10c0 4-3 7.5-8 11Z"/>'
};

let lang = localStorage.getItem(LANG_KEY) || "en";
let db = loadDb();
let user = currentUser();
const filters = { q:"", city:"all", category:"all", maxPrice:600, minRating:0, sort:"recommended", favOnly:false };
let bookingTab = "upcoming";
let draft = null; // active booking flow

function seedDb() {
  const businesses = [
    { id:1, name:"Riyadh Care Clinic", nameAr:"عيادة الرياض للرعاية", city:"Riyadh", cityAr:"الرياض" },
    { id:2, name:"Glow Studio Salon", nameAr:"صالون جلو ستوديو", city:"Riyadh", cityAr:"الرياض" },
    { id:3, name:"Jeddah Dental Clinic", nameAr:"عيادة جدة للأسنان", city:"Jeddah", cityAr:"جدة" },
    { id:4, name:"Derma Plus", nameAr:"ديرما بلس", city:"Riyadh", cityAr:"الرياض" },
    { id:5, name:"Serenity Wellness", nameAr:"سيرينيتي للعافية", city:"Jeddah", cityAr:"جدة" },
    { id:6, name:"Smile Studio", nameAr:"سمايل ستوديو", city:"Khobar", cityAr:"الخبر" }
  ];
  const providers = [
    { id:1, businessId:1, userId:2, name:"Dr. Sara Ahmed", nameAr:"د. سارة أحمد", title:"General Practitioner", titleAr:"طبيبة عامة", rating:4.9, reviews:412, years:9, hue:"#0f766e" },
    { id:2, businessId:4, userId:null, name:"Dr. Omar Khalid", nameAr:"د. عمر خالد", title:"Dermatologist", titleAr:"طبيب جلدية", rating:4.8, reviews:358, years:11, hue:"#be185d" },
    { id:3, businessId:2, userId:null, name:"Lina Haddad", nameAr:"لينا حداد", title:"Senior Stylist", titleAr:"مصففة شعر أولى", rating:5.0, reviews:529, years:8, hue:"#7c3aed" },
    { id:4, businessId:3, userId:null, name:"Dr. Maya Nasser", nameAr:"د. مايا ناصر", title:"Dentist", titleAr:"طبيبة أسنان", rating:4.9, reviews:301, years:7, hue:"#0369a1" },
    { id:5, businessId:5, userId:null, name:"Nora Saleh", nameAr:"نورا صالح", title:"Wellness Therapist", titleAr:"معالجة عافية", rating:4.8, reviews:214, years:6, hue:"#b45309" },
    { id:6, businessId:6, userId:null, name:"Dr. Karim Adel", nameAr:"د. كريم عادل", title:"Orthodontist", titleAr:"أخصائي تقويم", rating:4.7, reviews:189, years:10, hue:"#0e7490" },
    { id:7, businessId:1, userId:null, name:"Dr. Huda Mansour", nameAr:"د. هدى منصور", title:"Pediatrician", titleAr:"طبيبة أطفال", rating:4.9, reviews:276, years:12, hue:"#15803d" },
    { id:8, businessId:2, userId:null, name:"Rana Aziz", nameAr:"رنا عزيز", title:"Skin Specialist", titleAr:"أخصائية بشرة", rating:4.8, reviews:243, years:5, hue:"#c026d3" }
  ];
  const services = [
    { id:1, businessId:1, category:"clinic", name:"General Consultation", nameAr:"استشارة عامة", desc:"Full checkup, vitals and a clear care plan with follow up notes.", descAr:"فحص شامل وقياسات حيوية وخطة رعاية واضحة مع ملاحظات متابعة.", duration:30, buffer:5, price:200, rating:4.9, reviews:412, tags:["Checkup","Same day"] },
    { id:2, businessId:4, category:"derma", name:"Dermatology Consultation", nameAr:"استشارة جلدية", desc:"Skin diagnosis, treatment plan and medical grade product guidance.", descAr:"تشخيص للبشرة وخطة علاج وإرشاد لمنتجات طبية موثوقة.", duration:45, buffer:10, price:350, rating:4.8, reviews:358, tags:["Skin","Acne care"] },
    { id:3, businessId:2, category:"salon", name:"Haircut and Styling", nameAr:"قص وتصفيف شعر", desc:"Consultation, precision cut, wash and a finish styled for your day.", descAr:"استشارة وقص دقيق وغسيل وتصفيف نهائي يناسب يومك.", duration:60, buffer:10, price:180, rating:5.0, reviews:529, tags:["Popular","Styling"] },
    { id:4, businessId:2, category:"salon", name:"Signature Facial", nameAr:"جلسة بشرة مميزة", desc:"Deep cleanse, gentle exfoliation, mask and glow massage ritual.", descAr:"تنظيف عميق وتقشير لطيف وقناع ومساج يمنح البشرة إشراقا.", duration:75, buffer:10, price:300, rating:4.9, reviews:386, tags:["Glow","Relaxing"] },
    { id:5, businessId:3, category:"dental", name:"Dental Checkup", nameAr:"فحص أسنان", desc:"Full oral exam, digital review and a transparent treatment plan.", descAr:"فحص شامل للفم ومراجعة رقمية وخطة علاج شفافة.", duration:40, buffer:10, price:250, rating:4.9, reviews:301, tags:["Checkup","X ray review"] },
    { id:6, businessId:3, category:"dental", name:"Teeth Cleaning and Polish", nameAr:"تنظيف وتلميع الأسنان", desc:"Scale, polish and fluoride finish for a fresh confident smile.", descAr:"إزالة جير وتلميع وفلورايد لابتسامة منتعشة وواثقة.", duration:50, buffer:10, price:320, rating:4.8, reviews:264, tags:["Smile","Polish"] },
    { id:7, businessId:5, category:"wellness", name:"Deep Tissue Massage", nameAr:"مساج الأنسجة العميقة", desc:"Targeted pressure work that releases tension and restores movement.", descAr:"ضغط موجه يحرر التوتر ويعيد للجسم حركته الطبيعية.", duration:60, buffer:10, price:280, rating:4.8, reviews:214, tags:["Recovery","Relaxing"] },
    { id:8, businessId:5, category:"wellness", name:"Aromatherapy Ritual", nameAr:"طقوس العلاج بالعطور", desc:"Calming oils, warm towels and a full body relaxation journey.", descAr:"زيوت مهدئة ومناشف دافئة ورحلة استرخاء كاملة للجسم.", duration:90, buffer:10, price:420, rating:4.9, reviews:167, tags:["Premium","Calm"] },
    { id:9, businessId:1, category:"clinic", name:"Pediatric Visit", nameAr:"زيارة أطفال", desc:"Gentle child friendly exam with growth tracking and parent guidance.", descAr:"فحص لطيف مناسب للأطفال مع متابعة النمو وإرشاد الوالدين.", duration:30, buffer:5, price:220, rating:4.9, reviews:276, tags:["Kids","Growth"] },
    { id:10, businessId:6, category:"dental", name:"Braces Consultation", nameAr:"استشارة تقويم", desc:"Smile assessment, options explained clearly and a phased plan.", descAr:"تقييم للابتسامة وشرح واضح للخيارات وخطة على مراحل.", duration:45, buffer:10, price:300, rating:4.7, reviews:189, tags:["Braces","Smile"] },
    { id:11, businessId:4, category:"derma", name:"Laser Skin Renewal", nameAr:"تجديد البشرة بالليزر", desc:"Advanced session for tone, texture and a brighter even finish.", descAr:"جلسة متقدمة للون وملمس البشرة ونتيجة أكثر إشراقا وتجانسا.", duration:60, buffer:15, price:550, rating:4.8, reviews:198, tags:["Premium","Laser"] },
    { id:12, businessId:2, category:"salon", name:"Hair Color Studio", nameAr:"استوديو صبغة الشعر", desc:"Shade consultation, premium color and gloss treatment included.", descAr:"استشارة لون وصبغة فاخرة وعلاج لمعان مشمول.", duration:120, buffer:15, price:480, rating:4.9, reviews:231, tags:["Color","Premium"] }
  ];
  const links = [
    { providerId:1, serviceId:1 }, { providerId:7, serviceId:9 }, { providerId:2, serviceId:2 },
    { providerId:2, serviceId:11 }, { providerId:3, serviceId:3 }, { providerId:3, serviceId:12 },
    { providerId:8, serviceId:4 }, { providerId:4, serviceId:5 }, { providerId:4, serviceId:6 },
    { providerId:5, serviceId:7 }, { providerId:5, serviceId:8 }, { providerId:6, serviceId:10 },
    { providerId:1, serviceId:9 }, { providerId:8, serviceId:3 }
  ];
  const users = [
    { id:1, name:"System Admin", email:"admin@demo.local", password:"Admin123!", role:"admin", phone:"+966500000001" },
    { id:2, name:"Dr. Sara Ahmed", email:"provider@demo.local", password:"Provider123!", role:"provider", phone:"+966500000002" },
    { id:3, name:"Demo Customer", email:"customer@demo.local", password:"Customer123!", role:"customer", phone:"+966500000003" }
  ];
  const mk = (id, serviceId, providerId, dayOffset, hour, status) => {
    const svc = services.find((s) => s.id === serviceId);
    const start = new Date(); start.setDate(start.getDate() + dayOffset);
    while (start.getDay() === 0) start.setDate(start.getDate() + (dayOffset >= 0 ? 1 : -1));
    start.setHours(hour, 0, 0, 0);
    const end = new Date(start.getTime() + svc.duration * 60000);
    return { id, customerId:3, providerId, serviceId, startsAt:localIso(start), endsAt:localIso(end),
      status, notes:"Sample appointment", createdAt:new Date().toISOString(), price:svc.price };
  };
  const bookings = [
    mk(1, 3, 3, 1, 12, "confirmed"),
    mk(2, 1, 1, 3, 10, "confirmed"),
    mk(3, 4, 8, -6, 14, "completed"),
    mk(4, 5, 4, -13, 11, "completed")
  ];
  const reviews = [
    { id:1, serviceId:3, providerId:3, customerName:"Aisha M.", customerNameAr:"عائشة م.", stars:5, text:"Best haircut I have had in Riyadh. Lina listened first, then styled exactly what suits me.", textAr:"أفضل قصة شعر حصلت عليها في الرياض. لينا استمعت أولا ثم صممت ما يناسبني تماما.", createdAt:daysAgo(2) },
    { id:2, serviceId:1, providerId:1, customerName:"Mohammed K.", customerNameAr:"محمد ك.", stars:5, text:"Clear, kind and thorough. The care plan was explained step by step with no rush.", textAr:"واضحة ولطيفة ودقيقة. تم شرح خطة الرعاية خطوة بخطوة دون استعجال.", createdAt:daysAgo(4) },
    { id:3, serviceId:5, providerId:4, customerName:"Sara A.", customerNameAr:"سارة ع.", stars:5, text:"Gentle checkup and honest advice. Booking took one minute and started on time.", textAr:"فحص لطيف ونصيحة صادقة. الحجز استغرق دقيقة وبدأ في وقته.", createdAt:daysAgo(6) },
    { id:4, serviceId:8, providerId:5, customerName:"Noura F.", customerNameAr:"نورة ف.", stars:5, text:"A truly calming ritual. I left feeling reset for the whole week.", textAr:"طقوس مهدئة حقا. غادرت بشعور متجدد طوال الأسبوع.", createdAt:daysAgo(8) }
  ];
  return {
    users, businesses, providers, services, links, bookings, reviews,
    favorites: { "3": { services:[3,4], providers:[3] } },
    notifications: [
      { id:1, userId:3, type:"welcome", titleKey:"notifWelcome", bodyKey:"notifWelcomeBody", read:false, createdAt:new Date().toISOString() },
      { id:2, userId:3, type:"promo", titleKey:"notifPromo", bodyKey:"notifPromoBody", read:false, createdAt:new Date().toISOString() }
    ],
    waitlist: [],
    loyalty: { "3": { points:340, history:[
      { label:"Signature Facial", labelAr:"جلسة بشرة مميزة", points:30, createdAt:daysAgo(6) },
      { label:"Dental Checkup", labelAr:"فحص أسنان", points:25, createdAt:daysAgo(13) },
      { label:"Welcome bonus", labelAr:"مكافأة ترحيبية", points:285, createdAt:daysAgo(20) }
    ] } },
    nextUserId:4, nextBookingId:5, nextReviewId:5, nextNotifId:3, nextWaitId:1
  };
}
function daysAgo(n) { const d = new Date(); d.setDate(d.getDate() - n); return d.toISOString(); }
function loadDb() {
  try {
    const saved = JSON.parse(localStorage.getItem(DB_KEY) || "null");
    if (saved && Array.isArray(saved.users) && Array.isArray(saved.services) && saved.loyalty) return saved;
  } catch (e) { /* fresh seed below */ }
  const seeded = seedDb();
  localStorage.setItem(DB_KEY, JSON.stringify(seeded));
  return seeded;
}
function saveDb() { localStorage.setItem(DB_KEY, JSON.stringify(db)); }
function currentUser() {
  const id = Number(localStorage.getItem(SESSION_KEY) || 0);
  return db.users.find((u) => u.id === id) || null;
}
function pad(v) { return String(v).padStart(2, "0"); }
function dateValue(d) { return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; }
function localIso(d) { return `${dateValue(d)}T${pad(d.getHours())}:${pad(d.getMinutes())}`; }
function parseLocal(v) {
  const [dp, tp] = v.split("T"); const [y, m, d] = dp.split("-").map(Number);
  const [hh, mm] = tp.split(":").map(Number);
  return new Date(y, m - 1, d, hh, mm);
}
function t(key) { return text[lang][key] || key; }
function esc(v) {
  return String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
}
function svcName(s) { return lang === "ar" ? s.nameAr : s.name; }
function svcDesc(s) { return lang === "ar" ? s.descAr : s.desc; }
function bizOf(s) { return db.businesses.find((b) => b.id === s.businessId); }
function bizName(b) { return lang === "ar" ? b.nameAr : b.name; }
function cityName(b) { return lang === "ar" ? b.cityAr : b.city; }
function provName(p) { return lang === "ar" ? p.nameAr : p.name; }
function provTitle(p) { return lang === "ar" ? p.titleAr : p.title; }
function providersFor(serviceId) {
  const ids = db.links.filter((l) => l.serviceId === serviceId).map((l) => l.providerId);
  return db.providers.filter((p) => ids.includes(p.id));
}
function initials(name) {
  return name.replace(/^Dr\.\s*/, "").split(/\s+/).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
}
function starsHtml(rating) {
  const full = Math.round(rating);
  let out = "";
  for (let i = 1; i <= 5; i++) out += `<span class="${i <= full ? "" : "off"}">★</span>`;
  return `<span class="stars" aria-label="${rating} / 5">${out}</span>`;
}
function fmtDate(dateText) {
  const [y, m, d] = dateText.split("-").map(Number);
  return new Intl.DateTimeFormat(lang === "ar" ? "ar-SA-u-ca-gregory" : "en-GB",
    { weekday:"short", day:"numeric", month:"short" }).format(new Date(y, m - 1, d));
}
function fmtTime(iso) { return iso.split("T")[1]; }
function relDay(dateText) {
  const today = dateValue(new Date());
  const tm = new Date(); tm.setDate(tm.getDate() + 1);
  if (dateText === today) return t("today");
  if (dateText === dateValue(tm)) return t("tomorrow");
  return fmtDate(dateText);
}
function toast(msg, icon = "✓") {
  const el = document.createElement("div");
  el.className = "toast";
  el.innerHTML = `<span class="tIcon">${esc(icon)}</span><span>${esc(msg)}</span>`;
  $("toastRoot").appendChild(el);
  setTimeout(() => { el.classList.add("out"); setTimeout(() => el.remove(), 320); }, 3800);
}
function notify(userId, type, titleKey, body, bodyKey) {
  db.notifications.unshift({ id:db.nextNotifId++, userId, type, titleKey, body:body || "", bodyKey:bodyKey || "", read:false, createdAt:new Date().toISOString() });
  saveDb(); renderNotifications();
}
function favs() {
  if (!user) return { services:[], providers:[] };
  db.favorites[user.id] = db.favorites[user.id] || { services:[], providers:[] };
  return db.favorites[user.id];
}
function loyaltyOf() {
  if (!user) return { points:0, history:[] };
  db.loyalty[user.id] = db.loyalty[user.id] || { points:0, history:[] };
  return db.loyalty[user.id];
}
function tierOf(points) {
  if (points >= 1500) return { key:"tierPlatinum", next:null, floor:1500, ceil:1500 };
  if (points >= 800) return { key:"tierGold", next:"tierPlatinum", floor:800, ceil:1500 };
  if (points >= 300) return { key:"tierSilver", next:"tierGold", floor:300, ceil:800 };
  return { key:"tierBronze", next:"tierSilver", floor:0, ceil:300 };
}

/* ---------- availability engine ---------- */
function hashCode(str) { let h = 0; for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0; return h; }
function overlaps(start, end, booking) {
  if (booking.status !== "confirmed") return false;
  const svc = db.services.find((s) => s.id === booking.serviceId);
  const bs = parseLocal(booking.startsAt).getTime();
  const be = parseLocal(booking.endsAt).getTime() + (svc ? svc.buffer : 0) * 60000;
  return start.getTime() < be && end.getTime() > bs;
}
function daySlots(providerId, serviceId, dateText) {
  const svc = db.services.find((s) => s.id === serviceId);
  const [y, m, d] = dateText.split("-").map(Number);
  if (new Date(y, m - 1, d).getDay() === 0) return [];
  const open = new Date(y, m - 1, d, 9, 0), close = new Date(y, m - 1, d, 20, 0);
  const slots = [];
  for (let cur = new Date(open); cur < close; cur = new Date(cur.getTime() + 30 * 60000)) {
    const end = new Date(cur.getTime() + (svc.duration + svc.buffer) * 60000);
    if (end > close || cur <= new Date()) continue;
    const booked = db.bookings.some((b) => b.providerId === providerId && overlaps(cur, end, b));
    const pseudoBusy = hashCode(`${providerId}|${dateText}|${pad(cur.getHours())}:${pad(cur.getMinutes())}`) % 10 < 3;
    slots.push({ startsAt:localIso(cur), label:`${pad(cur.getHours())}:${pad(cur.getMinutes())}`, hour:cur.getHours(), taken:booked || pseudoBusy });
  }
  return slots;
}
function freeSlots(providerId, serviceId, dateText) {
  return daySlots(providerId, serviceId, dateText).filter((s) => !s.taken);
}
function nextAvailable(serviceId) {
  const provs = providersFor(serviceId);
  for (let offset = 0; offset < 14; offset++) {
    const day = new Date(); day.setDate(day.getDate() + offset);
    if (day.getDay() === 0) continue;
    const dateText = dateValue(day);
    let best = null;
    for (const p of provs) {
      const free = freeSlots(p.id, serviceId, dateText);
      if (free.length && (!best || free[0].label < best.slot.label)) best = { provider:p, dateText, slot:free[0], offset };
    }
    if (best) return best;
  }
  return null;
}
function recommendScore(service) {
  const f = favs();
  let score = service.rating * 20 + Math.min(service.reviews / 25, 18);
  let reason = "reasonTop";
  if (f.services.includes(service.id)) { score += 45; reason = "reasonFav"; }
  else if (user && db.bookings.some((b) => b.customerId === user.id && b.serviceId === service.id)) { score += 34; reason = "reasonHistory"; }
  else if (user && db.bookings.some((b) => b.customerId === user.id &&
      (db.services.find((s) => s.id === b.serviceId) || {}).category === service.category)) { score += 20; reason = "reasonHistory"; }
  const next = nextAvailable(service.id);
  if (next) {
    score += Math.max(0, 16 - next.offset * 4);
    if (reason === "reasonTop" && next.offset === 0) reason = "reasonSoon";
  }
  return { score, reason, next };
}

/* ---------- rendering ---------- */
function serviceCard(service, reasonKey, index) {
  const biz = bizOf(service);
  const provs = providersFor(service.id);
  const next = nextAvailable(service.id);
  const isFav = favs().services.includes(service.id);
  const cat = CATEGORIES.find((c) => c.id === service.category);
  return `<article class="serviceCard" style="animation-delay:${(index % 6) * 60}ms">
    <div class="cardArt" style="background:${ART[service.category]}">
      <span class="artIcon"><svg viewBox="0 0 24 24">${ICONS[service.category]}</svg></span>
      <span class="artBadge">${esc(lang === "ar" ? cat.ar : cat.en)} · ${esc(cityName(biz))}</span>
      <button class="favBtn ${isFav ? "on" : ""}" type="button" data-action="favService" data-id="${service.id}" aria-label="Favorite">${isFav ? "♥" : "♡"}</button>
    </div>
    <div class="cardBody">
      ${reasonKey ? `<span class="reasonTag">◆ ${esc(t(reasonKey))}</span>` : ""}
      <h3>${esc(svcName(service))}</h3>
      <div class="ratingLine">${starsHtml(service.rating)}<b>${service.rating.toFixed(1)}</b><span>(${service.reviews} ${esc(t("reviewsWord"))})</span></div>
      <p class="metaLine">${esc(svcDesc(service))}</p>
      <p class="metaLine"><strong>${esc(bizName(biz))}</strong> · ${provs.map((p) => esc(provName(p))).join(" · ")}</p>
      <div class="tagRow">${service.tags.map((tag) => `<span class="tag">${esc(tag)}</span>`).join("")}<span class="tag">${service.duration} ${esc(t("minutes"))}</span></div>
      <div class="cardFoot">
        <div class="price"><b>${service.price}</b> <span>${esc(t("currency"))}</span>
        ${next ? `<div class="nextSlot">${esc(t("nextSlot"))}: ${esc(relDay(next.dateText))} ${esc(next.slot.label)}</div>` : ""}</div>
        <button class="primaryBtn small" type="button" data-action="book" data-id="${service.id}">${esc(t("bookNow"))}</button>
      </div>
    </div>
  </article>`;
}
function renderRecommendations() {
  const ranked = db.services.map((s) => ({ s, ...recommendScore(s) }))
    .sort((a, b) => b.score - a.score).slice(0, 3);
  $("recommendGrid").innerHTML = ranked.map((r, i) => serviceCard(r.s, r.reason, i)).join("");
}
function filteredServices() {
  const q = filters.q.trim().toLowerCase();
  let list = db.services.filter((s) => {
    const biz = bizOf(s);
    if (filters.category !== "all" && s.category !== filters.category) return false;
    if (filters.city !== "all" && biz.city !== filters.city) return false;
    if (s.price > filters.maxPrice) return false;
    if (s.rating < filters.minRating) return false;
    if (filters.favOnly && !favs().services.includes(s.id)) return false;
    if (q) {
      const hay = [s.name, s.nameAr, biz.name, biz.nameAr, biz.city, biz.cityAr,
        ...providersFor(s.id).flatMap((p) => [p.name, p.nameAr, p.title, p.titleAr])].join(" ").toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
  const by = {
    recommended:(a, b) => recommendScore(b).score - recommendScore(a).score,
    rating:(a, b) => b.rating - a.rating || b.reviews - a.reviews,
    priceLow:(a, b) => a.price - b.price,
    priceHigh:(a, b) => b.price - a.price,
    soonest:(a, b) => {
      const na = nextAvailable(a.id), nb = nextAvailable(b.id);
      return ((na ? na.offset : 99) - (nb ? nb.offset : 99));
    }
  };
  return list.sort(by[filters.sort] || by.recommended);
}
function renderCatalog() {
  const list = filteredServices();
  $("resultCount").textContent = `${list.length} ${t("results")}`;
  $("catalogGrid").innerHTML = list.map((s, i) => serviceCard(s, null, i)).join("");
  $("catalogEmpty").classList.toggle("hidden", list.length > 0);
  $("catalogEmpty").textContent = t("noResults");
  $("priceLabel").textContent = `${filters.maxPrice} ${t("currency")}`;
}
function renderProviders() {
  $("providerGrid").innerHTML = db.providers.map((p, i) => {
    const biz = db.businesses.find((b) => b.id === p.businessId);
    const svcIds = db.links.filter((l) => l.providerId === p.id).map((l) => l.serviceId);
    const firstSvc = db.services.find((s) => s.id === svcIds[0]);
    const isFav = favs().providers.includes(p.id);
    const next = firstSvc ? nextAvailable(firstSvc.id) : null;
    return `<article class="providerCard" style="animation-delay:${(i % 6) * 60}ms">
      <div class="providerTop">
        <span class="avatar" style="background:linear-gradient(135deg,${p.hue},${p.hue}bb)">${esc(initials(p.name))}</span>
        <div><h3>${esc(provName(p))}</h3><small>${esc(provTitle(p))} · ${esc(bizName(biz))}, ${esc(cityName(biz))}</small></div>
      </div>
      <div class="providerMeta">
        <span class="tag">★ ${p.rating.toFixed(1)} (${p.reviews})</span>
        <span class="tag">${p.years} ${esc(t("yearsExp"))}</span>
        ${svcIds.map((id) => { const s = db.services.find((x) => x.id === id); return s ? `<span class="tag">${esc(svcName(s))}</span>` : ""; }).join("")}
      </div>
      <div class="providerFoot">
        <span class="nextSlot">${next ? `${esc(t("nextSlot"))}: ${esc(relDay(next.dateText))} ${esc(next.slot.label)}` : ""}</span>
        <span style="display:flex;gap:8px">
          <button class="favBtnInline ${isFav ? "on" : ""}" type="button" data-action="favProvider" data-id="${p.id}" aria-label="Favorite">${isFav ? "♥" : "♡"}</button>
          <button class="primaryBtn small" type="button" data-action="bookProvider" data-provider="${p.id}" data-id="${firstSvc ? firstSvc.id : ""}">${esc(t("book"))}</button>
        </span>
      </div>
    </article>`;
  }).join("");
}
function visibleBookings() {
  if (!user) return [];
  if (user.role === "admin") return db.bookings;
  if (user.role === "provider") {
    const p = db.providers.find((x) => x.userId === user.id);
    return p ? db.bookings.filter((b) => b.providerId === p.id) : [];
  }
  return db.bookings.filter((b) => b.customerId === user.id);
}
function bookingItem(b) {
  const svc = db.services.find((s) => s.id === b.serviceId);
  const prov = db.providers.find((p) => p.id === b.providerId);
  const customer = db.users.find((u) => u.id === b.customerId);
  const dateText = b.startsAt.split("T")[0];
  const [, m, d] = dateText.split("-").map(Number);
  const month = new Intl.DateTimeFormat(lang === "ar" ? "ar-SA-u-ca-gregory" : "en-GB", { month:"short" })
    .format(new Date(2026, m - 1, 1));
  const reviewed = db.reviews.some((r) => r.bookingId === b.id);
  return `<article class="bookingItem">
    <div class="dateBox"><b>${d}</b><span>${esc(month)}</span></div>
    <div style="flex:1;min-width:0">
      <h4>${esc(svcName(svc))} <span class="statusPill st${b.status[0].toUpperCase() + b.status.slice(1)}">${esc(t(b.status))}</span></h4>
      <small>${esc(provName(prov))} · ${esc(bizName(bizOf(svc)))}${user.role !== "customer" && customer ? " · " + esc(customer.name) : ""}</small>
      <small>${esc(fmtDate(dateText))} ${esc(t("atWord"))} ${esc(fmtTime(b.startsAt))} · ${svc.duration} ${esc(t("minutes"))} · ${b.price || svc.price} ${esc(t("currency"))}</small>
      ${b.notes && b.notes !== "Sample appointment" ? `<small>${esc(b.notes)}</small>` : ""}
      <div class="itemActions">
        ${b.status === "confirmed" ? `<button class="miniBtn" data-action="reschedule" data-id="${b.id}">${esc(t("reschedule"))}</button>
        <button class="miniBtn danger" data-action="cancelBooking" data-id="${b.id}">${esc(t("cancel"))}</button>` : ""}
        ${b.status === "completed" && !reviewed && user.role === "customer" ? `<button class="miniBtn solid" data-action="review" data-id="${b.id}">★ ${esc(t("review"))}</button>` : ""}
      </div>
    </div>
  </article>`;
}
function renderBookings() {
  const tabs = [["upcoming","tabUpcoming"],["past","tabPast"],["cancelled","tabCancelled"],["waitlist","tabWaitlist"]];
  $("bookingTabs").innerHTML = tabs.map(([id, key]) =>
    `<button class="tab ${bookingTab === id ? "active" : ""}" type="button" data-action="tab" data-id="${id}">${esc(t(key))}</button>`).join("");
  $("bookingsTitle").textContent = user && user.role === "admin" ? t("allBookings")
    : user && user.role === "provider" ? t("providerBookings") : t("myBookings");
  if (!user) { $("bookingsList").innerHTML = `<div class="empty">${esc(t("loginToSee"))}</div>`; return; }
  if (bookingTab === "waitlist") { renderWaitlistInto($("bookingsList")); return; }
  const now = localIso(new Date());
  let list = [...visibleBookings()];
  if (bookingTab === "upcoming") list = list.filter((b) => b.status === "confirmed" && b.startsAt >= now.slice(0, 16));
  if (bookingTab === "past") list = list.filter((b) => b.status === "completed" || (b.status === "confirmed" && b.startsAt < now.slice(0, 16)));
  if (bookingTab === "cancelled") list = list.filter((b) => b.status === "cancelled");
  list.sort((a, b) => bookingTab === "upcoming" ? a.startsAt.localeCompare(b.startsAt) : b.startsAt.localeCompare(a.startsAt));
  $("bookingsList").innerHTML = list.length ? list.map(bookingItem).join("") : `<div class="empty">${esc(t("noBookings"))}</div>`;
}
function waitlistItem(w) {
  const svc = db.services.find((s) => s.id === w.serviceId);
  const prov = db.providers.find((p) => p.id === w.providerId);
  return `<article class="bookingItem">
    <div class="dateBox" style="background:#fffbeb;border-color:#fde68a;color:#92400e"><b>◷</b><span>${esc(t("waiting"))}</span></div>
    <div style="flex:1;min-width:0">
      <h4>${esc(svcName(svc))}</h4>
      <small>${esc(provName(prov))} · ${esc(fmtDate(w.dateText))}${w.slotLabel ? " " + esc(t("atWord")) + " " + esc(w.slotLabel) : ""}</small>
      <div class="itemActions">
        <button class="miniBtn" data-action="book" data-id="${svc.id}">${esc(t("bookNow"))}</button>
        <button class="miniBtn danger" data-action="leaveWaitlist" data-id="${w.id}">${esc(t("leaveWaitlist"))}</button>
      </div>
    </div>
  </article>`;
}
function myWaitlist() { return user ? db.waitlist.filter((w) => w.userId === user.id) : []; }
function renderWaitlistInto(el) {
  const list = myWaitlist();
  el.innerHTML = list.length ? list.map(waitlistItem).join("") : `<div class="empty">${esc(t("waitlistEmpty"))}</div>`;
}
function renderWaitlist() { renderWaitlistInto($("waitlistList")); }
function renderLoyalty() {
  if (!user) {
    $("tierPill").textContent = t("tierSilver");
    $("loyaltyBody").innerHTML = `<p><small>${esc(t("loginForLoyalty"))}</small></p>
      <button class="primaryBtn lightBtn small" type="button" data-action="openAuth">${esc(t("login"))}</button>`;
    return;
  }
  const loy = loyaltyOf();
  const tier = tierOf(loy.points);
  const pct = tier.next ? Math.round(((loy.points - tier.floor) / (tier.ceil - tier.floor)) * 100) : 100;
  $("tierPill").textContent = `${t(tier.key)} ${t("tier")}`;
  $("loyaltyBody").innerHTML = `
    <div class="pointsBig">${loy.points.toLocaleString(lang === "ar" ? "ar-EG" : "en-US")} <span style="font-size:19px">${esc(t("points"))}</span></div>
    <small>${tier.next ? `${tier.ceil - loy.points} ${esc(t("pointsToNext"))} ${esc(t(tier.next))}` : esc(t("topTier"))} · ${esc(t("earnRule"))}</small>
    <div class="progress"><i style="width:${pct}%"></i></div>
    <div class="loyaltyHistory">
      ${loy.history.length ? loy.history.slice(0, 4).map((h) =>
        `<div><span>${esc(lang === "ar" ? (h.labelAr || h.label) : h.label)}</span><b>${h.points > 0 ? "+" : ""}${h.points}</b></div>`).join("")
        : `<div><span>${esc(t("noHistory"))}</span></div>`}
    </div>`;
}
function renderReviews() {
  $("reviewsGrid").innerHTML = [...db.reviews].reverse().slice(0, 4).map((r, i) => {
    const svc = db.services.find((s) => s.id === r.serviceId);
    return `<article class="reviewCard" style="animation-delay:${i * 70}ms">
      ${starsHtml(r.stars)}
      <p>“${esc(lang === "ar" ? (r.textAr || r.text) : r.text)}”</p>
      <div class="reviewWho">
        <span class="avatar" style="background:linear-gradient(135deg,#14b8a6,#7c3aed)">${esc(initials(r.customerName))}</span>
        <div><strong>${esc(lang === "ar" ? (r.customerNameAr || r.customerName) : r.customerName)}</strong>
        <small>${svc ? esc(svcName(svc)) : ""} · ${esc(t("verifiedVisit"))}</small></div>
      </div>
    </article>`;
  }).join("");
}
function renderNotifications() {
  const mine = user ? db.notifications.filter((n) => n.userId === user.id) : [];
  const unread = mine.filter((n) => !n.read).length;
  $("notifBadge").textContent = unread;
  $("notifBadge").classList.toggle("hidden", unread === 0);
  const icons = { welcome:"◆", booking:"✓", reminder:"◷", loyalty:"★", waitlist:"◐", review:"♥", promo:"%" };
  $("notifList").innerHTML = mine.length ? mine.slice(0, 12).map((n) => `
    <div class="notifItem ${n.read ? "" : "unread"}">
      <span class="notifIcon">${icons[n.type] || "•"}</span>
      <div><strong>${esc(t(n.titleKey))}</strong>
      <small>${esc(n.bodyKey ? t(n.bodyKey) : n.body)}</small>
      <time>${esc(new Intl.DateTimeFormat(lang === "ar" ? "ar-SA-u-ca-gregory" : "en-GB", { day:"numeric", month:"short", hour:"2-digit", minute:"2-digit" }).format(new Date(n.createdAt)))}</time></div>
    </div>`).join("") : `<p class="metaLine">${esc(t("noNotifications"))}</p>`;
}
function renderStats() {
  const show = user && (user.role === "admin" || user.role === "provider");
  $("adminCard").classList.toggle("hidden", !show);
  if (!show) return;
  const active = db.bookings.filter((b) => b.status === "confirmed");
  const revenue = db.bookings.filter((b) => b.status !== "cancelled")
    .reduce((sum, b) => sum + (b.price || (db.services.find((s) => s.id === b.serviceId) || {}).price || 0), 0);
  const stats = [
    [t("customers"), db.users.filter((u) => u.role === "customer").length],
    [t("providers"), db.providers.length],
    [t("services"), db.services.length],
    [t("activeBookings"), active.length],
    [t("revenue"), revenue.toLocaleString()]
  ];
  $("stats").innerHTML = stats.map(([label, value]) =>
    `<div class="statCard"><b>${esc(value)}</b><span>${esc(label)}</span></div>`).join("");
  const counts = db.services.map((s) => ({ s, n:db.bookings.filter((b) => b.serviceId === s.id && b.status !== "cancelled").length }))
    .filter((x) => x.n > 0).sort((a, b) => b.n - a.n).slice(0, 6);
  const max = Math.max(1, ...counts.map((x) => x.n));
  $("chartBars").innerHTML = counts.map((x) =>
    `<div class="barRow"><span>${esc(svcName(x.s))}</span><span class="barTrack"><span class="barFill" style="display:block;width:${Math.round(x.n / max * 100)}%"></span></span><b>${x.n}</b></div>`).join("");
}
function renderHero() {
  const avg = (db.services.reduce((a, s) => a + s.rating, 0) / db.services.length).toFixed(1);
  const cities = new Set(db.businesses.map((b) => b.city)).size;
  $("heroStats").innerHTML = [
    [db.services.length + "+", t("statServices")],
    [db.providers.length + "+", t("statSpecialists")],
    ["★ " + avg, t("statRating")],
    [cities, t("statCities")]
  ].map(([v, l]) => `<div><b>${esc(v)}</b><span>${esc(l)}</span></div>`).join("");
  const today = new Date();
  let cells = "";
  for (let i = -3; i <= 10; i++) {
    const d = new Date(today); d.setDate(d.getDate() + i);
    cells += `<span class="${i === 0 ? "today" : d.getMonth() !== today.getMonth() ? "dim" : ""}">${d.getDate()}</span>`;
  }
  $("miniCal").innerHTML = cells;
}
function renderUser() {
  $("userChip").classList.toggle("hidden", !user);
  $("logoutBtn").classList.toggle("hidden", !user);
  $("authBtn").classList.toggle("hidden", Boolean(user));
  if (user) {
    $("userChip").innerHTML = `<span class="avatar" style="width:30px;height:30px;flex-basis:30px;border-radius:10px;font-size:11px;background:linear-gradient(135deg,#14b8a6,#7c3aed)">${esc(initials(user.name))}</span><span>${esc(user.name)}</span>`;
  }
}
function renderChipsAndSelects() {
  $("categoryChips").innerHTML = CATEGORIES.map((c) =>
    `<button class="chip ${filters.category === c.id ? "active" : ""}" type="button" data-action="chip" data-id="${c.id}">${esc(lang === "ar" ? c.ar : c.en)}</button>`).join("");
  $("catSelect").innerHTML = CATEGORIES.map((c) =>
    `<option value="${c.id}" ${filters.category === c.id ? "selected" : ""}>${esc(lang === "ar" ? c.ar : c.en)}</option>`).join("");
  const cities = [...new Map(db.businesses.map((b) => [b.city, b])).values()];
  $("citySelect").innerHTML = `<option value="all">${esc(t("allCities"))}</option>` + cities.map((b) =>
    `<option value="${esc(b.city)}" ${filters.city === b.city ? "selected" : ""}>${esc(cityName(b))}</option>`).join("");
  $("sortSelect").innerHTML = [["recommended","sortRecommended"],["rating","sortRating"],["priceLow","sortPriceLow"],["priceHigh","sortPriceHigh"],["soonest","sortSoonest"]]
    .map(([v, k]) => `<option value="${v}" ${filters.sort === v ? "selected" : ""}>${esc(t(k))}</option>`).join("");
}
function applyLang() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll("[data-i18n-ph]").forEach((el) => { el.placeholder = t(el.dataset.i18nPh); });
  $("langBtn").textContent = lang === "ar" ? "English" : "العربية";
  localStorage.setItem(LANG_KEY, lang);
}
function renderAll() {
  applyLang();
  renderChipsAndSelects();
  renderHero();
  renderUser();
  renderRecommendations();
  renderCatalog();
  renderProviders();
  renderBookings();
  renderWaitlist();
  renderLoyalty();
  renderReviews();
  renderNotifications();
  renderStats();
}

/* ---------- modals ---------- */
function openModal(html, narrow) {
  $("modalRoot").innerHTML = `<div class="modalOverlay" data-action="overlay">
    <div class="modal ${narrow ? "narrow" : ""}" role="dialog" aria-modal="true">${html}</div></div>`;
  document.body.style.overflow = "hidden";
}
function closeModal() { $("modalRoot").innerHTML = ""; document.body.style.overflow = ""; draft = null; }
function modalHead(title, sub) {
  return `<div class="modalHead"><div><h3>${esc(title)}</h3>${sub ? `<small>${esc(sub)}</small>` : ""}</div>
    <button class="closeBtn" type="button" data-action="closeModal" aria-label="Close">✕</button></div>`;
}

function openAuth() {
  openModal(`${modalHead(t("welcomeBack"), "BookCare · " + t("brandSub"))}
  <div class="modalBody">
    <p class="kicker">${esc(t("quickDemo"))}</p>
    <div class="quickLogin">
      <button type="button" data-action="quickLogin" data-id="customer@demo.local">◉ ${esc(t("customer"))}</button>
      <button type="button" data-action="quickLogin" data-id="provider@demo.local">✚ ${esc(t("provider"))}</button>
      <button type="button" data-action="quickLogin" data-id="admin@demo.local">◆ ${esc(t("admin"))}</button>
    </div>
    <div class="divider">${esc(t("orEmail"))}</div>
    <form id="loginForm">
      <label class="field">${esc(t("email"))}<input name="email" type="email" value="customer@demo.local" required></label>
      <label class="field">${esc(t("password"))}<input name="password" type="password" value="Customer123!" required></label>
      <button class="primaryBtn" style="width:100%" type="submit">${esc(t("login"))}</button>
    </form>
    <div class="divider">${esc(t("createAccount"))}</div>
    <form id="registerForm">
      <div class="formGrid">
        <label class="field">${esc(t("name"))}<input name="name" required></label>
        <label class="field">${esc(t("phone"))}<input name="phone"></label>
      </div>
      <label class="field">${esc(t("email"))}<input name="email" type="email" required></label>
      <label class="field">${esc(t("password"))}<input name="password" type="password" minlength="8" required></label>
      <button class="pillBtn dark" style="width:100%;padding:14px" type="submit">${esc(t("register"))}</button>
    </form>
  </div>`, true);
  $("loginForm").onsubmit = (e) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target));
    doLogin(String(f.email).trim(), String(f.password));
  };
  $("registerForm").onsubmit = (e) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target));
    const email = String(f.email).trim().toLowerCase();
    if (db.users.some((u) => u.email.toLowerCase() === email)) return toast(t("emailExists"), "!");
    const created = { id:db.nextUserId++, name:String(f.name).trim(), email,
      password:String(f.password), role:"customer", phone:String(f.phone || "") };
    db.users.push(created);
    db.loyalty[created.id] = { points:100, history:[{ label:"Welcome bonus", labelAr:"مكافأة ترحيبية", points:100, createdAt:new Date().toISOString() }] };
    saveDb();
    notify(created.id, "welcome", "notifWelcome", "", "notifWelcomeBody");
    user = created;
    localStorage.setItem(SESSION_KEY, String(user.id));
    closeModal(); renderAll();
    toast(t("accountCreated"), "♥");
  };
}
function doLogin(email, password) {
  const found = db.users.find((u) => u.email.toLowerCase() === email.toLowerCase() &&
    (password === null || u.password === password));
  if (!found) return toast(t("invalidLogin"), "!");
  user = found;
  localStorage.setItem(SESSION_KEY, String(user.id));
  closeModal(); renderAll();
  toast(`${t("welcomeBack")}, ${user.name}`, "♥");
}
function requireUser() {
  if (user) return true;
  toast(t("loginFirst"), "◉");
  openAuth();
  return false;
}

/* booking flow */
function startBooking(serviceId, providerId, rescheduleId) {
  const service = db.services.find((s) => s.id === Number(serviceId));
  if (!service) return;
  const provs = providersFor(service.id);
  const next = nextAvailable(service.id);
  const chosenProvider = provs.find((p) => p.id === Number(providerId)) || (next && next.provider) || provs[0];
  const startDay = next ? next.dateText : dateValue(new Date());
  const [y, m] = startDay.split("-").map(Number);
  draft = {
    serviceId:service.id, providerId:chosenProvider.id, step:1,
    dateText:startDay, calYear:y, calMonth:m - 1,
    slot:"", notes:"", redeem:false, rescheduleId:rescheduleId || null
  };
  renderBookingModal();
}
function stepsHtml(step) {
  const labels = [t("stepProvider"), t("stepDate"), t("stepConfirm")];
  return `<div class="steps">${labels.map((l, i) =>
    `<div class="step ${step >= i + 1 ? "done" : ""}"><i></i>${esc(l)}</div>`).join("")}</div>`;
}
function renderBookingModal() {
  const service = db.services.find((s) => s.id === draft.serviceId);
  const biz = bizOf(service);
  let body = "";
  if (draft.step === 1) {
    body = `<p class="kicker">${esc(t("chooseProvider"))}</p>
    <div class="stack" style="margin-top:14px">
      ${providersFor(service.id).map((p) => {
        const next = nextAvailable(service.id);
        const mine = freeSlots(p.id, service.id, draft.dateText).length;
        return `<button type="button" class="bookingItem" style="text-align:start;width:100%;cursor:pointer;${draft.providerId === p.id ? "border-color:#14b8a6;box-shadow:0 0 0 3px rgba(20,184,166,.18)" : ""}" data-action="pickProvider" data-id="${p.id}">
          <span class="avatar" style="background:linear-gradient(135deg,${p.hue},${p.hue}bb)">${esc(initials(p.name))}</span>
          <span style="flex:1"><strong>${esc(provName(p))}</strong>
          <small style="color:var(--muted);display:block;line-height:1.55">${esc(provTitle(p))} · ★ ${p.rating.toFixed(1)} (${p.reviews}) · ${p.years} ${esc(t("yearsExp"))}</small>
          <small class="nextSlot">${mine} ${esc(t("availableSlots"))} · ${esc(relDay(draft.dateText))}</small></span>
          <span style="font-size:20px;color:${draft.providerId === p.id ? "#0f766e" : "#d0d5dd"}">${draft.providerId === p.id ? "●" : "○"}</span>
        </button>`;
      }).join("")}
    </div>
    <div class="modalActions"><button class="primaryBtn" type="button" data-action="toStep" data-id="2">${esc(t("continueBtn"))} →</button></div>`;
  } else if (draft.step === 2) {
    body = calendarHtml() + slotsHtml() + `
    <div class="modalActions">
      <button class="pillBtn" type="button" data-action="toStep" data-id="1">← ${esc(t("back"))}</button>
      <button class="primaryBtn" type="button" data-action="toStep" data-id="3" ${draft.slot ? "" : "disabled"}>${esc(t("continueBtn"))} →</button>
    </div>`;
  } else {
    const prov = db.providers.find((p) => p.id === draft.providerId);
    const loy = loyaltyOf();
    const discount = draft.redeem && loy.points >= 100 ? 20 : 0;
    const earn = Math.floor((service.price - discount) / 10);
    body = `<p class="kicker">${esc(t("confirmStep"))}</p>
    <div class="summaryBox">
      <div><span>${esc(t("services"))}</span><strong>${esc(svcName(service))}</strong></div>
      <div><span>${esc(t("providers"))}</span><strong>${esc(provName(prov))} · ${esc(bizName(biz))}</strong></div>
      <div><span>${esc(t("stepDate"))}</span><strong>${esc(fmtDate(draft.dateText))} ${esc(t("atWord"))} ${esc(draft.slot.split("T")[1] || "")}</strong></div>
      <div><span>${esc(t("servicePrice"))}</span><strong>${service.price} ${esc(t("currency"))}</strong></div>
      ${discount ? `<div><span>${esc(t("loyaltyDiscount"))}</span><strong style="color:#b45309">-${discount} ${esc(t("currency"))}</strong></div>` : ""}
      <div class="total"><span>${esc(t("totalToPay"))}</span><strong>${service.price - discount} ${esc(t("currency"))}</strong></div>
    </div>
    ${user && loy.points >= 100 ? `<div class="switchRow">
      <div><strong>★ ${esc(t("redeemPoints"))}</strong><small>${esc(t("pointsBalance"))}: ${loy.points} ${esc(t("points"))}</small></div>
      <label class="switch"><input type="checkbox" id="redeemToggle" ${draft.redeem ? "checked" : ""}><i></i></label>
    </div>` : ""}
    <p class="metaLine">★ ${esc(t("youWillEarn"))} <strong>${earn} ${esc(t("points"))}</strong> · ${esc(t("reminderSet"))}</p>
    <label class="field" style="margin-top:14px">${esc(t("notes"))}<textarea id="notesInput" rows="2" placeholder="${esc(t("notesPh"))}">${esc(draft.notes)}</textarea></label>
    <div class="modalActions">
      <button class="pillBtn" type="button" data-action="toStep" data-id="2">← ${esc(t("back"))}</button>
      <button class="primaryBtn" type="button" data-action="confirmBooking">${esc(t("confirmBooking"))}</button>
    </div>`;
  }
  openModal(`${modalHead(svcName(service), `${bizName(biz)} · ${cityName(biz)} · ${service.duration} ${t("minutes")} · ${service.price} ${t("currency")}`)}
    <div class="modalBody">${stepsHtml(draft.step)}${body}</div>`);
  const toggle = $("redeemToggle");
  if (toggle) toggle.onchange = () => { draft.redeem = toggle.checked; renderBookingModal(); };
}
function calendarHtml() {
  const first = new Date(draft.calYear, draft.calMonth, 1);
  const title = new Intl.DateTimeFormat(lang === "ar" ? "ar-SA-u-ca-gregory" : "en-GB", { month:"long", year:"numeric" }).format(first);
  const dowNames = [];
  for (let i = 0; i < 7; i++) {
    dowNames.push(new Intl.DateTimeFormat(lang === "ar" ? "ar-SA-u-ca-gregory" : "en-GB", { weekday:"short" })
      .format(new Date(2026, 0, 4 + i))); // 2026-01-04 is a Sunday
  }
  const startPad = first.getDay();
  const daysInMonth = new Date(draft.calYear, draft.calMonth + 1, 0).getDate();
  const todayText = dateValue(new Date());
  let cells = dowNames.map((d) => `<span class="calDow">${esc(d)}</span>`).join("");
  for (let i = 0; i < startPad; i++) cells += "<span></span>";
  for (let d = 1; d <= daysInMonth; d++) {
    const dateText = `${draft.calYear}-${pad(draft.calMonth + 1)}-${pad(d)}`;
    const dow = new Date(draft.calYear, draft.calMonth, d).getDay();
    const disabled = dateText < todayText || dow === 0;
    const free = disabled ? 0 : freeSlots(draft.providerId, draft.serviceId, dateText).length;
    cells += `<button type="button" class="calDay ${dateText === todayText ? "today" : ""} ${dateText === draft.dateText ? "selected" : ""}"
      data-action="pickDate" data-id="${dateText}" ${disabled ? "disabled" : ""}>${d}
      ${!disabled && free > 0 ? `<span class="dot ${free <= 4 ? "low" : ""}"></span>` : ""}</button>`;
  }
  return `<p class="kicker">${esc(t("chooseDateTime"))}</p>
    <div class="calHead" style="margin-top:14px"><strong>${esc(title)}</strong>
      <span class="calNav">
        <button type="button" data-action="calMove" data-id="-1" aria-label="Previous month">‹</button>
        <button type="button" data-action="calMove" data-id="1" aria-label="Next month">›</button>
      </span></div>
    <div class="calGrid">${cells}</div>`;
}
function slotsHtml() {
  const slots = daySlots(draft.providerId, draft.serviceId, draft.dateText);
  const free = slots.filter((s) => !s.taken);
  if (!slots.length) return `<div class="empty" style="margin-top:18px">${esc(t("closedSunday"))}</div>`;
  const groups = [[t("morning"), (h) => h < 12], [t("afternoon"), (h) => h >= 12 && h < 17], [t("evening"), (h) => h >= 17]];
  let html = `<p class="metaLine" style="margin-top:16px"><strong>${esc(fmtDate(draft.dateText))}</strong> · ${free.length} ${esc(t("availableSlots"))} · ${free.length <= 4 ? esc(t("almostFull")) : esc(t("wideOpen"))}</p>`;
  if (!free.length) {
    html += `<div class="empty" style="margin-top:12px">${esc(t("noTimes"))}<br>
      <button class="primaryBtn small" style="margin-top:14px" type="button" data-action="joinWaitlistDay">${esc(t("fullDayWaitlist"))}</button></div>`;
  }
  for (const [label, test] of groups) {
    const inGroup = slots.filter((s) => test(s.hour));
    if (!inGroup.length) continue;
    html += `<div class="slotGroup"><h4>${esc(label)}</h4><div class="slotGrid">` + inGroup.map((s) =>
      s.taken
        ? `<button type="button" class="slotBtn taken" data-action="takenSlot" data-id="${s.startsAt}" title="${esc(t("joinWaitlist"))}">${s.label}</button>`
        : `<button type="button" class="slotBtn ${draft.slot === s.startsAt ? "selected" : ""}" data-action="pickSlot" data-id="${s.startsAt}">${s.label}</button>`
    ).join("") + "</div></div>";
  }
  return html;
}
function joinWaitlist(slotStartsAt) {
  if (!requireUser()) return;
  const exists = db.waitlist.some((w) => w.userId === user.id && w.providerId === draft.providerId &&
    w.serviceId === draft.serviceId && w.dateText === draft.dateText &&
    (w.slotLabel || "") === (slotStartsAt ? slotStartsAt.split("T")[1] : ""));
  if (!exists) {
    db.waitlist.push({ id:db.nextWaitId++, userId:user.id, providerId:draft.providerId,
      serviceId:draft.serviceId, dateText:draft.dateText,
      slotLabel:slotStartsAt ? slotStartsAt.split("T")[1] : "", createdAt:new Date().toISOString() });
    saveDb();
  }
  toast(t("waitlistJoined"), "◷");
  renderWaitlist(); renderBookings();
}
function confirmBooking() {
  if (!requireUser()) return;
  const service = db.services.find((s) => s.id === draft.serviceId);
  const prov = db.providers.find((p) => p.id === draft.providerId);
  const start = parseLocal(draft.slot);
  const end = new Date(start.getTime() + service.duration * 60000);
  const bufferedEnd = new Date(start.getTime() + (service.duration + service.buffer) * 60000);
  const taken = db.bookings.some((b) => b.providerId === draft.providerId &&
    b.id !== draft.rescheduleId && overlaps(start, bufferedEnd, b));
  if (taken) { toast(t("slotTaken"), "!"); draft.step = 2; draft.slot = ""; renderBookingModal(); return; }
  const notesEl = $("notesInput");
  if (notesEl) draft.notes = notesEl.value.trim();
  const loy = loyaltyOf();
  const discount = draft.redeem && loy.points >= 100 ? 20 : 0;
  if (discount) {
    loy.points -= 100;
    loy.history.unshift({ label:"Points redeemed", labelAr:"استبدال نقاط", points:-100, createdAt:new Date().toISOString() });
  }
  const earn = Math.floor((service.price - discount) / 10);
  loy.points += earn;
  loy.history.unshift({ label:service.name, labelAr:service.nameAr, points:earn, createdAt:new Date().toISOString() });
  if (draft.rescheduleId) {
    const old = db.bookings.find((b) => b.id === draft.rescheduleId);
    if (old) old.status = "cancelled";
  }
  const booking = { id:db.nextBookingId++, customerId:user.id, providerId:draft.providerId,
    serviceId:draft.serviceId, startsAt:localIso(start), endsAt:localIso(end), status:"confirmed",
    notes:draft.notes, createdAt:new Date().toISOString(), price:service.price - discount };
  db.bookings.push(booking);
  saveDb();
  notify(user.id, "booking", "notifBooking",
    `${svcName(service)} ${t("withWord")} ${provName(prov)} · ${fmtDate(draft.dateText)} ${t("atWord")} ${fmtTime(booking.startsAt)}. ${t("reminderSet")}`);
  notify(user.id, "loyalty", "notifLoyalty", `+${earn} ${t("pointsEarned")}`);
  const doneDate = draft.dateText, doneSlot = fmtTime(booking.startsAt);
  openModal(`${modalHead(t("bookingConfirmed"))}
    <div class="modalBody"><div class="successWrap">
      <div class="successRing"><svg viewBox="0 0 24 24"><path d="M4 12.5 9.5 18 20 6.5"/></svg></div>
      <h3 style="margin:0 0 8px;font-size:24px">${esc(svcName(service))}</h3>
      <p class="metaLine">${esc(provName(prov))} · ${esc(fmtDate(doneDate))} ${esc(t("atWord"))} ${esc(doneSlot)}</p>
      <p class="metaLine">${esc(t("bookingConfirmedSub"))}</p>
      <p class="metaLine">★ +${earn} ${esc(t("points"))} · ${esc(t("pointsBalance"))}: <strong>${loy.points}</strong></p>
      <div class="modalActions">
        <button class="pillBtn" type="button" data-action="closeModal">${esc(t("done"))}</button>
        <button class="primaryBtn" type="button" data-action="gotoBookings">${esc(t("myBookings"))}</button>
      </div>
    </div></div>`, true);
  draft = null;
  bookingTab = "upcoming";
  renderAll();
}
function openReview(bookingId) {
  const booking = db.bookings.find((b) => b.id === Number(bookingId));
  if (!booking) return;
  const service = db.services.find((s) => s.id === booking.serviceId);
  let stars = 5;
  openModal(`${modalHead(t("reviewTitle"), svcName(service))}
  <div class="modalBody">
    <p class="metaLine" style="text-align:center">${esc(t("pickStars"))}</p>
    <div class="starInput" id="starInput">${[1,2,3,4,5].map((n) =>
      `<button type="button" data-star="${n}" class="on" aria-label="${n}">★</button>`).join("")}</div>
    <label class="field"><textarea id="reviewText" rows="3" placeholder="${esc(t("reviewPh"))}"></textarea></label>
    <div class="modalActions">
      <button class="pillBtn" type="button" data-action="closeModal">${esc(t("back"))}</button>
      <button class="primaryBtn" type="button" id="submitReviewBtn">${esc(t("submitReview"))}</button>
    </div>
  </div>`, true);
  $("starInput").querySelectorAll("button").forEach((btn) => {
    btn.onclick = () => {
      stars = Number(btn.dataset.star);
      $("starInput").querySelectorAll("button").forEach((b) =>
        b.classList.toggle("on", Number(b.dataset.star) <= stars));
    };
  });
  $("submitReviewBtn").onclick = () => {
    const textVal = $("reviewText").value.trim();
    db.reviews.push({ id:db.nextReviewId++, bookingId:booking.id, serviceId:service.id,
      providerId:booking.providerId, customerName:user.name, customerNameAr:user.name,
      stars, text:textVal || svcName(service), textAr:textVal || svcName(service),
      createdAt:new Date().toISOString() });
    const mine = db.reviews.filter((r) => r.serviceId === service.id);
    service.reviews += 1;
    service.rating = Math.round(((service.rating * (service.reviews - 1) + stars) / service.reviews) * 10) / 10;
    saveDb();
    notify(user.id, "review", "notifReview", `${svcName(service)} · ${"★".repeat(stars)}`);
    closeModal(); renderAll();
    toast(t("reviewThanks"), "★");
  };
}
function toggleFav(kind, id) {
  if (!requireUser()) return;
  const f = favs();
  const list = kind === "service" ? f.services : f.providers;
  const idx = list.indexOf(Number(id));
  if (idx >= 0) { list.splice(idx, 1); toast(t("favRemoved"), "♡"); }
  else { list.push(Number(id)); toast(t("favAdded"), "♥"); }
  saveDb(); renderAll();
}
function cancelBooking(id) {
  const booking = db.bookings.find((b) => b.id === Number(id));
  if (!booking) return;
  booking.status = "cancelled";
  saveDb();
  toast(t("bookingCancelled"), "↩");
  const dateText = booking.startsAt.split("T")[0];
  const slotLabel = fmtTime(booking.startsAt);
  const match = db.waitlist.find((w) => w.providerId === booking.providerId &&
    w.dateText === dateText && (!w.slotLabel || w.slotLabel === slotLabel));
  if (match) {
    notify(match.userId, "waitlist", "notifWaitlist", t("slotOpened"));
    if (user && match.userId === user.id) toast(t("slotOpened"), "◐");
  }
  renderAll();
}

/* ---------- global actions and events ---------- */
document.addEventListener("click", (e) => {
  const el = e.target.closest("[data-action]");
  if (!el) {
    if (!e.target.closest("#notifPanel") && !e.target.closest("#notifBtn")) $("notifPanel").classList.add("hidden");
    return;
  }
  const action = el.dataset.action, id = el.dataset.id;
  if (action === "overlay" && e.target === el) closeModal();
  else if (action === "closeModal") closeModal();
  else if (action === "openAuth") openAuth();
  else if (action === "quickLogin") doLogin(id, null);
  else if (action === "chip") { filters.category = id; renderChipsAndSelects(); renderCatalog(); }
  else if (action === "favService") toggleFav("service", id);
  else if (action === "favProvider") toggleFav("provider", id);
  else if (action === "book") startBooking(Number(id));
  else if (action === "bookProvider") startBooking(Number(id), Number(el.dataset.provider));
  else if (action === "pickProvider") { draft.providerId = Number(id); draft.slot = ""; renderBookingModal(); }
  else if (action === "pickDate") { draft.dateText = id; draft.slot = ""; renderBookingModal(); }
  else if (action === "calMove") {
    const d = new Date(draft.calYear, draft.calMonth + Number(id), 1);
    draft.calYear = d.getFullYear(); draft.calMonth = d.getMonth();
    renderBookingModal();
  }
  else if (action === "pickSlot") { draft.slot = id; renderBookingModal(); }
  else if (action === "takenSlot") joinWaitlist(id);
  else if (action === "joinWaitlistDay") joinWaitlist(null);
  else if (action === "toStep") { draft.step = Number(id); renderBookingModal(); }
  else if (action === "confirmBooking") confirmBooking();
  else if (action === "gotoBookings") {
    closeModal();
    document.getElementById("myBookings").scrollIntoView({ behavior:"smooth" });
  }
  else if (action === "scrollDiscover") document.getElementById("discover").scrollIntoView({ behavior:"smooth" });
  else if (action === "tab") { bookingTab = id; renderBookings(); }
  else if (action === "cancelBooking") cancelBooking(id);
  else if (action === "reschedule") {
    const b = db.bookings.find((x) => x.id === Number(id));
    if (b) startBooking(b.serviceId, b.providerId, b.id);
  }
  else if (action === "review") openReview(id);
  else if (action === "leaveWaitlist") {
    db.waitlist = db.waitlist.filter((w) => w.id !== Number(id));
    saveDb(); toast(t("waitlistLeft"), "◷"); renderWaitlist(); renderBookings();
  }
});
document.addEventListener("keydown", (e) => { if (e.key === "Escape") { closeModal(); $("notifPanel").classList.add("hidden"); } });

$("langBtn").onclick = () => { lang = lang === "ar" ? "en" : "ar"; renderAll(); };
$("authBtn").onclick = openAuth;
$("logoutBtn").onclick = () => {
  user = null;
  localStorage.removeItem(SESSION_KEY);
  renderAll();
};
$("notifBtn").onclick = () => {
  if (!user) { openAuth(); return; }
  $("notifPanel").classList.toggle("hidden");
  renderNotifications();
};
$("markReadBtn").onclick = () => {
  db.notifications.forEach((n) => { if (user && n.userId === user.id) n.read = true; });
  saveDb(); renderNotifications();
};
$("heroSearch").onsubmit = (e) => {
  e.preventDefault();
  filters.q = $("searchInput").value;
  filters.city = $("citySelect").value;
  renderCatalog();
  document.getElementById("discover").scrollIntoView({ behavior:"smooth" });
};
$("searchInput").addEventListener("input", (e) => { filters.q = e.target.value; renderCatalog(); });
$("citySelect").onchange = (e) => { filters.city = e.target.value; renderCatalog(); };
$("catSelect").onchange = (e) => { filters.category = e.target.value; renderChipsAndSelects(); renderCatalog(); };
$("priceRange").oninput = (e) => { filters.maxPrice = Number(e.target.value); renderCatalog(); };
$("ratingSelect").onchange = (e) => { filters.minRating = Number(e.target.value); renderCatalog(); };
$("sortSelect").onchange = (e) => { filters.sort = e.target.value; renderCatalog(); };
$("favOnly").onchange = (e) => { filters.favOnly = e.target.checked; renderCatalog(); };
$("clearFilters").onclick = () => {
  Object.assign(filters, { q:"", city:"all", category:"all", maxPrice:600, minRating:0, sort:"recommended", favOnly:false });
  $("searchInput").value = ""; $("priceRange").value = 600; $("ratingSelect").value = "0"; $("favOnly").checked = false;
  renderChipsAndSelects(); renderCatalog();
};
$("refreshBtn").onclick = () => { renderBookings(); renderWaitlist(); renderStats(); };
$("resetBtn").onclick = () => {
  db = seedDb(); saveDb();
  user = null; localStorage.removeItem(SESSION_KEY);
  bookingTab = "upcoming";
  renderAll();
  toast(t("resetDone"), "↻");
};

(function init() {
  renderAll();
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => { if (entry.isIntersecting) entry.target.classList.add("in"); });
  }, { threshold:0.08 });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
  setTimeout(() => document.querySelectorAll(".reveal").forEach((el) => el.classList.add("in")), 900);
})();
