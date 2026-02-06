/**
 * Central translations for Al Salam Kings Schools (ASKS).
 * Use with: const { language } = useLanguage(); const t = translations[language];
 */
export const translations = {
  en: {
    // ——— Sidebar ———
    nav_home: "Home",
    nav_admissions: "Admissions",
    nav_academics: "Academics",
    nav_gallery: "Gallery",
    nav_contact: "Contact",

    // ——— Top bar ———
    login: "Login",
    lang_switch_ar: "العربية",
    lang_switch_en: "English",

    // ——— Hero ———
    hero_title: "Empowering Sudan's Future Leaders.",
    hero_subhead:
      "A comprehensive journey from Kindergarten to Secondary Excellence.",
    hero_cta_apply: "Apply for 2026",
    hero_cta_tour: "Virtual Tour",

    // ——— About ———
    about_heading: "About ASKS",
    about_body:
      "Al Salam Kings Schools offers a distinctive education that combines British and Sudanese curricula within an Islamic ethos, preparing students for local and global success.",

    // ——— Admissions ———
    admissions_heading: "Admissions",
    admissions_subhead: "Join our community. Applications for 2026 are open.",

    // ——— Programs / Academic Pathway ———
    programs_heading: "Academic Pathway",
    programs_subhead:
      "From foundation to excellence — one journey, three stages.",
    program_kinder_title: "Kindergarten (Foundation)",
    program_kinder_desc:
      "Nurturing curiosity and confidence in our youngest learners.",
    program_primary_title: "Primary (Discovery)",
    program_primary_desc:
      "Building strong foundations in literacy, numeracy, and character.",
    program_secondary_title: "Secondary (Excellence)",
    program_secondary_desc:
      "Rigorous academics and leadership readiness for the next chapter.",
    learn_more: "Learn More",

    // ——— Why Choose Us ———
    why_heading: "Why ASKS?",
    why_subhead: "Where tradition meets excellence.",
    why_curriculum_title: "British & Sudanese Curriculum",
    why_curriculum_desc:
      "A blend of internationally recognised standards and local relevance for a globally minded education.",
    why_ethos_title: "Islamic Ethos",
    why_ethos_desc:
      "Values-led learning in an environment that honours faith, respect, and community.",
    why_labs_title: "State-of-the-art Labs",
    why_labs_desc:
      "Science and technology facilities that inspire hands-on discovery and innovation.",

    // ——— Footer ———
    footer_school_name: "Al Salam Kings Schools",
    footer_location: "Khartoum, Sudan",
    footer_address_placeholder: "Khartoum, Sudan — (Address line placeholder)",
    footer_contact: "Contact",
    footer_follow: "Follow Us",
    footer_copyright: "All rights reserved.",
    gallery_coming_soon: "Coming soon",
  },
  ar: {
    // ——— Sidebar ———
    nav_home: "الرئيسية",
    nav_admissions: "القبول والتسجيل",
    nav_academics: "المناهج الدراسية",
    nav_gallery: "المعرض",
    nav_contact: "اتصل بنا",

    // ——— Top bar ———
    login: "تسجيل الدخول",
    lang_switch_ar: "العربية",
    lang_switch_en: "English",

    // ——— Hero ———
    hero_title: "تمكين قادة المستقبل في السودان.",
    hero_subhead: "رحلة شاملة من رياض الأطفال إلى التميز الثانوي.",
    hero_cta_apply: "التقديم لعام 2026",
    hero_cta_tour: "جولة افتراضية",

    // ——— About ———
    about_heading: "عن أسكز",
    about_body:
      "توفر مدارس السلام كينجز تعليماً متميزاً يجمع بين المنهجين البريطاني والسوداني في بيئة إسلامية، لإعداد الطلاب للنجاح محلياً وعالمياً.",

    // ——— Admissions ———
    admissions_heading: "القبول والتسجيل",
    admissions_subhead: "انضم إلى مجتمعنا. التقديم لعام 2026 مفتوح.",

    // ——— Programs ———
    programs_heading: "المسار الأكاديمي",
    programs_subhead: "من الأساس إلى التميز — رحلة واحدة، ثلاث مراحل.",
    program_kinder_title: "رياض الأطفال (الأساس)",
    program_kinder_desc: "رعاية الفضول والثقة لدى أصغر متعلمينا.",
    program_primary_title: "المرحلة الابتدائية (الاكتشاف)",
    program_primary_desc:
      "بناء أساس قوي في القراءة والحساب والسلوك.",
    program_secondary_title: "المرحلة الثانوية (التميز)",
    program_secondary_desc:
      "مناهج أكاديمية صارمة واستعداد للقيادة للمرحلة القادمة.",
    learn_more: "اعرف المزيد",

    // ——— Why Choose Us ———
    why_heading: "لماذا أسكز؟",
    why_subhead: "حيث يلتقي الأصالة بالتميز.",
    why_curriculum_title: "المنهج البريطاني والسوداني",
    why_curriculum_desc:
      "مزيج من معايير عالمية معترف بها وملاءمة محلية لتعليم يفكر عالمياً.",
    why_ethos_title: "القيم الإسلامية",
    why_ethos_desc:
      "تعلم قائم على القيم في بيئة تحترم الإيمان والاحترام والمجتمع.",
    why_labs_title: "مختبرات حديثة",
    why_labs_desc:
      "مرافق علمية وتقنية تلهم الاكتشاف والابتكار العملي.",

    // ——— Footer ———
    footer_school_name: "مدارس السلام كينجز",
    footer_location: "الخرطوم، السودان",
    footer_address_placeholder: "الخرطوم، السودان — (عنوان تفصيلي لاحقاً)",
    footer_contact: "اتصل بنا",
    footer_follow: "تابعنا",
    footer_copyright: "جميع الحقوق محفوظة.",
    gallery_coming_soon: "قريباً",
  },
} as const;

export type TranslationKey = keyof (typeof translations)["en"];
