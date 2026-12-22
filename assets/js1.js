
var TRIPS = [
  {cc:"5:45",  mh:"7:50",  veh:"JG-0864",  drv:"Sajid Khan", drvUr:"ساجد خان", phone:"03322929981"},
  {cc:"6:45",  mh:"10:15", veh:"JG-2060",  drv:"Amir",       drvUr:"عامر",     phone:"0300-2504557"},
  {cc:"9:00",  mh:"14:00", veh:"AAFU-258", drv:"Sarwar",     drvUr:"سرور",     phone:"0312-8779548"},
  {cc:"10:00", mh:"15:30", veh:"JG-0864",  drv:"Sajid Khan", drvUr:"ساجد خان", phone:"03322929981"},
  {cc:"12:00", mh:"17:30", veh:"JG-2060",  drv:"Amir",       drvUr:"عامر",     phone:"0300-2504557"},
  {cc:"15:30", mh:"19:00", veh:"AAFU-258", drv:"Sarwar",     drvUr:"سرور",     phone:"0312-8779548"},
  {cc:"17:00", mh:"20:00", veh:"JG-0864",  drv:"Sajid Khan", drvUr:"ساجد خان", phone:"03322929981"},
  {cc:"19:00", mh:"21:00", veh:"JG-2060",  drv:"Amir",       drvUr:"عامر",     phone:"0300-2504557"},
  {cc:"21:00", mh:"23:00", veh:"AAFU-258", drv:"Sarwar",     drvUr:"سرور",     phone:"0312-8779548"}
];

var I18N = {
  en: {
    title:"Commander City Shuttle Service",
    subtitle:"Book your Coaster seat online in one minute — choose your seat here, send the booking on WhatsApp, and our admin confirms it for you.",
    cc:"Commander City", mh:"Malir Halt",
    bookBtn:"Book Your Seat", schedBtn:"View Schedule",
    n1:"Advance booking required", n2:"Booking WhatsApp:", n3:"Payment: Easypaisa & App Wallet",
    howTitle:"How to Use",
    howSub:"Follow these easy steps to book your seat. Final approval is always given by our admin on WhatsApp.",
    s1t:"Choose date, time & seat",
    s1p:"Pick your travel date, direction and departure, then tap your preferred seats on the 28-seat Coaster map.",
    s2t:"Send booking on WhatsApp",
    s2p:"One tap opens WhatsApp with your complete booking written for you — just press send. Add your Easypaisa payment screenshot in the same chat.",
    s3t:"Admin approves & confirms",
    s3p:"Our admin checks seat availability and your payment, then confirms your booking on WhatsApp. Your seat is confirmed only after this approval.",
    bookTitle:"Book your seat",
    bookSub:"Fill in the details below. Nothing is confirmed on this page — your booking request goes to our admin on WhatsApp for approval.",
    fDate:"Travel date", fDir:"Direction", from:"From", fTime:"Departure time",
    timeHint:"Times are from the current schedule. Vehicle and driver are shown with each departure.",
    fSeat:"Select your seat(s) — 28-seater Coaster",
    seatNote:"Tap the green seats you want. Red seats are booked and cannot be selected. If your own seat is booked, your name is written on that seat.",
    front:"FRONT", legAvail:"Available", legSel:"Selected", legBooked:"Booked",
    seatWord:"Seat", bookedWord:"booked",
    seatErr:"Please select at least one seat.",
    fName:"Passenger full name", namePh:"e.g. Muhammad Ahmed", nameErr:"Please enter the passenger name.",
    fPhone:"Mobile number (WhatsApp)", phoneErr:"Please enter a valid mobile number.",
    fTxn:"Easypaisa transaction ID", optional:"(optional)", txnPh:"If you have already paid",
    txnHint:"If you have not paid yet, leave this empty — the admin will share the fare and Easypaisa account on WhatsApp.",
    sumTitle:"Booking summary", sumDate:"Date", sumRoute:"Route", sumTime:"Departure",
    sumVeh:"Vehicle", sumDrv:"Driver", sumSeats:"Seat number(s)", sumPax:"Passengers", sumName:"Passenger",
    payTitle:"Payment — Easypaisa & App Wallet",
    payText:"The fare and Easypaisa account number are confirmed by our admin on WhatsApp. After paying, please send the payment screenshot in the same WhatsApp chat so the admin can verify it.",
    approveNote:"Your booking is confirmed only after admin approval on WhatsApp. Please wait for the admin's confirmation message before travelling.",
    submitBtn:"Submit Booking on WhatsApp",
    submitHint:"Opens WhatsApp with your booking ready to send to 03000-964828.",
    schedTitle:"Transport schedule",
    schedSub:"Current departures between Commander City and Malir Halt. Advance booking is required for every trip.",
    schedRef:"Reference schedule", saturday:"Saturday",
    contactTitle:"Need help with your booking?",
    contactText:"Message us on WhatsApp for fare details, Easypaisa account, seat availability, or any change to your booking. Our admin replies and approves every booking personally.",
    waBtn:"Chat on WhatsApp", callBtn:"Call us", waShort:"WhatsApp",
    coaster:"Coaster", notSelected:"Not selected",
    howBtn:"How to Use", navHome:"Home", navBook:"Book", navSched:"Schedule", navHow:"How to Use",
    g1t:"Choose date, direction & time",
    g1p:"Pick your travel date, then the direction — Commander City to Malir Halt or Malir Halt to Commander City — and your departure time.",
    g2t:"Select your seat",
    g2p:"Tap your preferred green seat(s) on the 28-seater Coaster map — your selected seat turns blue. Red seats are booked and cannot be selected, and no name is shown on them to others. Only you, logged in with your own ID, see your own name written on your own booked seat.",
    g3t:"Register & enter your details",
    g3p:"Register with your mobile number — that same number is your wallet. Keep money in the wallet and pay from it, or pay by Easypaisa slip.",
    g4t:"Submit booking on WhatsApp",
    g4p:"Tap the green button — WhatsApp opens with your complete booking already written. Just press send.",
    g5t:"Send Easypaisa payment screenshot",
    g5p:"The admin shares the fare and Easypaisa account on WhatsApp. After paying, send the payment screenshot in the same chat.",
    g6t:"Wait for admin approval",
    g6p:"The admin checks seat availability and your payment, then confirms on WhatsApp. Your booking is confirmed only after this approval.",
    howNote:"Advance booking required · Payment: Easypaisa & App Wallet · Booking WhatsApp: 03000-964828",
    howDone:"Got it",
    stepWord:"Step", ofWord:"of", nextBtn:"Next", backBtn:"Back",
    stepTrip:"Trip", stepSeat:"Seat", stepDetails:"Details",
    step1Sub:"Choose your travel date, direction and departure time.",
    chooseSeatTitle:"Choose your seat",
    detailsTitle:"Passenger details",
    todayTitle:"Today's departures", tripsToday:"trips today",
    todaySub:"Choose a direction to see only its 9 shuttle timings for today.",
    depTapHint:"Tap any departure time to start booking that shuttle.",
    menuTodaySub:"All 9 departures, both directions",
    history7:"Last 7 days",
    homeBookSub:"Choose date, seat & details",
    homeWalletSub:"Balance & add money",
    homeSchedSub:"Vehicles, drivers & times",
    homeHowSub:"Easy booking guide",
    viewFull:"View full schedule",
    tomorrowNote:"All of today's departures are done. Tap a time below to book it for tomorrow.",
    dateErr:"Please choose your travel date.",
    fSlip:"Upload Easypaisa transaction slip",
    slipHint:"Attach a photo or screenshot of your Easypaisa payment slip so the admin can verify your payment quickly.",
    slipGallery:"Choose picture", slipCamera:"Take photo",
    slipReplace:"Replace", slipRemove:"Remove",
    slipErrType:"Please choose an image file — a photo or screenshot of the slip.",
    slipErrSize:"This picture is too large. Please choose a picture under 10 MB.",
    slipNoteShare:"When you submit, a share sheet will open — choose WhatsApp and send it to 03000-964828. Your booking and the slip picture will go together.",
    slipNoteAttach:"Important: WhatsApp will open with your booking already written, but the slip picture will NOT be sent automatically. Please attach the slip picture yourself in the WhatsApp chat.",
    slipStatusShared:"Booking and slip picture shared. Please wait for the admin's approval on WhatsApp — your booking is confirmed only after approval.",
    slipStatusCancelled:"Sharing was cancelled, so your booking has not been sent yet. Tap Submit again when you are ready.",
    slipStatusFallback:"WhatsApp is opening with your booking written. The slip picture has NOT been sent automatically — please attach it yourself in the WhatsApp chat.",
    slipOpenWa:"Open WhatsApp",
    swipeHint:"Swipe left for next screen, right to go back",
    splashTag:"Safe, comfortable and on-time Coaster travel — book your seat in advance and travel with peace of mind.",
    splashSkip:"Skip", splashTap:"Tap anywhere to continue",
    welcomeTo:"Welcome to",
    introText:"Your daily Coaster shuttle between Commander City and Malir Halt.",
    introF1t:"28-seater Coaster",
    introF2t:"Departures all day",
    menuTitle:"Menu", menuWelcome:"Welcome / Intro",
    menuBookSub:"Date, seat & details in 3 steps",
    menuSchedSub:"All departures, vehicles & drivers",
    menuDrivers:"Drivers & Vehicles", menuContact:"WhatsApp / Contact",
    menuLang:"Language / زبان",
    drvSajid:"Sajid Khan", drvAmir:"Amir", drvSarwar:"Sarwar",
    navWallet:"Wallet", menuAccount:"My Account & Wallet",
    menuWalletSub:"Balance, add money & history",
    menuRegisterSub:"Mobile number = wallet number",
    registerTitle:"Register",
    registerSub:"Registration is with your mobile number only.",
    loginTitle:"Login",
    loginSub:"Login with your registered mobile number.",
    loginExplain:"Enter the mobile number you registered with. That same number is your wallet number.",
    loginBtn:"Login",
    loginNote:"Already have an ID? Login with your mobile number and go to the Home screen.",
    loginNotFound:"This mobile number is not registered yet. Please register first.",
    goHome:"Go to Home",
    authNote:"Your mobile number is your wallet number.",
    legYours:"Your seat",
    yourConfirmedSeat:"Your confirmed seat",
    seatConfirmed:"Seat confirmed",
    regExplain:"Your mobile number is your account and your wallet number. Register once, keep money in your wallet, and pay for seats from the wallet.",
    walletIsNumber:"This same mobile number will be your wallet number. Money you add stays in the wallet on this number.",
    regBtn:"Register & Create Wallet",
    regSuccess:"Registration complete! Your wallet is ready on this mobile number. Balance: Rs 0 — add money any time from the Wallet screen.",
    welcomeBack:"Welcome back! This mobile number is already registered — your wallet is on this number.",
    changeNumber:"Use a different mobile number",
    introRegisterTitle:"Register with your mobile number",
    introRegisterSub:"Your mobile number is your wallet — keep money in the app",
    introWalletTitle:"My Wallet",
    walletTitle:"My Wallet",
    walletSub:"Your mobile number is your wallet number.",
    walletBalance:"Wallet balance",
    yourWalletNumber:"Wallet number (your mobile)",
    walletGuestText:"You are not registered yet. Register with your mobile number first — that same number becomes your wallet.",
    addMoney:"Add Money",
    addMoneyInstr:"Pay by Easypaisa, enter amount + transaction ID and attach the slip. Balance adds automatically — admin verifies the slip on WhatsApp.",
    amountLabel:"Amount (Rs)", amountErr:"Please enter a valid amount.",
    amTxnErr:"Please enter the Easypaisa transaction ID.",
    addMoneyBtn:"Send Request on WhatsApp",
    historyTitle:"Transaction history",
    historyEmpty:"No transactions yet. Add money to your wallet and it will appear here.",
    topupWord:"Add money (Easypaisa)",
    walletBookingWord:"Seat booking — pay from wallet",
    statusPending:"Pending admin approval",
    statusApproved:"Approved",
    txnWord:"Txn ID",
    payMethod:"Payment method",
    payWallet:"Pay from Wallet",
    payEasypaisa:"Easypaisa slip",
    payEasypaisaSub:"Transaction ID + slip picture",
    balanceWord:"Balance",
    wpNoteRegistered:"Enter the fare amount — it will be deducted from your wallet automatically when you submit the booking.",
    wpNoteEmpty:"Your wallet balance is Rs 0. Add money first, or pay by Easypaisa slip instead.",
    wpNoteGuest:"Register with your mobile number first — that number becomes your wallet.",
    addMoneyFirst:"Add Money",
    registerFirst:"Register first",
    payErrWallet:"Please add money to your wallet first, or choose Easypaisa slip payment.",
    payErrGuest:"Please register with your mobile number first, or choose Easypaisa slip payment.",
    amStatusPending:"Money added automatically. Send this on WhatsApp — admin verifies your slip.",
    amStatusCancelled:"Sharing was cancelled, so the request was not sent on WhatsApp yet. The balance has been added in the app — please send the slip to the admin on WhatsApp for verification.",
    amStatusFallback:"Money added to your wallet automatically. WhatsApp is opening with your request written — the slip picture has NOT been sent automatically, please attach it yourself in the chat so the admin can verify it.",
    fareLabel:"Fare amount (Rs) — as told by admin",
    fareErr:"Please enter the fare amount.",
    fareInsufficient:"Wallet balance is less than the fare. Add money first, or pay by Easypaisa slip.",
    statusAdded:"Added",
    slipRequired:"Please attach the Easypaisa slip picture — it is required so the admin can verify your payment.",
    remainingWord:"Remaining balance after payment",
    notRegisteredYet:"Not registered yet",
    tapToRegister:"Tap to register — mobile number = wallet"
  },
  ur: {
    title:"کمانڈر سٹی شٹل سروس",
    subtitle:"ایک منٹ میں اپنی کوسٹر سیٹ آن لائن بک کریں — یہاں سیٹ منتخب کریں، بکنگ واٹس ایپ پر بھیجیں، اور ہمارا ایڈمن آپ کی بکنگ کی تصدیق کرے گا۔",
    cc:"کمانڈر سٹی", mh:"ملیر ہالٹ",
    bookBtn:"اپنی سیٹ بک کریں", schedBtn:"شیڈول دیکھیں",
    n1:"پیشگی بکنگ لازمی ہے", n2:"بکنگ واٹس ایپ:", n3:"ادائیگی: ایزی پیسہ اور ایپ والٹ",
    howTitle:"استعمال کا طریقہ",
    howSub:"سیٹ بک کرنے کے لیے یہ آسان مراحل مکمل کریں۔ حتمی منظوری ہمیشہ ایڈمن واٹس ایپ پر دے گا۔",
    s1t:"تاریخ، وقت اور سیٹ منتخب کریں",
    s1p:"سفر کی تاریخ، سمت اور روانگی کا وقت منتخب کریں، پھر 28 سیٹوں والے کوسٹر کے نقشے پر اپنی پسند کی سیٹیں منتخب کریں۔",
    s2t:"بکنگ واٹس ایپ پر بھیجیں",
    s2p:"ایک ٹیپ سے واٹس ایپ کھلے گا اور آپ کی مکمل بکنگ لکھی ہوئی ہوگی — بس بھیج دیں۔ ایزی پیسہ ادائیگی کا اسکرین شاٹ بھی اسی چیٹ میں بھیجیں۔",
    s3t:"ایڈمن منظوری اور تصدیق کرے گا",
    s3p:"ہمارا ایڈمن سیٹ کی دستیابی اور آپ کی ادائیگی چیک کر کے واٹس ایپ پر بکنگ کی تصدیق کرے گا۔ آپ کی سیٹ اسی منظوری کے بعد کنفرم ہوگی۔",
    bookTitle:"اپنی سیٹ بک کریں",
    bookSub:"نیچے تفصیلات بھریں۔ اس صفحے پر کچھ کنفرم نہیں ہوتا — آپ کی بکنگ درخواست منظوری کے لیے ایڈمن کو واٹس ایپ پر جاتی ہے۔",
    fDate:"سفر کی تاریخ", fDir:"سمت", from:"روانگی", fTime:"روانگی کا وقت",
    timeHint:"اوقات موجودہ شیڈول کے مطابق ہیں۔ ہر روانگی کے ساتھ گاڑی اور ڈرائیور درج ہے۔",
    fSeat:"اپنی سیٹ منتخب کریں — 28 سیٹوں والا کوسٹر",
    seatNote:"اپنی پسند کی سبز سیٹوں پر ٹیپ کریں۔ سرخ سیٹیں بک شدہ ہیں اور منتخب نہیں ہو سکتیں۔ اگر آپ کی اپنی سیٹ بک ہے تو اس سیٹ پر آپ کا نام صاف لکھا نظر آئے گا۔",
    front:"اگلا حصہ", legAvail:"دستیاب", legSel:"منتخب", legBooked:"بک شدہ",
    seatWord:"سیٹ", bookedWord:"بک شدہ",
    seatErr:"براہ کرم کم از کم ایک سیٹ منتخب کریں۔",
    fName:"مسافر کا پورا نام", namePh:"مثلاً محمد احمد", nameErr:"براہ کرم مسافر کا نام لکھیں۔",
    fPhone:"موبائل نمبر (واٹس ایپ)", phoneErr:"براہ کرم درست موبائل نمبر لکھیں۔",
    fTxn:"ایزی پیسہ ٹرانزیکشن آئی ڈی", optional:"(اختیاری)", txnPh:"اگر آپ ادائیگی کر چکے ہیں",
    txnHint:"اگر ابھی ادائیگی نہیں کی تو یہ خالی چھوڑ دیں — ایڈمن کرایہ اور ایزی پیسہ اکاؤنٹ واٹس ایپ پر بتائے گا۔",
    sumTitle:"بکنگ کا خلاصہ", sumDate:"تاریخ", sumRoute:"روٹ", sumTime:"روانگی",
    sumVeh:"گاڑی", sumDrv:"ڈرائیور", sumSeats:"سیٹ نمبر", sumPax:"مسافر", sumName:"مسافر کا نام",
    payTitle:"ادائیگی — ایزی پیسہ اور ایپ والٹ",
    payText:"کرایہ اور ایزی پیسہ اکاؤنٹ نمبر ہمارا ایڈمن واٹس ایپ پر تصدیق کرے گا۔ ادائیگی کے بعد براہ کرم اسی واٹس ایپ چیٹ میں ادائیگی کا اسکرین شاٹ بھیجیں تاکہ ایڈمن تصدیق کر سکے۔",
    approveNote:"آپ کی بکنگ صرف ایڈمن کی واٹس ایپ منظوری کے بعد کنفرم ہوگی۔ سفر سے پہلے ایڈمن کے تصدیقی پیغام کا انتظار کریں۔",
    submitBtn:"واٹس ایپ پر بکنگ بھیجیں",
    submitHint:"واٹس ایپ کھلے گا اور آپ کی بکنگ 03000-964828 پر بھیجنے کے لیے تیار ہوگی۔",
    schedTitle:"ٹرانسپورٹ شیڈول",
    schedSub:"کمانڈر سٹی اور ملیر ہالٹ کے درمیان موجودہ روانگیاں۔ ہر سفر کے لیے پیشگی بکنگ لازمی ہے۔",
    schedRef:"حوالہ شیڈول", saturday:"ہفتہ",
    contactTitle:"بکنگ میں مدد چاہیے؟",
    contactText:"کرایہ، ایزی پیسہ اکاؤنٹ، سیٹ کی دستیابی یا بکنگ میں کسی تبدیلی کے لیے واٹس ایپ پر پیغام بھیجیں۔ ہمارا ایڈمن خود جواب دیتا اور ہر بکنگ کی منظوری دیتا ہے۔",
    waBtn:"واٹس ایپ پر بات کریں", callBtn:"کال کریں", waShort:"واٹس ایپ",
    coaster:"کوسٹر", notSelected:"منتخب نہیں",
    howBtn:"استعمال کا طریقہ", navHome:"ہوم", navBook:"بکنگ", navSched:"شیڈول", navHow:"طریقہ",
    g1t:"تاریخ، سمت اور وقت منتخب کریں",
    g1p:"سفر کی تاریخ چنیں، پھر سمت منتخب کریں — کمانڈر سٹی سے ملیر ہالٹ یا ملیر ہالٹ سے کمانڈر سٹی — اور روانگی کا وقت چنیں۔",
    g2t:"اپنی سیٹ منتخب کریں",
    g2p:"28 سیٹوں والے کوسٹر کے نقشے پر اپنی پسند کی سبز سیٹ یا سیٹوں پر ٹیپ کریں — منتخب سیٹ نیلی ہو جائے گی۔ سرخ سیٹیں بک شدہ ہیں اور منتخب نہیں ہو سکتیں، اور ان پر کسی اور کو نام نظر نہیں آتا۔ صرف آپ کو، اپنی آئی ڈی سے لاگ اِن ہونے پر، اپنی بک شدہ سیٹ پر اپنا نام لکھا نظر آئے گا۔",
    g3t:"رجسٹر کریں اور تفصیلات لکھیں",
    g3p:"اپنے موبائل نمبر سے رجسٹر کریں — وہی نمبر آپ کا والٹ ہے۔ والٹ میں پیسے رکھ کر اسی سے ادائیگی کریں، یا ایزی پیسہ سلپ سے ادائیگی کریں۔",
    g4t:"واٹس ایپ پر بکنگ بھیجیں",
    g4p:"سبز بٹن دبائیں — واٹس ایپ کھلے گا اور آپ کی مکمل بکنگ لکھی ہوئی ہوگی۔ بس پیغام بھیج دیں۔",
    g5t:"ایزی پیسہ ادائیگی کا اسکرین شاٹ بھیجیں",
    g5p:"کرایہ اور ایزی پیسہ اکاؤنٹ ایڈمن واٹس ایپ پر بتائے گا۔ ادائیگی کے بعد اسکرین شاٹ اسی چیٹ میں بھیجیں۔",
    g6t:"ایڈمن کی منظوری کا انتظار کریں",
    g6p:"ایڈمن سیٹ کی دستیابی اور ادائیگی چیک کر کے واٹس ایپ پر تصدیق کرے گا۔ بکنگ صرف اسی منظوری کے بعد کنفرم ہوگی۔",
    howNote:"پیشگی بکنگ لازمی ہے · ادائیگی ایزی پیسہ اور ایپ والٹ سے · بکنگ واٹس ایپ: 03000-964828",
    howDone:"سمجھ گیا",
    stepWord:"مرحلہ", ofWord:"از", nextBtn:"اگلا", backBtn:"واپس",
    stepTrip:"سفر", stepSeat:"سیٹ", stepDetails:"تفصیلات",
    step1Sub:"سفر کی تاریخ، سمت اور روانگی کا وقت منتخب کریں۔",
    chooseSeatTitle:"اپنی سیٹ منتخب کریں",
    detailsTitle:"مسافر کی تفصیلات",
    todayTitle:"آج کی روانگیاں", tripsToday:"آج کے سفر",
    todaySub:"سمت منتخب کریں، صرف اسی سمت کی آج کی 9 روانگیاں نظر آئیں گی۔",
    depTapHint:"کسی بھی روانگی کے وقت پر ٹیپ کر کے اس شٹل کی بکنگ شروع کریں۔",
    menuTodaySub:"تمام 9 روانگیاں، دونوں سمتوں میں",
    history7:"آخری 7 دن",
    homeBookSub:"تاریخ، سیٹ اور تفصیلات منتخب کریں",
    homeWalletSub:"بیلنس اور پیسے شامل کریں",
    homeSchedSub:"گاڑیاں، ڈرائیورز اور اوقات",
    homeHowSub:"بکنگ کا آسان طریقہ",
    viewFull:"مکمل شیڈول دیکھیں",
    tomorrowNote:"آج کی تمام روانگیاں مکمل ہو چکی ہیں۔ کل کی بکنگ کے لیے نیچے کسی وقت پر ٹیپ کریں۔",
    dateErr:"براہ کرم سفر کی تاریخ منتخب کریں۔",
    fSlip:"ایزی پیسہ ٹرانزیکشن سلپ کی تصویر اپ لوڈ کریں",
    slipHint:"اپنی ایزی پیسہ ادائیگی کی سلپ کی تصویر یا اسکرین شاٹ منسلک کریں تاکہ ایڈمن آپ کی ادائیگی جلد تصدیق کر سکے۔",
    slipGallery:"تصویر منتخب کریں", slipCamera:"تصویر لیں",
    slipReplace:"تبدیل کریں", slipRemove:"ہٹائیں",
    slipErrType:"براہ کرم تصویر والی فائل منتخب کریں — سلپ کی تصویر یا اسکرین شاٹ۔",
    slipErrSize:"یہ تصویر بہت بڑی ہے۔ براہ کرم 10 MB سے چھوٹی تصویر منتخب کریں۔",
    slipNoteShare:"بکنگ بھیجتے وقت شیئر شیٹ کھلے گی — واٹس ایپ منتخب کر کے 03000-964828 پر بھیجیں۔ آپ کی بکنگ اور سلپ کی تصویر اکٹھی جائیں گی۔",
    slipNoteAttach:"اہم: واٹس ایپ آپ کی بکنگ لکھی ہوئی کھلے گا، لیکن سلپ کی تصویر خود بخود نہیں بھیجی جائے گی۔ براہ کرم سلپ کی تصویر واٹس ایپ چیٹ میں خود منسلک کر کے بھیجیں۔",
    slipStatusShared:"بکنگ اور سلپ کی تصویر شیئر کر دی گئی ہے۔ براہ کرم واٹس ایپ پر ایڈمن کی منظوری کا انتظار کریں — بکنگ صرف منظوری کے بعد کنفرم ہوگی۔",
    slipStatusCancelled:"شیئرنگ منسوخ ہو گئی، اس لیے آپ کی بکنگ ابھی نہیں بھیجی گئی۔ تیار ہوں تو دوبارہ بکنگ بھیجیں۔",
    slipStatusFallback:"واٹس ایپ آپ کی بکنگ لکھی ہوئی کھل رہا ہے۔ سلپ کی تصویر خود بخود نہیں بھیجی گئی — براہ کرم اسے واٹس ایپ چیٹ میں خود منسلک کریں۔",
    slipOpenWa:"واٹس ایپ کھولیں",
    swipeHint:"اگلی اسکرین کے لیے بائیں سوائپ کریں، واپسی کے لیے دائیں",
    splashTag:"محفوظ، آرام دہ اور وقت پر کوسٹر سفر — اپنی سیٹ پیشگی بک کریں اور اطمینان سے سفر کریں۔",
    splashSkip:"چھوڑیں", splashTap:"آگے بڑھنے کے لیے کہیں بھی ٹیپ کریں",
    welcomeTo:"خوش آمدید",
    introText:"کمانڈر سٹی اور ملیر ہالٹ کے درمیان آپ کی روزانہ کوسٹر شٹل۔",
    introF1t:"28 سیٹوں والا کوسٹر",
    introF2t:"دن بھر روانگیاں",
    menuTitle:"مینو", menuWelcome:"خوش آمدید / تعارف",
    menuBookSub:"تاریخ، سیٹ اور تفصیلات — 3 مراحل میں",
    menuSchedSub:"تمام روانگیاں، گاڑیاں اور ڈرائیورز",
    menuDrivers:"ڈرائیورز اور گاڑیاں", menuContact:"واٹس ایپ / رابطہ",
    menuLang:"Language / زبان",
    drvSajid:"ساجد خان", drvAmir:"عامر", drvSarwar:"سرور",
    navWallet:"والٹ", menuAccount:"میرا اکاؤنٹ اور والٹ",
    menuWalletSub:"بیلنس، پیسے شامل کریں اور ہسٹری",
    menuRegisterSub:"موبائل نمبر = والٹ نمبر",
    registerTitle:"رجسٹر کریں",
    registerSub:"رجسٹریشن صرف آپ کے موبائل نمبر سے ہوتی ہے۔",
    loginTitle:"لاگ اِن",
    loginSub:"اپنے رجسٹرڈ موبائل نمبر سے لاگ اِن کریں۔",
    loginExplain:"وہی موبائل نمبر لکھیں جس سے آپ نے رجسٹریشن کی تھی۔ یہی نمبر آپ کا والٹ نمبر ہے۔",
    loginBtn:"لاگ اِن کریں",
    loginNote:"اگر آپ کی آئی ڈی پہلے سے ہے تو موبائل نمبر سے لاگ اِن کر کے ہوم اسکرین پر جائیں۔",
    loginNotFound:"یہ موبائل نمبر ابھی رجسٹرڈ نہیں ہے۔ پہلے رجسٹر کریں۔",
    goHome:"ہوم اسکرین پر جائیں",
    authNote:"آپ کا موبائل نمبر ہی آپ کا والٹ نمبر ہے۔",
    legYours:"آپ کی سیٹ",
    yourConfirmedSeat:"آپ کی کنفرم سیٹ",
    seatConfirmed:"سیٹ کنفرم ہے",
    regExplain:"آپ کا موبائل نمبر ہی آپ کا اکاؤنٹ اور والٹ نمبر ہے۔ ایک بار رجسٹر کریں، والٹ میں پیسے رکھیں، اور سیٹ کی ادائیگی والٹ سے کریں۔",
    walletIsNumber:"یہی موبائل نمبر آپ کا والٹ نمبر ہوگا۔ جو پیسے آپ شامل کریں گے وہ اسی نمبر کے والٹ میں رہیں گے۔",
    regBtn:"رجسٹر کریں اور والٹ بنائیں",
    regSuccess:"رجسٹریشن مکمل! اس موبائل نمبر پر آپ کا والٹ تیار ہے۔ بیلنس: Rs 0 — والٹ اسکرین سے کسی بھی وقت پیسے شامل کریں۔",
    welcomeBack:"خوش آمدید! یہ موبائل نمبر پہلے سے رجسٹرڈ ہے — آپ کا والٹ اسی نمبر پر ہے۔",
    changeNumber:"دوسرا موبائل نمبر استعمال کریں",
    introRegisterTitle:"اپنے موبائل نمبر سے رجسٹر کریں",
    introRegisterSub:"آپ کا موبائل نمبر ہی آپ کا والٹ ہے — ایپ میں پیسے رکھیں",
    introWalletTitle:"میرا والٹ",
    walletTitle:"میرا والٹ",
    walletSub:"آپ کا موبائل نمبر ہی آپ کا والٹ نمبر ہے۔",
    walletBalance:"والٹ بیلنس",
    yourWalletNumber:"والٹ نمبر (آپ کا موبائل)",
    walletGuestText:"آپ ابھی رجسٹرڈ نہیں ہیں۔ پہلے اپنے موبائل نمبر سے رجسٹر کریں — وہی نمبر آپ کا والٹ بن جائے گا۔",
    addMoney:"پیسے شامل کریں",
    addMoneyInstr:"ایزی پیسہ سے ادائیگی کریں، رقم اور ٹرانزیکشن آئی ڈی لکھیں اور سلپ منسلک کریں۔ بیلنس خود بخود شامل ہو جائے گا — سلپ کی تصدیق ایڈمن واٹس ایپ پر کرے گا۔",
    amountLabel:"رقم (Rs)", amountErr:"براہ کرم درست رقم لکھیں۔",
    amTxnErr:"براہ کرم ایزی پیسہ ٹرانزیکشن آئی ڈی لکھیں۔",
    addMoneyBtn:"واٹس ایپ پر درخواست بھیجیں",
    historyTitle:"ٹرانزیکشن ہسٹری",
    historyEmpty:"ابھی کوئی ٹرانزیکشن نہیں۔ والٹ میں پیسے شامل کریں تو یہاں نظر آئے گی۔",
    topupWord:"پیسے شامل کیے (ایزی پیسہ)",
    walletBookingWord:"سیٹ بکنگ — والٹ سے ادائیگی",
    statusPending:"ایڈمن منظوری باقی ہے",
    statusApproved:"منظور شدہ",
    txnWord:"ٹرانزیکشن آئی ڈی",
    payMethod:"ادائیگی کا طریقہ",
    payWallet:"والٹ سے ادائیگی",
    payEasypaisa:"ایزی پیسہ سلپ",
    payEasypaisaSub:"ٹرانزیکشن آئی ڈی + سلپ کی تصویر",
    balanceWord:"بیلنس",
    wpNoteRegistered:"کرایہ کی رقم لکھیں — بکنگ بھیجتے ہی وہ آپ کے والٹ سے خود بخود کٹ جائے گی۔",
    wpNoteEmpty:"آپ کے والٹ کا بیلنس Rs 0 ہے۔ پہلے پیسے شامل کریں، یا ایزی پیسہ سلپ سے ادائیگی کریں۔",
    wpNoteGuest:"پہلے اپنے موبائل نمبر سے رجسٹر کریں — وہی نمبر آپ کا والٹ بنے گا۔",
    addMoneyFirst:"پیسے شامل کریں",
    registerFirst:"پہلے رجسٹر کریں",
    payErrWallet:"براہ کرم پہلے والٹ میں پیسے شامل کریں، یا ایزی پیسہ سلپ والی ادائیگی منتخب کریں۔",
    payErrGuest:"براہ کرم پہلے اپنے موبائل نمبر سے رجسٹر کریں، یا ایزی پیسہ سلپ والی ادائیگی منتخب کریں۔",
    amStatusPending:"پیسے خود بخود شامل ہو گئے ہیں۔ یہ واٹس ایپ پر بھیجیں — ایڈمن سلپ کی تصدیق کرے گا۔",
    amStatusCancelled:"شیئرنگ منسوخ ہو گئی، اس لیے درخواست واٹس ایپ پر ابھی نہیں بھیجی گئی۔ بیلنس ایپ میں شامل ہو گیا ہے — براہ کرم سلپ تصدیق کے لیے ایڈمن کو واٹس ایپ پر بھیجیں۔",
    amStatusFallback:"پیسے آپ کے والٹ میں خود بخود شامل ہو گئے ہیں۔ واٹس ایپ آپ کی درخواست لکھی ہوئی کھل رہا ہے — سلپ کی تصویر خود بخود نہیں بھیجی گئی، براہ کرم اسے چیٹ میں خود منسلک کریں تاکہ ایڈمن تصدیق کر سکے۔",
    fareLabel:"کرایہ کی رقم (Rs) — جو ایڈمن نے بتائی ہو",
    fareErr:"براہ کرم کرایہ کی رقم لکھیں۔",
    fareInsufficient:"والٹ بیلنس کرایہ سے کم ہے۔ پہلے پیسے شامل کریں، یا ایزی پیسہ سلپ سے ادائیگی کریں۔",
    statusAdded:"شامل ہو گیا",
    slipRequired:"براہ کرم ایزی پیسہ سلپ کی تصویر منسلک کریں — یہ لازمی ہے تاکہ ایڈمن آپ کی ادائیگی کی تصدیق کر سکے۔",
    remainingWord:"ادائیگی کے بعد باقی بیلنس",
    notRegisteredYet:"ابھی رجسٹرڈ نہیں",
    tapToRegister:"رجسٹر کرنے کے لیے ٹیپ کریں — موبائل نمبر = والٹ"
  }
};

var lang = "en";
var direction = "cc";
var selectedTrip = 0;
var selectedSeats = [];
var sessionAuthed = false;   /* true only after Register/Login in this session */
var authMode = "register";   /* "register" | "login" */
var todayDirection = "cc";   /* direction shown on Today's departures */

/* ============================================================
   BOOKED SEATS — admin: update this list to mark seats booked.
   Key format:  "YYYY-MM-DD|direction|departureTime"
     direction: "cc" = Commander City -> Malir Halt
                "mh" = Malir Halt -> Commander City
     departureTime: exactly as shown, e.g. "5:45", "14:00"
   Value: seat number -> passenger name, or {name, phone}.
   Booked seats are red and unclickable and show NO name to other
   customers. A customer sees a name only on their OWN booked seat
   (matched by mobile number, or by name for name-only entries).
   Example:
     "2026-12-21|cc|5:45": { 3: {name:"Muhammad Ahmed", phone:"03001234567"} },
     "2026-12-21|mh|7:50": { 12: "Fatima Noor" }
   ============================================================ */
var BOOKED_SEATS = {
};

var BOOKED_STORE_KEY = "cc_booked_seats_v1";

function bookedKey(){
  var trip = TRIPS[selectedTrip];
  var time = direction === "cc" ? trip.cc : trip.mh;
  var date = document.getElementById("dateInput").value || "";
  return date + "|" + direction + "|" + time;
}
function loadLocalBooked(){
  try {
    var raw = window.localStorage.getItem(BOOKED_STORE_KEY);
    var data = raw ? JSON.parse(raw) : {};
    return (data && typeof data === "object") ? data : {};
  } catch(e){ return {}; }
}
function saveLocalBooked(data){
  try { window.localStorage.setItem(BOOKED_STORE_KEY, JSON.stringify(data)); } catch(e){}
}
/* Booked seats for the currently chosen date + direction + time:
   admin list above merged with bookings made on this device. */
function currentBooked(){
  var key = bookedKey();
  var merged = {};
  var admin = BOOKED_SEATS[key] || {};
  var local = loadLocalBooked()[key] || {};
  var k;
  for(k in admin){ if(Object.prototype.hasOwnProperty.call(admin, k)) merged[k] = admin[k]; }
  for(k in local){ if(Object.prototype.hasOwnProperty.call(local, k)) merged[k] = local[k]; }
  return merged;
}
function markBookedLocally(seats, name, phone){
  var data = loadLocalBooked();
  var key = bookedKey();
  if(!data[key]) data[key] = {};
  seats.forEach(function(s){
    data[key][s] = {name:name, phone:String(phone || "").replace(/[^0-9]/g, "")};
  });
  saveLocalBooked(data);
}
function bookedInfo(v){
  if(v && typeof v === "object") return {name:v.name || "", phone:v.phone || ""};
  return {name:String(v || ""), phone:""};
}
function normName(v){
  return String(v || "").trim().toLowerCase().replace(/\s+/g, " ");
}
/* A booked seat is "mine" only when I am logged in and it was booked
   on my mobile number (or, for name-only admin entries, my name). */
function isOwnBooked(info){
  if(!sessionAuthed) return false;
  var acc = currentAccount();
  if(!acc) return false;
  if(info.phone){
    return String(info.phone).replace(/[^0-9]/g, "") ===
      String(acc.phone || "").replace(/[^0-9]/g, "");
  }
  return !!info.name && normName(info.name) === normName(acc.name);
}
function ownBookedSeats(){
  var booked = currentBooked();
  var mine = [];
  Object.keys(booked).forEach(function(k){
    var info = bookedInfo(booked[k]);
    if(isOwnBooked(info)) mine.push({seat:+k, name:info.name});
  });
  mine.sort(function(a,b){ return a.seat - b.seat; });
  return mine;
}
function t(key){ return I18N[lang][key] || I18N.en[key] || key; }
function $(id){ return document.getElementById(id); }

function fmtDate(iso){
  if(!iso) return "—";
  var p = iso.split("-");
  var d = new Date(+p[0], +p[1]-1, +p[2]);
  var daysEn = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
  var daysUr = ["اتوار","پیر","منگل","بدھ","جمعرات","جمعہ","ہفتہ"];
  var months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  var dayName = lang === "ur" ? daysUr[d.getDay()] : daysEn[d.getDay()];
  return dayName + ", " + (+p[2]) + " " + months[+p[1]-1] + " " + p[0];
}
function fmtDatePlain(iso){
  if(!iso) return "";
  var p = iso.split("-");
  var d = new Date(+p[0], +p[1]-1, +p[2]);
  var days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
  var months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  return days[d.getDay()] + ", " + (+p[2]) + " " + months[+p[1]-1] + " " + p[0] + " (" + p[2] + "-" + p[1] + "-" + p[0] + ")";
}

function renderTrips(){
  var list = $("tripList");
  list.innerHTML = "";
  TRIPS.forEach(function(trip, i){
    var time = direction === "cc" ? trip.cc : trip.mh;
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "trip" + (i === selectedTrip ? " on" : "");
    btn.setAttribute("aria-pressed", i === selectedTrip ? "true" : "false");
    btn.innerHTML = '<div class="time num">' + time + '</div>' +
      '<div class="meta"><span class="latin">' + t("coaster") + ' ' + trip.veh + '</span><br>' +
      (lang === "ur" ? trip.drvUr : trip.drv) + '</div>';
    btn.addEventListener("click", function(){ selectedTrip = i; renderTrips(); renderSeats(); renderSummary(); });
    list.appendChild(btn);
  });
}

function renderSeats(){
  var wrap = $("seatRows");
  var booked = currentBooked();
  /* A booked seat can never stay in the selection. */
  selectedSeats = selectedSeats.filter(function(s){ return !booked[s]; });
  wrap.innerHTML = "";
  for(var row = 0; row < 7; row++){
    var rowEl = document.createElement("div");
    rowEl.className = "seat-row";
    for(var col = 0; col < 4; col++){
      if(col === 2){
        var aisle = document.createElement("div");
        aisle.className = "aisle";
        aisle.textContent = "·";
        rowEl.appendChild(aisle);
      }
      (function(seatNo, colNo){
        var info = booked[seatNo] ? bookedInfo(booked[seatNo]) : null;
        var b = document.createElement("button");
        b.type = "button";
        if(info){
          /* Booked: red and unclickable, no name shown to others.
             Only the owner, logged in with their own ID, sees their
             own name written on their own seat. */
          var own = isOwnBooked(info);
          b.className = "seat num booked" + (own ? " own" +
            (colNo === 0 ? " own-first" : colNo === 3 ? " own-last" : "") : "");
          b.disabled = true;
          b.setAttribute("aria-disabled", "true");
          if(own){
            var nameEl = document.createElement("span");
            nameEl.className = "seat-own-name";
            nameEl.textContent = "✓ " + info.name;
            var noEl = document.createElement("span");
            noEl.className = "seat-no";
            noEl.textContent = seatNo;
            b.appendChild(nameEl);
            b.appendChild(noEl);
            b.setAttribute("aria-label", t("seatWord") + " " + seatNo + " — " +
              t("yourConfirmedSeat") + ", " + info.name);
          } else {
            b.textContent = seatNo;
            b.setAttribute("aria-label", t("seatWord") + " " + seatNo + " — " + t("bookedWord"));
          }
        } else {
          b.className = "seat num" + (selectedSeats.indexOf(seatNo) > -1 ? " sel" : "");
          b.textContent = seatNo;
          b.setAttribute("aria-label", t("seatWord") + " " + seatNo);
          b.setAttribute("aria-pressed", selectedSeats.indexOf(seatNo) > -1 ? "true" : "false");
          b.addEventListener("click", function(){
            var idx = selectedSeats.indexOf(seatNo);
            if(idx > -1) selectedSeats.splice(idx, 1); else selectedSeats.push(seatNo);
            selectedSeats.sort(function(a,b){ return a-b; });
            $("seatErr").classList.remove("show");
            renderSeats(); renderSummary();
          });
        }
        rowEl.appendChild(b);
      })(row * 4 + col + 1, col);
    }
    wrap.appendChild(rowEl);
  }
  updateOwnSeatBanner();
}

/* Your own booked seat(s) for this trip, written clearly — no need
   to tap anything to check. Shown on the seat map and in the
   booking summary on the details page. */
function ownSeatText(mine){
  var seats = mine.map(function(m){ return t("seatWord") + " " + m.seat; }).join(", ");
  return seats + " — " + mine[0].name;
}
function updateOwnSeatBanner(){
  var mine = ownBookedSeats();
  var banner = $("ownSeatBanner");
  if(banner){
    banner.hidden = !mine.length;
    banner.textContent = mine.length
      ? "✓ " + t("yourConfirmedSeat") + ": " + ownSeatText(mine) : "";
  }
  var box = $("confirmedBox");
  if(box){
    box.hidden = !mine.length;
    box.textContent = mine.length
      ? "✓ " + t("seatConfirmed") + " — " + ownSeatText(mine) : "";
  }
}

function renderSchedule(){
  var html = '<div class="sched-row head"><span>' + t("cc") + '</span><span>' + t("mh") +
    '</span><span>' + t("sumVeh") + '</span><span>' + t("sumDrv") + '</span></div>';
  TRIPS.forEach(function(trip){
    var drv = lang === "ur" ? trip.drvUr : trip.drv;
    html += '<div class="sched-row">' +
      '<span class="t num"><small>' + t("cc") + '</small>' + trip.cc + '</span>' +
      '<span class="t num"><small>' + t("mh") + '</small>' + trip.mh + '</span>' +
      '<span class="veh"><span class="latin">' + t("coaster") + ' (' + trip.veh + ')</span></span>' +
      '<span class="drv">' + drv + ' <a class="num" href="tel:+92' + trip.phone.replace(/[^0-9]/g,"").replace(/^0/,"") + '">' + trip.phone + '</a></span>' +
      '</div>';
  });
  $("schedList").innerHTML = html;
}

function renderSummary(){
  var trip = TRIPS[selectedTrip];
  var time = direction === "cc" ? trip.cc : trip.mh;
  var from = direction === "cc" ? t("cc") : t("mh");
  var to = direction === "cc" ? t("mh") : t("cc");
  $("sumDate").textContent = fmtDate($("dateInput").value);
  $("sumRoute").textContent = from + " → " + to;
  $("sumTime").textContent = time;
  $("sumVeh").textContent = t("coaster") + " " + trip.veh;
  $("sumDrv").textContent = (lang === "ur" ? trip.drvUr : trip.drv) + " · " + trip.phone;
  var seatsEl = $("sumSeats");
  if(selectedSeats.length){
    seatsEl.textContent = selectedSeats.join(", ");
    seatsEl.classList.remove("empty");
  } else {
    seatsEl.textContent = t("notSelected");
    seatsEl.classList.add("empty");
  }
  $("sumPax").textContent = selectedSeats.length ? String(selectedSeats.length) : "—";
  var name = $("nameInput").value.trim();
  var nameEl = $("sumName");
  nameEl.textContent = name || "—";
  nameEl.classList.toggle("empty", !name);
  var info = fmtDate($("dateInput").value) + " · " + from + " → " + to + " · " + time +
    " · " + t("coaster") + " " + trip.veh;
  $("tripInfo2").textContent = info;
  $("tripInfo3").textContent = info;
  var mine = ownBookedSeats();
  if(mine.length && !selectedSeats.length){
    seatsEl.textContent = mine.map(function(m){ return m.seat; }).join(", ");
    seatsEl.classList.remove("empty");
    $("sumPax").textContent = String(mine.length);
    nameEl.textContent = mine[0].name;
    nameEl.classList.remove("empty");
  }
  updateOwnSeatBanner();
}

function renderHome(){
  var now = new Date();
  var iso = now.getFullYear() + "-" + String(now.getMonth()+1).padStart(2,"0") + "-" +
    String(now.getDate()).padStart(2,"0");
  if($("homeDate")) $("homeDate").textContent = fmtDate(iso);
  if($("homeTodayDate")) $("homeTodayDate").textContent = fmtDate(iso);
  var nowMins = now.getHours() * 60 + now.getMinutes();
  var anyUpcoming = TRIPS.some(function(trip){
    return [trip.cc, trip.mh].some(function(time){
      var p = time.split(":");
      return (+p[0]) * 60 + (+p[1]) > nowMins;
    });
  });
  /* Only the tapped direction's 9 timings are shown. */
  var ccBtn = $("depDirCC"), mhBtn = $("depDirMH");
  if(ccBtn){
    ccBtn.classList.toggle("on", todayDirection === "cc");
    ccBtn.setAttribute("aria-pressed", todayDirection === "cc" ? "true" : "false");
  }
  if(mhBtn){
    mhBtn.classList.toggle("on", todayDirection === "mh");
    mhBtn.setAttribute("aria-pressed", todayDirection === "mh" ? "true" : "false");
  }
  (function fill(dirKey){
    var el = $("depTimes");
    if(!el) return;
    el.innerHTML = "";
    var nextMarked = false;
    TRIPS.forEach(function(trip, i){
      var time = dirKey === "cc" ? trip.cc : trip.mh;
      var p = time.split(":");
      var mins = (+p[0]) * 60 + (+p[1]);
      var past = mins <= nowMins;
      var b = document.createElement("button");
      b.type = "button";
      b.className = "dep-time" + (past ? " past" : "") +
        (!past && !nextMarked ? " next" : "");
      if(!past) nextMarked = true;
      b.innerHTML = '<span class="dt-time num">' + time + '</span>' +
        '<span class="dt-meta latin">' + trip.veh + '</span>';
      b.setAttribute("aria-label", time + " — " + t("coaster") + " " + trip.veh +
        ", " + (lang === "ur" ? trip.drvUr : trip.drv));
      b.addEventListener("click", function(){
        if(!anyUpcoming){
          var tm = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
          $("dateInput").value = tm.getFullYear() + "-" +
            String(tm.getMonth()+1).padStart(2,"0") + "-" +
            String(tm.getDate()).padStart(2,"0");
        }
        setDirection(dirKey);
        selectedTrip = i;
        renderTrips(); renderSeats(); renderSummary();
        showScreen("book1");
      });
      el.appendChild(b);
    });
  })(todayDirection);
  var note = $("depNote");
  if(note){
    note.hidden = anyUpcoming;
    note.textContent = t("tomorrowNote");
  }
}

function applyLang(newLang){
  lang = newLang;
  document.documentElement.lang = lang === "ur" ? "ur" : "en";
  document.documentElement.dir = lang === "ur" ? "rtl" : "ltr";
  document.body.classList.toggle("ur", lang === "ur");
  var langBtns = document.querySelectorAll("[data-lang-btn]");
  for(var lb = 0; lb < langBtns.length; lb++){
    langBtns[lb].classList.toggle("on", langBtns[lb].getAttribute("data-lang-btn") === lang);
  }
  var nodes = document.querySelectorAll("[data-i18n]");
  for(var i = 0; i < nodes.length; i++){
    nodes[i].textContent = t(nodes[i].getAttribute("data-i18n"));
  }
  var phs = document.querySelectorAll("[data-i18n-ph]");
  for(var j = 0; j < phs.length; j++){
    phs[j].setAttribute("placeholder", t(phs[j].getAttribute("data-i18n-ph")));
  }
  renderTrips(); renderSeats(); renderSchedule(); renderSummary(); renderHome(); updateSlipNote(); updateWSlipNote(); renderAccount(); renderAuthMode();
}

function setDirection(dir){
  direction = dir;
  $("dirCC").classList.toggle("on", dir === "cc");
  $("dirMH").classList.toggle("on", dir === "mh");
  renderTrips(); renderSeats(); renderSummary();
}

function validPhone(v){
  var digits = v.replace(/[^0-9]/g, "");
  return digits.length >= 10 && digits.length <= 13;
}

/* Easypaisa slip picture chosen by the customer (kept only in
   memory on this device until it is shared/sent by the customer). */
var slipFile = null;
var slipUrl = null;

function canShareSlip(){
  try {
    return !!(slipFile && navigator.canShare && navigator.share &&
      navigator.canShare({files:[slipFile]}));
  } catch(e){ return false; }
}
function fmtFileSize(bytes){
  if(bytes < 1024) return bytes + " B";
  if(bytes < 1024 * 1024) return Math.round(bytes / 1024) + " KB";
  return (bytes / (1024 * 1024)).toFixed(1) + " MB";
}
function updateSlipNote(){
  var note = $("slipNote");
  if(!slipFile){ note.hidden = true; note.textContent = ""; return; }
  note.hidden = false;
  note.textContent = canShareSlip() ? t("slipNoteShare") : t("slipNoteAttach");
}
function setSlip(file){
  var err = $("slipErr");
  err.classList.remove("show");
  if(!file) return;
  if(file.type && file.type.indexOf("image/") !== 0){
    err.textContent = t("slipErrType");
    err.classList.add("show");
    return;
  }
  if(file.size > 10 * 1024 * 1024){
    err.textContent = t("slipErrSize");
    err.classList.add("show");
    return;
  }
  slipFile = file;
  if(slipUrl) URL.revokeObjectURL(slipUrl);
  slipUrl = URL.createObjectURL(file);
  $("slipImg").src = slipUrl;
  $("slipImg").alt = t("fSlip");
  $("slipName").textContent = file.name || t("fSlip");
  $("slipSize").textContent = fmtFileSize(file.size);
  $("slipEmpty").hidden = true;
  $("slipPreview").hidden = false;
  $("slipBox").classList.add("has-slip");
  updateSlipNote();
}
function clearSlip(){
  slipFile = null;
  if(slipUrl){ URL.revokeObjectURL(slipUrl); slipUrl = null; }
  $("slipImg").removeAttribute("src");
  $("slipGallery").value = "";
  $("slipCamera").value = "";
  $("slipEmpty").hidden = false;
  $("slipPreview").hidden = true;
  $("slipBox").classList.remove("has-slip");
  $("slipErr").classList.remove("show");
  updateSlipNote();
}
function showSubmitStatus(msg, waUrl){
  var box = $("submitStatus");
  box.hidden = false;
  box.textContent = msg;
  if(waUrl){
    var a = document.createElement("a");
    a.href = waUrl;
    a.target = "_blank";
    a.rel = "noopener";
    a.textContent = t("slipOpenWa") + " · 03000-964828";
    box.appendChild(document.createElement("br"));
    box.appendChild(a);
  }
  box.scrollIntoView({behavior:"smooth", block:"center"});
}


/* ============================================================
   REGISTRATION + WALLET
   Registration is with the mobile number, and that same mobile
   number IS the wallet number. Accounts are kept on this device
   (prototype): { accounts: { phoneDigits: {name, phone, balance,
   txns:[...] } }, current: phoneDigits }
   Balance starts at Rs 0. Add Money credits the wallet
   automatically; the admin verifies the slip on WhatsApp.
   ============================================================ */
var ACCOUNT_STORE_KEY = "cc_account_wallet_v1";
/* Transaction history backup: only the last 7 days are kept.
   Anything older is removed automatically. */
var HISTORY_RETENTION_MS = 7 * 24 * 60 * 60 * 1000;
function txnTimestamp(tx){
  if(tx && tx.ts) return Number(tx.ts);
  if(tx && tx.date){
    var p = String(tx.date).split("-");
    if(p.length === 3){
      var d = new Date(+p[2], +p[1] - 1, +p[0], 23, 59, 59);
      if(!isNaN(d.getTime())) return d.getTime();
    }
  }
  return null;
}
function pruneAccountHistory(store){
  if(!store || !store.accounts) return false;
  var cutoff = Date.now() - HISTORY_RETENTION_MS;
  var changed = false;
  Object.keys(store.accounts).forEach(function(key){
    var acc = store.accounts[key];
    if(!acc || !acc.txns) return;
    var kept = acc.txns.filter(function(tx){
      var ts = txnTimestamp(tx);
      return ts === null || ts >= cutoff;
    });
    if(kept.length !== acc.txns.length){ acc.txns = kept; changed = true; }
  });
  return changed;
}
var payMethod = "easypaisa"; /* "wallet" | "easypaisa" */

function loadAccountStore(){
  try {
    var raw = window.localStorage.getItem(ACCOUNT_STORE_KEY);
    var data = raw ? JSON.parse(raw) : null;
    if(data && typeof data === "object" && data.accounts){
      if(pruneAccountHistory(data)) saveAccountStore(data);
      return data;
    }
  } catch(e){}
  return {accounts:{}, current:null};
}
function saveAccountStore(store){
  pruneAccountHistory(store);
  try { window.localStorage.setItem(ACCOUNT_STORE_KEY, JSON.stringify(store)); } catch(e){}
}
function phoneKey(v){ return String(v || "").replace(/[^0-9]/g, ""); }
function currentAccount(){
  var store = loadAccountStore();
  if(store.current && store.accounts[store.current]) return store.accounts[store.current];
  return null;
}
function fmtRs(n){
  return "Rs " + Number(n || 0).toLocaleString("en-US");
}
function todayDisplay(){
  var d = new Date();
  return String(d.getDate()).padStart(2,"0") + "-" +
    String(d.getMonth()+1).padStart(2,"0") + "-" + d.getFullYear();
}
function addHistoryEntry(entry){
  var store = loadAccountStore();
  if(!store.current || !store.accounts[store.current]) return;
  var acc = store.accounts[store.current];
  if(!acc.txns) acc.txns = [];
  if(!entry.ts) entry.ts = Date.now();
  acc.txns.unshift(entry);
  saveAccountStore(store);
}

function renderAccount(){
  var acc = currentAccount();
  /* Welcome screen: Register / Login only (categories come after
     login, on Home). Once logged in, it offers Go to Home. */
  var primary = $("introPrimaryBtn"), loginBtn = $("introLoginBtn");
  if(primary && loginBtn){
    if(sessionAuthed && acc){
      primary.setAttribute("data-go", "home");
      $("introPrimaryText").textContent = t("goHome");
      loginBtn.hidden = true;
    } else {
      primary.setAttribute("data-go", "register");
      $("introPrimaryText").textContent = t("registerTitle");
      loginBtn.hidden = false;
      loginBtn.setAttribute("data-go", "register");
      $("introLoginText").textContent = t("loginTitle");
    }
  }
  if($("regBackBtn")) $("regBackBtn").setAttribute("data-go", sessionAuthed ? "home" : "intro");
  updateChrome();
  /* Side menu profile */
  if($("drawerProfile")){
    $("drawerProfile").setAttribute("data-go", acc ? "wallet" : "register");
    $("dpAva").textContent = acc && acc.name ? acc.name.trim().charAt(0).toUpperCase() : "?";
    $("dpName").textContent = acc ? acc.name : t("notRegisteredYet");
    $("dpPhone").textContent = acc ? acc.phone : t("tapToRegister");
    $("dpBal").textContent = acc ? fmtRs(acc.balance) : "";
  }
  /* Wallet screen */
  if($("wbAmount")){
    $("wbAmount").textContent = fmtRs(acc ? acc.balance : 0);
    $("wbNumber").textContent = acc ? acc.phone : "—";
    $("wbName").textContent = acc ? acc.name : "";
    $("walletGuest").hidden = !!acc;
    $("addMoneyCard").style.display = acc ? "" : "none";
    renderHistory(acc);
  }
  /* Register screen state */
  if($("regName") && acc && sessionAuthed){
    if(!$("regName").value) $("regName").value = acc.name;
    if(!$("regPhone").value) $("regPhone").value = acc.phone;
    $("regActions").hidden = false;
    $("regChangeBtn").hidden = false;
  }
  /* Booking details auto-fill from registration */
  if(acc){
    if(!$("nameInput").value){ $("nameInput").value = acc.name; }
    if(!$("phoneInput").value){ $("phoneInput").value = acc.phone; }
  }
  updatePayUI();
  renderSummary();
}

function renderHistory(acc){
  var list = $("historyList");
  if(!list) return;
  list.innerHTML = "";
  var cutoff = Date.now() - HISTORY_RETENTION_MS;
  var txns = (acc && acc.txns ? acc.txns : []).filter(function(tx){
    var ts = txnTimestamp(tx);
    return ts === null || ts >= cutoff;
  });
  if(!txns.length){
    var empty = document.createElement("div");
    empty.className = "history-empty";
    empty.textContent = t("historyEmpty");
    list.appendChild(empty);
    return;
  }
  txns.forEach(function(tx){
    var row = document.createElement("div");
    row.className = "hist-row";
    var isTopup = tx.type === "topup";
    var meta = tx.date || "";
    if(tx.txnId) meta += (meta ? " · " : "") + t("txnWord") + ": " + tx.txnId;
    if(tx.note) meta += (meta ? " · " : "") + tx.note;
    row.innerHTML =
      '<span class="hist-ic' + (isTopup ? "" : " book") + '">' + (isTopup ? "+" : "&#10003;") + '</span>' +
      '<span class="hist-main"><strong></strong><span class="num"></span></span>' +
      '<span class="hist-amt"><strong class="num">' +
        (tx.amount != null ? (isTopup ? "+" : "-") + fmtRs(tx.amount) : "—") +
      '</strong><span class="hist-status' + (tx.status === "approved" ? " ok" : "") + '">' +
        (tx.status === "approved" ? (isTopup ? t("statusAdded") : t("statusApproved")) : t("statusPending")) +
      '</span></span>';
    row.querySelector(".hist-main strong").textContent =
      isTopup ? t("topupWord") : t("walletBookingWord");
    row.querySelector(".hist-main span").textContent = meta;
    list.appendChild(row);
  });
}


/* Welcome flow: Register (new customer) or Login (already has an ID).
   Categories / Home appear only after one of these succeeds. */
function renderAuthMode(){
  var login = authMode === "login";
  if($("authHeadTitle")) $("authHeadTitle").textContent = login ? t("loginTitle") : t("registerTitle");
  if($("authHeadSub")) $("authHeadSub").textContent = login ? t("loginSub") : t("registerSub");
  if($("authCardTitle")) $("authCardTitle").textContent = login ? t("loginTitle") : t("registerTitle");
  if($("authExplain")) $("authExplain").textContent = login ? t("loginExplain") : t("regExplain");
  if($("authNote")) $("authNote").textContent = login ? t("loginNote") : t("walletIsNumber");
  if($("regBtnText")) $("regBtnText").textContent = login ? t("loginBtn") : t("regBtn");
  if($("regNameField")) $("regNameField").hidden = login;
  if(login){
    if($("regActions")) $("regActions").hidden = true;
    if($("regChangeBtn")) $("regChangeBtn").hidden = true;
  } else if(sessionAuthed){
    if($("regActions")) $("regActions").hidden = false;
    if($("regChangeBtn")) $("regChangeBtn").hidden = false;
  }
}
function setAuthMode(mode){
  authMode = mode;
  $("regSuccess").hidden = true;
  $("loginErr").classList.remove("show");
  $("regNameErr").classList.remove("show");
  $("regPhoneErr").classList.remove("show");
  $("regName").classList.remove("err");
  $("regPhone").classList.remove("err");
  if(mode === "login"){
    var acc = currentAccount();
    if(acc && !$("regPhone").value) $("regPhone").value = acc.phone;
  }
  renderAuthMode();
  if(mode === "register") renderAccount();
}
function enterApp(){
  sessionAuthed = true;
  authMode = "register";
  var acc = currentAccount();
  if(acc){
    $("nameInput").value = acc.name;
    $("phoneInput").value = acc.phone;
  }
  renderAccount();
  renderAuthMode();
  renderSeats();
  renderSummary();
  showScreen("home");
}
function loginAccount(){
  var phone = $("regPhone").value.trim();
  $("loginErr").classList.remove("show");
  if(!validPhone(phone)){
    $("regPhoneErr").classList.add("show"); $("regPhone").classList.add("err");
    return;
  }
  var store = loadAccountStore();
  var key = phoneKey(phone);
  if(!store.accounts[key]){
    var err = $("loginErr");
    err.textContent = t("loginNotFound");
    err.classList.add("show");
    $("regPhone").classList.add("err");
    return;
  }
  store.current = key;
  saveAccountStore(store);
  enterApp();
}

function registerAccount(){
  if(authMode === "login"){ loginAccount(); return; }
  var name = $("regName").value.trim();
  var phone = $("regPhone").value.trim();
  var ok = true;
  if(!name){
    $("regNameErr").classList.add("show"); $("regName").classList.add("err"); ok = false;
  }
  if(!validPhone(phone)){
    $("regPhoneErr").classList.add("show"); $("regPhone").classList.add("err"); ok = false;
  }
  if(!ok) return;
  var store = loadAccountStore();
  var key = phoneKey(phone);
  var existing = store.accounts[key];
  if(existing){
    /* Already has an ID on this number — log in with the saved name. */
    name = existing.name;
    phone = existing.phone;
  } else {
    /* New wallet on this mobile number — balance starts at Rs 0. */
    store.accounts[key] = {name:name, phone:phone, balance:0, txns:[]};
  }
  store.current = key;
  saveAccountStore(store);
  enterApp();
}

function useDifferentNumber(){
  var store = loadAccountStore();
  store.current = null;
  saveAccountStore(store);
  sessionAuthed = false;
  $("regName").value = "";
  $("regPhone").value = "";
  $("regSuccess").hidden = true;
  $("regActions").hidden = true;
  $("regChangeBtn").hidden = true;
  setAuthMode("register");
  renderAccount();
  renderSeats();
  showScreen("intro");
}

/* Wallet slip picture (Add Money) — same honest handling as the
   booking slip: shared together where supported, otherwise the
   customer is told clearly to attach it in WhatsApp themselves. */
var wSlipFile = null;
var wSlipUrl = null;
function canShareWSlip(){
  try {
    return !!(wSlipFile && navigator.canShare && navigator.share &&
      navigator.canShare({files:[wSlipFile]}));
  } catch(e){ return false; }
}
function updateWSlipNote(){
  var note = $("wSlipNote");
  if(!wSlipFile){ note.hidden = true; note.textContent = ""; return; }
  note.hidden = false;
  note.textContent = canShareWSlip() ? t("slipNoteShare") : t("slipNoteAttach");
}
function setWSlip(file){
  var err = $("wSlipErr");
  err.classList.remove("show");
  if(!file) return;
  if(file.type && file.type.indexOf("image/") !== 0){
    err.textContent = t("slipErrType"); err.classList.add("show"); return;
  }
  if(file.size > 10 * 1024 * 1024){
    err.textContent = t("slipErrSize"); err.classList.add("show"); return;
  }
  wSlipFile = file;
  if(wSlipUrl) URL.revokeObjectURL(wSlipUrl);
  wSlipUrl = URL.createObjectURL(file);
  $("wSlipImg").src = wSlipUrl;
  $("wSlipImg").alt = t("fSlip");
  $("wSlipName").textContent = file.name || t("fSlip");
  $("wSlipSize").textContent = fmtFileSize(file.size);
  $("wSlipEmpty").hidden = true;
  $("wSlipPreview").hidden = false;
  $("wSlipBox").classList.add("has-slip");
  updateWSlipNote();
}
function clearWSlip(){
  wSlipFile = null;
  if(wSlipUrl){ URL.revokeObjectURL(wSlipUrl); wSlipUrl = null; }
  $("wSlipImg").removeAttribute("src");
  $("wSlipGallery").value = "";
  $("wSlipCamera").value = "";
  $("wSlipEmpty").hidden = false;
  $("wSlipPreview").hidden = true;
  $("wSlipBox").classList.remove("has-slip");
  $("wSlipErr").classList.remove("show");
  updateWSlipNote();
}
function showAmStatus(msg, waUrl){
  var box = $("amStatus");
  box.hidden = false;
  box.textContent = msg;
  if(waUrl){
    var a = document.createElement("a");
    a.href = waUrl; a.target = "_blank"; a.rel = "noopener";
    a.textContent = t("slipOpenWa") + " · 03000-964828";
    box.appendChild(document.createElement("br"));
    box.appendChild(a);
  }
}

function submitAddMoney(){
  var acc = currentAccount();
  if(!acc){ showScreen("register"); return; }
  var amount = parseInt(String($("amAmount").value).replace(/[^0-9]/g, ""), 10);
  var txn = $("amTxn").value.trim();
  var ok = true;
  if(!amount || amount <= 0){
    $("amAmountErr").classList.add("show"); $("amAmount").classList.add("err"); ok = false;
  }
  if(!txn){
    $("amTxnErr").classList.add("show"); $("amTxn").classList.add("err"); ok = false;
  }
  if(!wSlipFile){
    var se = $("wSlipErr");
    se.textContent = t("slipRequired");
    se.classList.add("show");
    ok = false;
  }
  if(!ok) return;

  /* Balance is credited automatically and immediately. The admin
     verifies the Easypaisa slip on WhatsApp. */
  var store = loadAccountStore();
  var accNow = store.accounts[store.current];
  accNow.balance = Number(accNow.balance || 0) + amount;
  if(!accNow.txns) accNow.txns = [];
  accNow.txns.unshift({
    type:"topup", amount:amount, status:"approved", ts:Date.now(),
    txnId:txn, date:todayDisplay()
  });
  saveAccountStore(store);
  renderAccount();

  var lines = [
    "Assalamualaikum, mujhe apne app wallet mein paisay add karne hain. Admin approval chahiye.",
    "",
    "*Commander City Shuttle Service — Add Money Request*",
    "Name: " + acc.name,
    "Wallet number (mobile): " + acc.phone,
    "Amount: " + fmtRs(amount),
    "New wallet balance: " + fmtRs(currentAccount() ? currentAccount().balance : amount),
    "Easypaisa Transaction ID: " + txn
  ];
  if(wSlipFile) lines.push("Easypaisa transaction slip ki picture attach kar raha/rahi hoon.");
  lines.push("");
  lines.push("Ye amount mere wallet mein automatically add ho gaya hai. Baraye meharbani slip verify kar dein. Shukriya.");
  var text = lines.join("\n");
  var url = "https://wa.me/923000964828?text=" + encodeURIComponent(text);

  if(wSlipFile && canShareWSlip()){
    navigator.share({
      title: "Commander City Shuttle Service — Add Money",
      text: text,
      files: [wSlipFile]
    }).then(function(){
      showAmStatus(t("amStatusPending"));
    }).catch(function(err){
      if(err && err.name === "AbortError"){
        showAmStatus(t("amStatusCancelled"));
        return;
      }
      showAmStatus(t("amStatusFallback"), url);
      window.open(url, "_blank", "noopener");
    });
    return;
  }
  if(wSlipFile){
    showAmStatus(t("amStatusFallback"), url);
  } else {
    showAmStatus(t("amStatusPending"));
  }
  window.open(url, "_blank", "noopener");
}

/* Booking payment method: Pay from Wallet or Easypaisa slip. */
function setPayMethod(method){
  payMethod = method;
  $("payErr").classList.remove("show");
  updatePayUI();
}
function updateRemainingBalance(){
  var el = $("wpRemaining");
  if(!el) return;
  var acc = currentAccount();
  var fare = parseInt(String($("wpFare").value).replace(/[^0-9]/g, ""), 10) || 0;
  if(payMethod === "wallet" && acc && fare > 0 && fare <= acc.balance){
    el.hidden = false;
    el.textContent = t("remainingWord") + ": " + fmtRs(acc.balance - fare);
  } else {
    el.hidden = true;
    el.textContent = "";
  }
}
function updatePayUI(){
  if(!$("payWalletBtn")) return;
  var acc = currentAccount();
  var wallet = payMethod === "wallet";
  $("payWalletBtn").classList.toggle("on", wallet);
  $("payWalletBtn").setAttribute("aria-pressed", wallet ? "true" : "false");
  $("payEasypaisaBtn").classList.toggle("on", !wallet);
  $("payEasypaisaBtn").setAttribute("aria-pressed", !wallet ? "true" : "false");
  $("payWalletSub").textContent = t("balanceWord") + ": " + fmtRs(acc ? acc.balance : 0);
  $("walletPayBox").hidden = !wallet;
  $("txnField").style.display = wallet ? "none" : "";
  $("slipField").style.display = wallet ? "none" : "";
  if(wallet){
    $("wpNum").textContent = acc ? acc.phone : "—";
    $("wpBal").textContent = fmtRs(acc ? acc.balance : 0);
    var note = $("wpNote"), action = $("wpActionBtn");
    $("wpFareWrap").style.display = (acc && acc.balance) ? "" : "none";
    updateRemainingBalance();
    if(!acc){
      note.textContent = t("wpNoteGuest");
      action.textContent = t("registerFirst");
      action.setAttribute("data-go", "register");
      action.style.display = "";
    } else if(!acc.balance){
      note.textContent = t("wpNoteEmpty");
      action.textContent = t("addMoneyFirst");
      action.setAttribute("data-go", "wallet");
      action.style.display = "";
    } else {
      note.textContent = t("wpNoteRegistered");
      action.style.display = "none";
    }
  }
}

function submitBooking(){
  var ok = true;
  var firstBad = null;
  if(!selectedSeats.length){
    $("seatErr").classList.add("show"); ok = false; firstBad = $("seatRows");
  }
  var name = $("nameInput").value.trim();
  if(!name){
    $("nameErr").classList.add("show"); $("nameInput").classList.add("err");
    ok = false; if(!firstBad) firstBad = $("nameInput");
  }
  var phone = $("phoneInput").value.trim();
  if(!validPhone(phone)){
    $("phoneErr").classList.add("show"); $("phoneInput").classList.add("err");
    ok = false; if(!firstBad) firstBad = $("phoneInput");
  }
  var acc = currentAccount();
  var walletFare = parseInt(String($("wpFare").value).replace(/[^0-9]/g, ""), 10) || 0;
  if(payMethod === "wallet" && (!acc || !acc.balance)){
    var pe = $("payErr");
    pe.textContent = acc ? t("payErrWallet") : t("payErrGuest");
    pe.classList.add("show");
    ok = false; if(!firstBad) firstBad = $("payWalletBtn");
  } else if(payMethod === "wallet" && acc){
    var fe = $("wpFareErr");
    if(!walletFare){
      fe.textContent = t("fareErr"); fe.classList.add("show");
      $("wpFare").classList.add("err");
      ok = false; if(!firstBad) firstBad = $("wpFare");
    } else if(walletFare > acc.balance){
      fe.textContent = t("fareInsufficient"); fe.classList.add("show");
      $("wpFare").classList.add("err");
      ok = false; if(!firstBad) firstBad = $("wpFare");
    }
  }
  if(!ok){
    showScreen(!selectedSeats.length ? "book2" : "book3");
    if(firstBad){
      setTimeout(function(){
        firstBad.scrollIntoView({behavior:"smooth", block:"center"});
        if(firstBad.focus) firstBad.focus({preventScroll:true});
      }, 60);
    }
    return;
  }

  var trip = TRIPS[selectedTrip];
  var time = direction === "cc" ? trip.cc : trip.mh;
  var from = direction === "cc" ? "Commander City" : "Malir Halt";
  var to = direction === "cc" ? "Malir Halt" : "Commander City";
  var txn = $("txnInput").value.trim();

  var lines = [
    "Assalamualaikum, mujhe seat book karni hai. Admin approval chahiye.",
    "",
    "*Commander City Shuttle Service — Booking Request*",
    "Date: " + fmtDatePlain($("dateInput").value),
    "Route: " + from + " to " + to,
    "Departure time: " + time,
    "Vehicle: Coaster " + trip.veh,
    "Driver: " + trip.drv + " (" + trip.phone + ")",
    "Seat number(s): " + selectedSeats.join(", "),
    "Passengers: " + selectedSeats.length,
    "Passenger name: " + name,
    "Mobile number: " + phone
  ];
  if(payMethod === "wallet" && acc){
    lines.push("Payment method: App Wallet");
    lines.push("Wallet number (mobile): " + acc.phone);
    lines.push("Fare deducted from wallet: " + fmtRs(walletFare));
    lines.push("Wallet balance after deduction: " + fmtRs(acc.balance - walletFare));
    lines.push("Fare mere wallet se automatically deduct ho gaya hai. Baraye meharbani booking approve kar dein.");
  } else if(txn) lines.push("Easypaisa Transaction ID: " + txn);
  if(payMethod !== "wallet" && slipFile){
    lines.push("Easypaisa transaction slip ki picture attach kar raha/rahi hoon.");
  } else if(payMethod === "wallet"){
    /* wallet payment lines already added above */
  } else if(txn){
    lines.push("Payment screenshot isi chat mein bhej raha/rahi hoon.");
  } else {
    lines.push("Easypaisa payment: abhi nahi ki. Baraye meharbani fare aur Easypaisa account number bata dein, payment karke screenshot isi chat mein bhej dunga/dungi.");
  }
  lines.push("");
  lines.push("Baraye meharbani seat availability check karke meri booking approve aur confirm kar dein. Shukriya.");

  var text = lines.join("\n");
  var url = "https://wa.me/923000964828?text=" + encodeURIComponent(text);
  var seatsCopy = selectedSeats.slice();
  function finishBooking(){
    /* Mark these seats booked on this device under the passenger's
       name, so they turn red and unselectable for this trip. */
    markBookedLocally(seatsCopy, name, phone);
    if(payMethod === "wallet"){
      /* Fare is deducted from the wallet automatically. */
      var wStore = loadAccountStore();
      var wAcc = wStore.accounts[wStore.current];
      if(wAcc){
        wAcc.balance = Math.max(0, Number(wAcc.balance || 0) - walletFare);
        if(!wAcc.txns) wAcc.txns = [];
        wAcc.txns.unshift({
          type:"booking", amount:walletFare, status:"approved", ts:Date.now(),
          date:todayDisplay(),
          note:"Seat " + seatsCopy.join(", ") + " · " + time
        });
        saveAccountStore(wStore);
      }
      renderAccount();
    }
    selectedSeats = [];
    renderSeats(); renderSummary();
  }

  if(payMethod !== "wallet" && slipFile && canShareSlip()){
    /* Share the slip picture together with the booking text; the
       customer picks WhatsApp and the admin number in the sheet. */
    navigator.share({
      title: "Commander City Shuttle Service — Booking",
      text: text,
      files: [slipFile]
    }).then(function(){
      finishBooking();
      showSubmitStatus(t("slipStatusShared"));
    }).catch(function(err){
      if(err && err.name === "AbortError"){
        showSubmitStatus(t("slipStatusCancelled"));
        return;
      }
      finishBooking();
      showSubmitStatus(t("slipStatusFallback"), url);
      window.open(url, "_blank", "noopener");
    });
    return;
  }

  finishBooking();
  if(payMethod !== "wallet" && slipFile){
    /* The picture cannot be attached automatically here — say so
       clearly instead of pretending it was sent. */
    showSubmitStatus(t("slipStatusFallback"), url);
  }
  window.open(url, "_blank", "noopener");
}

/* ===== Screen navigation: tapping anything changes the screen ===== */
var currentScreen = "intro";
var currentBookStep = "book1";
var screenBeforeHow = "intro";
var SCREEN_ORDER = {intro:0, register:1, home:2, today:3, book1:4, book2:5, book3:6, wallet:7, schedule:8, how:9};

function updateChrome(){
  document.body.classList.toggle("guest", !sessionAuthed);
  document.body.classList.toggle("on-welcome",
    currentScreen === "intro" || currentScreen === "register");
}
function showScreen(id, push){
  if(id === "book") id = currentBookStep;
  if(!(id in SCREEN_ORDER)) id = "intro";
  /* Categories/Home only after Register or Login. */
  if(!sessionAuthed && id !== "intro" && id !== "register") id = "intro";
  if(id === "how" && currentScreen !== "how") screenBeforeHow = currentScreen;
  var screens = document.querySelectorAll(".screen");
  var target = null;
  for(var i = 0; i < screens.length; i++){
    if(screens[i].getAttribute("data-screen") === id) target = screens[i];
  }
  if(id === currentScreen){
    updateChrome();
    if(target) target.scrollTop = 0;
    return;
  }
  $("screens").classList.toggle("back", SCREEN_ORDER[id] < SCREEN_ORDER[currentScreen]);
  for(var j = 0; j < screens.length; j++){
    screens[j].classList.toggle("active", screens[j] === target);
  }
  currentScreen = id;
  if(id.indexOf("book") === 0) currentBookStep = id;
  var group = id.indexOf("book") === 0 ? "book" : (id === "intro" || id === "today" ? "home" : (id === "register" ? "wallet" : id));
  var navItems = document.querySelectorAll(".nav-item[data-nav]");
  for(var n = 0; n < navItems.length; n++){
    var on = navItems[n].getAttribute("data-nav") === group;
    navItems[n].classList.toggle("on", on);
    if(on) navItems[n].setAttribute("aria-current", "page");
    else navItems[n].removeAttribute("aria-current");
  }
  var menuItems = document.querySelectorAll("[data-menu-nav]");
  var menuGroup = id.indexOf("book") === 0 ? "book" : id;
  for(var m = 0; m < menuItems.length; m++){
    menuItems[m].classList.toggle("on", menuItems[m].getAttribute("data-menu-nav") === menuGroup);
  }
  updateChrome();
  if(target) target.scrollTop = 0;
  if(push !== false){
    try { history.pushState({screen:id}, "", "#" + id); } catch(e){}
  }
}

function goNextStep(){
  if(currentScreen === "book1"){
    if(!$("dateInput").value){
      $("dateErr").classList.add("show");
      $("dateInput").classList.add("err");
      $("dateInput").focus();
      return;
    }
    showScreen("book2");
  } else if(currentScreen === "book2"){
    if(!selectedSeats.length){
      $("seatErr").classList.add("show");
      $("seatRows").scrollIntoView({behavior:"smooth", block:"center"});
      return;
    }
    showScreen("book3");
  }
}

/* ===== Swipe navigation: swipe left = next, swipe right = back =====
   Guest: Welcome <-> Register/Login. After login: Home -> Today ->
   Book step 1 -> step 2 -> step 3 -> Wallet -> Schedule -> How to Use.
   Swiping next from a booking step runs the same validation as the
   Next / Submit buttons, so an incomplete step never advances. */
function swipeOrder(){
  return sessionAuthed
    ? ["home", "today", "book1", "book2", "book3", "wallet", "schedule", "how"]
    : ["intro", "register"];
}

function validateDetailsForSwipe(){
  var ok = true;
  var firstBad = null;
  if(!selectedSeats.length){
    $("seatErr").classList.add("show"); ok = false;
  }
  if(!$("nameInput").value.trim()){
    $("nameErr").classList.add("show"); $("nameInput").classList.add("err");
    ok = false; firstBad = $("nameInput");
  }
  if(!validPhone($("phoneInput").value.trim())){
    $("phoneErr").classList.add("show"); $("phoneInput").classList.add("err");
    ok = false; if(!firstBad) firstBad = $("phoneInput");
  }
  if(!ok){
    if(!selectedSeats.length) showScreen("book2");
    else if(firstBad) firstBad.scrollIntoView({behavior:"smooth", block:"center"});
  }
  return ok;
}

function swipeNext(){
  var order = swipeOrder();
  var idx = order.indexOf(currentScreen);
  if(idx < 0 || idx >= order.length - 1) return;
  if(currentScreen === "book1" || currentScreen === "book2"){
    goNextStep(); /* same validation + error messages as the Next button */
    return;
  }
  if(currentScreen === "book3" && !validateDetailsForSwipe()) return;
  showScreen(order[idx + 1]);
}
function swipeBack(){
  var order = swipeOrder();
  var idx = order.indexOf(currentScreen);
  if(idx <= 0) return;
  showScreen(order[idx - 1]);
}

(function initSwipe(){
  var wrap = $("screens");
  var track = null;          /* {id, x, y, dx, dy, mode: undecided|h|v} */
  var suppressClickUntil = 0;

  function activeScreen(){
    return wrap.querySelector(".screen.active");
  }
  function resetDrag(animate){
    var scr = activeScreen();
    wrap.classList.remove("swiping");
    if(scr){
      scr.classList.remove("dragging");
      if(animate){
        scr.classList.add("snapback");
        scr.style.transform = "";
        scr.style.opacity = "";
        setTimeout(function(){ scr.classList.remove("snapback"); }, 260);
      } else {
        scr.style.transform = "";
        scr.style.opacity = "";
      }
    }
    track = null;
  }

  wrap.addEventListener("pointerdown", function(e){
    if(track){ resetDrag(false); return; }        /* second finger: cancel */
    if(e.pointerType === "mouse" && e.button !== 0) return;
    /* Never hijack form fields or the date picker. */
    if(e.target.closest && e.target.closest("input, textarea, select")) return;
    track = {id:e.pointerId, x:e.clientX, y:e.clientY, dx:0, dy:0, mode:"undecided"};
  });

  wrap.addEventListener("pointermove", function(e){
    if(!track || e.pointerId !== track.id) return;
    track.dx = e.clientX - track.x;
    track.dy = e.clientY - track.y;
    if(track.mode === "undecided"){
      if(Math.max(Math.abs(track.dx), Math.abs(track.dy)) < 12) return;
      /* Only a clearly horizontal gesture becomes a swipe;
         anything else is left to normal vertical scrolling. */
      track.mode = Math.abs(track.dx) > Math.abs(track.dy) * 1.4 ? "h" : "v";
      if(track.mode === "h") wrap.classList.add("swiping");
    }
    if(track.mode !== "h") return;
    var scr = activeScreen();
    if(scr){
      scr.classList.add("dragging");
      var shift = Math.max(-130, Math.min(130, track.dx * 0.45));
      scr.style.transform = "translateX(" + shift + "px)";
      scr.style.opacity = String(1 - Math.min(0.25, Math.abs(track.dx) / 700));
    }
  });

  function endSwipe(e){
    if(!track || e.pointerId !== track.id) return;
    var dx = track.dx, dy = track.dy, wasHorizontal = track.mode === "h";
    if(wasHorizontal && Math.abs(dx) >= 56 && Math.abs(dx) > Math.abs(dy) * 1.4){
      /* A real swipe must not also fire the tap/click underneath it
         (seat selection, buttons, links stay tap-only). */
      suppressClickUntil = Date.now() + 400;
      resetDrag(false);
      if(dx < 0) swipeNext(); else swipeBack();
    } else {
      resetDrag(wasHorizontal);
    }
  }
  wrap.addEventListener("pointerup", endSwipe);
  wrap.addEventListener("pointercancel", function(e){
    if(track && e.pointerId === track.id) resetDrag(track.mode === "h");
  });
  document.addEventListener("click", function(e){
    if(Date.now() < suppressClickUntil){
      e.preventDefault();
      e.stopPropagation();
    }
  }, true);
})();

/* ===== Splash screen: stays exactly 8 seconds, tap/Skip to continue ===== */
(function initSplash(){
  var splash = $("splash");
  if(!splash) return;
  var bar = $("splashBar");
  var DURATION = 8000;
  var start = Date.now();
  var done = false;
  var tick = setInterval(function(){
    var pct = Math.min(100, (Date.now() - start) / DURATION * 100);
    if(bar) bar.style.width = pct + "%";
    if(pct >= 100) clearInterval(tick);
  }, 40);
  function dismissSplash(){
    if(done) return;
    done = true;
    clearInterval(tick);
    clearTimeout(timer);
    if(bar) bar.style.width = "100%";
    splash.classList.add("splash-hide");
    setTimeout(function(){
      if(splash.parentNode) splash.parentNode.removeChild(splash);
    }, 600);
  }
  var timer = setTimeout(dismissSplash, DURATION);
  splash.addEventListener("click", dismissSplash);
  $("splashSkip").addEventListener("click", function(e){
    e.stopPropagation();
    dismissSplash();
  });
})();

(function init(){
  var today = new Date();
  var iso = today.getFullYear() + "-" +
    String(today.getMonth()+1).padStart(2,"0") + "-" +
    String(today.getDate()).padStart(2,"0");
  var dateInput = $("dateInput");
  dateInput.value = iso;
  dateInput.min = iso;
  dateInput.addEventListener("change", function(){
    $("dateErr").classList.remove("show");
    dateInput.classList.remove("err");
    renderSeats(); renderSummary();
  });

  $("dirCC").addEventListener("click", function(){ setDirection("cc"); });
  $("dirMH").addEventListener("click", function(){ setDirection("mh"); });
  var langBtns = document.querySelectorAll("[data-lang-btn]");
  for(var lb = 0; lb < langBtns.length; lb++){
    (function(btn){
      btn.addEventListener("click", function(){ applyLang(btn.getAttribute("data-lang-btn")); });
    })(langBtns[lb]);
  }
  $("nameInput").addEventListener("input", function(){
    $("nameErr").classList.remove("show"); this.classList.remove("err"); renderSummary();
  });
  $("phoneInput").addEventListener("input", function(){
    $("phoneErr").classList.remove("show"); this.classList.remove("err");
  });
  $("submitBtn").addEventListener("click", submitBooking);
  $("slipGalleryBtn").addEventListener("click", function(){ $("slipGallery").click(); });
  $("slipCameraBtn").addEventListener("click", function(){ $("slipCamera").click(); });
  $("slipReplaceBtn").addEventListener("click", function(){ $("slipGallery").click(); });
  $("slipRemoveBtn").addEventListener("click", clearSlip);
  $("slipGallery").addEventListener("change", function(){
    if(this.files && this.files[0]) setSlip(this.files[0]);
  });
  $("slipCamera").addEventListener("change", function(){
    if(this.files && this.files[0]) setSlip(this.files[0]);
  });

  /* Side menu drawer: hamburger opens, backdrop / close / selection closes. */
  var drawer = $("drawer"), backdrop = $("drawerBackdrop");
  function setDrawer(open){
    drawer.classList.toggle("open", open);
    backdrop.classList.toggle("open", open);
    drawer.setAttribute("aria-hidden", open ? "false" : "true");
    var openers = document.querySelectorAll("[data-menu-open]");
    for(var o = 0; o < openers.length; o++) openers[o].setAttribute("aria-expanded", open ? "true" : "false");
    if(open) $("drawerClose").focus();
  }
  var menuOpeners = document.querySelectorAll("[data-menu-open]");
  for(var mo = 0; mo < menuOpeners.length; mo++){
    menuOpeners[mo].addEventListener("click", function(){ setDrawer(true); });
  }
  $("drawerClose").addEventListener("click", function(){ setDrawer(false); });
  backdrop.addEventListener("click", function(){ setDrawer(false); });
  document.addEventListener("keydown", function(e){
    if(e.key === "Escape" && drawer.classList.contains("open")) setDrawer(false);
  });
  var drawerLinks = drawer.querySelectorAll("a[href]");
  for(var dl = 0; dl < drawerLinks.length; dl++){
    drawerLinks[dl].addEventListener("click", function(){ setDrawer(false); });
  }
  drawer.addEventListener("click", function(e){
    if(e.target.closest && e.target.closest("[data-go]")) setDrawer(false);
  });

  /* Every [data-go] control switches the whole screen. */
  var goEls = document.querySelectorAll("[data-go]");
  for(var g = 0; g < goEls.length; g++){
    (function(el){
      el.addEventListener("click", function(){ showScreen(el.getAttribute("data-go")); });
    })(goEls[g]);
  }
  var backHowEls = document.querySelectorAll("[data-go-back-how]");
  for(var bh = 0; bh < backHowEls.length; bh++){
    backHowEls[bh].addEventListener("click", function(){ showScreen(screenBeforeHow); });
  }
  $("howDone").addEventListener("click", function(){ showScreen(screenBeforeHow); });
  var nextEls = document.querySelectorAll("[data-next]");
  for(var nx = 0; nx < nextEls.length; nx++){
    nextEls[nx].addEventListener("click", goNextStep);
  }
  var submitEls = document.querySelectorAll(".js-submit");
  for(var sb = 0; sb < submitEls.length; sb++){
    submitEls[sb].addEventListener("click", submitBooking);
  }
  window.addEventListener("popstate", function(e){
    var id = (e.state && e.state.screen) || location.hash.replace("#", "") || "intro";
    showScreen(id, false);
  });
  var startHash = location.hash.replace("#", "");
  if(startHash && startHash !== "intro" && (startHash in SCREEN_ORDER)){
    showScreen(startHash, false);
  }
  try { history.replaceState({screen:currentScreen}, "", "#" + currentScreen); } catch(e){}

  /* Registration + wallet bindings */
  $("introPrimaryBtn").addEventListener("click", function(){
    if(!sessionAuthed) setAuthMode("register");
  });
  $("introLoginBtn").addEventListener("click", function(){
    if(!sessionAuthed) setAuthMode("login");
  });
  $("depDirCC").addEventListener("click", function(){
    todayDirection = "cc"; renderHome();
  });
  $("depDirMH").addEventListener("click", function(){
    todayDirection = "mh"; renderHome();
  });
  $("drawerRegisterBtn").addEventListener("click", function(){ setAuthMode("register"); });
  $("regBtn").addEventListener("click", registerAccount);
  $("regChangeBtn").addEventListener("click", useDifferentNumber);
  $("regName").addEventListener("input", function(){
    $("regNameErr").classList.remove("show"); this.classList.remove("err");
  });
  $("regPhone").addEventListener("input", function(){
    $("regPhoneErr").classList.remove("show"); this.classList.remove("err");
    $("loginErr").classList.remove("show");
  });
  $("addMoneyBtn").addEventListener("click", submitAddMoney);
  $("amAmount").addEventListener("input", function(){
    $("amAmountErr").classList.remove("show"); this.classList.remove("err");
    var chips = document.querySelectorAll(".am-chip");
    for(var c = 0; c < chips.length; c++){
      chips[c].classList.toggle("on", chips[c].getAttribute("data-amt") === this.value.replace(/[^0-9]/g, ""));
    }
  });
  $("amTxn").addEventListener("input", function(){
    $("amTxnErr").classList.remove("show"); this.classList.remove("err");
  });
  var amtChips = document.querySelectorAll(".am-chip");
  for(var ac = 0; ac < amtChips.length; ac++){
    (function(chip){
      chip.addEventListener("click", function(){
        $("amAmount").value = chip.getAttribute("data-amt");
        $("amAmount").dispatchEvent(new Event("input"));
      });
    })(amtChips[ac]);
  }
  $("wSlipGalleryBtn").addEventListener("click", function(){ $("wSlipGallery").click(); });
  $("wSlipCameraBtn").addEventListener("click", function(){ $("wSlipCamera").click(); });
  $("wSlipReplaceBtn").addEventListener("click", function(){ $("wSlipGallery").click(); });
  $("wSlipRemoveBtn").addEventListener("click", clearWSlip);
  $("wSlipGallery").addEventListener("change", function(){
    if(this.files && this.files[0]) setWSlip(this.files[0]);
  });
  $("wSlipCamera").addEventListener("change", function(){
    if(this.files && this.files[0]) setWSlip(this.files[0]);
  });
  $("payWalletBtn").addEventListener("click", function(){ setPayMethod("wallet"); });
  $("wpFare").addEventListener("input", function(){
    $("wpFareErr").classList.remove("show"); this.classList.remove("err");
    updateRemainingBalance();
  });
  $("payEasypaisaBtn").addEventListener("click", function(){ setPayMethod("easypaisa"); });

  renderTrips(); renderSeats(); renderSchedule(); renderSummary(); renderHome(); renderAccount(); renderAuthMode(); updateChrome();
})();

