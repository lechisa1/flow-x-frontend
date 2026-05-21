import React, { ComponentType, SVGProps } from 'react';

interface ServiceButtonProps {
  label: string;
  icon: ComponentType<SVGProps<SVGSVGElement> & { size?: number | string; strokeWidth?: number | string; fill?: string }>;
  isDouble?: boolean;
}

export const ServiceButton: React.FC<ServiceButtonProps> = ({ label, icon: Icon, isDouble }) => (
  <div 
    className="flex flex-col items-start justify-between p-5 shadow-xl hover:translate-y-[-4px] transition-all cursor-pointer w-[145px] h-[120px] bg-[#F7941D] rounded-[12px]"
  >
    <div className="bg-white rounded-full flex items-center justify-center shadow-sm w-[42px] h-[42px]">
      {isDouble ? (
        <div className="relative w-6 h-6">
          <Icon size={15} strokeWidth={2} fill="#143481" className="absolute top-0 left-0 text-[#143481]" />
          <Icon size={15} strokeWidth={2} fill="#143481" className="absolute bottom-0 right-0 text-[#143481]" />
        </div>
      ) : (
          <Icon size={20} strokeWidth={2.5} fill="#143481" className="text-[#143481]" />
        )}
    </div>
    <span className="text-[16px] font-semibold text-white tracking-tight">{label}</span>
  </div>
);