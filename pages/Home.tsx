
import React, { useState, useEffect } from 'react';
import { Article, Match } from '../types';
import SEO from '../components/SEO';

interface Props {
  articles: Article[];
  matches: Match[];
  onArticleClick: (article: Article) => void;
}

const Home: React.FC<Props> = ({ articles, matches, onArticleClick }) => {
  const [activeSlide, setActiveSlide] = useState(0);
  const featuredArticles = articles.filter(a => a.isPublished).slice(0, 3);
  const feedArticles = articles.filter(a => a.isPublished);
  
  useEffect(() => {
    if (featuredArticles.length > 0) {
      const timer = setInterval(() => {
        setActiveSlide((prev) => (prev + 1) % featuredArticles.length);
      }, 6000);
      return () => clearInterval(timer);
    }
  }, [featuredArticles.length]);

  return (
    <>
      <SEO 
        title="القناص الرياضي - سرعة الخبر ودقة النشر" 
        description="تغطية شاملة لكل أحداث الرياضة، الدوري السعودي، الدوري الإنجليزي، دوري أبطال أوروبا، ونتائج حية لحظة بلحظة."
        image={featuredArticles[0]?.featuredImage}
      />

      <div className="max-w-7xl mx-auto px-4 py-8 space-y-10">
        
        {/* Live Scores Ticker */}
        <section className="bg-white border-b-2 border-slate-100 flex items-stretch h-20 shadow-sm rounded-xl overflow-hidden">
          <div className="bg-slate-900 text-white px-8 flex flex-col justify-center shrink-0">
             <span className="text-[10px] font-black uppercase tracking-widest text-brand-light">Match Day</span>
             <span className="text-xs font-bold">نتائج مباشرة</span>
          </div>
          <div className="flex-1 overflow-x-auto flex items-center gap-0 custom-scrollbar divide-x divide-x-reverse">
            {matches.map((match) => (
              <div key={match.id} className="px-8 min-w-[220px] shrink-0 hover:bg-slate-50 transition-colors cursor-pointer flex flex-col justify-center border-l">
                <div className="flex justify-between items-center mb-1">
                   <span className="text-xs font-black truncate max-w-[80px]">{match.teamHome}</span>
                   <span className="text-sm font-black text-brand mx-2">{match.scoreHome} - {match.scoreAway}</span>
                   <span className="text-xs font-black truncate max-w-[80px]">{match.teamAway}</span>
                </div>
                <div className="flex justify-between items-center text-[10px] font-bold text-slate-400">
                   <span className={`${match.status === 'LIVE' ? 'text-emerald-500 animate-pulse' : ''}`}>
                     {match.status === 'LIVE' ? `الدقيقة ${match.time}` : match.status === 'FINISHED' ? 'انتهت' : match.time}
                   </span>
                   <span>{match.status === 'LIVE' ? '🔴 مباشر' : match.status === 'FINISHED' ? '✔️ تقرير' : '⏳ قريبا'}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="bg-slate-100 px-6 flex items-center hover:bg-slate-200 cursor-pointer shrink-0 border-r">
             <span className="text-xs font-black">كل المباريات</span>
          </div>
        </section>

        {/* Hero Section */}
        {featuredArticles.length > 0 && (
          <section className="grid grid-cols-1 lg:grid-cols-4 lg:grid-rows-2 gap-4 h-[600px]">
            <div 
              className="lg:col-span-2 lg:row-span-2 relative group overflow-hidden rounded-2xl shadow-xl cursor-pointer"
              onClick={() => onArticleClick(featuredArticles[0])}
            >
              <img src={featuredArticles[0]?.featuredImage} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent flex flex-col justify-end p-8">
                 <span className="bg-brand text-white px-4 py-1 rounded text-[10px] font-black w-fit mb-4 uppercase">أهم الأخبار</span>
                 <h2 className="text-3xl font-black text-white mb-4 leading-tight group-hover:text-brand-light transition-colors">{featuredArticles[0]?.title}</h2>
                 <p className="text-slate-300 text-sm line-clamp-2 max-w-xl font-bold">{featuredArticles[0]?.summary}</p>
              </div>
            </div>

            {featuredArticles.slice(1, 3).map((article) => (
              <div 
                key={article.id}
                className="lg:col-span-2 relative group overflow-hidden rounded-2xl shadow-lg cursor-pointer h-full"
                onClick={() => onArticleClick(article)}
              >
                <img src={article.featuredImage} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent flex flex-col justify-end p-6">
                   <span className="bg-white/20 backdrop-blur-md text-white px-3 py-1 rounded text-[9px] font-black w-fit mb-2 uppercase">{article.category}</span>
                   <h3 className="text-xl font-black text-white leading-tight group-hover:text-brand-light transition-colors">{article.title}</h3>
                </div>
              </div>
            ))}
          </section>
        )}

        {/* Content Body */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-8">
            <div className="flex items-center justify-between border-r-8 border-brand pr-4 bg-white py-4 rounded-l-xl shadow-sm">
               <h3 className="text-2xl font-black italic">أحدث ما تم نشره</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {feedArticles.map((article, i) => (
                <div 
                  key={`${article.id}-${i}`}
                  className="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all group cursor-pointer"
                  onClick={() => onArticleClick(article)}
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img src={article.featuredImage} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt="" />
                    <div className="absolute top-4 right-4">
                       <span className="bg-brand text-white px-3 py-1 rounded text-[10px] font-black shadow-lg uppercase">{article.category}</span>
                    </div>
                  </div>
                  <div className="p-6 space-y-3">
                    <h4 className="text-lg font-black text-slate-900 group-hover:text-brand transition-colors line-clamp-2 leading-tight">
                      {article.title}
                    </h4>
                    <p className="text-slate-500 text-xs font-bold leading-relaxed line-clamp-3">
                      {article.summary}
                    </p>
                    <div className="pt-4 mt-2 border-t border-slate-50 flex justify-between items-center text-[10px] font-black text-slate-400">
                       <span className="flex items-center gap-1">✍️ {article.author}</span>
                       <span className="flex items-center gap-1">📅 {new Date(article.publishedAt).toLocaleDateString('ar-EG')}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <aside className="lg:col-span-4 space-y-10">
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-8">
              <h3 className="text-xl font-black mb-8 border-r-4 border-brand pr-4 flex items-center gap-3">
                <span className="text-brand">#</span>
                الأكثر قراءة
              </h3>
              <div className="space-y-8">
                {feedArticles.slice(0, 5).map((article, i) => (
                  <div 
                    key={i} 
                    className="flex gap-4 group cursor-pointer items-start"
                    onClick={() => onArticleClick(article)}
                  >
                    <span className="text-3xl font-black text-slate-100 group-hover:text-brand transition-colors italic leading-none shrink-0">0{i+1}</span>
                    <div className="space-y-1">
                      <h5 className="font-black text-slate-800 text-sm leading-tight group-hover:text-brand transition-colors line-clamp-2">{article.title}</h5>
                      <span className="text-[9px] text-slate-400 font-black uppercase tracking-widest">{article.category}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
};

export default Home;
