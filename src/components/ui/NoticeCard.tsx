export const NoticeCard = ({ title, tag, color, text, time, bg }: any) => (
  <div className={`${bg} rounded-2xl p-4 space-y-2`}>
    <div className="flex justify-between items-center">
      <h4 className="font-bold text-[#143481] text-xs">{title}</h4>
      <span className={`${color} text-white text-[8px] font-black px-2 py-0.5 rounded-md`}>{tag}</span>
    </div>
    <p className="text-[10px] text-slate-500 font-medium">{text}</p>
    <p className="text-[9px] text-slate-300">{time}</p>
  </div>
);