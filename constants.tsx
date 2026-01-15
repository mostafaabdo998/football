
import { Article, Category, Match, SiteSettings } from './types';

export const INITIAL_ARTICLES: Article[] = [
  {
    id: '1',
    title: 'ريال مدريد يحسم الكلاسيكو بفوز ثمين على برشلونة في البيرنابيو',
    slug: 'real-madrid-wins-el-clasico',
    content: 'تمكن نادي ريال مدريد من تحقيق فوز مستحق على غريمه التقليدي برشلونة بنتيجة هدفين مقابل هدف واحد في مباراة مثيرة شهدت تألق النجم فينيسيوس جونيور الذي سجل هدف الفوز في الدقائق الأخيرة من اللقاء ليعزز صدارة الفريق للمسابقة.',
    summary: 'تغطية شاملة لمباراة الكلاسيكو التي أقيمت مساء السبت في ملعب سانتياغو برنابيو وسط حضور جماهيري غفير.',
    featuredImage: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&q=80&w=1200',
    category: 'الدوري الإسباني',
    tags: ['ريال مدريد', 'برشلونة', 'الدوري الإسباني', 'كلاسيكو'],
    author: 'أحمد محمد',
    seoTitle: 'نتيجة مباراة ريال مدريد وبرشلونة اليوم - القناص الرياضي',
    seoDescription: 'شاهد ملخص وأهداف مباراة ريال مدريد وبرشلونة في الدوري الإسباني. فوز الملكي بالنقاط الثلاث.',
    isPublished: true,
    viewCount: 12500,
    publishedAt: new Date().toISOString()
  },
  {
    id: '2',
    title: 'ميركاتو الصيف: هل ينتقل محمد صلاح إلى الدوري السعودي؟ تطورات جديدة',
    slug: 'mohamed-salah-transfer-news',
    content: 'تتزايد الأنباء حول مستقبل النجم المصري محمد صلاح مع نادي ليفربول الإنجليزي في ظل الاهتمام الكبير من أندية دوري روشن السعودي التي ترغب في ضمه بصفقة تاريخية قد تجعله اللاعب الأغلى في تاريخ الدوري.',
    summary: 'تحليل خاص لمستقبل محمد صلاح والوجهة المقبلة للنجم المصري في الميركاتو الصيفي وتأثير ذلك على ليفربول.',
    featuredImage: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&q=80&w=1200',
    category: 'سوق الانتقالات',
    tags: ['محمد صلاح', 'ليفربول', 'الدوري السعودي', 'انتقالات'],
    author: 'سارة خالد',
    seoTitle: 'مستقبل محمد صلاح مع ليفربول - أخبار الانتقالات',
    seoDescription: 'آخر أخبار انتقال محمد صلاح إلى الدوري السعودي. هل يغادر صلاح ليفربول في الميركاتو الصيفي؟',
    isPublished: true,
    viewCount: 8400,
    publishedAt: new Date().toISOString()
  },
  {
    id: '3',
    title: 'الهلال يواصل سلسلة انتصاراته القياسية في دوري روشن',
    slug: 'al-hilal-win-streak',
    content: 'واصل نادي الهلال السعودي هيمنته المطلقة على منافسات دوري روشن للمحترفين بعد فوزه العريض على منافسه بنتيجة أربعة أهداف نظيفة في مباراة شهدت تألقاً جماعياً لنجوم الزعيم.',
    summary: 'تقرير مفصل عن فوز الهلال الأخير وأرقامه القياسية التي حطمها هذا الموسم في الدوري المحلي.',
    featuredImage: 'https://images.unsplash.com/photo-1575361204480-aadea25e6e68?auto=format&fit=crop&q=80&w=1200',
    category: 'الدوري السعودي',
    tags: ['الهلال', 'دوري روشن', 'السعودية'],
    author: 'فهد العتيبي',
    seoTitle: 'أخبار الهلال اليوم - القناص الرياضي',
    seoDescription: 'تغطية مستمرة لمسيرة الهلال في الدوري السعودي وأرقامه القياسية.',
    isPublished: true,
    viewCount: 15200,
    publishedAt: new Date().toISOString()
  }
];

export const CATEGORIES: Category[] = [
  { id: '1', name: 'كرة قدم عالمية', slug: 'world-football' },
  { id: '2', name: 'الدوري السعودي', slug: 'saudi-league' },
  { id: '3', name: 'الدوري الإنجليزي', slug: 'premier-league' },
  { id: '4', name: 'تنس', slug: 'tennis' },
  { id: '5', name: 'كرة سلة', slug: 'basketball' }
];

export const MOCK_MATCHES: Match[] = [
  { id: 'm1', teamHome: 'الهلال', teamAway: 'النصر', scoreHome: 2, scoreAway: 1, time: '75\'', status: 'LIVE' },
  { id: 'm2', teamHome: 'ليفربول', teamAway: 'مانشستر سيتي', scoreHome: 0, scoreAway: 0, time: '20\'', status: 'LIVE' },
  { id: 'm3', teamHome: 'ريال مدريد', teamAway: 'برشلونة', scoreHome: 2, scoreAway: 1, time: '90\'', status: 'FINISHED' },
  { id: 'm4', teamHome: 'ميلان', teamAway: 'إنتر', scoreHome: 0, scoreAway: 0, time: '21:45', status: 'UPCOMING' },
];

export const INITIAL_SETTINGS: SiteSettings = {
  breakingNews: [
    "🔥 ريال مدريد يعلن غياب فينيسيوس عن موقعة دوري الأبطال للإصابة",
    "🏆 الهلال يقترب من حسم لقب الدوري السعودي حسابياً قبل 4 جولات",
    "⚽ محمد صلاح يحقق رقماً قياسياً جديداً كأكثر لاعب تسجيلاً في تاريخ الريدز",
    "🚀 رسمياً.. تحديد موعد قرعة نهائيات كأس العالم للأندية بمشاركة الأهلي والعين"
  ],
  footerDescription: "صحيفة رياضية إلكترونية متخصصة، تهتم بكافة الأحداث الرياضية المحلية والعالمية، تغطية حصرية للمباريات، تحليلات فنية، وأخبار الميركاتو لحظة بلحظة بدقة ومصداقية.",
  contactEmail: "info@alqannas.com"
};
