
import React from 'react';
import { Article } from '../types';

interface Props {
  articles: Article[];
  onEdit: (article: Article) => void;
}

const ArticleList: React.FC<Props> = ({ articles, onEdit }) => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-black">إدارة المقالات</h2>
          <p className="text-slate-500 text-sm mt-1">تعديل وحذف ومتابعة حالة المقالات المنشورة</p>
        </div>
        <div className="flex gap-2">
          <button className="bg-white border rounded-lg px-4 py-2 text-sm font-bold shadow-sm hover:bg-slate-50">تصفية</button>
          <button className="bg-brand text-white rounded-lg px-6 py-2 text-sm font-bold shadow-lg shadow-brand/20">تصدير إكسل</button>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">
        <table className="w-full text-right">
          <thead className="bg-slate-50 text-slate-500 text-[10px] font-black uppercase tracking-widest border-b">
            <tr>
              <th className="px-6 py-4">المقال</th>
              <th className="px-6 py-4">الكاتب</th>
              <th className="px-6 py-4">التصنيف</th>
              <th className="px-6 py-4">الحالة</th>
              <th className="px-6 py-4">المشاهدات</th>
              <th className="px-6 py-4">التاريخ</th>
              <th className="px-6 py-4 text-left">إجراءات</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {articles.map((article) => (
              <tr key={article.id} className="hover:bg-slate-50/80 transition-colors group">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-4">
                    <img src={article.featuredImage} className="w-12 h-12 rounded-lg object-cover shadow-sm" alt="" />
                    <div className="flex flex-col">
                      <span className="font-black text-slate-900 group-hover:text-brand transition-colors truncate max-w-xs">{article.title}</span>
                      <span className="text-[10px] text-slate-400 font-bold italic truncate max-w-xs">/{article.slug}</span>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm font-bold text-slate-600">{article.author}</td>
                <td className="px-6 py-4">
                   <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-xs font-bold">{article.category}</span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${article.isPublished ? 'bg-emerald-500' : 'bg-amber-500'}`}></span>
                    <span className="text-xs font-bold">{article.isPublished ? 'منشور' : 'مسودة'}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm font-black">{article.viewCount.toLocaleString()}</td>
                <td className="px-6 py-4 text-xs font-bold text-slate-400">
                  {new Date(article.publishedAt).toLocaleDateString('ar-EG')}
                </td>
                <td className="px-6 py-4 text-left">
                  <div className="flex gap-3 justify-end">
                    <button 
                      onClick={() => onEdit(article)}
                      className="text-blue-600 hover:text-blue-800 text-xs font-bold"
                    >تعديل</button>
                    <button className="text-red-500 hover:text-red-700 text-xs font-bold">حذف</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ArticleList;
