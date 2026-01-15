
import React from 'react';
import { SiteSettings } from '../types';

interface Props {
  children: React.ReactNode;
  onNavigate: (path: string) => void;
  settings: SiteSettings;
}

const PublicLayout: React.FC<Props> = ({ children, onNavigate, settings }) => {
  const categories = [
    { name: 'الرئيسية', path: 'home' },
    { name: 'أخبار اليوم', path: '#' },
    { name: 'الدوري السعودي', path: '#' },
    { name: 'الدوري الإنجليزي', path: '#' },
    { name: 'الدوري الإسباني', path: '#' },
    { name: 'ميركاتو', path: '#' },
    { name: 'فيديو القناص', path: '#' },
    { name: 'المزيد', path: '#' }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Top Bar */}
      <div className="bg-slate-950 text-white py-1.5 text-[11px] font-bold border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <div className="flex gap-4 items-center">
            <span className="flex items-center gap-2">
              <span className="text-brand-light">●</span>
              {new Intl.DateTimeFormat('ar-EG', { dateStyle: 'full' }).format(new Date())}
            </span>
          </div>
          <div className="flex gap-5 items-center">
            <div className="flex gap-3 border-l border-white/10 pl-5">
              <span className="hover:text-brand-light cursor-pointer transition-colors">Facebook</span>
              <span className="hover:text-brand-light cursor-pointer transition-colors">X</span>
              <span className="hover:text-brand-light cursor-pointer transition-colors">Instagram</span>
            </div>
            <button 
              onClick={() => onNavigate('dashboard')}
              className="bg-brand hover:bg-brand-light px-3 py-0.5 rounded text-[10px] transition-all"
            >
              دخول المحررين
            </button>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="bg-white py-8">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <div className="hidden lg:block w-1/3">
             <div className="h-20 bg-slate-50 border border-slate-100 rounded flex items-center justify-center text-slate-300 text-[10px] font-bold uppercase">مساحة إعلانية</div>
          </div>
          <div 
            className="w-full lg:w-1/3 flex flex-col items-center cursor-pointer" 
            onClick={() => onNavigate('home')}
          >
            <div className="relative">
              <h1 className="text-6xl font-[900] text-slate-900 tracking-tighter leading-none">
                القناص<span className="text-brand"> الرياضي</span>
              </h1>
              <div className="absolute -top-4 -right-6 w-10 h-10 bg-brand text-white flex items-center justify-center font-black rounded-tr-2xl rounded-bl-2xl rotate-12 shadow-lg">ق</div>
            </div>
            <p className="text-[10px] font-bold text-slate-400 mt-2 tracking-[0.3em] uppercase">The Sports Sniper</p>
          </div>
          <div className="hidden lg:block w-1/3 text-left">
             <div className="flex flex-col items-end gap-2">
               <span className="text-xs font-bold text-slate-500 italic">"دقة في الخبر.. سرعة في النشر"</span>
               <div className="flex gap-2">
                  <div className="px-2 py-1 bg-brand text-white text-[10px] font-bold rounded uppercase">LIVE</div>
                  <div className="px-2 py-1 bg-slate-100 text-slate-600 text-[10px] font-bold rounded uppercase">NEWS ROOM</div>
               </div>
             </div>
          </div>
        </div>
      </header>

      {/* Main Navigation */}
      <nav className="bg-slate-900 text-white sticky top-0 z-50 border-y-4 border-brand shadow-xl">
        <div className="max-w-7xl mx-auto px-4">
          <ul className="flex flex-wrap items-center overflow-x-auto custom-scrollbar">
            {categories.map((cat, idx) => (
              <li 
                key={idx} 
                className={`relative px-5 py-4 font-bold text-sm cursor-pointer whitespace-nowrap transition-all hover:bg-white/5 border-l border-white/5 ${idx === 0 ? 'bg-brand' : ''}`}
                onClick={() => cat.path !== '#' && onNavigate(cat.path)}
              >
                {cat.name}
              </li>
            ))}
            <li className="mr-auto px-4 cursor-pointer hover:text-brand transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </li>
          </ul>
        </div>
      </nav>

      {/* Breaking News Ticker */}
      <div className="bg-slate-50 border-b flex items-center h-11 overflow-hidden">
        <div className="bg-brand text-white px-6 h-full flex items-center font-black text-sm relative z-10 shadow-2xl whitespace-nowrap italic">
          عاجل الآن
        </div>
        <div className="flex-1 overflow-hidden relative h-full">
          <div className="whitespace-nowrap flex gap-16 items-center h-full breaking-news-anim py-2 text-xs font-bold text-slate-700">
            {settings.breakingNews.map((news, i) => (
               <span key={i} className="flex items-center gap-2 underline decoration-brand decoration-2 underline-offset-4 cursor-pointer hover:text-brand">
                 {news}
               </span>
            ))}
          </div>
        </div>
      </div>

      <main className="flex-grow">
        {children}
      </main>

      <footer className="bg-slate-900 text-white mt-16">
        <div className="bg-brand py-6">
          <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
            <h3 className="text-xl font-black italic">كن شريكاً في النجاح.. أعلن معنا الآن</h3>
            <button className="bg-white text-brand px-10 py-3 rounded-lg font-black hover:bg-slate-100 transition-all shadow-xl">تواصل مع قسم الإعلانات</button>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-16">
            <div className="col-span-1 md:col-span-2 space-y-8">
               <div className="flex items-center gap-3">
                 <div className="w-12 h-12 bg-brand rounded-xl flex items-center justify-center font-black text-2xl shadow-lg">ق</div>
                 <h2 className="text-4xl font-black italic tracking-tighter uppercase">القناص الرياضي</h2>
               </div>
               <p className="text-slate-400 leading-relaxed text-sm max-w-md">
                 {settings.footerDescription}
               </p>
               <div className="flex gap-4">
                 {['FB', 'X', 'IG', 'YT', 'WA'].map(social => (
                   <div key={social} className="w-10 h-10 bg-slate-800 rounded flex items-center justify-center hover:bg-brand transition-all cursor-pointer font-bold text-xs">{social}</div>
                 ))}
               </div>
            </div>
            <div>
              <h3 className="text-lg font-bold mb-8 border-r-4 border-brand pr-4">خريطة الموقع</h3>
              <ul className="grid grid-cols-2 gap-y-4 text-slate-400 text-sm font-bold">
                <li className="hover:text-brand-light transition-colors cursor-pointer">عن القناص</li>
                <li className="hover:text-brand-light transition-colors cursor-pointer">فريق العمل</li>
                <li className="hover:text-brand-light transition-colors cursor-pointer">سياسة الخصوصية</li>
                <li className="hover:text-brand-light transition-colors cursor-pointer">اتصل بنا</li>
                <li className="hover:text-brand-light transition-colors cursor-pointer">أخبار المحترفين</li>
                <li className="hover:text-brand-light transition-colors cursor-pointer">بث مباشر</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-bold mb-8 border-r-4 border-brand pr-4">النشرة البريدية</h3>
              <p className="text-xs text-slate-500 mb-6 font-bold leading-relaxed">اشترك لتصلك أهم الأنباء والنتائج الحية فور صدورها عبر بريدك الإلكتروني.</p>
              <div className="flex">
                <input type="email" placeholder="البريد الإلكتروني" className="bg-slate-800 border-none rounded-r-lg px-4 py-3 w-full focus:ring-2 focus:ring-brand outline-none text-sm font-bold" />
                <button className="bg-brand px-6 py-3 rounded-l-lg font-black hover:bg-brand-light transition-all">اشتراك</button>
              </div>
            </div>
          </div>
          <div className="border-t border-slate-800 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center text-slate-500 text-xs font-bold gap-4">
            <p>&copy; {new Date().getFullYear()} القناص الرياضي - مؤسسة القناص للإعلام والتوثيق. جميع الحقوق محفوظة.</p>
            <div className="flex gap-6">
              <span className="cursor-pointer hover:text-white">شروط الاستخدام</span>
              <span className="cursor-pointer hover:text-white">حقوق الملكية</span>
              <span className="cursor-pointer hover:text-white">الأرشيف</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default PublicLayout;
