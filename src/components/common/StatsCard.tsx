export default function StatsCard({ title, value, icon: Icon, trend, color }: any) {
  return (
    <div className="bg-white p-5 rounded-[24px] border border-slate-50 shadow-sm flex flex-col justify-between min-h-[140px]">
      <div className="flex justify-between items-start">
        <div className="space-y-1">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{title}</p>
          <p className="text-2xl font-black text-slate-800">{value}</p>
        </div>
        <div className="p-2 rounded-xl bg-slate-50 text-[--color-primary-blue]">
           <Icon size={18} strokeWidth={2.5} />
        </div>
      </div>
      <p className="text-[10px] font-bold text-slate-300 italic">{trend}</p>
    </div>
  );
}