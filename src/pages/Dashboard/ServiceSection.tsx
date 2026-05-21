import React from 'react';
import { MessageSquare, Hash, Bell, Users, ChevronDown } from 'lucide-react';
import { ServiceButton } from '../../components/ui/ServiceButton';

export const ServiceSection: React.FC = () => {
  return (
    <div className="bg-[#143481] rounded-[32px] p-8 text-white h-full relative overflow-hidden shadow-sm">
      <div className="relative z-10">
        <div className="flex justify-between items-center mb-10">
          <h2 className="text-2xl font-bold">Services</h2>
          <button className="bg-white/10 px-4 py-1.5 rounded-lg text-sm border border-white/20 flex items-center gap-2">
            Export <ChevronDown size={16} />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <ServiceButton label="Message" icon={MessageSquare} active />
          <ServiceButton label="Task" icon={Hash} />
          <ServiceButton label="Forum" icon={Bell} />
          <ServiceButton label="Resource" icon={Users} />
        </div>
      </div>

      {/* Wave Graphic */}
      <div className="absolute bottom-0 left-0 w-full opacity-20 pointer-events-none">
        <svg viewBox="0 0 500 200" preserveAspectRatio="none" className="w-full h-48">
          <path fill="white" d="M0,100 C150,200 350,0 500,100 L500,200 L0,200 Z" />
        </svg>
      </div>
    </div>
  );
};