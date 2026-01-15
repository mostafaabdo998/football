
import React from 'react';
import { Article } from '../types';
import SEO from '../components/SEO';

interface Props {
  article: Article;
}

const ArticleView: React.FC<Props> = ({ article }) => {
  return (
    <>
      <SEO 
        title={article.seoTitle || article.title}
        description={article.seoDescription || article.summary}
        image={article.featuredImage}
        type="article"
        publishedTime={article.publishedAt}
        author={article.author}
      />
      <div className="max-w-4xl mx-auto px-4 py-12">
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <a href="#" className="hover:text-brand">الرئيسية</a>
          <span>/</span>
          <a href="#" className="hover:text-brand">{article.category}</a>
          <span>/</span>
          <span className="text-slate-800">{article.title}</span>
        </nav>

        <header className="mb-10">
          <span className="bg-brand/10 text-brand px-3 py-1 rounded-full text-sm font-bold mb-6 inline-block">
            {article.category}
          </span>
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 leading-tight mb-6">
            {article.title}
          </h1>
          <div className="flex items-center gap-4 text-slate-500">
            <div className="w-12 h-12 bg-slate-200 rounded-full flex items-center justify-center font-bold">AM</div>
            <div>
              <div className="text-slate-900 font-bold">{article.author}</div>
              <div className="text-sm">نُشر في: {new Date(article.publishedAt).toLocaleDateString('ar-EG')}</div>
            </div>
          </div>
        </header>

        <img 
          src={article.featuredImage} 
          alt={article.title} 
          className="w-full aspect-video object-cover rounded-3xl shadow-2xl mb-12"
        />

        <div className="prose prose-lg max-w-none prose-slate prose-headings:font-black prose-p:leading-relaxed prose-p:text-slate-700">
          <p className="text-xl font-medium text-slate-600 mb-8 leading-relaxed border-r-4 border-brand pr-6 bg-slate-50 py-4">
            {article.summary}
          </p>
          
          <div className="whitespace-pre-wrap text-lg">
            {article.content}
          </div>

          <div className="mt-12 pt-8 border-t flex flex-wrap gap-2">
            {article.tags.map(tag => (
              <span key={tag} className="bg-slate-100 hover:bg-slate-200 cursor-pointer px-4 py-1 rounded-full text-sm text-slate-600 transition-colors">
                #{tag}
              </span>
            ))}
          </div>
        </div>

        <section className="mt-20">
          <h3 className="text-2xl font-bold mb-8">قد يعجبك أيضاً</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
             <div className="group cursor-pointer">
                <div className="overflow-hidden rounded-xl mb-4">
                  <img src="https://picsum.photos/400/250?random=5" className="w-full group-hover:scale-105 transition-transform" />
                </div>
                <h4 className="font-bold group-hover:text-brand transition-colors">أخبار عاجلة من معسكر المنتخب الوطني</h4>
             </div>
             <div className="group cursor-pointer">
                <div className="overflow-hidden rounded-xl mb-4">
                  <img src="https://picsum.photos/400/250?random=6" className="w-full group-hover:scale-105 transition-transform" />
                </div>
                <h4 className="font-bold group-hover:text-brand transition-colors">تحليل: هل يستطيع مانشستر سيتي الحفاظ على اللقب؟</h4>
             </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default ArticleView;
