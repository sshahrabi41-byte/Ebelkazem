const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
const langToggle = document.getElementById("langToggle");

menuToggle.addEventListener("click", () => {
  nav.classList.toggle("open");
  menuToggle.textContent = nav.classList.contains("open") ? "✕" : "☰";
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.textContent = "☰";
  });
});

const translations = {
  en: {
    home:"HOME", legacy:"LEGACY", models:"MODELS", specs:"SPECS", discover:"DISCOVER",
    heroEyebrow:"AMERICAN MUSCLE · EST. 1970", heroTitle:"BUILT TO<br><em>DOMINATE.</em>",
    heroCopy:"An icon of raw power. A legend that never needed permission to make an entrance.",
    explore:"EXPLORE THE CHALLENGER", theLegacy:"THE LEGACY", heroBottom:"01 / THE ICON",
    scroll:"SCROLL TO EXPLORE", vertical:"DODGE CHALLENGER — THE MUSCLE CAR",
    tagLegacy:"01 / THE LEGACY", moreThan:"MORE THAN A MACHINE",
    attitude:"MADE OF<br><span>ATTITUDE.</span>",
    lead:"Some cars are built to get you there. The Challenger was built to make the journey unforgettable.",
    legacyCopy:"With unmistakable proportions, a bold stance and a legacy rooted in American muscle, the Dodge Challenger became a symbol of performance and individuality.",
    details:"FEEL THE DETAILS", tagLineup:"02 / THE LINEUP", choose:"CHOOSE YOUR LEGEND",
    challengerTitle:"THE <span>CHALLENGER.</span>", lineupCopy:"Different characters. One unmistakable spirit.",
    rtDesc:"THE EVERYDAY ICON", scatDesc:"SUPERCAR ATTITUDE", hellcatDesc:"THE BEAST",
    disclaimer:"Image gallery is illustrative. Model availability and specifications vary by year and market.",
    tagSpecs:"03 / ENGINEERED TO EXCITE", powerName:"POWER HAS A NAME",
    performanceTitle:"THE ART OF<br><span>PERFORMANCE.</span>",
    performanceCopy:"From its unmistakable silhouette to its performance-focused engineering, the Challenger makes every detail count.",
    powertrain:"POWERTRAIN", engineOptions:"Multiple engine options by model year",
    drivetrain:"DRIVETRAIN", driveConfig:"Configuration varies by trim",
    bodyStyle:"BODY STYLE", coupeCopy:"Classic two-door muscle coupe",
    character:"CHARACTER", characterCopy:"Bold design. unmistakable sound.",
    specNote:"*Specifications depend on model, year and market. Check official documentation for exact figures.",
    statementTop:"NOT BUILT TO BLEND IN.", statementTitle:"BUILT TO<br><span>STAND OUT.</span>",
    backTop:"BACK TO TOP ↑", footerLine:"AN HOMAGE TO AN AMERICAN MUSCLE ICON.",
    copyright:"© 2026 CHALLENGER FAN WEBSITE · NOT AFFILIATED WITH STELLANTIS"
  },
  fa: {
    home:"خانه", legacy:"میراث", models:"مدل‌ها", specs:"مشخصات", discover:"مشاهده",
    heroEyebrow:"عضلانی آمریکایی · از ۱۹۷۰", heroTitle:"برای<br><em>حکمرانی.</em>",
    heroCopy:"نمادی از قدرت خالص؛ افسانه‌ای که برای دیده‌شدن نیازی به اجازه ندارد.",
    explore:"کشف دوج چلنجر", theLegacy:"میراث چلنجر", heroBottom:"۰۱ / نماد قدرت",
    scroll:"برای مشاهده اسکرول کنید", vertical:"دوج چلنجر — خودروی عضلانی",
    tagLegacy:"۰۱ / میراث", moreThan:"فراتر از یک ماشین",
    attitude:"ساخته‌شده از<br><span>جسارت.</span>",
    lead:"بعضی خودروها فقط برای رسیدن به مقصد ساخته شده‌اند؛ چلنجر برای فراموش‌نشدنی کردن مسیر ساخته شده است.",
    legacyCopy:"دوج چلنجر با طراحی منحصربه‌فرد، ظاهری قدرتمند و ریشه‌هایی در فرهنگ خودروهای عضلانی آمریکا، به نمادی از عملکرد و شخصیت تبدیل شد.",
    details:"جزئیات را ببینید", tagLineup:"۰۲ / خانواده چلنجر", choose:"افسانه خودت را انتخاب کن",
    challengerTitle:"دوج <span>چلنجر.</span>", lineupCopy:"شخصیت‌های متفاوت، با روحیه‌ای یکسان و فراموش‌نشدنی.",
    rtDesc:"نماد همیشگی خیابان", scatDesc:"روحیه سوپراسپرت", hellcatDesc:"هیولای جاده",
    disclaimer:"تصاویر صرفاً نمایشی هستند. مدل‌ها و مشخصات با توجه به سال تولید و بازار متفاوت‌اند.",
    tagSpecs:"۰۳ / مهندسی هیجان", powerName:"قدرت، یک نام دارد",
    performanceTitle:"هنرِ <br><span>عملکرد.</span>",
    performanceCopy:"از طراحی خاص بدنه تا مهندسی متمرکز بر عملکرد، در چلنجر هر جزئیاتی اهمیت دارد.",
    powertrain:"پیشرانه", engineOptions:"گزینه‌های مختلف موتور بسته به سال تولید",
    drivetrain:"سیستم انتقال نیرو", driveConfig:"بسته به تیپ خودرو متفاوت است",
    bodyStyle:"نوع بدنه", coupeCopy:"کوپه عضلانی دو در",
    character:"شخصیت", characterCopy:"طراحی جسورانه؛ صدایی فراموش‌نشدنی",
    specNote:"*مشخصات به مدل، سال تولید و بازار بستگی دارد. برای ارقام دقیق، اطلاعات رسمی را بررسی کنید.",
    statementTop:"برای همرنگ جماعت بودن ساخته نشده.",
    statementTitle:"ساخته شده برای<br><span>متفاوت بودن.</span>",
    backTop:"بازگشت به بالا ↑", footerLine:"ادای احترام به یکی از نمادهای خودروهای عضلانی آمریکا.",
    copyright:"© ۲۰۲۶ وب‌سایت هواداری چلنجر · مستقل از شرکت استلانتیس"
  }
};

let currentLanguage = "en";

function setLanguage(language) {
  currentLanguage = language;
  const isPersian = language === "fa";
  document.documentElement.lang = isPersian ? "fa" : "en";
  document.documentElement.dir = isPersian ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    if (translations[language][key]) element.textContent = translations[language][key];
  });

  document.querySelectorAll("[data-i18n-html]").forEach(element => {
    const key = element.dataset.i18nHtml;
    if (translations[language][key]) element.innerHTML = translations[language][key];
  });

  langToggle.textContent = isPersian ? "English" : "فارسی";
  langToggle.setAttribute("aria-label", isPersian ? "Switch to English" : "تغییر زبان به فارسی");
}

langToggle.addEventListener("click", () => {
  setLanguage(currentLanguage === "en" ? "fa" : "en");
});
