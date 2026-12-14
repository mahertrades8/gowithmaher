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

export interface TestimonialItem {
  id: string;
  name: string;
  badge: string;
  summary: string;
  image: string;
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

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'yara',
    name: 'يارا',
    badge: 'تجاوز التردد',
    summary:
      'يارا: تجاوزت التردد والخوف في البداية، ومع وضع خطة عمل واضحة والمتابعة المستمرة بدأت تنجز وتلاحظ فرقاً حقيقياً.',
    image: '/assets/aistudio/_____9d8714e9.PNG',
  },
  {
    id: 'batoul',
    name: 'بتول',
    badge: 'الصبر وتأكيد الدخول',
    summary:
      'بتول: انتقلت من الاستعجال في الصفقات خاصة مع حركة الذهب السريعة إلى انتظار تأكيد الدخول والالتزام بوقف الخسارة وإدارة رأس المال.',
    image: '/assets/aistudio/_____baf64f73.PNG',
  },
  {
    id: 'tuqa',
    name: 'تقى',
    badge: 'الانضباط النفسي',
    summary:
      'تقى: التبسيط والمتابعة خطوة بخطوة غيّرا نفسيتها قبل النتائج، فأصبحت أكثر التزاماً وانضباطاً برأس المال بعيداً عن العشوائية.',
    image: '/assets/aistudio/____e712ac69.PNG',
  },
  {
    id: 'rabie',
    name: 'ربيع',
    badge: 'إدارة رأس المال',
    summary:
      'ربيع: تغلّب على الخوف من إدارة رأس المال بفضل المتابعة اليومية الدقيقة، وأصبح يعرف متى يدخل السوق ومتى يخرج بأرباح.',
    image: '/assets/aistudio/_____eb2d7255.PNG',
  },
  {
    id: 'yola',
    name: 'يولا',
    badge: 'الهدوء أمام الشارت',
    summary:
      'يولا: تخلّصت من التشتت وكثرة المعلومات المتضاربة، وأصبحت أكثر هدوءاً والتزاماً بالخطة وإدارة المخاطر أمام الشارت.',
    image: '/assets/aistudio/_____5421630d.PNG',
  },
  {
    id: 'alaa',
    name: 'علاء',
    badge: 'نتائج عملية',
    summary:
      'علاء: ضبط نفسيته والتزامه بالخطة بعد تخبّط البدايات، وبدأ يحقق نتائج عملية منظمة على الذهب (XAU/USD) بفضل المتابعة المستمرة.',
    image: '/assets/aistudio/_____d9d86820.PNG',
  },
];

export const EXPERIENCE_OPTIONS = [
  'من الصفر',
  'خبرة بسيطة',
  'متداول',
] as const;

export const BUDGET_OPTIONS = [
  'أقل من 500$',
  '500$',
  '1,000$',
  'أكثر من 2,000$',
] as const;
