
import React from 'react';

interface Props {
  children: React.ReactNode;
  onNavigate: (path: string) => void;
  currentPath: string;
}

const DashboardLayout: React.FC<Props> = ({ children, onNavigate, currentPath }) => {
  const menuItems = [
    { label: 'الرئيسية', path: 'dashboard', icon: '🏠' },
    { label: 'المقالات', path: 'dashboard/posts', icon: '📄' },
    { label: 'إضافة جديد', path: 'dashboard/new', icon: '✍️' },
    { label: 'المباريات', path: 'dashboard/matches', icon: '⚽' },
    { label: 'المكتبة', path: 'dashboard/media', icon: '🖼️' },
    { label: 'إعدادات الموقع', path: 'dashboard/seo', icon: '⚙️' },
    { label: 'الإحصائيات', path: 'dashboard/stats', icon: '📊' },
  ];

  return (
    <div className="flex h-screen bg-slate-50 text-slate-800 overflow-hidden font-sans" dir="rtl">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col shrink-0">
        <div className="p-6 border-b border-slate-800 flex items-center gap-3">
          <div className="w-10 h-10 bg-brand rounded-lg flex items-center justify-center font-black text-xl shadow-lg">ق</div>
          <div className="flex flex-col">
            <span className="font-black text-lg leading-none">القناص</span>
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">لوحة التحكم</span>
          </div>
        </div>
        
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {menuItems.map((item) => (
            <button 
              key={item.path}
              onClick={() => onNavigate(item.path)}
              className={`w-full text-right px-4 py-3 rounded-lg flex items-center justify-between transition-all group ${
                currentPath === item.path 
                ? 'bg-brand text-white shadow-lg shadow-brand/20' 
                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <span className="font-bold text-sm">{item.label}</span>
              <span className={`text-lg transition-transform group-hover:scale-110 ${currentPath === item.path ? 'opacity-100' : 'opacity-40'}`}>
                {item.icon}
              </span>
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-800 space-y-2">
          <button 
            onClick={() => onNavigate('home')}
            className="w-full text-right px-4 py-3 rounded-lg text-emerald-400 font-bold hover:bg-emerald-400/10 transition-all flex items-center justify-between"
          >
            <span>عرض الموقع</span>
            <span className="text-xs opacity-50">🌐</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 bg-white border-b flex items-center justify-between px-8 shadow-sm relative z-10">
          <div className="flex items-center gap-4">
             <div className="relative">
                <input 
                  type="text" 
                  placeholder="بحث سريع..." 
                  className="bg-slate-100 border-none rounded-lg px-4 py-2 text-sm w-80 focus:ring-2 focus:ring-brand"
                />
             </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
               <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
               <span className="text-xs font-bold text-slate-400 uppercase">Live Server</span>
            </div>
            <div className="h-8 w-px bg-slate-200"></div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="text-sm font-black text-slate-900 leading-tight">أحمد المدير</div>
                <div className="text-[10px] text-brand font-bold uppercase tracking-widest">المشرف العام</div>
              </div>
              <div className="w-10 h-10 bg-slate-200 rounded-full border-2 border-white shadow-sm overflow-hidden">
                 <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="avatar" />
              </div>
            </div>
          </div>
        </header>
        
        <section className="flex-1 overflow-y-auto p-8 bg-slate-50/50">
          {children}
        </section>
      </main>
    </div>
  );
};

export default DashboardLayout;
