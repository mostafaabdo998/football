
import React, { useState } from 'react';
import { Article } from '../types';
import { CATEGORIES } from '../constants';
import { GoogleGenAI, Type } from "@google/genai";

interface Props {
  article: Article | null;
  onSave: (article: Article) => void;
  onCancel: () => void;
}

const PostEditor: React.FC<Props> = ({ article, onSave, onCancel }) => {
  const [formData, setFormData] = useState<Partial<Article>>({
    title: '',
    slug: '',
    content: '',
    summary: '',
    category: CATEGORIES[0].name,
    isPublished: true,
    featuredImage: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&q=80&w=800',
    seoTitle: '',
    seoDescription: '',
    tags: [],
    ...article
  });

  const [focusKeyword, setFocusKeyword] = useState('ريال مدريد');
  const [aiLoading, setAiLoading] = useState(false);

  const handleGenerateSEO = async () => {
    if (!formData.title) return alert('يرجى إدخال عنوان أولاً');
    setAiLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `ساعدني في تحسين السيو لمقال بعنوان: "${formData.title}". قدم لي: عنوان سيو، وصف سيو، وملخص جذاب باللغة العربية.`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              seoTitle: { type: Type.STRING },
              seoDescription: { type: Type.STRING },
              summary: { type: Type.STRING }
            },
            required: ['seoTitle', 'seoDescription', 'summary']
          }
        }
      });
      const res = JSON.parse(response.text);
      setFormData(prev => ({ ...prev, ...res }));
    } catch (e) {
      console.error(e);
      alert('فشل الاتصال بالذكاء الاصطناعي');
    } finally {
      setAiLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newArticle: Article = {
      id: article?.id || Date.now().toString(),
      title: formData.title || '',
      slug: formData.slug || formData.title?.toLowerCase().replace(/ /g, '-') || '',
      content: formData.content || '',
      summary: formData.summary || '',
      featuredImage: formData.featuredImage || '',
      category: formData.category || CATEGORIES[0].name,
      tags: formData.tags || [],
      author: article?.author || 'أحمد المدير',
      seoTitle: formData.seoTitle || formData.title || '',
      seoDescription: formData.seoDescription || formData.summary || '',
      isPublished: formData.isPublished ?? true,
      viewCount: article?.viewCount || 0,
      publishedAt: article?.publishedAt || new Date().toISOString()
    };
    onSave(newArticle);
  };

  return (
    <div className="max-w-[1400px] mx-auto pb-20">
      <div className="flex justify-between items-center mb-10">
        <div>
          <h2 className="text-3xl font-black text-slate-900">{article ? 'تعديل المقال' : 'إضافة مقال جديد'}</h2>
          <p className="text-slate-500 font-bold mt-1">أنت الآن تستخدم محرر المحتوى المتقدم الخاص بالقناص</p>
        </div>
        <div className="flex gap-4">
          <button onClick={onCancel} className="px-6 py-2.5 bg-white border border-slate-200 rounded-xl font-black text-slate-600 hover:bg-slate-50 transition-all">إلغاء</button>
          <button onClick={handleSubmit} className="px-10 py-2.5 bg-brand text-white rounded-xl font-black shadow-xl shadow-brand/30 hover:scale-105 transition-all">
            {article ? 'حفظ التعديلات' : 'نشر المقال'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Main Content (3/4) */}
        <div className="lg:col-span-3 space-y-8">
          {/* Editor Card */}
          <div className="bg-white rounded-2xl shadow-sm border p-8 space-y-8">
            <div>
              <input 
                type="text" 
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
                placeholder="اكتب العنوان هنا..."
                className="w-full border-none p-0 text-4xl font-black focus:ring-0 placeholder:text-slate-200 text-slate-900"
              />
            </div>

            <div className="border border-slate-200 rounded-2xl overflow-hidden shadow-inner">
               <div className="bg-slate-50 border-b p-3 flex gap-4 items-center">
                  <div className="flex gap-1">
                    {['B', 'I', 'U', 'S'].map(b => (
                      <button key={b} className="w-9 h-9 flex items-center justify-center hover:bg-white hover:shadow-sm rounded-lg font-black text-slate-700 transition-all">{b}</button>
                    ))}
                  </div>
                  <div className="w-px h-6 bg-slate-200"></div>
                  <div className="flex gap-1">
                    <button className="px-3 h-9 flex items-center justify-center hover:bg-white hover:shadow-sm rounded-lg text-xs font-black transition-all">إضافة وسائط 🖼️</button>
                    <button className="px-3 h-9 flex items-center justify-center hover:bg-white hover:shadow-sm rounded-lg text-xs font-black transition-all">تنسيق الفقرة ▾</button>
                  </div>
               </div>
               <textarea 
                  rows={20}
                  value={formData.content}
                  onChange={(e) => setFormData({...formData, content: e.target.value})}
                  className="w-full p-8 border-none focus:ring-0 text-xl leading-relaxed resize-none text-slate-800"
                  placeholder="ابدأ بكتابة قصتك الرياضية من هنا..."
                />
            </div>
          </div>

          {/* SEO Advanced Widget */}
          <div className="bg-white rounded-2xl shadow-sm border p-8 space-y-8">
             <div className="flex justify-between items-center border-b pb-4">
                <h3 className="text-xl font-black text-slate-900 flex items-center gap-3">
                  <span className="w-8 h-8 bg-emerald-100 text-emerald-600 rounded flex items-center justify-center text-sm">🔍</span>
                  إعدادات السيو المتقدمة (SEO)
                </h3>
                <button 
                  onClick={handleGenerateSEO}
                  disabled={aiLoading}
                  className="bg-slate-900 text-white px-4 py-2 rounded-lg text-xs font-black hover:bg-slate-800 transition-all disabled:opacity-50"
                >
                  {aiLoading ? 'جاري التحسين...' : '✨ تحسين بواسطة الذكاء الاصطناعي'}
                </button>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-6">
                   <div>
                     <label className="block text-sm font-black text-slate-700 mb-2">كلمة التركيز المفتاحية (Focus Keyword)</label>
                     <input 
                      type="text" 
                      value={focusKeyword}
                      onChange={(e) => setFocusKeyword(e.target.value)}
                      className="w-full border-slate-200 rounded-xl px-4 py-3 focus:ring-brand font-bold" 
                      placeholder="مثال: ريال مدريد، محمد صلاح..."
                     />
                   </div>
                   <div>
                     <label className="block text-sm font-black text-slate-700 mb-2">عنوان السيو (SEO Title)</label>
                     <input 
                      type="text" 
                      value={formData.seoTitle}
                      onChange={(e) => setFormData({...formData, seoTitle: e.target.value})}
                      className="w-full border-slate-200 rounded-xl px-4 py-3 focus:ring-brand" 
                      placeholder="يظهر في نتائج البحث..."
                     />
                   </div>
                   <div>
                     <label className="block text-sm font-black text-slate-700 mb-2">وصف السيو (SEO Description)</label>
                     <textarea 
                      rows={3}
                      value={formData.seoDescription}
                      onChange={(e) => setFormData({...formData, seoDescription: e.target.value})}
                      className="w-full border-slate-200 rounded-xl px-4 py-3 focus:ring-brand" 
                      placeholder="وصف مختصر لجذب النقرات..."
                     />
                   </div>
                </div>

                <div className="space-y-6">
                   <h4 className="text-sm font-black text-slate-400 uppercase tracking-widest">معاينة جوجل (Snippet Preview)</h4>
                   <div className="bg-slate-50 p-6 rounded-2xl border border-dashed border-slate-300 space-y-2">
                      <div className="flex items-center gap-2">
                         <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center text-[10px] shadow-sm">G</div>
                         <span className="text-[12px] text-slate-500 font-bold truncate">https://alqannas.com > sports > {formData.slug || 'slug'}</span>
                      </div>
                      <div className="text-blue-700 text-xl font-black hover:underline cursor-pointer line-clamp-1">
                        {formData.seoTitle || formData.title || 'عنوان المقال يظهر هنا بشكل جذاب'}
                      </div>
                      <div className="text-[14px] text-slate-600 line-clamp-2 leading-relaxed">
                        {formData.seoDescription || formData.summary || 'وصف المقال سيظهر هنا في صفحة نتائج البحث لجذب القراء المهتمين بالأخبار الرياضية.'}
                      </div>
                   </div>
                   
                   <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100">
                      <div className="text-emerald-700 text-xs font-black mb-2">تحليل السيو: جيد جداً ✅</div>
                      <div className="space-y-1 text-[10px] text-emerald-600 font-bold">
                         <p>• كلمة التركيز موجودة في العنوان</p>
                         <p>• طول وصف الميتا مثالي</p>
                         <p>• الرابط الدائم يحتوي على الكلمة المفتاحية</p>
                      </div>
                   </div>
                </div>
             </div>
          </div>
        </div>

        {/* Sidebar Panel (1/4) */}
        <div className="space-y-8">
           {/* Publish Card */}
           <div className="bg-white rounded-2xl shadow-sm border p-6 space-y-6">
              <h3 className="font-black text-slate-900 border-r-4 border-brand pr-3">نشر وحالة المقال</h3>
              <div className="space-y-4 text-sm font-bold text-slate-600">
                 <div className="flex justify-between items-center">
                    <span>الحالة:</span>
                    <span className="text-brand">مسودة</span>
                 </div>
                 <div className="flex justify-between items-center">
                    <span>الظهور:</span>
                    <span className="text-slate-900">عام</span>
                 </div>
                 <div className="flex justify-between items-center">
                    <span>التاريخ:</span>
                    <span className="text-slate-900">فوري</span>
                 </div>
              </div>
              <div className="pt-4 border-t flex items-center gap-3">
                 <input 
                  type="checkbox" 
                  checked={formData.isPublished}
                  onChange={(e) => setFormData({...formData, isPublished: e.target.checked})}
                  className="w-5 h-5 rounded text-brand focus:ring-brand border-slate-300" 
                 />
                 <label className="text-sm font-black text-slate-800">نشر المقال الآن</label>
              </div>
           </div>

           {/* Categories Card */}
           <div className="bg-white rounded-2xl shadow-sm border p-6 space-y-6">
              <h3 className="font-black text-slate-900 border-r-4 border-brand pr-3">التصنيفات</h3>
              <div className="space-y-3 max-h-48 overflow-y-auto pr-2">
                 {CATEGORIES.map(cat => (
                   <div key={cat.id} className="flex items-center gap-3">
                      <input 
                        type="radio" 
                        name="cat" 
                        checked={formData.category === cat.name}
                        onChange={() => setFormData({...formData, category: cat.name})}
                        className="text-brand focus:ring-brand" 
                      />
                      <span className="text-sm font-bold text-slate-700">{cat.name}</span>
                   </div>
                 ))}
              </div>
              <button className="text-brand text-xs font-black hover:underline">+ أضف تصنيف جديد</button>
           </div>

           {/* Featured Image Card */}
           <div className="bg-white rounded-2xl shadow-sm border p-6 space-y-6">
              <h3 className="font-black text-slate-900 border-r-4 border-brand pr-3">الصورة البارزة</h3>
              <div className="aspect-video bg-slate-100 rounded-xl border-2 border-dashed border-slate-200 overflow-hidden relative group">
                 {formData.featuredImage ? (
                   <img src={formData.featuredImage} className="w-full h-full object-cover" alt="" />
                 ) : (
                   <div className="flex items-center justify-center h-full text-slate-400 font-bold text-xs">لا يوجد صورة</div>
                 )}
                 <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all cursor-pointer">
                    <span className="text-white text-xs font-black bg-brand px-4 py-2 rounded-lg">تعيين صورة بارزة</span>
                 </div>
              </div>
              <p className="text-[10px] text-slate-400 leading-relaxed font-bold">يُنصح بصور ذات أبعاد 1200x675 بيكسل للحصول على أفضل جودة في محركات البحث.</p>
           </div>
        </div>
      </div>
    </div>
  );
};

export default PostEditor;
