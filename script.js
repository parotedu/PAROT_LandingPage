// =========================================================
// PAROT Corporation - Core Interactive App & Services Hub
// =========================================================

const PAROT_SLOGAN = "Fly With Us";

// --- Complete PAROT Services & Brands Catalog (Scannable, Interactive Icon Pills, Benefit-First) ---
const PAROT_PROJECTS = [
    {
        id: "pnear",
        statuses: ["live", "new"],
        featuredOnHome: true,
        isMystery: false,
        url: "https://near.parotcorp.com",
        domain: "near.parotcorp.com",
        icon: "./Images/brands/pnear.svg",
        accent: "purple",
        platform: { en: "Instant Web Service", ar: "خدمة فورية" },
        name: { en: "P-Near", ar: "P-Near" },
        category: { en: "Private Location Sharing", ar: "مشاركة الموقع بأمان" },
        shortDesc: {
            en: "Share your live location securely via a temporary link—zero sign-up required.",
            ar: "شارك موقعك المباشر بأمان عبر رابط مؤقت—بدون تسجيل حساب."
        },
        fullDesc: {
            en: "Send a private temporary location link for deliveries, pickups, or meeting friends. Switch maps clearly, track live distance, and stop sharing anytime.",
            ar: "أرسل رابط موقعك المؤقت بضغطة واحدة للقاء الأصدقاء أو متابعة التوصيل، مع متابعة واضحة للمسافة وتحكم كامل بوقت الانتهاء."
        },
        tags: {
            en: [
                { icon: "shield", label: "Private & Safe" },
                { icon: "zap", label: "No Sign-Up" },
                { icon: "clock", label: "Auto-Expires" }
            ],
            ar: [
                { icon: "shield", label: "خصوصية وأمان" },
                { icon: "zap", label: "بدون تسجيل" },
                { icon: "clock", label: "ينتهي تلقائياً" }
            ]
        },
        features: {
            en: [
                "Private temporary links you control completely",
                "Works straight from any phone or laptop browser",
                "Switch smoothly between street and satellite maps",
                "One-tap timer control from 15 mins to 24 hours"
            ],
            ar: [
                "روابط مؤقتة محمية بخصوصية كاملة وبيدك وحدك",
                "تعمل فوراً من متصفح أي هاتف أو كمبيوتر دون تحميل",
                "تبديل سلس بين خرائط الشوارع والأقمار الصناعية",
                "تحكم فوري بمدة المشاركة من 15 دقيقة حتى 24 ساعة"
            ]
        }
    },
    {
        id: "nova",
        statuses: ["live"],
        featuredOnHome: true,
        isMystery: false,
        url: "https://nova.parotcorp.com",
        domain: "nova.parotcorp.com",
        icon: "./Images/brands/nova.svg",
        accent: "cyan",
        platform: { en: "File Transfer", ar: "نقل ملفات فوري" },
        name: { en: "Nova", ar: "Nova" },
        category: { en: "High-Speed Sharing", ar: "مشاركة سريعة للملفات" },
        shortDesc: {
            en: "Send photos, videos & large folders between devices at full speed without quality loss.",
            ar: "أرسل الصور والفيديوهات والملفات بين أجهزتك فوراً بأقصى سرعة وبجودتها الأصلية."
        },
        fullDesc: {
            en: "Skip slow uploads and size limits. Pair phone and laptop with a simple 6-digit code or QR scan and transfer entire folders directly at full clarity.",
            ar: "تخطَّ انتظار الرفع وقيود الحجم. اربط هاتفك بالكمبيوتر عبر كود من 6 أرقام أو QR وانقل مجلدات كاملة فوراً بنفس دقتها 100%."
        },
        tags: {
            en: [
                { icon: "zap", label: "Full Speed" },
                { icon: "check", label: "Original Quality" },
                { icon: "qrcode", label: "6-Digit / QR" }
            ],
            ar: [
                { icon: "zap", label: "سرعة فائقة" },
                { icon: "check", label: "الجودة الأصلية" },
                { icon: "qrcode", label: "كود 6 أرقام و QR" }
            ]
        },
        features: {
            en: [
                "Send large videos and crisp photos with zero compression",
                "Connect devices in seconds using 6 digits or QR scan",
                "Download multi-file batches cleanly in one click",
                "Drag-and-drop simplicity across desktop and mobile"
            ],
            ar: [
                "إرسال الفيديوهات والصور الضخمة بجودتها الأصلية دون تقليل",
                "ربط فوري بين الأجهزة بكود 6 أرقام أو مسح QR",
                "تنزيل الملفات المتعددة مجتمعة بضغطة واحدة منظمة",
                "سهولة السحب والإفلات المباشر على الكمبيوتر والموبايل"
            ]
        }
    },
    {
        id: "quran",
        statuses: ["live"],
        featuredOnHome: true,
        isMystery: false,
        url: "https://quran.parotcorp.com",
        domain: "quran.parotcorp.com",
        icon: "./Images/brands/quran.svg",
        accent: "emerald",
        platform: { en: "Web & Android App", ar: "ويب وتطبيق أندرويد" },
        name: { en: "Holy Quran Platform", ar: "منصة القرآن الكريم" },
        category: { en: "Quran & Media Studio", ar: "منصة القرآن واستوديو التلاوات" },
        shortDesc: {
            en: "Enjoy 49+ renowned reciters, Uthmani Mushaf, Qibla compass, and an easy Reels creator.",
            ar: "استمع لأكثر من 49 قارئاً، مع المصحف العثماني والقبلة وصانع مقاطع التلاوة."
        },
        fullDesc: {
            en: "A calm spiritual companion online and offline via our Android app (v2.0), uniting 49+ beloved reciters, memorization repeats, Azkar, and a Quran reel creator.",
            ar: "رفيقك القرآني الهادئ على الويب وتطبيق الأندرويد بدون إنترنت (v2.0)؛ يضم 49+ قارئاً، تكرار الحفظ، الأذكار، واستوديو ريلز احترافي."
        },
        tags: {
            en: [
                { icon: "sparkles", label: "49+ Reciters" },
                { icon: "smartphone", label: "Offline App" },
                { icon: "film", label: "Reels Studio" }
            ],
            ar: [
                { icon: "sparkles", label: "+49 قارئاً" },
                { icon: "smartphone", label: "يعمل أوفلاين" },
                { icon: "film", label: "استوديو ريلز" }
            ]
        },
        features: {
            en: [
                "Over 49 renowned reciters with gentle repeat controls",
                "Readable Uthmani Mushaf, Qibla compass & daily Azkar",
                "One-tap Quran Reels creator for peaceful social sharing",
                "Dedicated lightweight Android app (v2.0) works offline"
            ],
            ar: [
                "أكثر من 49 قارئاً مع مرونة تكرار الآيات والمراجعة",
                "مصحف عثماني مريح للعين وبوصلة قبلة وأذكار يومية",
                "استوديو بسيط لتصميم ونشر مقاطع تلاوة مرئية هادئة",
                "تطبيق أندرويد مستقل وخفيف (v2.0) يعمل بدون إنترنت"
            ]
        }
    },
    {
        id: "zodev",
        statuses: ["live", "new"],
        featuredOnHome: false,
        isMystery: false,
        url: "https://zodev.parotcorp.com",
        domain: "zodev.parotcorp.com",
        icon: "./Images/brands/zodev.svg",
        accent: "indigo",
        platform: { en: "Zoho Workspace", ar: "منصة أعمال لـ Zoho" },
        name: { en: "ZoDev", ar: "ZoDev" },
        category: { en: "21 Smart Business Tools", ar: "21 أداة ذكية للأعمال" },
        shortDesc: {
            en: "21 ready utilities that speed up Zoho workflows, prevent errors, and protect client data.",
            ar: "21 أداة ذكية تسرّع تجهيز أنظمة Zoho، تمنع الأخطاء، وتحمي بياناتك بالكامل."
        },
        fullDesc: {
            en: "Built for Zoho teams to turn hours of manual setup into fast clicks—while keeping sensitive company information private directly inside your own browser.",
            ar: "صُممت لفرق Zoho لاختصار ساعات العمل اليدوي إلى خطوات سريعة—مع حفظ خصوصية كافة بيانات شركتك داخل جهازك بنسبة 100%."
        },
        tags: {
            en: [
                { icon: "layers", label: "21 Tools" },
                { icon: "shield", label: "100% Private" },
                { icon: "clock", label: "Saves Hours" }
            ],
            ar: [
                { icon: "layers", label: "21 أداة" },
                { icon: "shield", label: "خصوصية 100%" },
                { icon: "clock", label: "يوفر ساعات" }
            ]
        },
        features: {
            en: [
                "21 specialized tools accelerating Zoho setup daily",
                "100% private in-browser use—nothing leaves your screen",
                "Smart error guards and ready invoice builders",
                "Built to turn multi-hour business tasks into minutes"
            ],
            ar: [
                "21 أداة متكاملة تسرّع تجهيز وتطوير أنظمة Zoho يومياً",
                "خصوصية تامة 100%—جميع بياناتك تبقى محلياً على جهازك",
                "نماذج ذكية للفواتير وحماية من أخطاء التشغيل الشائعة",
                "واجهة مريحة تختصر مهام الساعات الطويلة إلى بضع دقائق"
            ]
        }
    },
    {
        id: "short",
        statuses: ["live"],
        featuredOnHome: false,
        isMystery: false,
        url: "https://short.parotcorp.com",
        domain: "short.parotcorp.com",
        svgIcon: "short",
        accent: "blue",
        platform: { en: "Link Utility", ar: "أداة روابط ذكية" },
        name: { en: "P-Short", ar: "P-Short" },
        category: { en: "Fast & Private Links", ar: "اختصار سريع للروابط" },
        shortDesc: {
            en: "Create clean short links and print-ready QR codes in one click with zero tracking.",
            ar: "أنشئ روابط قصيرة أنيقة ورموز QR جاهزة بضغطة واحدة وبدون أي تتبع."
        },
        fullDesc: {
            en: "Turn cluttered URLs into neat shareable links paired with crisp downloadable QR codes—fast, ad-free, and completely respectful of visitor privacy.",
            ar: "حوّل الروابط الطويلة إلى روابط أنيقة جاهزة للمشاركة مع رموز QR واضحة وعالية الدقة—بسرعة فائقة ودون أي إعلانات أو تتبع."
        },
        tags: {
            en: [
                { icon: "zap", label: "One-Click" },
                { icon: "shield", label: "No Tracking" },
                { icon: "qrcode", label: "Instant QR" }
            ],
            ar: [
                { icon: "zap", label: "بضغطة واحدة" },
                { icon: "shield", label: "بدون تتبع" },
                { icon: "qrcode", label: "QR فوري" }
            ]
        },
        features: {
            en: [
                "Instant clean short links on short.parotcorp.com",
                "Respects every visitor with zero tracking or ads",
                "Downloadable crisp QR codes for campaigns & print",
                "Instant performance across desktop and mobile"
            ],
            ar: [
                "إنشاء فوري لروابط قصيرة موثوقة عبر short.parotcorp.com",
                "احترام كامل لخصوصية الزوار بدون تتبع أو إعلانات مزعجة",
                "رموز QR واضحة وجاهزة للتحميل في الحملات والمطبوعات",
                "استجابة خفيفة وسريعة على كافة الأجهزة والمتصفحات"
            ]
        }
    },
    {
        id: "nexus",
        statuses: ["live", "brand"],
        featuredOnHome: false,
        isMystery: false,
        url: "https://nexus.parotcorp.com",
        domain: "nexus.parotcorp.com",
        icon: "./Images/brands/nexus.webp",
        accent: "pink",
        platform: { en: "Official Brand", ar: "براند رسمي" },
        name: { en: "Nexus Academy", ar: "Nexus Academy" },
        category: { en: "Career-Ready Tech Academy", ar: "أكاديمية تأهيل لسوق العمل" },
        shortDesc: {
            en: "Official PAROT brand preparing confident engineers via practical projects and mentorship.",
            ar: "براند باروت التعليمي لتأهيل المهندسين عبر مشاريع عملية وإشراف مباشر للسوق."
        },
        fullDesc: {
            en: "Bridging study and industry with focused tracks, real project simulations, and direct mentorship from active tech leaders.",
            ar: "جسر عملي نحو سوق العمل عبر مسارات تطبيقية، محاكاة حقيقية لبيئة الإنتاج، وإشراف مباشر من قيادات تقنية."
        },
        tags: {
            en: [
                { icon: "star", label: "Official Brand" },
                { icon: "layers", label: "Real Projects" },
                { icon: "users", label: "Job Ready" }
            ],
            ar: [
                { icon: "star", label: "براند رسمي" },
                { icon: "layers", label: "مشاريع حقيقية" },
                { icon: "users", label: "تأهيل مهني" }
            ]
        },
        features: {
            en: [
                "Focused learning paths built around real market needs",
                "Guided real-world portfolio projects from day one",
                "Direct mentoring by practicing industry leads",
                "Career-ready confidence bridging graduates to top teams"
            ],
            ar: [
                "مسارات تدريبية عملية مصممة وفق احتياجات سوق العمل",
                "بناء مشاريع حقيقية قوية تعكس خبرة الإنتاج الفعلي",
                "توجيه وإشراف مباشر من قيادات تقنية ممارسة",
                "تأهيل مهني متكامل يمنحك الجاهزية الكاملة للعمل"
            ]
        }
    },
    // --- Mystery / Classified Blurred Coming Soon Cards ---
    {
        id: "stealth-1",
        statuses: ["soon"],
        featuredOnHome: false,
        isMystery: true,
        accent: "purple",
        teaserTitle: { en: "Coming Soon", ar: "قريباً جداً" },
        teaserSub: { en: "Next-Gen Smart Service", ar: "خدمة ذكية جديدة" }
    },
    {
        id: "stealth-2",
        statuses: ["soon"],
        featuredOnHome: false,
        isMystery: true,
        accent: "cyan",
        teaserTitle: { en: "Launching Soon", ar: "ترقبوا الإطلاق" },
        teaserSub: { en: "Something Big Ahead", ar: "تجربة استثنائية قادمة" }
    },
    {
        id: "stealth-3",
        statuses: ["soon"],
        featuredOnHome: false,
        isMystery: true,
        accent: "pink",
        teaserTitle: { en: "Stay Tuned", ar: "قريباً على باروت" },
        teaserSub: { en: "Exclusive Experience", ar: "إصدار حصري قادم قريباً" }
    }
];

const ACCENT_STYLES = {
    purple: {
        borderHover: "hover:border-purple-500/50",
        topGlow: "from-purple-500/20",
        titleHover: "group-hover:text-purple-300",
        ctaBg: "hover:bg-purple-500/20 hover:border-purple-400/50",
        ctaIcon: "text-purple-400",
        iconRing: "border-purple-500/30 bg-purple-500/10"
    },
    cyan: {
        borderHover: "hover:border-cyan-500/50",
        topGlow: "from-cyan-500/20",
        titleHover: "group-hover:text-cyan-300",
        ctaBg: "hover:bg-cyan-500/20 hover:border-cyan-400/50",
        ctaIcon: "text-cyan-400",
        iconRing: "border-cyan-500/30 bg-cyan-500/10"
    },
    emerald: {
        borderHover: "hover:border-emerald-500/50",
        topGlow: "from-emerald-500/20",
        titleHover: "group-hover:text-emerald-300",
        ctaBg: "hover:bg-emerald-500/20 hover:border-emerald-400/50",
        ctaIcon: "text-emerald-400",
        iconRing: "border-emerald-500/30 bg-emerald-500/10"
    },
    indigo: {
        borderHover: "hover:border-indigo-500/50",
        topGlow: "from-indigo-500/20",
        titleHover: "group-hover:text-indigo-300",
        ctaBg: "hover:bg-indigo-500/20 hover:border-indigo-400/50",
        ctaIcon: "text-indigo-400",
        iconRing: "border-indigo-500/30 bg-indigo-500/10"
    },
    blue: {
        borderHover: "hover:border-blue-500/50",
        topGlow: "from-blue-500/20",
        titleHover: "group-hover:text-blue-300",
        ctaBg: "hover:bg-blue-500/20 hover:border-blue-400/50",
        ctaIcon: "text-blue-400",
        iconRing: "border-blue-500/30 bg-blue-500/10"
    },
    pink: {
        borderHover: "hover:border-pink-500/50",
        topGlow: "from-pink-500/20",
        titleHover: "group-hover:text-pink-300",
        ctaBg: "hover:bg-pink-500/20 hover:border-pink-400/50",
        ctaIcon: "text-pink-400",
        iconRing: "border-pink-500/30 bg-pink-500/10"
    }
};

// --- Bilingual UI Dictionaries (Concise & Zero Emojis) ---
const translations = {
    en: {
        brand: "PAROT",
        nav_services: "Services",
        nav_sectors: "Sectors",
        nav_impact: "Impact",
        nav_about: "About",
        nav_founders: "Founders",
        nav_partners: "Partners",
        nav_contact: "Contact",
        nav_cta_home: "Home",
        lang_btn: "AR",

        // Hero
        hero_title_1: "Transforming Vision into",
        hero_title_2: "Digital Reality",
        hero_subtitle: "Smart digital services, business solutions, and inspiring experiences built to move you forward.",
        hero_btn_live: "Try Live Services",
        hero_btn_all: "Explore All Services",

        // Services Section
        featured_badge: "Ready To Use Now",
        featured_title: "Flagship Services Live Today",
        featured_subtitle: "Fast, effortless digital tools built for everyday clarity.",
        featured_more_title: "Want More? Discover ZoDev, P-Short, Nexus & Upcoming Drops",
        featured_more_desc: "Browse our complete hub—live business tools, brands, and blurred upcoming launches.",
        featured_more_btn: "Open Services Hub",

        // Sectors
        sectors_tag: "Core Capabilities",
        sectors_title: "Our Core Sectors",
        sectors_software: "Digital Platforms & Apps",
        sectors_software_desc: "High-speed web & mobile experiences designed for effortless growth.",
        sec_chip_1a: "Web Apps",
        sec_chip_1b: "Mobile Ready",
        sectors_ai: "Artificial Intelligence",
        sectors_ai_desc: "Smart workflows and intelligent assistants that save hours daily.",
        sec_chip_2a: "Automation",
        sec_chip_2b: "Smart Insights",
        sectors_iot: "Smart Connected Systems",
        sectors_iot_desc: "Live dashboards linking physical devices to instant control.",
        sec_chip_3a: "Live Control",
        sec_chip_3b: "Instant Alerts",
        sectors_business: "Business Solutions (BSS)",
        sectors_business_desc: "Tailored Zoho setups & company operations that scale rapidly.",
        sec_chip_4a: "Zoho Partner",
        sec_chip_4b: "Custom Operations",

        // Impact
        impact_badge: "Proven Scale",
        impact_title: "Numbers That Reflect Our Momentum",
        impact_subtitle: "Real results and dependable speed across borders.",
        stat_clients_label: "Clients Served",
        stat_clients_desc: "Enterprises, universities & startups",
        stat_countries_label: "Active Countries",
        stat_countries_active: "Active",
        stat_country_eg: "Egypt",
        stat_country_sa: "Saudi Arabia",
        stat_country_kw: "Kuwait",
        stat_products_label: "Services & Brands",
        stat_products_desc: "Live services, Nexus & upcoming drops",
        stat_uptime_label: "Platform Reliability",
        stat_uptime_desc: "Fast & smooth availability worldwide",

        // About Timeline
        about_tag: "Our Story",
        about_title: "From One Breakthrough to Regional Impact.",
        about_year_text: "The Year It Started",
        story_1_title: "2024 • The Spark",
        story_1_desc: "Started as an acclaimed AI-powered university graduation project for smarter learning.",
        story_2_title: "PAROT Ecosystem",
        story_2_desc: "Grew into a full software house launching fast public tools, Nexus Academy & Zoho suites.",
        story_3_title: "Regional Vision — Fly With Us",
        story_3_desc: "Serving ambitious leaders across Egypt, Saudi Arabia & Kuwait with trusted software.",

        // Services Page
        serv_page_badge: "PAROT SERVICES",
        serv_page_title: "Services, Brands & Upcoming Releases",
        serv_page_subtitle: "Ready-to-use digital services, our educational brand, and an exclusive preview of upcoming releases.",
        serv_stat_live: "Live Services",
        serv_stat_new: "New Releases",
        serv_stat_soon: "Coming Soon",
        serv_stat_brand: "Official Brand",
        filter_all: "All",
        filter_live: "Live Now",
        filter_new: "New",
        filter_soon: "Coming Soon",
        filter_brand: "Brands",

        // Cards & Buttons
        badge_live: "LIVE",
        badge_new: "NEW",
        badge_soon: "SOON",
        badge_brand: "BRAND",
        btn_visit: "Open Service",
        btn_details: "Details",
        btn_copy: "Copy",
        btn_copied: "Copied!",
        modal_features_title: "Key Benefits & Highlights",

        // Founders
        founders_tag: "Executive Leadership",
        founders_title: "Meet the Founders",
        founder_ceo_name: "Sohib Khaled",
        founder_ceo_title: "Chief Executive Officer",
        founder_ceo_desc: "Vision, product strategy & regional expansion.",
        founder_coo_name: "Ahmed Hassan",
        founder_coo_title: "Chief Operating Officer",
        founder_coo_desc: "Operational excellence, delivery precision & partner growth.",
        founder_cto_name: "Ziad Abouzahra",
        founder_cto_title: "Chief Technology Officer",
        founder_cto_desc: "Smart digital platforms & dependable cloud architecture.",

        // Partners, Slogan & Contact
        partners_title: "Our Partners",
        slogan_badge: "THE PAROT PROMISE",
        slogan_headline_1: "Ready to Soar Beyond Limits?",
        slogan_headline_2: "Fly With Us.",
        slogan_sub: "Start with our live services today or build your next custom solution with our team.",
        slogan_btn_contact: "Start a Conversation",
        slogan_btn_services: "Explore All Services",
        contact_tag: "Get In Touch",
        contact_title: "Contact Us",
        contact_email_tag: "Email Address",
        contact_phone_tag: "Phone & WhatsApp",
        footer_copyright: "© 2026 PAROT Corporation. Fly With Us."
    },
    ar: {
        brand: "باروت",
        nav_services: "الخدمات",
        nav_sectors: "قطاعاتنا",
        nav_impact: "إنجازاتنا",
        nav_about: "عن الشركة",
        nav_founders: "المؤسسون",
        nav_partners: "شركاؤنا",
        nav_contact: "تواصل معنا",
        nav_cta_home: "الرئيسية",
        lang_btn: "EN",

        // Hero
        hero_title_1: "نحول الرؤية إلى",
        hero_title_2: "واقع رقمي",
        hero_subtitle: "خدمات رقمية ذكية، حلول أعمال متكاملة، وتجارب ملهمة تضعك في المقدمة دائماً.",
        hero_btn_live: "جرّب الخدمات المتاحة",
        hero_btn_all: "استعراض كل الخدمات",

        // Services Section
        featured_badge: "متاح للاستخدام الفوري",
        featured_title: "أبرز خدماتنا المتاحة الآن",
        featured_subtitle: "أدوات رقمية سريعة وسهلة لتبسيط يومك دون تعقيد.",
        featured_more_title: "اكتشف باقي خدماتنا، البراندات، والإصدارات القادمة",
        featured_more_desc: "تصفح صفحة الخدمات الكاملة لأدوات الأعمال الذكية والمشاريع القادمة قريباً.",
        featured_more_btn: "فتح صفحة الخدمات",

        // Sectors
        sectors_tag: "قدراتنا الأساسية",
        sectors_title: "قطاعاتنا الأساسية",
        sectors_software: "المنصات والتطبيقات",
        sectors_software_desc: "تجارب ويب وموبايل سريعة مصممة للنمو السلس.",
        sec_chip_1a: "منصات ويب",
        sec_chip_1b: "تطبيقات ذكية",
        sectors_ai: "الذكاء الاصطناعي",
        sectors_ai_desc: "مساعدات ذكية وأتمتة توفر ساعات من العمل اليومي.",
        sec_chip_2a: "أتمتة ذكية",
        sec_chip_2b: "تحليل فوري",
        sectors_iot: "الأنظمة الذكية المتصلة",
        sectors_iot_desc: "لوحات تحكم مباشرة تربط الأجهزة بالتنبيهات الفورية.",
        sec_chip_3a: "تحكم مباشر",
        sec_chip_3b: "تنبيهات لحظية",
        sectors_business: "حلول الأعمال (BSS)",
        sectors_business_desc: "تهيئة أنظمة Zoho وإدارة الشركات بمرونة وكفاءة أعلى.",
        sec_chip_4a: "شريك Zoho",
        sec_chip_4b: "إدارة مخصصة",

        // Impact
        impact_badge: "أرقام حقيقية",
        impact_title: "أرقام تعكس انطلاقتنا المتسارعة",
        impact_subtitle: "نتائج ملموسة واعتمادية سريعة عبر الحدود.",
        stat_clients_label: "عميل تم خدمتهم",
        stat_clients_desc: "شركات كبرى وجامعات ورواد أعمال",
        stat_countries_label: "دول عربية نشطة",
        stat_countries_active: "نشط",
        stat_country_eg: "مصر",
        stat_country_sa: "السعودية",
        stat_country_kw: "الكويت",
        stat_products_label: "خدمات وبراندات",
        stat_products_desc: "خدمات حية وNexus وإصدارات قادمة",
        stat_uptime_label: "اعتمادية واستقرار",
        stat_uptime_desc: "جاهزية عالية وسرعة استجابة دائمة",

        // About Timeline
        about_tag: "قصتنا",
        about_title: "من فكرة تخرج إلى تأثير إقليمي متنامٍ.",
        about_year_text: "عام الانطلاق",
        story_1_title: "2024 • شرارة البداية",
        story_1_desc: "انطلقنا بمشروع تخرج جامعي متميز يدمج الذكاء الاصطناعي لتطوير تجربة التعليم.",
        story_2_title: "منظومة باروت المتكاملة",
        story_2_desc: "توسعنا لإطلاق خدمات يومية سريعة، وأكاديمية Nexus، وحلول أعمال Zoho.",
        story_3_title: "رؤية إقليمية — Fly With Us",
        story_3_desc: "نخدم شركاء النجاح في مصر والسعودية والكويت ببرمجيات عملية وموثوقة.",

        // Services Page
        serv_page_badge: "خدمات باروت",
        serv_page_title: "الخدمات الحية، البراندات، وإصدارات المستقبل",
        serv_page_subtitle: "خدمات رقمية جاهزة للاستخدام الفوري، أكاديميتنا التعليمية، ولمحة حصرية لما يأتي قريباً.",
        serv_stat_live: "خدمات متاحة الآن",
        serv_stat_new: "إصدارات جديدة",
        serv_stat_soon: "قريباً",
        serv_stat_brand: "براند رسمي",
        filter_all: "الكل",
        filter_live: "متاح الآن",
        filter_new: "جديد",
        filter_soon: "قريباً",
        filter_brand: "براندات",

        // Cards & Buttons
        badge_live: "متاح الآن",
        badge_new: "جديد",
        badge_soon: "قريباً",
        badge_brand: "براند",
        btn_visit: "افتح الخدمة",
        btn_details: "التفاصيل",
        btn_copy: "نسخ",
        btn_copied: "تم النسخ!",
        modal_features_title: "أبرز المميزات والفوائد",

        // Founders
        founders_tag: "القيادة التنفيذية",
        founders_title: "تعرف على المؤسسين",
        founder_ceo_name: "صهيب خالد",
        founder_ceo_title: "الرئيس التنفيذي (CEO)",
        founder_ceo_desc: "الرؤية الاستراتيجية وتوجيه المنتجات والتوسع الإقليمي.",
        founder_coo_name: "احمد حسن",
        founder_coo_title: "مدير العمليات (COO)",
        founder_coo_desc: "التميز التشغيلي ودقة التنفيذ ونجاح شركاء الأعمال.",
        founder_cto_name: "زياد ابوزهرة",
        founder_cto_title: "المدير التقني (CTO)",
        founder_cto_desc: "المنصات الرقمية الموثوقة والتجارب السحابية الذكية.",

        // Partners, Slogan & Contact
        partners_title: "شركاء النجاح",
        slogan_badge: "وعد باروت",
        slogan_headline_1: "مستعد للانطلاق بلا حدود؟",
        slogan_headline_2: "Fly With Us.",
        slogan_sub: "استخدم خدماتنا المتاحة اليوم أو ابنِ مشروعك المخصص القادم معنا.",
        slogan_btn_contact: "ابدأ المحادثة معنا",
        slogan_btn_services: "تصفح جميع الخدمات",
        contact_tag: "ابقَ على تواصل",
        contact_title: "تواصل معنا",
        contact_email_tag: "البريد الإلكتروني",
        contact_phone_tag: "الهاتف والواتساب",
        footer_copyright: "© 2026 شركة باروت (PAROT). Fly With Us — حلّق معنا."
    }
};

function getSavedLanguage() {
    try {
        const saved = localStorage.getItem('parot_lang');
        if (saved === 'ar' || saved === 'en') return saved;
    } catch (e) {}
    return document.documentElement.lang === 'ar' ? 'ar' : 'en';
}

let currentLang = getSavedLanguage();
let activeFilter = 'all';
let activeModalProjectId = null;
let isLangTransitioning = false;

// --- Crisp Vector Micro-Icon Helper for Tag Pills ---
function renderTagIcon(type) {
    const cls = "w-3 h-3 shrink-0 opacity-85";
    switch (type) {
        case "shield":
            return `<svg class="${cls} text-emerald-300" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>`;
        case "zap":
            return `<svg class="${cls} text-amber-300" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>`;
        case "clock":
            return `<svg class="${cls} text-parot-cyan" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`;
        case "check":
            return `<svg class="${cls} text-emerald-300" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>`;
        case "qrcode":
            return `<svg class="${cls} text-blue-300" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 4h6v6H4V4zm10 0h6v6h-6V4zM4 14h6v6H4v-6zm10 3h3m3 0v3m-6 0h3m0-3v-3"/></svg>`;
        case "sparkles":
            return `<svg class="${cls} text-amber-300" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>`;
        case "smartphone":
            return `<svg class="${cls} text-emerald-300" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="7" y="2" width="10" height="20" rx="2"/><path stroke-linecap="round" d="M12 18h.01"/></svg>`;
        case "film":
            return `<svg class="${cls} text-pink-300" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><path stroke-linecap="round" d="M7 4v16M17 4v16M3 10h4M17 10h4M3 14h4M17 14h4"/></svg>`;
        case "layers":
            return `<svg class="${cls} text-indigo-300" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 2L2 7l10 5 10-5-10-5zM2 12l10 5 10-5M2 17l10 5 10-5"/></svg>`;
        case "star":
            return `<svg class="${cls} text-pink-300" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>`;
        case "users":
            return `<svg class="${cls} text-parot-cyan" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/></svg>`;
        default:
            return '';
    }
}

function renderCustomSvgIcon(type) {
    if (type === 'short') {
        return `<svg class="w-7 h-7 text-blue-300" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/>
            <line x1="20" y1="4" x2="8.12" y2="15.88"/>
            <line x1="14.47" y1="14.48" x2="20" y2="20"/>
            <line x1="8.12" y1="8.12" x2="12" y2="12"/>
        </svg>`;
    }
    return '';
}

function renderProjectVisual(project, sizeClass = "w-14 h-14") {
    const style = ACCENT_STYLES[project.accent] || ACCENT_STYLES.purple;
    if (project.icon) {
        return `<div class="${sizeClass} icon-stage rounded-2xl border ${style.iconRing} flex items-center justify-center p-2 overflow-hidden shrink-0 shadow-inner">
            <img src="${project.icon}" alt="${project.name.en} logo" class="w-full h-full object-contain rounded-lg" loading="lazy" decoding="async">
        </div>`;
    }
    return `<div class="${sizeClass} icon-stage rounded-2xl border ${style.iconRing} flex items-center justify-center shrink-0 shadow-inner">
        ${renderCustomSvgIcon(project.svgIcon)}
    </div>`;
}

// --- Zero-Emoji Vector Badges (SVG Icons Everywhere) ---
function renderStatusBadges(statuses, lang) {
    const t = translations[lang];
    return statuses.map(status => {
        if (status === 'live') {
            return `<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                <span>${t.badge_live}</span>
            </span>`;
        }
        if (status === 'new') {
            return `<span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-extrabold bg-gradient-to-r from-parot-purple to-parot-pink text-white shadow-[0_0_12px_rgba(236,72,153,0.4)]">
                <svg class="w-3 h-3 shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <span>${t.badge_new}</span>
            </span>`;
        }
        if (status === 'brand') {
            return `<span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-extrabold uppercase bg-pink-500/20 text-pink-200 border border-pink-400/40">
                <svg class="w-3 h-3 text-pink-300 shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                    <path fill-rule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
                </svg>
                <span>${t.badge_brand}</span>
            </span>`;
        }
        if (status === 'soon') {
            return `<span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-amber-500/15 text-amber-300 border border-amber-400/35">
                <svg class="w-3.5 h-3.5 text-amber-300 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M6 2h12M6 22h12M7 2v4.5a5 5 0 005 5 5 5 0 005-5V2M7 22v-4.5a5 5 0 015-5 5 5 0 015 5V22" />
                </svg>
                <span>${t.badge_soon}</span>
            </span>`;
        }
        return '';
    }).join('');
}

// --- Blurred Mystery Card for Upcoming Services ---
function renderMysterySoonCard(project, lang, index = 0) {
    const s = ACCENT_STYLES[project.accent] || ACCENT_STYLES.purple;
    return `
    <article style="animation-delay:${index * 45}ms" class="card-animate-in glass-card spotlight-card rounded-3xl p-6 relative overflow-hidden border-white/10 min-h-[260px] flex flex-col items-center justify-center text-center select-none">
        <div class="absolute inset-0 p-6 flex flex-col justify-between blur-[7px] opacity-35 pointer-events-none" aria-hidden="true">
            <div class="flex justify-between items-center">
                <div class="h-6 w-20 rounded-full bg-white/20"></div>
                <div class="h-6 w-28 rounded-lg bg-white/10"></div>
            </div>
            <div class="flex items-center gap-4 my-3">
                <div class="w-12 h-12 rounded-2xl bg-gradient-to-tr from-parot-purple/50 to-parot-pink/50"></div>
                <div class="space-y-2 flex-1">
                    <div class="h-5 w-32 rounded bg-white/25"></div>
                    <div class="h-3 w-44 rounded bg-white/15"></div>
                </div>
            </div>
            <div class="space-y-2">
                <div class="h-3 w-full rounded bg-white/15"></div>
                <div class="h-3 w-4/5 rounded bg-white/10"></div>
            </div>
            <div class="h-9 w-full rounded-xl bg-white/15 mt-3"></div>
        </div>

        <div class="absolute inset-0 bg-gradient-to-br ${s.topGlow} via-transparent to-transparent pointer-events-none"></div>

        <div class="relative z-10 flex flex-col items-center gap-3 px-5 py-5 rounded-2xl bg-[#060b18]/65 border border-white/15 backdrop-blur-md shadow-[0_8px_32px_rgba(0,0,0,0.45)] w-full max-w-[260px]">
            ${renderStatusBadges(project.statuses, lang)}
            <h3 class="text-xl font-black text-white">${project.teaserTitle[lang]}</h3>
            <p class="text-xs text-slate-300 font-medium leading-relaxed">${project.teaserSub[lang]}</p>
        </div>
    </article>`;
}

function renderStandardCard(project, lang, isFeatured, index = 0) {
    const t = translations[lang];
    const s = ACCENT_STYLES[project.accent] || ACCENT_STYLES.purple;
    return `
    <article style="animation-delay:${index * 45}ms" class="${isFeatured ? 'reveal active' : 'card-animate-in'} glass-card spotlight-card rounded-3xl p-6 relative overflow-hidden group ${s.borderHover} flex flex-col justify-between">
        <div class="absolute top-0 right-0 w-36 h-36 bg-gradient-to-bl ${s.topGlow} via-transparent to-transparent rounded-bl-full pointer-events-none"></div>

        <div>
            <div class="flex flex-wrap items-center justify-between gap-2 mb-4 relative z-10">
                <div class="flex flex-wrap items-center gap-1.5">${renderStatusBadges(project.statuses, lang)}</div>
                <span class="text-[11px] font-mono text-slate-300 bg-white/[0.05] px-2.5 py-1 rounded-lg border border-white/10 whitespace-nowrap" dir="ltr">
                    ${project.domain}
                </span>
            </div>

            <div class="flex items-center gap-3.5 mb-3.5 relative z-10">
                ${renderProjectVisual(project)}
                <div class="min-w-0">
                    <h3 class="text-xl font-black text-white ${s.titleHover} transition-colors truncate">
                        ${project.name[lang]}
                    </h3>
                    <p class="text-xs font-semibold text-slate-400 truncate">${project.category[lang]}</p>
                </div>
            </div>

            <p class="text-slate-300 text-sm leading-relaxed mb-4 relative z-10">
                ${project.shortDesc[lang]}
            </p>

            <div class="flex flex-wrap gap-1.5 mb-5 relative z-10">
                ${project.tags[lang].map(tag => `<span class="inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-1 rounded-md bg-white/[0.05] border border-white/[0.08] text-slate-200">${renderTagIcon(tag.icon)}<span>${tag.label}</span></span>`).join('')}
            </div>
        </div>

        <div class="flex items-center gap-2.5 relative z-10 pt-3 border-t border-white/[0.06]">
            <a href="${project.url}" target="_blank" rel="noopener noreferrer"
                class="flex-1 inline-flex items-center justify-between px-4 py-2.5 rounded-xl bg-white/[0.07] ${s.ctaBg} border border-white/12 text-white font-semibold text-sm transition-colors">
                <span>${t.btn_visit}</span>
                <svg class="w-4 h-4 ${s.ctaIcon}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path>
                </svg>
            </a>
            <button type="button" data-project-id="${project.id}"
                class="open-project-modal px-3.5 py-2.5 rounded-xl glass-btn text-xs font-bold text-slate-200 hover:text-white">
                ${t.btn_details}
            </button>
        </div>
    </article>`;
}

// --- Render Featured 3 Live Services on Homepage ---
function renderHomeFeaturedProjects() {
    const grid = document.getElementById('featured-projects-grid');
    if (!grid) return;
    const featured = PAROT_PROJECTS.filter(p => p.featuredOnHome);
    grid.innerHTML = featured.map((p, i) => renderStandardCard(p, currentLang, true, i)).join('');
}

// --- Render All Services & Mystery Cards on Services Page ---
function renderAllProjects(filter = activeFilter) {
    const grid = document.getElementById('projects-catalog-grid');
    if (!grid) return;

    activeFilter = filter;
    const filtered = filter === 'all'
        ? PAROT_PROJECTS
        : PAROT_PROJECTS.filter(p => p.statuses.includes(filter));

    grid.innerHTML = filtered.map((p, i) =>
        p.isMystery ? renderMysterySoonCard(p, currentLang, i) : renderStandardCard(p, currentLang, false, i)
    ).join('');
}

// --- Service Details Modal (<dialog>) ---
function openProjectModal(projectId) {
    const dialog = document.getElementById('project-modal');
    if (!dialog) return;

    const project = PAROT_PROJECTS.find(p => p.id === projectId && !p.isMystery);
    if (!project) return;

    activeModalProjectId = projectId;
    const lang = currentLang;
    const t = translations[lang];

    const visualWrap = document.getElementById('modal-visual');
    const badgesWrap = document.getElementById('modal-badges');
    const titleEl = document.getElementById('modal-title');
    const metaEl = document.getElementById('modal-meta');
    const descEl = document.getElementById('modal-desc');
    const featuresEl = document.getElementById('modal-features');
    const actionsEl = document.getElementById('modal-actions');

    if (visualWrap) visualWrap.innerHTML = renderProjectVisual(project, "w-16 h-16");
    if (badgesWrap) badgesWrap.innerHTML = renderStatusBadges(project.statuses, lang);
    if (titleEl) titleEl.textContent = project.name[lang];
    if (metaEl) metaEl.textContent = `${project.platform[lang]} • ${project.domain}`;
    if (descEl) descEl.textContent = project.fullDesc[lang];

    if (featuresEl) {
        featuresEl.innerHTML = project.features[lang].map(item => `
            <li class="flex items-start gap-2.5 text-sm text-slate-200 leading-relaxed">
                <svg class="w-4 h-4 text-parot-cyan shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"></path>
                </svg>
                <span>${item}</span>
            </li>
        `).join('');
    }

    if (actionsEl && project.url) {
        actionsEl.innerHTML = `
            <a href="${project.url}" target="_blank" rel="noopener noreferrer"
                class="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-parot-purple to-parot-pink text-white font-bold text-sm btn-primary shadow-[0_0_24px_rgba(236,72,153,0.35)]">
                <span>${t.btn_visit}</span>
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path>
                </svg>
            </a>`;
    }

    if (!dialog.open) {
        dialog.showModal();
    }
}

// --- Apply Language Synchronously ---
function applyLanguageDOM(lang) {
    currentLang = lang;
    try { localStorage.setItem('parot_lang', lang); } catch (e) {}

    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

    const langText = document.getElementById('lang-text');
    if (langText) langText.textContent = translations[lang].lang_btn;

    const elements = document.querySelectorAll('[data-i18n]');
    for (let i = 0; i < elements.length; i++) {
        const el = elements[i];
        const key = el.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key] !== undefined) {
            el.textContent = translations[lang][key];
        }
    }

    renderHomeFeaturedProjects();
    renderAllProjects(activeFilter);

    const dialog = document.getElementById('project-modal');
    if (dialog && dialog.open && activeModalProjectId) {
        openProjectModal(activeModalProjectId);
    }
}

// --- Smooth Fluid Language Transition ---
function toggleLanguage() {
    if (isLangTransitioning) return;
    const newLang = currentLang === 'en' ? 'ar' : 'en';
    const root = document.getElementById('lang-transition-root');
    const icon = document.getElementById('lang-icon');

    if (icon) {
        icon.classList.toggle('rotate-180');
    }

    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!root || reducedMotion) {
        applyLanguageDOM(newLang);
        return;
    }

    isLangTransitioning = true;
    root.classList.add('is-lang-fading');

    setTimeout(() => {
        requestAnimationFrame(() => {
            applyLanguageDOM(newLang);
            requestAnimationFrame(() => {
                root.classList.remove('is-lang-fading');
                isLangTransitioning = false;
            });
        });
    }, 145);
}

// --- Fast Non-Blocking Preloader (Only Once Per Session) ---
(function initFastPreloader() {
    const preloader = document.getElementById('preloader');
    if (!preloader) return;

    let alreadySeen = false;
    try { alreadySeen = sessionStorage.getItem('parot_preloader_seen') === '1'; } catch (e) {}
    if (alreadySeen) {
        preloader.remove();
        return;
    }

    const progressBar = document.getElementById('preloader-bar');
    const percentText = document.getElementById('preloader-percent');

    let progress = 35;
    let dismissed = false;

    const dismiss = () => {
        if (dismissed) return;
        dismissed = true;
        if (progressBar) progressBar.style.width = '100%';
        if (percentText) percentText.textContent = '100%';
        try { sessionStorage.setItem('parot_preloader_seen', '1'); } catch (e) {}
        requestAnimationFrame(() => {
            preloader.classList.add('loaded');
            setTimeout(() => preloader.remove(), 260);
        });
    };

    const tick = setInterval(() => {
        progress = Math.min(progress + 25, 90);
        if (progressBar) progressBar.style.width = progress + '%';
        if (percentText) percentText.textContent = progress + '%';
        if (dismissed) clearInterval(tick);
    }, 25);

    if (document.readyState !== 'loading') {
        setTimeout(dismiss, 140);
    } else {
        document.addEventListener('DOMContentLoaded', () => setTimeout(dismiss, 120), { once: true });
    }
    setTimeout(dismiss, 350);
})();

// --- DOM Initialization & Interactive Behaviors ---
document.addEventListener('DOMContentLoaded', () => {
    applyLanguageDOM(currentLang);

    const langBtn = document.getElementById('lang-toggle');
    if (langBtn) {
        langBtn.addEventListener('click', toggleLanguage);
    }

    // Interactive Desktop Cursor Spotlight Effect (Delegated, Passive & Lightweight)
    if (window.matchMedia && window.matchMedia('(hover: hover)').matches) {
        document.addEventListener('pointermove', (e) => {
            const card = e.target.closest('.spotlight-card');
            if (!card) return;
            const rect = card.getBoundingClientRect();
            card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
            card.style.setProperty('--my', `${e.clientY - rect.top}px`);
        }, { passive: true });
    }

    // Interactive Story Milestones in About Section
    const storySteps = document.querySelectorAll('.story-step');
    if (storySteps.length > 0) {
        storySteps.forEach(step => {
            step.addEventListener('click', () => {
                storySteps.forEach(s => s.classList.remove('is-active'));
                step.classList.add('is-active');
            });
            step.addEventListener('mouseenter', () => {
                storySteps.forEach(s => s.classList.remove('is-active'));
                step.classList.add('is-active');
            });
        });
    }

    // One-Click Copy to Clipboard Feedback for Contact Info
    const copyButtons = document.querySelectorAll('.copy-trigger');
    if (copyButtons.length > 0) {
        copyButtons.forEach(btn => {
            btn.addEventListener('click', async () => {
                const value = btn.getAttribute('data-copy');
                const label = btn.querySelector('.copy-label');
                if (!value || !label) return;
                try {
                    await navigator.clipboard.writeText(value);
                } catch (e) {}
                label.textContent = translations[currentLang].btn_copied;
                btn.classList.add('border-emerald-400/60', 'text-emerald-300');
                setTimeout(() => {
                    label.textContent = translations[currentLang].btn_copy;
                    btn.classList.remove('border-emerald-400/60', 'text-emerald-300');
                }, 1600);
            });
        });
    }

    // Mobile Menu Toggle
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    if (mobileBtn && mobileMenu) {
        mobileBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const isHidden = mobileMenu.classList.toggle('hidden');
            mobileBtn.setAttribute('aria-expanded', (!isHidden).toString());
        });

        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
                mobileBtn.setAttribute('aria-expanded', 'false');
            });
        });

        document.addEventListener('click', (e) => {
            if (!mobileMenu.contains(e.target) && !mobileBtn.contains(e.target)) {
                mobileMenu.classList.add('hidden');
                mobileBtn.setAttribute('aria-expanded', 'false');
            }
        });
    }

    // Filter Tabs on projects.html
    const filterButtons = document.querySelectorAll('.project-filter-btn');
    if (filterButtons.length > 0) {
        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const filter = btn.getAttribute('data-filter') || 'all';
                filterButtons.forEach(b => {
                    const isActive = b === btn;
                    b.setAttribute('aria-selected', isActive.toString());
                    if (isActive) {
                        b.classList.add('bg-gradient-to-r', 'from-parot-purple', 'to-parot-pink', 'text-white', 'border-transparent', 'shadow-[0_0_20px_rgba(139,92,246,0.35)]');
                        b.classList.remove('bg-white/[0.04]', 'text-slate-300', 'border-white/10');
                    } else {
                        b.classList.remove('bg-gradient-to-r', 'from-parot-purple', 'to-parot-pink', 'text-white', 'border-transparent', 'shadow-[0_0_20px_rgba(139,92,246,0.35)]');
                        b.classList.add('bg-white/[0.04]', 'text-slate-300', 'border-white/10');
                    }
                });
                renderAllProjects(filter);
            });
        });
    }

    // Delegated Click Handler for Service Detail Modal
    document.addEventListener('click', (e) => {
        const trigger = e.target.closest('.open-project-modal');
        if (trigger) {
            const id = trigger.getAttribute('data-project-id');
            if (id) openProjectModal(id);
        }
    });

    const modal = document.getElementById('project-modal');
    const modalCloseBtn = document.getElementById('modal-close-btn');
    if (modal) {
        if (modalCloseBtn) modalCloseBtn.addEventListener('click', () => modal.close());
        modal.addEventListener('click', (e) => {
            if (e.target === modal) modal.close();
        });
    }

    // Instant Smooth Scrolling for Same-Page Anchors
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (!targetId || targetId === '#') return;
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
                if (history.pushState) {
                    history.pushState(null, null, targetId);
                }
            }
        });
    });

    // Passive Navbar Scroll State & Active Section Scroll-Spy
    const navbarContainer = document.getElementById('navbar-container');
    let isScrolled = false;
    window.addEventListener('scroll', () => {
        const shouldBeScrolled = window.scrollY > 36;
        if (shouldBeScrolled !== isScrolled && navbarContainer) {
            isScrolled = shouldBeScrolled;
            navbarContainer.classList.toggle('is-scrolled', isScrolled);
        }
    }, { passive: true });

    const navLinks = document.querySelectorAll('.nav-link-item[data-scroll-target]');
    if (navLinks.length > 0) {
        const spySections = [];
        navLinks.forEach(link => {
            const targetId = link.getAttribute('data-scroll-target');
            const sec = targetId ? document.getElementById(targetId) : null;
            if (sec) spySections.push({ sec, link });
        });

        if (spySections.length > 0) {
            const spyObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        navLinks.forEach(l => l.classList.remove('is-nav-active'));
                        const match = spySections.find(s => s.sec === entry.target);
                        if (match) match.link.classList.add('is-nav-active');
                    }
                });
            }, { rootMargin: "-35% 0px -50% 0px", threshold: 0.01 });

            spySections.forEach(({ sec }) => spyObserver.observe(sec));
        }
    }

    // Scroll Reveal Observer
    const revealElements = document.querySelectorAll('.reveal');
    if (revealElements.length > 0) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            for (let i = 0; i < entries.length; i++) {
                if (entries[i].isIntersecting) {
                    entries[i].target.classList.add('active');
                    observer.unobserve(entries[i].target);
                }
            }
        }, { threshold: 0.08, rootMargin: "0px 0px -24px 0px" });

        revealElements.forEach(el => revealObserver.observe(el));
    }

    // Animated Number Counters
    const statCounters = document.querySelectorAll('.stat-counter');
    let hasAnimatedStats = false;
    const impactSection = document.getElementById('impact');

    if (impactSection && statCounters.length > 0) {
        const statsObserver = new IntersectionObserver((entries, observer) => {
            for (let i = 0; i < entries.length; i++) {
                if (entries[i].isIntersecting && !hasAnimatedStats) {
                    hasAnimatedStats = true;
                    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
                    statCounters.forEach(counter => {
                        const target = parseFloat(counter.getAttribute('data-target'));
                        const isDecimal = target % 1 !== 0;
                        if (reducedMotion) {
                            counter.textContent = isDecimal ? target.toFixed(1) : target.toString();
                            return;
                        }
                        const duration = 800;
                        const startTime = performance.now();

                        function updateNumber(currentTime) {
                            const elapsed = currentTime - startTime;
                            const progress = Math.min(elapsed / duration, 1);
                            const easeOut = 1 - Math.pow(1 - progress, 3);
                            const currentVal = easeOut * target;

                            counter.textContent = isDecimal
                                ? currentVal.toFixed(1)
                                : Math.floor(currentVal).toString();

                            if (progress < 1) {
                                requestAnimationFrame(updateNumber);
                            } else {
                                counter.textContent = isDecimal ? target.toFixed(1) : target.toString();
                            }
                        }
                        requestAnimationFrame(updateNumber);
                    });
                    observer.disconnect();
                    break;
                }
            }
        }, { threshold: 0.2 });

        statsObserver.observe(impactSection);
    }

    // WebMCP Context (Excludes stealth service identities)
    if (navigator.modelContext && navigator.modelContext.provideContext) {
        navigator.modelContext.provideContext({
            tools: [
                {
                    name: "getCompanyInfo",
                    description: "Get comprehensive information about PAROT Corporation, slogan ('Fly With Us'), founders, stats, and live services.",
                    inputSchema: { type: "object", properties: {} },
                    execute: async () => ({
                        result: {
                            company: "PAROT",
                            slogan: PAROT_SLOGAN,
                            founded: 2024,
                            founders: ["Sohib Khaled", "Ahmed Hassan", "Ziad Abouzahra"],
                            clientsServed: 12,
                            countries: ["Egypt", "Saudi Arabia", "Kuwait"],
                            sectors: [
                                "Digital Platforms & Apps",
                                "Artificial Intelligence",
                                "Smart Connected Systems",
                                "Business Solutions (BSS)"
                            ],
                            servicesPage: "https://parotcorp.com/projects.html"
                        }
                    })
                },
                {
                    name: "getServices",
                    description: "List live public PAROT services and brands.",
                    inputSchema: {
                        type: "object",
                        properties: {
                            status: { type: "string", enum: ["all", "live", "new", "soon", "brand"] }
                        }
                    },
                    execute: async (args) => {
                        const filter = (args && args.status) || "all";
                        const items = filter === "all"
                            ? PAROT_PROJECTS
                            : PAROT_PROJECTS.filter(p => p.statuses.includes(filter));
                        return {
                            result: items.map(p => p.isMystery
                                ? { id: p.id, status: "soon", title: p.teaserTitle.en }
                                : { id: p.id, name: p.name.en, statuses: p.statuses, domain: p.domain, url: p.url, category: p.category.en, description: p.shortDesc.en }
                            )
                        };
                    }
                }
            ]
        });
    }
});
