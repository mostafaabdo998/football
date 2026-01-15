
import React, { useState } from 'react';
import { SiteSettings } from '../types';

interface Props {
  settings: SiteSettings;
  onSave: (settings: SiteSettings) => void;
}

const SettingsEditor: React.FC<Props> = ({ settings, onSave }) => {
  const [formData, setFormData] = useState<SiteSettings>(settings);
  const [newNews, setNewNews] = useState('');

  const handleAddNews = () => {
    if (!newNews) return;
    setFormData({ ...formData, breakingNews: [newNews, ...formData.breakingNews] });
    setNewNews('');
  };

  const handleRemoveNews = (index: number) => {
    setFormData({ ...formData, breakingNews: formData.breakingNews.filter((_, i) => i !== index) });
  };

  const handleSave = () => {
    onSave(formData);
    alert('تم حفظ الإعدادات بنجاح!');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-10">
      <div>
        <h2 className="text-3xl font-black">إعدادات الموقع العامة</h2>
        <p className="text-slate-500 font-bold mt-1">إدارة شريط الأخبار العاجلة والنصوص العامة في الواجهة</p>
      </div>

      <div className="grid grid-cols-1 gap-8">
        {/* Breaking News Section */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border space-y-6">
          <h3 className="text-xl font-black border-r-4 border-brand pr-3">شريط الأخبار العاجلة</h3>
          <div className="flex gap-4">
             <input 
              type="text" 
              value={newNews}
              onChange={(e) => setNewNews(e.target.value)}
              placeholder="اكتب خبر عاجل جديد..."
              className="flex-1 border-slate-200 rounded-xl px-4 py-3 focus:ring-brand font-bold" 
             />
             <button 
              onClick={handleAddNews}
              className="bg-slate-900 text-white px-6 rounded-xl font-black"
             >
               إضافة
             </button>
          </div>
          <div className="space-y-3">
             {formData.breakingNews.map((news, i) => (
               <div key={i} className="flex justify-between items-center p-4 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="font-bold text-sm truncate max-w-lg">{news}</span>
                  <button 
                    onClick={() => handleRemoveNews(i)}
                    className="text-brand text-xs font-black hover:underline"
                  >
                    حذف
                  </button>
               </div>
             ))}
          </div>
        </div>

        {/* Footer & Global Text */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border space-y-6">
          <h3 className="text-xl font-black border-r-4 border-emerald-500 pr-3">نصوص التذييل والاتصال</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-black text-slate-700 mb-2">وصف الموقع في التذييل</label>
              <textarea 
                rows={4}
                value={formData.footerDescription}
                onChange={(e) => setFormData({...formData, footerDescription: e.target.value})}
                className="w-full border-slate-200 rounded-xl px-4 py-3 focus:ring-brand" 
              />
            </div>
            <div>
              <label className="block text-sm font-black text-slate-700 mb-2">بريد التواصل</label>
              <input 
                type="email"
                value={formData.contactEmail}
                onChange={(e) => setFormData({...formData, contactEmail: e.target.value})}
                className="w-full border-slate-200 rounded-xl px-4 py-3 focus:ring-brand" 
              />
            </div>
          </div>
        </div>

        <button 
          onClick={handleSave}
          className="w-full bg-brand text-white py-4 rounded-2xl font-black shadow-xl shadow-brand/20 hover:scale-[1.01] transition-all"
        >
          حفظ كافة الإعدادات
        </button>
      </div>
    </div>
  );
};

export default SettingsEditor;
