
import React, { useState } from 'react';
import SEO from '../components/SEO';

interface Props {
  onLogin: () => void;
}

const Login: React.FC<Props> = ({ onLogin }) => {
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      onLogin();
    }, 1000);
  };

  return (
    <>
      <SEO 
        title="تسجيل الدخول - لوحة التحكم" 
        description="تسجيل الدخول للوحة تحكم إدارة محتوى القناص الرياضي."
      />
      <div className="min-h-[80vh] flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl overflow-hidden border">
          <div className="p-10 text-center bg-slate-900 text-white relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand/10 rounded-full -mr-16 -mt-16"></div>
            <div className="w-20 h-20 bg-brand rounded-2xl flex items-center justify-center text-3xl font-black mx-auto mb-6 shadow-xl">ق</div>
            <h2 className="text-3xl font-black tracking-tight">القناص الرياضي</h2>
            <p className="text-slate-400 font-bold mt-2 uppercase text-xs tracking-widest">لوحة الإدارة المركزية</p>
          </div>
          
          <form className="p-10 space-y-6" onSubmit={handleSubmit}>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-black text-slate-700 mb-2">اسم المستخدم</label>
                <input 
                  type="text" 
                  defaultValue="admin"
                  className="w-full px-5 py-3 rounded-xl border-slate-200 bg-slate-50 focus:ring-2 focus:ring-brand transition-all font-bold"
                  placeholder="أدخل اسم المستخدم"
                />
              </div>
              <div>
                <label className="block text-sm font-black text-slate-700 mb-2">كلمة المرور</label>
                <input 
                  type="password" 
                  defaultValue="••••••••"
                  className="w-full px-5 py-3 rounded-xl border-slate-200 bg-slate-50 focus:ring-2 focus:ring-brand transition-all font-bold"
                  placeholder="أدخل كلمة المرور"
                />
              </div>
            </div>

            <div className="flex items-center justify-between">
               <div className="flex items-center gap-2">
                  <input type="checkbox" id="remember" className="rounded text-brand" />
                  <label htmlFor="remember" className="text-xs font-bold text-slate-500">تذكرني</label>
               </div>
               <a href="#" className="text-xs font-bold text-brand hover:underline">فقدت كلمة السر؟</a>
            </div>

            <button 
              type="submit"
              disabled={loading}
              className="w-full bg-brand text-white py-4 rounded-xl font-black shadow-lg shadow-brand/20 hover:scale-[1.02] transition-all disabled:opacity-50"
            >
              {loading ? 'جاري التحقق...' : 'دخول للوحة التحكم'}
            </button>
          </form>

          <div className="p-6 bg-slate-50 border-t text-center text-[10px] text-slate-400 font-bold">
            &copy; {new Date().getFullYear()} شركة القناص للإعلام والرياضة. جميع الحقوق محفوظة.
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;
