export interface SystemPillar {
  number: string;
  title: string;
  description: string;
}

export interface StoryMilestone {
  number: string;
  title: string;
  highlight?: string;
  description: string;
  note?: string;
  countries?: string[];
}

export interface WorkStep {
  number: string;
  title: string;
  description: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  badge: string;
  summary: string;
  image: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const COACH_PORTRAIT_URL =
  '/assets/aistudio/photo_2026-09-21_09-29-53_4ccab701.jpg';

export const GOOGLE_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbxhoi739nd5Zra-D3J8rWjDrltzVXYseVNIBgkz9AxKxtTJ28azsiTVmof6qyMvXiN8jw/exec';

export const WHATSAPP_NUMBER = '9647733560361';

export const RISK_DISCLAIMER_TEXT =
  'تنويه: التداول في الأسواق المالية ينطوي على مخاطر وقد لا يناسب جميع المستثمرين. النتائج المعروضة هي تجارب فردية ولا تُعد ضماناً لأرباح مستقبلية.';

export const STORY_MILESTONES: StoryMilestone[] = [
  {
    number: '01.',
    title: 'البداية والعمل السابق',
    highlight: 'دوام 10 ساعات',
    description: 'بلشت من الصفر، وكنت أشتغل موظف بدوام 10 ساعات وراتب ثابت.',
  },
  {
    number: '02.',
    title: 'أصعب لحظة',
    highlight: 'قرار البداية',
    description: 'إنك تبدأ بمجال جديد ما بتعرف عنه شي من قبل.',
  },
  {
    number: '03.',
    title: 'أول نتيجة حقيقية',
    highlight: '$150 → $1750',
    description: 'تحويل 150$ إلى 1750$ خلال شهرين بعد تدريب من الصفر لمدة شهر.',
    note: '(تجربة فردية ضمن خطة إدارة مخاطر منضبطة وليست نتيجة مضمونة للجميع)',
  },
  {
    number: '04.',
    title: 'انتشار دولي',
    highlight: '7 دول',
    description: 'فريق ومتدربون في سوريا، الأردن، فلسطين، لبنان، الإمارات، ألمانيا، وأمريكا.',
    countries: [
      '🇸🇾 سوريا',
      '🇯🇴 الأردن',
      '🇵🇸 فلسطين',
      '🇱🇧 لبنان',
      '🇦🇪 الإمارات',
      '🇩🇪 ألمانيا',
      '🇺🇸 أمريكا',
    ],
  },
];

export const SYSTEM_PILLARS: SystemPillar[] = [
  {
    number: '01.',
    title: 'تتعلم',
    description: 'أساسيات التداول من الصفر، بلغة بسيطة',
  },
  {
    number: '02.',
    title: 'تفهم',
    description: 'كيف الـ AI بيقرأ السوق وليش دخلنا وطلعنا',
  },
  {
    number: '03.',
    title: 'توظف',
    description: 'أدوات، مؤشرات، GO AGENT، وتوصيات بنظام واضح',
  },
];

export const HOW_WE_WORK_STEPS: WorkStep[] = [
  {
    number: '01.',
    title: 'تقييم وضعك وهدفك في مكالمة استشارية',
    description:
      'نراجع مستواك الحالي، وقتك المتاح، وهدفك المالي لنرسم نقطة البداية الأنسب لظروفك دون عشوائية.',
  },
  {
    number: '02.',
    title: 'بناء خطة تداول وعمل واضحة مدعومة بأدوات ذكية',
    description:
      'نجهز لك خطة منظمة تجمع بين فهم السوق وإدارة المخاطر وتوظيف الأدوات الذكية في قراءة الفرص بوضوح.',
  },
  {
    number: '03.',
    title: 'متابعة أسبوعية وتطبيق عملي خطوة بخطوة',
    description:
      'نرافقك بالتطبيق العملي والمراجعة المستمرة لتصحيح الأخطاء وتطوير انضباطك وقرارك أمام الشارت.',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'yola',
    name: 'يولا',
    badge: 'الهدوء أمام الشارت والانضباط',
    summary:
      'يولا: تخلّصت من التشتت وكثرة المعلومات المتضاربة، وأصبحت أكثر هدوءاً والتزاماً بالخطة وإدارة المخاطر أمام الشارت.',
    image: '/assets/testimonials/yola.webp',
  },
  {
    id: 'batoul',
    name: 'بتول',
    badge: 'الصبر وتأكيد الدخول',
    summary:
      'بتول: انتقلت من الاستعجال في الصفقات خاصة مع حركة الذهب السريعة إلى انتظار تأكيد الدخول والالتزام بوقف الخسارة وإدارة رأس المال.',
    image: '/assets/testimonials/batoul.webp',
  },
  {
    id: 'tuqa',
    name: 'تقى',
    badge: 'الانضباط النفسي',
    summary:
      'تقى: التبسيط والمتابعة خطوة بخطوة غيّرا نفسيتها قبل النتائج، فأصبحت أكثر التزاماً وانضباطاً برأس المال بعيداً عن العشوائية.',
    image: '/assets/testimonials/tuqa.webp',
  },
  {
    id: 'rabie',
    name: 'ربيع',
    badge: 'إدارة رأس المال',
    summary:
      'ربيع: تغلّب على الخوف من إدارة رأس المال بفضل المتابعة اليومية الدقيقة، وأصبح يعرف متى يدخل السوق ومتى يخرج بأرباح.',
    image: '/assets/testimonials/rabie.webp',
  },
  {
    id: 'yara',
    name: 'يارا',
    badge: 'تجاوز التردد',
    summary:
      'يارا: تجاوزت التردد والخوف في البداية، ومع وضع خطة عمل واضحة والمتابعة المستمرة بدأت تنجز وتلاحظ فرقاً حقيقياً.',
    image: '/assets/testimonials/yara.webp',
  },
  {
    id: 'alaa',
    name: 'علاء',
    badge: 'نتائج عملية',
    summary:
      'علاء: ضبط نفسيته والتزامه بالخطة بعد تخبّط البدايات، وبدأ يحقق نتائج عملية منظمة على الذهب (XAU/USD) بفضل المتابعة المستمرة.',
    image: '/assets/testimonials/alaa.webp',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'prior-experience',
    question: 'هل أحتاج خبرة سابقة في التداول؟',
    answer:
      'لا، نبدأ معك من الأساسيات وحتى فهم حركة السوق وإدارة رأس المال بخطة واضحة.',
  },
  {
    id: 'starting-capital',
    question: 'كم رأس المال المناسب للبدء؟',
    answer:
      'يعتمد على هدفك وخطتك، ونحدد معك المبلغ الأنسب لوضعك خلال المكالمة الاستشارية.',
  },
  {
    id: 'training-followup',
    question: 'كيف تتم المتابعة والتدريب؟',
    answer:
      'عبر جلسات تدريبية منظمة ومتابعة مستمرة لتصحيح الأخطاء وتطوير القرار أمام الشارت.',
  },
];

export const EXPERIENCE_OPTIONS = [
  'من الصفر',
  'خبرة بسيطة',
  'متداول',
] as const;

export const BUDGET_OPTIONS = [
  'أكثر من 2000$',
  'أكثر من 1000$',
  'أكثر من 500$',
  'أقل من 300$',
] as const;
