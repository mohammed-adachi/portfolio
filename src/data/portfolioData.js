const personal = {
  nameAr: "عبد الله بوزيان",
  nameEn: "Abdellah Bouziane",
  firstNameAr: "عبد الله",
  titleAr: "تقني متخصص في التنمية المعلوماتية | مطور ويب",
  titleEn: "Technicien Spécialisé en Développement Informatique | Développeur Web",
  phone: "+212 623 179 393",
  phoneHref: "tel:+212623179393",
  whatsappHref: "https://wa.me/212623179393",
  email: "bouzianeabdullah23@gmail.com",
  emailHref: "mailto:bouzianeabdullah23@gmail.com",
  cityAr: "سيدي قاسم، المغرب",
  birthDateAr: "28 دجنبر 1997",
};

/*
 * لإضافة مشروع جديد، أضف عنصراً إلى المصفوفة أدناه:
 *
 * {
 *   title: "اسم المشروع",
 *   description: "وصف مختصر للمشروع.",
 *   features: ["ميزة أولى", "ميزة ثانية"], // نقاط تفصيلية (اختياري)
 *   technologies: ["PHP", "MySQL"],        // تقنيات المشروع
 *   iconKey: "cart",                       // cart | tasks | portfolio
 *   ghLink: "https://github.com/...",      // رابط الكود (اختياري)
 *   demoLink: "https://...",               // رابط المعاينة (اختياري)
 *   isBlog: false,
 * }
 *
 * اترك ghLink و demoLink فارغين لعدم عرض أزرار غير موجودة.
 */
const projects = [
  {
    title: "تطبيق تجارة إلكترونية",
    description:
      "تصميم وتطوير متجر إلكتروني متكامل يتيح إدارة كتالوج المنتجات مع إمكانية البحث والتصفية الديناميكية.",
    features: [
      "تطوير نظام سلة التسوق والمصادقة الخاصة بالعملاء وتتبع الطلبات باستخدام PHP وMySQL.",
      "إنشاء واجهة مستخدم تفاعلية ومتجاوبة باستخدام HTML5 وCSS3 وJavaScript.",
      "إدارة المنتجات وعرضها بطريقة منظمة وسهلة الاستخدام.",
    ],
    technologies: ["PHP", "JavaScript", "HTML5", "CSS3", "MySQL"],
    iconKey: "cart",
    ghLink: "",
    demoLink: "",
  },
  {
    title: "تطبيق ويب لإدارة المهام",
    description:
      "تطوير تطبيق ويب لإدارة المهام يتيح إنشاء المهام وإسنادها وتحديد أولوياتها وتتبع مراحل إنجازها.",
    features: [
      "تصميم واجهة مستخدم ديناميكية وتفاعلية باستخدام React.js.",
      "تطوير منطق الخادم وإنشاء REST API باستخدام PHP.",
      "تصميم وإدارة قاعدة بيانات علائقية باستخدام MySQL.",
    ],
    technologies: ["PHP", "React.js", "MySQL", "REST API"],
    iconKey: "tasks",
    ghLink: "",
    demoLink: "",
  },
  {
    title: "الموقع الشخصي لعرض الأعمال",
    description:
      "تصميم وإنشاء موقع شخصي متجاوب لعرض المسار الأكاديمي والمهارات التقنية والمشاريع المنجزة.",
    features: [
      "دمج تأثيرات حركية وتفاعلية باستخدام JavaScript.",
      "تطوير واجهة مستخدم متجاوبة ومتوافقة مع مختلف الأجهزة.",
      "إنشاء نموذج اتصال وظيفي للتواصل مع الزوار.",
    ],
    technologies: ["HTML5", "CSS3", "JavaScript"],
    iconKey: "portfolio",
    ghLink: "",
    demoLink: "",
  },
];

export { personal, projects };
