
import React from 'react';
import { Article } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface Props {
  articles: Article[];
  onEdit: (article: Article) => void;
}

const DashboardOverview: React.FC<Props> = ({ articles, onEdit }) => {
  const data = [
    { name: 'السبت', views: 4000 },
    { name: 'الأحد', views: 3000 },
    { name: 'الاثنين', views: 2000 },
    { name: 'الثلاثاء', views: 2780 },
    { name: 'الأربعاء', views: 1890 },
    { name: 'الخميس', views: 2390 },
    { name: 'الجمعة', views: 3490 },
  ];

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-black">نظرة عامة على الإحصائيات</h2>
        <div className="flex gap-2">
          <button className="bg-white border rounded-lg px-4 py-2 text-sm font-medium">آخر 7 أيام</button>
          <button className="bg-brand text-white rounded-lg px-4 py-2 text-sm font-bold shadow-lg shadow-brand/20">تصدير تقرير</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="إجمالي المشاهدات" value="124,500" change="+12.5%" color="bg-blue-500" />
        <StatCard title="المقالات المنشورة" value={articles.length.toString()} change="+3" color="bg-emerald-500" />
        <StatCard title="وقت القراءة المتوسط" value="4:20 د" change="-2.1%" color="bg-amber-500" />
        <StatCard title="المشتركين الجدد" value="850" change="+24%" color="bg-purple-500" />
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border">
        <h3 className="font-bold mb-6">زيارات الموقع الأسبوعية</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="views" fill="#e11d48" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">
        <div className="p-6 border-b flex justify-between items-center">
          <h3 className="font-bold">أحدث المقالات</h3>
          <button className="text-brand text-sm font-bold hover:underline">مشاهدة الكل</button>
        </div>
        <table className="w-full text-right">
          <thead className="bg-slate-50 text-slate-500 text-sm">
            <tr>
              <th className="px-6 py-4 font-medium">المقال</th>
              <th className="px-6 py-4 font-medium">التصنيف</th>
              <th className="px-6 py-4 font-medium">تاريخ النشر</th>
              <th className="px-6 py-4 font-medium">المشاهدات</th>
              <th className="px-6 py-4 font-medium">الحالة</th>
              <th className="px-6 py-4 font-medium">إجراءات</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {articles.map(article => (
              <tr key={article.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <img src={article.featuredImage} className="w-10 h-10 rounded object-cover" />
                    <span className="font-medium text-slate-800 truncate max-w-xs">{article.title}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-slate-600">{article.category}</td>
                <td className="px-6 py-4 text-sm text-slate-500">{new Date(article.publishedAt).toLocaleDateString('ar-EG')}</td>
                <td className="px-6 py-4 text-sm font-bold">{article.viewCount.toLocaleString()}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded text-xs font-bold ${article.isPublished ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                    {article.isPublished ? 'منشور' : 'مسودة'}
                  </span>
                </td>
                <td className="px-6 py-4">
                   <button 
                    onClick={() => onEdit(article)}
                    className="text-blue-600 hover:text-blue-800 text-sm font-bold"
                   >
                     تعديل
                   </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const StatCard = ({ title, value, change, color }: any) => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border flex items-center justify-between">
    <div>
      <div className="text-slate-500 text-sm font-medium mb-1">{title}</div>
      <div className="text-2xl font-black text-slate-900">{value}</div>
      <div className={`text-xs mt-2 font-bold ${change.startsWith('+') ? 'text-emerald-500' : 'text-rose-500'}`}>
        {change} <span className="text-slate-400 font-normal">منذ الشهر الماضي</span>
      </div>
    </div>
    <div className={`w-12 h-12 ${color} rounded-xl flex items-center justify-center text-white text-xl shadow-lg opacity-80`}>
      📊
    </div>
  </div>
);

export default DashboardOverview;
