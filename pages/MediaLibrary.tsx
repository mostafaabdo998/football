
import React from 'react';

const MediaLibrary: React.FC = () => {
  const images = Array.from({ length: 12 }).map((_, i) => ({
    id: i,
    url: `https://picsum.photos/300/200?random=${i + 50}`,
    name: `image_${i + 1}.webp`,
    alt: 'وصف بديل للصورة الرياضية',
    size: '124 KB'
  }));

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-black">مكتبة الوسائط</h2>
          <p className="text-slate-500 text-sm mt-1">إدارة الصور والملفات المرفوعة للموقع</p>
        </div>
        <button className="bg-brand text-white rounded-lg px-8 py-2 font-bold shadow-lg shadow-brand/20">+ رفع ملف جديد</button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border p-6">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {images.map(img => (
            <div key={img.id} className="group relative aspect-square bg-slate-100 rounded-xl overflow-hidden cursor-pointer border border-transparent hover:border-brand transition-all">
              <img src={img.url} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt="" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex flex-col justify-end p-2 transition-opacity">
                <span className="text-[10px] text-white font-bold truncate">{img.name}</span>
                <span className="text-[8px] text-white/70 font-bold">{img.size}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Media Edit Detail Mockup */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border p-8 flex items-center justify-center min-h-[400px]">
           <img src={images[0].url} className="max-h-full rounded-xl shadow-2xl" />
        </div>
        <div className="bg-white rounded-2xl shadow-sm border p-6 space-y-4">
           <h3 className="font-black text-slate-800 border-r-4 border-brand pr-3">تفاصيل الملف</h3>
           <div className="space-y-4">
             <div>
               <label className="block text-xs font-black text-slate-400 mb-1">اسم الملف</label>
               <input type="text" value={images[0].name} readOnly className="w-full bg-slate-50 border-none rounded-lg text-sm px-3 py-2" />
             </div>
             <div>
               <label className="block text-xs font-black text-slate-400 mb-1">نص بديل (Alt Text) - ضروري للسيو</label>
               <textarea className="w-full border-slate-200 rounded-lg text-sm px-3 py-2" placeholder="اكتب وصفاً لمحركات البحث..." defaultValue={images[0].alt} />
             </div>
             <div>
               <label className="block text-xs font-black text-slate-400 mb-1">رابط الملف</label>
               <div className="flex gap-2">
                 <input type="text" value={images[0].url} readOnly className="flex-1 bg-slate-50 border-none rounded-lg text-[10px] px-3 py-2" />
                 <button className="bg-slate-800 text-white px-3 py-1 rounded-lg text-xs font-bold">نسخ</button>
               </div>
             </div>
             <button className="w-full bg-rose-50 text-rose-600 py-3 rounded-lg text-sm font-bold hover:bg-rose-100 transition-colors mt-8">حذف الملف نهائياً</button>
           </div>
        </div>
      </div>
    </div>
  );
};

export default MediaLibrary;
