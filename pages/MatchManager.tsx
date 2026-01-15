
import React, { useState } from 'react';
import { Match } from '../types';

interface Props {
  matches: Match[];
  onSave: (matches: Match[]) => void;
}

const MatchManager: React.FC<Props> = ({ matches, onSave }) => {
  const [localMatches, setLocalMatches] = useState<Match[]>(matches);

  const updateMatch = (id: string, field: keyof Match, value: any) => {
    setLocalMatches(prev => prev.map(m => m.id === id ? { ...m, [field]: value } : m));
  };

  const handleSave = () => {
    onSave(localMatches);
    alert('تم تحديث نتائج المباريات!');
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-black">إدارة المباريات والنتائج</h2>
          <p className="text-slate-500 font-bold mt-1">تحديث النتائج المباشرة والوقت الحالي للمباريات</p>
        </div>
        <button 
          onClick={handleSave}
          className="bg-brand text-white px-8 py-3 rounded-xl font-black shadow-lg shadow-brand/30"
        >
          حفظ التغييرات
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {localMatches.map(match => (
          <div key={match.id} className="bg-white p-6 rounded-2xl shadow-sm border space-y-4">
             <div className="flex justify-between items-center border-b pb-4">
                <span className="text-[10px] font-black uppercase text-slate-400">Match ID: {match.id}</span>
                <select 
                  value={match.status}
                  onChange={(e) => updateMatch(match.id, 'status', e.target.value)}
                  className={`text-xs font-black px-2 py-1 rounded border-none ${match.status === 'LIVE' ? 'bg-red-100 text-red-600' : 'bg-slate-100 text-slate-600'}`}
                >
                  <option value="LIVE">LIVE</option>
                  <option value="FINISHED">FINISHED</option>
                  <option value="UPCOMING">UPCOMING</option>
                </select>
             </div>

             <div className="flex items-center justify-between gap-4 py-4">
                <div className="flex-1 text-center space-y-2">
                   <div className="font-black text-slate-900">{match.teamHome}</div>
                   <input 
                    type="number" 
                    value={match.scoreHome}
                    onChange={(e) => updateMatch(match.id, 'scoreHome', parseInt(e.target.value))}
                    className="w-16 text-center border-slate-200 rounded-lg font-black text-xl" 
                   />
                </div>
                <div className="text-slate-200 font-black text-2xl">:</div>
                <div className="flex-1 text-center space-y-2">
                   <div className="font-black text-slate-900">{match.teamAway}</div>
                   <input 
                    type="number" 
                    value={match.scoreAway}
                    onChange={(e) => updateMatch(match.id, 'scoreAway', parseInt(e.target.value))}
                    className="w-16 text-center border-slate-200 rounded-lg font-black text-xl" 
                   />
                </div>
             </div>

             <div>
                <label className="block text-[10px] font-black text-slate-400 mb-1">الوقت / التوقيت</label>
                <input 
                  type="text" 
                  value={match.time}
                  onChange={(e) => updateMatch(match.id, 'time', e.target.value)}
                  className="w-full border-slate-200 rounded-lg text-sm font-bold px-4 py-2" 
                />
             </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MatchManager;
