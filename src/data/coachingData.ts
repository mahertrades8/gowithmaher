export type PackageId = 'connect' | 'create' | 'complete';
export type SelectedMembershipId = PackageId | 'help';

export const HELP_PACKAGE_LABEL = 'أحتاج كوتش ماهر يساعدني بالاختيار';

export interface TradingPackage {
  id: PackageId;
  name: string;
  price: string;
  selectValue: string;
  description: string;
  featured: boolean;
  featuredLabel?: string;
  features: string[];
  result: string;
  billingNote: string;
  ctaLabel: string;
}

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
  countries?: string[];
}

export const COACH_PORTRAIT_URL =
  '/assets/aistudio/photo_2026-09-21_09-29-53_4ccab701.jpg';

export const GOOGLE_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbxhoi739nd5Zra-D3J8rWjDrltzVXYseVNIBgkz9AxKxtTJ28azsiTVmof6qyMvXiN8jw/exec';

export const WHATSAPP_NUMBER = '9647733560361';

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

export const TRADING_PACKAGES: TradingPackage[] = [
  {
    id: 'connect',
    name: 'Go Connect',
    price: '$349',
    selectValue: 'Go Connect • $349',
    description: 'للمبتدئ اللي بده يبلش من الصفر ويفهم صح',
    featured: false,
    features: [
      'Go Library',
      '3 استراتيجيات واضحة',
      '2 مؤشرات',
      '6 قنوات تعليم + تحليل',
      '30 توصية بالشهر',
      'GO Bell',
    ],
    result: 'تقرأ الشارت، تفهم الاتجاه، وتدخل صفقة بخطة',
    billingNote: 'رسوم التأسيس $349 مرة واحدة وبعدها $170 شهرياً',
    ctaLabel: 'اختر Go Connect',
  },
  {
    id: 'create',
    name: 'Go Create',
    price: '$999',
    selectValue: 'Go Create • $999',
    description: 'للي عنده أساس بسيط وبدو يسرّع ويتعمق أكتر',
    featured: false,
    features: [
      'كل شي بـ Connect + Go Lab',
      '4 استراتيجيات',
      '3 مؤشرات',
      '13 قناة',
      '60 توصية بالشهر',
      '60 يوم بدون اشتراك شهري',
    ],
    result: 'تبني أسلوبك الخاص وتدير صفقاتك بثقة أكبر',
    billingNote: 'رسوم التأسيس $999 مرة واحدة وبعدها $170 شهرياً بعد 60 يوم مجاناً',
    ctaLabel: 'اختر Go Create',
  },
  {
    id: 'complete',
    name: 'Go Complete',
    price: '$1699',
    selectValue: 'Go Complete • $1699',
    description: 'النظام الكامل: تتعلم + تفهم + توظف AI معك',
    featured: true,
    featuredLabel: '⭐️ الأكثر طلباً',
    features: [
      'كل شي بـ Create + GO AGENT حصري 24/7',
      '5 استراتيجيات كاملة',
      '6 مؤشرات احترافية',
      '15 قناة',
      '90 توصية بالشهر',
      '90 يوم بدون اشتراك شهري',
    ],
    result: 'تداول بنظام كامل: انت بتفهم السوق، و AI بيساعدك تلاقي الفرص أسرع',
    billingNote: 'رسوم التأسيس $1699 مرة واحدة وبعدها $170 شهرياً بعد 90 يوم مجاناً',
    ctaLabel: 'اختر Go Complete',
  },
];

export const EXPERIENCE_OPTIONS = [
  'من الصفر',
  'خبرة بسيطة',
  'متداول',
] as const;
