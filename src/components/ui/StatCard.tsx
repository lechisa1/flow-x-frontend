export const StatCard = ({ title, val, trend, icon: Icon, iconColor }: any) => (
  <div className="bg-white p-4 rounded-2xl border border-slate-50 shadow-sm h-32 flex flex-col justify-between">
    <div className="flex justify-between items-start">
      <div className="space-y-1">
        <p className="text-[9px] font-black text-slate-300 uppercase">{title}</p>
        <p className="text-2xl font-black text-[#143481]">{val}</p>
      </div>
      <div className={`p-2 rounded-lg bg-slate-50 ${iconColor || 'text-[#143481]'}`}><Icon size={16} /></div>
    </div>
    <p className="text-[9px] text-slate-300 italic">{trend}</p>
  </div>
);