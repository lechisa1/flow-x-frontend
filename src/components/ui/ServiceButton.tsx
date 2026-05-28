import React, { ComponentType, SVGProps } from "react";
import { LucideIcon } from "lucide-react";
interface ServiceButtonProps {
  label: string;
  icon: LucideIcon;
  active?: boolean; // Add this line to allow the 'active' prop
}

export const ServiceButton: React.FC<ServiceButtonProps> = ({
  label,
  icon: Icon,
  active,
}) => {
  return (
    <div
      className={`
      rounded-2xl p-4 flex flex-col items-center justify-center gap-2 shadow-sm transition-all cursor-pointer aspect-square
      ${active ? "bg-[#F59E0B] hover:bg-orange-500" : "bg-white/10 hover:bg-white/20"}
    `}
    >
      <div className="bg-white/20 p-2 rounded-xl">
        <Icon size={24} color="white" />
      </div>
      <span className="text-[11px] font-black uppercase tracking-wider text-white">
        {label}
      </span>
    </div>
  );
};
