export type ProjectCategory =
  | 'הכול'
  | 'Websites'
  | 'Landing Pages'
  | 'Personal Branding'
  | 'Digital Interfaces'
  | 'AI & Automation'
  | 'Interactive Experiences';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'הכול'>;
  isConcept: boolean;
  shortDescription: string;
  tags: string[];
  accentBg: string;
  layout: 'wide' | 'tall' | 'standard';
  visualType: 'studio-mockup' | 'dashboard' | 'ai-flow' | 'landing' | 'brand-card' | 'interactive';
  image?: string;
  imageWebp?: string;
  caseStudy: {
    overview: string;
    challenge: string;
    concept: string;
    designDirection: string;
    development: string;
    finalExperience: string;
  };
}

export interface ServiceItem {
  id: string;
  number: string;
  enLabel: string;
  title: string;
  description: string;
  deliverables: string[];
  clientValue: string;
  visualKey: 'web' | 'solutions' | 'ai';
}

export interface ToolItem {
  name: string;
  category: string;
  usage: string;
  badge: string;
}

export interface ToolkitGroup {
  id: string;
  title: string;
  subtitle: string;
  accent: string;
  tools: ToolItem[];
}

export interface JourneyMilestone {
  id: string;
  periodLabel: string;
  title: string;
  subtitle: string;
  description: string;
}

export const SITE_CONFIG = {
  brandName: 'AMIT BEN SHABBAT',
  brandHebrew: 'עמית בן שבת',
  eyebrow: 'AMIT BEN SHABBAT | DIGITAL & TECHNOLOGY',
  tagline: 'Turning Ideas Into Digital Experiences.',
  contact: {
    // עדכנו את פרטי הקשר האמיתיים לפני העלייה לאוויר
    email: 'hello@amitbenshabbat.com',
    whatsappNumber: '972500000000',
    whatsappDefaultText: 'היי עמית, אשמח לדבר איתך על פרויקט דיגיטלי חדש.',
    formEndpoint: 'https://api.web3forms.com/submit',
    web3formsAccessKey: 'REPLACE_WITH_YOUR_WEB3FORMS_KEY',
    socials: [
      { label: 'LinkedIn', href: 'https://linkedin.com' },
      { label: 'Instagram', href: 'https://instagram.com' },
      { label: 'GitHub', href: 'https://github.com' },
    ],
  },
};

export const NAV_LINKS = [
  { label: 'עבודות', href: '#projects' },
  { label: 'שירותים', href: '#services' },
  { label: 'תהליך עבודה', href: '#process' },
  { label: 'ארגז כלים', href: '#toolkit' },
  { label: 'אודות', href: '#about' },
  { label: 'שאלות נפוצות', href: '#faq' },
];

export const HERO_CONTENT = {
  eyebrow: 'AMIT BEN SHABBAT | DIGITAL & TECHNOLOGY',
  titleLine1: 'רעיונות גדולים.',
  titleLine2: 'פתרונות דיגיטליים.',
  subtitleIntro: 'נעים להכיר, אני עמית.',
  subtitleBody:
    'אני מתכנן ובונה חוויות דיגיטליות, אתרים ופתרונות טכנולוגיים שמשלבים חשיבה יצירתית, עיצוב מדויק וטכנולוגיה חכמה.',
  supportingText:
    'מאפיון הרעיון ועד למוצר המוגמר – אני עוזר לעסקים ולאנשים להפוך צרכים ורעיונות למציאות דיגיטלית.',
  primaryCta: 'בואו נדבר על הפרויקט שלכם',
  secondaryCta: 'הצצה לעבודות שלי',
  floatingCards: [
    { label: 'WEB DESIGN', sub: 'אתרים וחוויות משתמש' },
    { label: 'DIGITAL SOLUTIONS', sub: 'ממשקים וכלים מותאמים' },
    { label: 'AI & AUTOMATION', sub: 'תהליכים חכמים לעסק' },
  ],
  processPill: ['IDEA', 'DESIGN', 'BUILD'],
  heroImage: '/images/amit-hero.jpg',
  heroImageWebp: '/images/amit-hero.webp',
};

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'הכול',
  'Websites',
  'Digital Interfaces',
  'AI & Automation',
  'Personal Branding',
  'Landing Pages',
  'Interactive Experiences',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'kora-ops-portal',
    title: 'KORA Workspace Portal',
    subtitle: 'ממשק ניהול ופרודוקטיביות מותאם',
    category: 'Digital Interfaces',
    isConcept: true,
    shortDescription:
      'קונספט למערכת ניהול מרכזית לעסקי שירותים — מרכזת לקוחות, משימות, סטטוסים ונתונים תפעוליים בממשק בהיר ואינטואיטיבי.',
    tags: ['React', 'TypeScript', 'UI Architecture', 'Design System'],
    accentBg: 'from-[#EDF3F8] via-[#FFFFFF] to-[#A8CEE9]/35',
    layout: 'wide',
    visualType: 'studio-mockup',
    image: '/images/featured-mockup.jpg',
    imageWebp: '/images/featured-mockup.webp',
    caseStudy: {
      overview:
        'פרויקט קונספטואלי המדגים תכנון ועיצוב של פורטל תפעולי לעסק צומח שמנהל במקביל מספר תהליכים בגיליונות נפרדים.',
      challenge:
        'עסקים קטנים ובינוניים רבים מתקשים לעבוד בין עשרות כלים לא מחוברים, מה שיוצר עומס מידע, כפילויות וטעויות ידניות.',
      concept:
        'בניית שולחן עבודה דיגיטלי אחד ונקי שמציג רק את המידע הרלוונטי לכל שלב בתהליך, עם התאמה מלאה גם למסך מובייל.',
      designDirection:
        'שפה בהירה ונקייה בגווני כחול-צי, תכלת וטורקיז, היררכיה טיפוגרפית ברורה וכרטיסיות מודולריות להפחתת עומס קוגניטיבי.',
      development:
        'ארכיטקטורה מבוססת רכיבים מודולריים ב-React ו-TypeScript, תמיכה מלאה ב-RTL ומבנה נתונים מוכן לחיבור APIs.',
      finalExperience:
        'חוויית עבודה רגועה, מהירה וברורה שמאפשרת לבעל העסק לראות תמונת מצב מלאה בתוך שניות.',
    },
  },
  {
    id: 'flowmind-ai-intake',
    title: 'FlowMind Lead & AI Routing',
    subtitle: 'אוטומציית קליטת פניות מבוססת AI',
    category: 'AI & Automation',
    isConcept: true,
    shortDescription:
      'קונספט לתהליך אוטומטי הקולט פניית לקוח, מנתח את הצורך בעזרת AI, מסווג ומכין תקציר מסודר לפגישת היכרות.',
    tags: ['AI Workflows', 'APIs', 'Automation', 'UX Flow'],
    accentBg: 'from-[#173B60] via-[#1E4B78] to-[#275D8F]',
    layout: 'tall',
    visualType: 'ai-flow',
    caseStudy: {
      overview:
        'הדגמה קונספטואלית של שילוב בינה מלאכותית בתהליך העבודה היומיומי של עסק שירותי.',
      challenge:
        'פניות נכנסות מגיעות בערוצים שונים ובפירוט חלקי, ודורשות זמן תגובה ידני, תיוג ומעקב חוזר.',
      concept:
        'צינור עיבוד חכם שמאחד טופס חכם, סיווג אוטומטי באמצעות מודל שפה, יצירת רשומה מסודרת והתראה מיידית.',
      designDirection:
        'ממשק מבוסס צמתי זרימה (Node Workflow) עם אינדיקציות מצב ברורות ונגיעות Lavender וטורקיז.',
      development:
        'חיבור Webhooks, APIs של מודלי שפה וממשק ניטור בהיר שמאפשר שליטה מלאה בכל שלב.',
      finalExperience:
        'תהליך קליטה אחיד שחוסך התעסקות ידנית ומאפשר להגיע לכל שיחה עם לקוח מוכנים ומדויקים יותר.',
    },
  },
  {
    id: 'noga-architecture-web',
    title: 'STUDIO NOGA Architecture',
    subtitle: 'אתר תדמית ופורטפוליו למשרד אדריכלות',
    category: 'Websites',
    isConcept: true,
    shortDescription:
      'קונספט לאתר תדמית מוקפד עם דגש על Visual Storytelling, גלריות רחבות והיררכיית תוכן נקייה.',
    tags: ['Web Design', 'RTL UX', 'Responsive', 'Motion'],
    accentBg: 'from-[#FFFFFF] to-[#EDF3F8]',
    layout: 'standard',
    visualType: 'landing',
    caseStudy: {
      overview:
        'אתר קונספטואלי המדגים כיצד לבנות נוכחות דיגיטלית שנותנת לפרויקטים לדבר ומייצרת אמון כבר מהמסך הראשון.',
      challenge:
        'אתרי פורטפוליו רבים עמוסים מדי או נראים כמו תבנית גנרית שמטשטשת את הייחודיות של המותג.',
      concept:
        'שילוב בין מרחב לבן נדיב, תמונות פרויקטים בקנה מידה גדול וניווט מהיר בין סיפורי מקרה.',
      designDirection:
        'טיפוגרפיה עברית חדה (Heebo), קווים עדינים ומעברים מדודים שמכבדים את התוכן החזותי.',
      development:
        'פיתוח Mobile-First מהיר עם Lazy Loading, אופטימיזציית תמונות ומבנה SEO סמנטי.',
      finalExperience:
        'אתר אלגנטי, חד ונוח לניווט בכל מסך, שמוביל מבקרים באופן טבעי להשארת פנייה.',
    },
  },
  {
    id: 'personal-brand-hub',
    title: 'Executive Personal Brand Hub',
    subtitle: 'אתר מותג אישי ליועץ עסקי ומרצה',
    category: 'Personal Branding',
    isConcept: true,
    shortDescription:
      'קונספט לדף מותג אישי המחבר בין סיפור מקצועי, תחומי פעילות, תוכן מקצועי וזימון שיחה מהיר.',
    tags: ['Personal Brand', 'Storytelling', 'UI/UX', 'Conversion'],
    accentBg: 'from-[#EDF3F8] to-[#75C8C0]/20',
    layout: 'standard',
    visualType: 'brand-card',
    caseStudy: {
      overview:
        'קונספט לאתר תדמית אישי עבור איש מקצוע המבקש לבלוט מעל פרופילים סטנדרטיים ברשתות.',
      challenge:
        'להציג סמכות מקצועית ואמינות בלי להישמע מרוחקים או שיווקיים מדי.',
      concept:
        'בניית רצף סיפורי אנושי — מהאדם שמאחורי המותג, דרך הערך המוחשי ועד לתהליך העבודה.',
      designDirection:
        'שילוב צילום תדמית טבעי, כרטיסיות מודגשות ונקודות הנעה לפעולה מאוזנות לאורך העמוד.',
      development:
        'מבנה מודולרי המאפשר לבעל המותג לעדכן טקסטים, הרצאות ופרויקטים בקלות.',
      finalExperience:
        'נוכחות אישית משכנעת שמייצרת חיבור מיידי והופכת מבקרים לפניות איכותיות.',
    },
  },
  {
    id: 'pulse-launch-page',
    title: 'Lumina SaaS Launch Page',
    subtitle: 'דף נחיתה ממוקד להשקת מוצר דיגיטלי',
    category: 'Landing Pages',
    isConcept: true,
    shortDescription:
      'קונספט לדף נחיתה מודרני שמסביר מוצר מורכב בתוך שניות באמצעות היררכיית מסרים והמחשות ממשק.',
    tags: ['Landing Page', 'Product UX', 'Tailwind', 'Micro-Interactions'],
    accentBg: 'from-[#FFFFFF] via-[#F7F9FC] to-[#9B8AFB]/15',
    layout: 'standard',
    visualType: 'dashboard',
    caseStudy: {
      overview:
        'פרויקט קונספטואלי המתמקד בזיקוק מסרים מורכבים לחוויית גלילה ברורה וממוקדת פעולה.',
      challenge:
        'מוצרים טכנולוגיים רבים מאבדים גולשים במסך הראשון בגלל עודף ז׳רגון וחוסר בהירות.',
      concept:
        'פירוק הצעת הערך לשלושה עמודי תווך חזותיים עם דמו אינטראקטיבי של הממשק.',
      designDirection:
        'ניגודיות גבוהה, אייקונים מדויקים ואנימציות קלות שממחישות איך המוצר עובד בפועל.',
      development:
        'בנייה קלת משקל עם תמיכה מלאה ב-Reduced Motion וזמני טעינה מהירים.',
      finalExperience:
        'דף נחיתה חד, קריא ואמין שמציג את המוצר בבהירות מכל מכשיר.',
    },
  },
  {
    id: 'scope-estimator-tool',
    title: 'Interactive Project Scoper',
    subtitle: 'חוויה אינטראקטיבית לאפיון ראשוני של פרויקט',
    category: 'Interactive Experiences',
    isConcept: true,
    shortDescription:
      'כלי אינטראקטיבי קונספטואלי שעוזר ללקוח להגדיר מטרות, סוג פתרון ותכולה ראשונית עוד לפני שיחת ההיכרות.',
    tags: ['Interactive UI', 'React State', 'UX Design', 'Smart Forms'],
    accentBg: 'from-[#EDF3F8] via-[#FFFFFF] to-[#397DB8]/15',
    layout: 'wide',
    visualType: 'interactive',
    caseStudy: {
      overview:
        'כלי אינטראקטיבי הממחיש כיצד טכנולוגיה ועיצוב יכולים להפוך גם שלב של פנייה ראשונית לחוויה מועילה.',
      challenge:
        'לקוחות רבים יודעים שיש להם צורך, אך מתקשים לנסח מראש האם הם צריכים אתר, כלי פנימי או אוטומציה.',
      concept:
        'שאלון חזותי קצר ודינמי שמתרגם בחירות פשוטות להמלצת כיוון ותקציר פנייה מסודר.',
      designDirection:
        'כרטיסיות בחירה נוחות למגע, אינדיקציית התקדמות חלקה ומשוב מיידי לכל פעולה.',
      development:
        'ניהול State נקי ב-React המחובר ישירות לטופס יצירת הקשר באתר.',
      finalExperience:
        'חוויה חכמה שמוכיחה יכולת טכנולוגית כבר במהלך הגלישה ומייצרת שיחת פתיחה מדויקת בהרבה.',
    },
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'web-design-dev',
    number: '01',
    enLabel: 'WEB DESIGN & DEVELOPMENT',
    title: 'נוכחות דיגיטלית שמייצגת אתכם נכון.',
    description:
      'אתר הוא הרבה יותר מכרטיס ביקור דיגיטלי. הוא המקום שבו העסק מספר את הסיפור שלו, מציג את הערך שלו ופוגש לקוחות חדשים. אני מתכנן ומפתח אתרים שמחברים בין עיצוב, חוויית משתמש, היררכיית תוכן ופיתוח טכנולוגי.',
    deliverables: [
      'אתרי תדמית',
      'אתרי Portfolio',
      'עמודי פרופיל אישי',
      'דפי נחיתה',
      'אתרים לעסקים',
      'אפיון חוויית משתמש',
      'עיצוב ממשקים',
      'התאמה מלאה למובייל',
      'אופטימיזציה לביצועים',
      'SEO טכני בסיסי',
    ],
    clientValue:
      'נוכחות דיגיטלית מקצועית, ברורה ומדויקת, שמציגה את העסק בצורה הטובה ביותר ומובילה את המבקרים לפעולה.',
    visualKey: 'web',
  },
  {
    id: 'digital-solutions',
    number: '02',
    enLabel: 'DIGITAL SOLUTIONS',
    title: 'פתרונות דיגיטליים לצרכים אמיתיים.',
    description:
      'לא כל בעיה עסקית נפתרת באמצעות אתר. לעיתים יש צורך בכלי ייעודי, ממשק מותאם או פתרון דיגיטלי שמאפשר לעבוד בצורה פשוטה ויעילה יותר. אני מסייע באפיון ובבניית פתרונות דיגיטליים שמותאמים לתהליכי העבודה ולצרכים של העסק.',
    deliverables: [
      'אפיון מערכות וכלים',
      'תכנון ממשקי משתמש',
      'בניית ממשקים אינטראקטיביים',
      'פתרונות לניהול מידע',
      'כלים לחישוב ועיבוד נתונים',
      'חיבור בין שירותים',
      'פיתוח כלים מותאמים',
      'שיפור תהליכי עבודה',
    ],
    clientValue:
      'פתרון שמותאם לתהליך האמיתי, במקום לנסות להתאים את העסק לכלי שלא נבנה עבורו.',
    visualKey: 'solutions',
  },
  {
    id: 'ai-automation',
    number: '03',
    enLabel: 'AI & AUTOMATION',
    title: 'להפוך טכנולוגיה ליתרון עסקי.',
    description:
      'כלי AI פותחים אפשרויות חדשות ליצירה, פיתוח וייעול תהליכים. האתגר הוא לדעת כיצד להשתמש בהם נכון. אני משלב כלי AI ופתרונות אוטומציה כדי להפוך משימות מורכבות לתהליכים פשוטים, יעילים ונוחים יותר.',
    deliverables: [
      'שילוב כלי AI בתהליכים עסקיים',
      'תכנון אוטומציות',
      'ייעול משימות חוזרות',
      'חיבור בין מערכות וכלים',
      'יצירת תהליכי עבודה חכמים',
      'עיבוד וארגון מידע',
      'שילוב AI באתר ובממשקים',
      'שימוש בכלי AI בתהליכי פיתוח ויצירה',
    ],
    clientValue:
      'חיסכון בזמן, צמצום עבודה ידנית ושיפור היעילות באמצעות שימוש נכון בטכנולוגיה.',
    visualKey: 'ai',
  },
];

export const FEATURED_CASE_STUDY = {
  eyebrow: 'FEATURED CASE STUDY · CONCEPT PROJECT',
  title: 'KORA Workspace Portal',
  tagline: 'מאיסוף מידע מפוזר למערכת דיגיטלית בהירה שמחברת בין אפיון, עיצוב וביצוע.',
  image: '/images/featured-mockup.jpg',
  imageWebp: '/images/featured-mockup.webp',
  sections: [
    {
      label: 'THE PROJECT',
      hebrew: 'הפרויקט',
      text: 'פרויקט קונספטואלי הממחיש תכנון, עיצוב ופיתוח של ממשק ניהול מותאם אישית לעסק שירותים, המשלב חוויית דסקטופ ומובייל אחידה.',
    },
    {
      label: 'THE CHALLENGE',
      hebrew: 'האתגר',
      text: 'צוותים ובעלי עסקים מוצאים את עצמם קופצים בין קבצים, הודעות ומערכות שונות — ללא תמונת מצב בהירה אחת של הלקוחות והמשימות.',
    },
    {
      label: 'THE CONCEPT',
      hebrew: 'הקונספט',
      text: 'מרכז שליטה אחד בגישה של "פשטות מתוך מורכבות": כל נתון חשוב מופיע בהקשר הנכון, עם פעולות מהירות וניווט טבעי.',
    },
    {
      label: 'THE DESIGN',
      hebrew: 'הכיוון העיצובי',
      text: 'שפה בהירה ונקייה, כרטיסיות בעלות עומק עדין, הפרדת מידע מוקפדת ומיקרו-אינטראקציות שמנחות את המשתמש בלי להסיח את הדעת.',
    },
    {
      label: 'THE DEVELOPMENT',
      hebrew: 'המימוש הטכנולוגי',
      text: 'רכיבי React מודולריים, TypeScript לאמינות גבוהה, Tailwind CSS לעקביות עיצובית ומבנה נתונים נקי המוכן לאינטגרציות API.',
    },
    {
      label: 'THE RESULT',
      hebrew: 'החוויה הסופית',
      text: 'אב-טיפוס קונספטואלי מלא המדגים איך חשיבה מערכתית ועיצוב מדויק הופכים תהליך עבודה מורכב לממשק שכיף לעבוד איתו.',
    },
  ],
};

export const PROCESS_STEPS = [
  {
    number: '01',
    enTitle: 'DISCOVER',
    title: 'מבינים את הצורך',
    items: ['שיחת היכרות', 'הבנת המטרות', 'הגדרת קהל היעד', 'זיהוי האתגרים', 'הבנת הדרישות'],
  },
  {
    number: '02',
    enTitle: 'PLAN & DESIGN',
    title: 'מתכננים את הפתרון',
    items: ['אפיון מלא', 'בניית מבנה והיררכיה', 'תכנון חוויית משתמש', 'עיצוב ממשק', 'בחירת כלים וטכנולוגיות'],
  },
  {
    number: '03',
    enTitle: 'BUILD',
    title: 'הופכים את הרעיון למציאות',
    items: ['פיתוח', 'בניית רכיבים', 'שילוב כלים ואינטגרציות', 'התאמות ודיוקים', 'בדיקות ביניים'],
  },
  {
    number: '04',
    enTitle: 'REFINE & LAUNCH',
    title: 'מדייקים ומשיקים',
    items: ['בדיקות איכות מקיפות', 'תיקונים וליטוש', 'אופטימיזציה לביצועים', 'התאמה מלאה למכשירים', 'הכנה לפרסום והשקה'],
  },
];

export const TOOLKIT_GROUPS: ToolkitGroup[] = [
  {
    id: 'ai',
    title: 'AI & INTELLIGENT TOOLS',
    subtitle: 'שילוב בינה מלאכותית למחקר, פיתוח, יצירה וייעול תהליכים',
    accent: '#9B8AFB',
    tools: [
      { name: 'ChatGPT', category: 'AI Models', usage: 'מחקר, סיעור מוחות, ניסוח ותכנון תהליכים.', badge: 'AI' },
      { name: 'Claude', category: 'AI Models', usage: 'עבודה מעמיקה על ארכיטקטורה, כתיבה ופיתוח.', badge: 'CL' },
      { name: 'Gemini', category: 'AI Models', usage: 'מחקר, עיבוד מידע ופתרונות מולטי-מודאליים.', badge: 'GM' },
      { name: 'כלי AI ליצירת תמונות', category: 'Visual AI', usage: 'המחשות קונספט, נכסים גרפיים וכיוונים חזותיים.', badge: 'IM' },
      { name: 'כלי AI לכתיבה ויצירת תוכן', category: 'Content AI', usage: 'זיקוק מסרים, מבנה תוכן ומיקרו-קופי מדויק.', badge: 'TX' },
      { name: 'כלי AI לסיוע בפיתוח', category: 'Dev AI', usage: 'האצת פיתוח, בדיקות ושיפור איכות הקוד.', badge: 'DV' },
      { name: 'כלי AI למחקר ולניתוח', category: 'Research AI', usage: 'ארגון מידע, ניתוח צרכים וזיהוי הזדמנויות.', badge: 'AN' },
    ],
  },
  {
    id: 'design',
    title: 'DESIGN & CREATIVE',
    subtitle: 'עיצוב ממשקים, שפה חזותית, וידאו ואנימציה',
    accent: '#397DB8',
    tools: [
      { name: 'Figma', category: 'UI/UX', usage: 'אפיון מסכים, מערכות עיצוב ואבות-טיפוס אינטראקטיביים.', badge: 'FG' },
      { name: 'Figma Make', category: 'Prototyping', usage: 'בניית הדגמות מהירות והפיכת קונספטים לממשק חי.', badge: 'FM' },
      { name: 'Adobe Photoshop', category: 'Visuals', usage: 'עיבוד תמונות, קומפוזיציות ודיוק צבע ותאורה.', badge: 'Ps' },
      { name: 'Adobe Illustrator', category: 'Vector', usage: 'אלמנטים גרפיים, אייקונים וגרפיקה וקטורית נקייה.', badge: 'Ai' },
      { name: 'Adobe Premiere Pro', category: 'Video', usage: 'עריכת וידאו ותוכן חזותי לפרויקטים דיגיטליים.', badge: 'Pr' },
      { name: 'Adobe After Effects', category: 'Motion', usage: 'תנועה, אנימציות ממשק והמחשות דינמיות.', badge: 'Ae' },
      { name: 'Adobe Express', category: 'Quick Design', usage: 'הכנת תוצרים גרפיים מהירים ונכסים למותג.', badge: 'Ex' },
    ],
  },
  {
    id: 'web',
    title: 'WEB & DIGITAL EXPERIENCE',
    subtitle: 'פלטפורמות וכלים לבניית אתרים וחוויות אינטראקטיביות',
    accent: '#75C8C0',
    tools: [
      { name: 'WordPress', category: 'CMS', usage: 'אתרי תוכן ועסקים עם ניהול עצמאי נוח.', badge: 'WP' },
      { name: 'Elementor', category: 'Page Builder', usage: 'בניית עמודים מותאמים במהירות וגמישות.', badge: 'EL' },
      { name: 'Webflow', category: 'Visual Dev', usage: 'אתרי תדמית בעיצוב מדויק ותנועה נקייה.', badge: 'WF' },
      { name: 'Framer', category: 'Interactive Web', usage: 'אתרי מותג אינטראקטיביים ומהירים במיוחד.', badge: 'FR' },
      { name: 'Wix Studio', category: 'Web Platform', usage: 'בניית אתרים רספונסיביים עם כלי ניהול מובנים.', badge: 'WS' },
      { name: 'כלי No-Code לבניית אתרים', category: 'No-Code', usage: 'מימוש מהיר של דפי נחיתה ומוצרי MVP.', badge: 'NC' },
      { name: 'כלי Prototyping', category: 'UX Testing', usage: 'בדיקת זרימת משתמש לפני פיתוח מלא.', badge: 'PT' },
      { name: 'מערכות לניהול תוכן', category: 'CMS', usage: 'ארגון ותחזוקה פשוטה של תכנים שוטפים.', badge: 'CM' },
    ],
  },
  {
    id: 'dev',
    title: 'DEVELOPMENT & WORKFLOW',
    subtitle: 'פיתוח קוד, חיבור מערכות ואוטומציה של תהליכי עבודה',
    accent: '#173B60',
    tools: [
      { name: 'HTML', category: 'Core Web', usage: 'מבנה סמנטי, נגישות ותשתית SEO תקינה.', badge: 'H5' },
      { name: 'CSS', category: 'Styling', usage: 'עיצוב רספונסיבי, גרידים, RTL ומיקרו-אנימציות.', badge: 'C3' },
      { name: 'JavaScript', category: 'Logic', usage: 'אינטראקטיביות, לוגיקת ממשק וחוויות דינמיות.', badge: 'JS' },
      { name: 'APIs', category: 'Integration', usage: 'חיבור בין שירותים, טפסים ומערכות חיצוניות.', badge: 'API' },
      { name: 'כלי אוטומציה ואינטגרציה', category: 'Automation', usage: 'קישור תהליכים עסקיים וצמצום עבודה ידנית.', badge: 'AU' },
      { name: 'כלי ניהול ופריסה של פרויקטים', category: 'Workflow', usage: 'סדר, מעקב גרסאות ופריסה נקייה לאוויר.', badge: 'DP' },
    ],
  },
];

export const ABOUT_CONTENT = {
  eyebrow: 'BEHIND THE SCREENS',
  title: 'סקרנות טכנולוגית. חשיבה יצירתית. אהבה לפתרונות טובים.',
  portraitImage: '/images/amit-about.jpg',
  portraitImageWebp: '/images/amit-about.webp',
  workspaceImage: '/images/amit-workspace.jpg',
  workspaceImageWebp: '/images/amit-workspace.webp',
  paragraphs: [
    'אני עמית בן שבת, איש טכנולוגיה עם רקע במערכות מידע וחיבור טבעי לעולמות הדיגיטל, העיצוב והחדשנות.',
    'אני אוהב להבין איך דברים עובדים, לזהות הזדמנויות לשיפור ולמצוא דרכים להפוך רעיונות לפתרונות שאפשר באמת להשתמש בהם.',
    'הגישה שלי משלבת חשיבה מערכתית עם יצירתיות ותשומת לב לפרטים. מבחינתי, פרויקט טוב לא מתחיל בשאלה באיזו טכנולוגיה כדאי להשתמש, אלא בהבנה של מה באמת רוצים להשיג.',
    'בין אם מדובר באתר תדמית, ממשק דיגיטלי או תהליך עסקי שאפשר לייעל, אני מאמין שהפתרון הנכון הוא זה שמחבר בין מראה מדויק, שימושיות וטכנולוגיה שמתאימה למטרה.',
    'אני נהנה מהתהליך כולו: מהרעיון הראשוני, דרך התכנון והעיצוב ועד לרגע שבו הדברים מתחברים והופכים למשהו ממשי.',
  ],
  closingQuote: 'בסופו של דבר, הטכנולוגיה היא הכלי. החשיבה שמאחוריה היא מה שעושה את ההבדל.',
  focusBadges: [
    'מערכות מידע וחשיבה מערכתית',
    'עיצוב ופיתוח חוויות Web',
    'אפיון פתרונות דיגיטליים',
    'שילוב AI ואוטומציה חכמה',
  ],
};

export const CAREER_JOURNEY: JourneyMilestone[] = [
  {
    id: 'info-systems',
    periodLabel: 'בסיס אקדמי',
    title: 'השכלה אקדמית במערכות מידע',
    subtitle: 'חשיבה מערכתית, ניתוח תהליכים וחיבור בין עסקים לטכנולוגיה',
    description: 'בניית תשתית תיאורטית ומעשית בהבנת מערכות, נתונים, אפיון תהליכים ותרגום צרכים עסקיים לפתרונות טכנולוגיים.',
  },
  {
    id: 'professional-training',
    periodLabel: 'הכשרה והעמקה',
    title: 'הכשרות מקצועיות והתפתחות בעולם הטכנולוגיה',
    subtitle: 'למידה רציפה בעולמות ה-Web, עיצוב הממשקים והפתרונות הדיגיטליים',
    description: 'הרחבת ארגז הכלים והיכרות מעמיקה עם מתודולוגיות עבודה, ארכיטקטורת מידע וחוויית משתמש.',
  },
  {
    id: 'digital-building',
    periodLabel: 'עשייה וביצוע',
    title: 'פעילות בתחום הפיתוח והפתרונות הדיגיטליים',
    subtitle: 'תכנון ובניית אתרים, ממשקים וכלים מותאמים',
    description: 'יישום מעשי של תהליכי אפיון, עיצוב ופיתוח מקצה לקצה תוך מיקוד בשימושיות, ניקיון עיצובי והתאמה למטרה.',
  },
  {
    id: 'creative-tech',
    periodLabel: 'עיצוב וחדשנות',
    title: 'התנסות בכלי עיצוב וטכנולוגיות חדשות',
    subtitle: 'חיבור בין אסתטיקה של סטודיו דיגיטלי ליכולות פיתוח מודרניות',
    description: 'חקירה והטמעה של כלי עיצוב, Prototyping ופלטפורמות Web מתקדמות ליצירת חוויות מדויקות ומבודלות.',
  },
  {
    id: 'ai-era',
    periodLabel: 'כיום והלאה',
    title: 'שילוב כלי AI ואוטומציה בתהליכי עבודה',
    subtitle: 'הפיכת טכנולוגיות בינה מלאכותית לערך פרקטי ויומיומי',
    description: 'שילוב מבוקר וחכם של כלי AI ואוטומציות בבניית פתרונות דיגיטליים, ייעול משימות והרחבת האפשרויות היצירתיות.',
  },
];

export const ADVANTAGES = [
  {
    number: '01',
    enTitle: 'SYSTEM THINKING',
    heTitle: 'חשיבה מערכתית',
    description: 'חשיבה מערכתית שמסתכלת על התמונה המלאה ולא רק על המשימה הנקודתית.',
  },
  {
    number: '02',
    enTitle: 'CREATIVE APPROACH',
    heTitle: 'גישה יצירתית',
    description: 'שילוב בין חשיבה יצירתית, עיצוב מדויק ופתרונות טכנולוגיים שעובדים יחד בהרמוניה.',
  },
  {
    number: '03',
    enTitle: 'SMART TECHNOLOGY',
    heTitle: 'טכנולוגיה חכמה',
    description: 'בחירה נכונה של כלים וטכנולוגיות בהתאם למטרה העסקית — ולא לפי טרנדים חולפים.',
  },
  {
    number: '04',
    enTitle: 'PERSONAL APPROACH',
    heTitle: 'ליווי אישי וישיר',
    description: 'תקשורת ישירה, הבנה עמוקה של הצרכים והתאמה אישית לכל פרויקט משלב הרעיון ועד להשקה.',
  },
  {
    number: '05',
    enTitle: 'ATTENTION TO DETAIL',
    heTitle: 'תשומת לב לפרטים',
    description: 'הקפדה על הפרטים הקטנים שמשפיעים ישירות על חוויית המשתמש, התחושה ואיכות התוצאה.',
  },
];

export const FAQ_ITEMS = [
  {
    q: 'כמה זמן לוקח לבנות אתר?',
    a: 'משך הזמן תלוי בהיקף האתר, רמת המורכבות ומוכנות התכנים. דף נחיתה ממוקד אורך לרוב בין שבוע לשבועיים, בעוד שאתר תדמית מלא או ממשק מותאם נמשכים בדרך כלל בין שלושה לשישה שבועות — עם לוח זמנים ברור שנקבע מראש בשלב האפיון.',
  },
  {
    q: 'האם האתר מותאם למובייל?',
    a: 'בוודאי. כל אתר וממשק מתוכננים בגישת Mobile-First ועוברים התאמה ובדיקה ייעודית למסכי טלפון, טאבלט ודסקטופ — לא רק טכנית אלא גם מבחינת נוחות קריאה, מגע ומהירות טעינה.',
  },
  {
    q: 'האם ניתן לשדרג אתר קיים?',
    a: 'כן. ניתן לבצע מתיחת פנים עיצובית, שיפור חוויית משתמש והיררכיית תוכן, התאמה למובייל או שדרוג טכנולוגי של אתר קיים — בהתאם למצבו ולמטרות העסק.',
  },
  {
    q: 'האם אפשר לבנות אתר עם עיצוב ייחודי?',
    a: 'לגמרי. המטרה היא ליצור זהות חזותית שמתאימה במדויק למותג ולאופי שלכם, ולא להלביש תוכן על תבנית מוכנה שנראית כמו עשרות אתרים אחרים.',
  },
  {
    q: 'האם ניתן לשלב AI באתר?',
    a: 'כן. אפשר לשלב כלי AI בדרכים פרקטיות כמו טפסי סינון חכמים, עוזרים אינטראקטיביים, עיבוד וניתוח פניות או חיבור לאוטומציות מאחורי הקלעים — תמיד במקום שבו זה באמת משרת את המשתמש ואת העסק.',
  },
  {
    q: 'האם ניתן לפתח פתרונות דיגיטליים בהתאמה אישית?',
    a: 'בהחלט. מעבר לאתרים, אני מלווה אפיון ובנייה של ממשקים ייעודיים, כלים פנימיים, מחשבונים, דשבורדים וחיבורים בין מערכות שמותאמים לתהליך העבודה האמיתי שלכם.',
  },
  {
    q: 'האם ניתן לקבל ליווי גם לאחר השקת האתר?',
    a: 'כן. לאחר העלייה לאוויר ניתן להמשיך לליווי שוטף, עדכונים, שיפורים עתידיים, הרחבת עמודים או חיבור של כלים ויכולות נוספות ככל שהעסק גדל.',
  },
  {
    q: 'איך מתחילים פרויקט?',
    a: 'מתחילים בשיחת היכרות קצרה ולא מחייבת. מבינים יחד מה הרעיון או האתגר, מה המטרה העסקית ומה הכיוון הנכון ביותר — ולאחר מכן מקבלים הצעה מסודרת עם שלבים ותכולה ברורה.',
  },
  {
    q: 'איך נקבעת עלות הפרויקט?',
    a: 'העלות נקבעת בהתאם להיקף הפרויקט, רמת ההתאמה העיצובית, כמות העמודים או המסכים והצרכים הטכנולוגיים והאינטגרציות הנדרשות. הכול מוגדר בשקיפות מלאה מראש לאחר שיחת האפיון.',
  },
];

export const PROJECT_TYPE_OPTIONS = [
  'אתר תדמית',
  'אתר אישי / Portfolio',
  'דף נחיתה',
  'עיצוב ופיתוח ממשק',
  'פתרון דיגיטלי',
  'AI ואוטומציה',
  'אחר',
];

export const QUICK_SOLUTION_FINDER = [
  {
    id: 'presence',
    title: 'חיזוק נוכחות דיגיטלית',
    desc: 'אתר תדמית, Portfolio או דף נחיתה שמייצר אמון ופניות',
    mappedType: 'אתר תדמית',
  },
  {
    id: 'custom-tool',
    title: 'כלי או ממשק מותאם',
    desc: 'מערכת, דשבורד או חוויה אינטראקטיבית לצורך עסקי אמיתי',
    mappedType: 'פתרון דיגיטלי',
  },
  {
    id: 'ai-auto',
    title: 'ייעול עם AI ואוטומציה',
    desc: 'חיסכון בזמן, חיבור מערכות וצמצום עבודה ידנית',
    mappedType: 'AI ואוטומציה',
  },
];
