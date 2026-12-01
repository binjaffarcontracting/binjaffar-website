const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'×':'☰';});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.textContent='☰';}));}
document.getElementById('year').textContent=new Date().getFullYear();
const translations={
pageTitle:'بن جعفر للمقاولات | نبني إرثاً',navHome:'الرئيسية',navAbout:'من نحن',navServices:'خدماتنا',navApproach:'منهجيتنا',navContact:'تواصل معنا <span>↗</span>',
heroEyebrow:'مقاولات · إنشاءات · صيانة',heroTitle:'نبني بهدف واضح.<br><em>وننجز ليدوم.</em>',heroText:'من أعمال الإنشاء والتشطيبات إلى كاميرات المراقبة وأنظمة الأمن وصيانة المرافق، تجمع بن جعفر للمقاولات خدمات أساسية تحت اسم واحد موثوق.',heroExplore:'استكشف خدماتنا <span>→</span>',heroDiscuss:'ناقش مشروعك <span>↗</span>',heroCaption:'جودة في التنفيذ. حلول عملية. قيمة تدوم.',heroCountry:'المملكة العربية السعودية',heroTrust:'٠١ — أساسنا الثقة',
aboutKicker:'٠١ / من نحن',aboutTitle:'شريك واحد<br><em>لاحتياجات مشاريع متعددة.</em>',aboutLead:'بن جعفر للمقاولات منشأة مقاولات مستقلة قيد التطوير لتقديم خدمات الإنشاءات وتحسين المباني والتركيبات الفنية والصيانة.',aboutText:'تجمع مجموعة خدماتنا بين الأعمال المدنية والتشطيبات وأنظمة كاميرات المراقبة والأمن والشبكات والاتصالات. نركز على وضوح نطاق العمل، وحسن التنسيق، والتنفيذ بجودة عالية.',aboutServicesLink:'اكتشف خدماتنا وإمكاناتنا <span>↗</span>',profileDownload:'تحميل الملف التعريفي للشركة <span>↓</span>',
servicesKicker:'٠٢ / ماذا نقدم',servicesTitle:'خدمات مصممة<br><em>وفق متطلباتكم.</em>',servicesIntro:'خدمات مقاولات وتقنية عملية للمنازل والمنشآت التجارية والمرافق.',
svc1Title:'الإنشاءات والأعمال المدنية',svc1Desc:'أعمال البناء والإنشاء وفق نطاق المشروع المعتمد.',svc1a:'أعمال البناء والإنشاء العامة',svc1b:'الخرسانة والبلوك وأعمال المباني',svc1c:'اللياسة وتجهيز الأسطح',svc1d:'تركيب بلاط الأرضيات والجدران',svc1e:'تنسيق الموقع ودعم المشاريع',
svc2Title:'الدهانات والتشطيبات والتجهيز',svc2Desc:'تشطيبات داخلية وخارجية للمساحات الجديدة والتطوير والتجديد.',svc2a:'الدهانات الداخلية والخارجية',svc2b:'الطلاءات الزخرفية والواقية',svc2c:'أعمال الإيبوكسي وطلاء الأرضيات',svc2d:'الأسقف الجبسية والجدران والقواطع',svc2e:'بلاطات الأسقف وألواح الأسمنت',svc2f:'تجهيز وتجديد المساحات التجارية',
svc3Title:'الأعمال المعدنية والنجارة والتركيب',svc3Desc:'تصنيع وتركيب التجهيزات وفق متطلبات المشروع.',svc3a:'تصنيع الحديد والأعمال المعدنية',svc3b:'الدرابزين والبوابات والدعامات',svc3c:'الأبواب الخشبية وأعمال النجارة',svc3d:'تركيب الأثاث والتجهيزات الداخلية',svc3e:'تركيب الملحقات والتجهيزات والمعدات',
svc4Title:'كاميرات المراقبة والأنظمة الأمنية',svc4Desc:'تركيب وتهيئة وبرمجة وربط واختبار وتشغيل وصيانة أنظمة المراقبة والأمن الإلكتروني للمباني والمرافق.',svc4a:'أنظمة كاميرات المراقبة والتسجيل وأجهزة NVR',svc4b:'أنظمة إدارة الفيديو (VMS)',svc4c:'المشاهدة عن بُعد والنسخ الاحتياطي للتسجيلات',svc4d:'أنظمة التحكم بالدخول والأقفال الذكية',svc4e:'الحضور بالبصمة والتعرف على الوجه',svc4f:'بطاقات MIFARE وأنظمة التعريف',svc4g:'التعرف على لوحات المركبات ANPR / LPR',svc4h:'الحواجز الآلية وتكامل أنظمة المواقف',svc4i:'تركيب وتهيئة وبرمجة وتشغيل الأنظمة الأمنية',svc4j:'الصيانة الوقائية والتصحيحية والفحص ومعالجة الأعطال',
svc5Title:'الشبكات وأنظمة التيار الخفيف والاتصالات',svc5Desc:'تركيب وتهيئة وبرمجة واختبار وصيانة الشبكات والبنية التحتية للاتصالات.',svc5a:'تمديدات الشبكات ونقاط البيانات',svc5b:'رفوف الشبكات والمحولات والموجهات',svc5c:'شبكات Wi-Fi والاتصالات اللاسلكية',svc5d:'أنظمة الهاتف عبر الإنترنت وPBX وSIP',svc5e:'أنظمة الاتصال الداخلي المرئي',svc5f:'حلول المنازل الذكية والأتمتة',svc5g:'تكامل الأنظمة والاختبار والتشغيل',svc5h:'تركيب الشبكات وتهيئتها واختبارها وصيانتها',
svc6Title:'صيانة المباني وعقود الصيانة',svc6Desc:'صيانة دورية واستجابة للأعطال للمباني والتشطيبات والأنظمة التقنية.',svc6a:'إصلاحات المباني والصيانة العامة',svc6b:'صيانة الدهانات والتشطيبات',svc6c:'صيانة كاميرات المراقبة والأمن وأنظمة التيار الخفيف',svc6d:'دعم الشبكات والاتصالات',svc6e:'الفحص واستكشاف الأعطال',svc6f:'الصيانة الوقائية والتصحيحية',svc6g:'عقود الصيانة السنوية (AMC)',
supportKicker:'دعم متكامل للخدمات',supportTitle:'تركيب. صيانة. عناية مستمرة.',supportText:'تشمل خدماتنا التقنية، بحسب نطاق المشروع، معاينة الموقع وتركيب وتهيئة وبرمجة وربط واختبار وتشغيل أنظمة كاميرات المراقبة والأمن الإلكتروني والتحكم بالدخول والإنذار والاتصال الداخلي والتعرف على لوحات المركبات والحواجز، إضافة إلى البنية التحتية للشبكات. كما نقدم الفحص واستكشاف الأعطال والإصلاح والصيانة الوقائية والتصحيحية، ويمكن الاتفاق على عقود صيانة سنوية وفق الأصول وجدول الخدمة ومتطلبات الاستجابة.',disclaimer:'تخضع جميع الخدمات للأنشطة المسجلة في السجل التجاري والموافقات والتراخيص المطلوبة والكوادر المؤهلة ونطاق العمل المتفق عليه. ولا تُنفذ أعمال تركيب أو تشغيل أو صيانة كاميرات المراقبة الأمنية إلا بعد الحصول على موافقات وزارة الداخلية السعودية المطلوبة ووفق الأنظمة واللوائح المعمول بها في المملكة.',
promiseKicker:'وعدنا لكم',promiseTitle:'جودة العمل تظهر<br><em>في كل التفاصيل.</em>',promiseText:'نؤمن أن النتائج المتميزة تبدأ بالتخطيط المدروس والتواصل الواضح والاهتمام في كل مرحلة من مراحل العمل.',promiseButton:'ابدأ التواصل <span>→</span>',
approachKicker:'٠٣ / كيف نعمل',approachTitle:'منهجية واضحة.<br><em>خطوات موثوقة.</em>',approachIntro:'نسعى إلى جعل كل تعامل واضحاً وشفافاً ومتوافقاً مع نطاق العمل المتفق عليه.',step1Title:'نفهم',step1Text:'نناقش متطلباتكم وظروف الموقع والنتائج المتوقعة.',step2Title:'نخطط',step2Text:'نحدد نطاق العمل والموارد والجدول والتفاصيل التجارية.',step3Title:'ننّفذ',step3Text:'ننسق الأعمال مع الاهتمام بالسلامة وجودة التنفيذ والتواصل.',step4Title:'ندعم',step4Text:'يمكن الاتفاق على ترتيبات الصيانة والدعم المستمر.',
contactKicker:'٠٤ / تواصل معنا',contactTitle:'لنبنِ معاً<br><em>شيئاً يدوم.</em>',contactText:'أخبرنا عن احتياجكم في الإنشاءات أو التشطيبات أو الأنظمة الأمنية أو الصيانة. يسعدنا مناقشة الخطوات التالية معكم.',contactButton:'أرسل استفسارك <span>↗</span>',phoneLabel:'الهاتف',whatsappLabel:'واتساب',emailLabel:'البريد الإلكتروني',websiteLabel:'الموقع الإلكتروني',locationLabel:'الموقع',projectLabel:'استفسارات المشاريع',projectTypes:'إنشاءات · تشطيبات · أنظمة أمنية · صيانة',footerNote:'مقاولات · إنشاءات · صيانة',footerProfile:'ملف الشركة PDF',whatsappLabelButton:'واتساب'
};
function setLanguage(lang){
 const ar=lang==='ar';
 document.documentElement.lang=ar?'ar':'en';
 document.documentElement.dir=ar?'rtl':'ltr';
 document.body.classList.toggle('arabic',ar);
 document.querySelectorAll('[data-i18n]').forEach(el=>{
   const key=el.getAttribute('data-i18n');
   if(ar&&translations[key]!==undefined) el.innerHTML=translations[key];
   else if(!ar&&el.dataset.enHtml) el.innerHTML=el.dataset.enHtml;
 });
 // Serve the company profile in the same language selected for the website.
 document.querySelectorAll('[data-profile-link]').forEach(link=>{
   link.href=ar?'assets/documents/company-profile-ar.pdf':'assets/documents/company-profile-en.pdf';
   link.setAttribute('hreflang',ar?'ar':'en');
 });
 const b=document.getElementById('languageToggle');
 if(b){b.textContent=ar?'English':'العربية';b.setAttribute('aria-label',ar?'Switch to English':'Switch to Arabic');b.setAttribute('lang',ar?'ar':'en');}
 localStorage.setItem('bj-language',lang);
}
// Keep the original English markup as the source language for a clean switch back.
document.querySelectorAll('[data-i18n]').forEach(el=>el.dataset.enHtml=el.innerHTML);
const languageButton=document.getElementById('languageToggle');
if(languageButton) languageButton.addEventListener('click',()=>setLanguage(document.documentElement.lang==='ar'?'en':'ar'));
setLanguage(localStorage.getItem('bj-language')==='ar'?'ar':'en');
