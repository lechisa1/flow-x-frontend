import React from 'react';
import { 
  MessageSquare, 
  Hash, 
  Bell, 
  Users, 
  ChevronDown 
} from 'lucide-react';

/**
 * PATH FIX: 
 * Since this file is in src/pages/Dashboard/
 * We go up to pages (../), up to src (../), then into components/ui/
 */
import { ServiceButton } from '../../components/ui/ServiceButton';

export const ServiceSection: React.FC = () => {
  return (
    <div className="col-span-12 lg:col-span-3 relative mb-32 lg:mb-0 font-text">
      {/* Blue Header Card */}
      <div className="bg-[#143481] rounded-[24px] p-8 text-white h-[260px] relative overflow-hidden shadow-lg">
        <div className="relative z-10 flex justify-between items-start">
          <h2 className="text-2xl font-semibold tracking-tight">Services</h2>
          <button className="bg-white/10 px-4 py-1.5 rounded-lg text-sm border border-white/20 flex items-center gap-2 hover:bg-white/20 transition-colors">
            Export <ChevronDown size={16} />
          </button>
        </div>
        
        {/* Decorative Wave Background */}
        <div className="absolute bottom-0 left-0 w-full opacity-30 pointer-events-none">
          <svg viewBox="0 0 500 150" preserveAspectRatio="none" className="w-full h-24">
            <path 
              fill="white" 
              d="M0,80 C100,20 200,140 300,80 C400,20 500,100 500,100 L500,150 L0,150 Z"
            />
          </svg>
        </div>
      </div>

      {/* Floating Service Buttons Grid */}
      <div className="absolute top-[160px] left-1/2 -translate-x-1/2 z-20 w-full flex justify-center px-4">
        <div className="grid grid-cols-2 gap-4">
          <ServiceButton 
            label="Message" 
            icon={MessageSquare} 
            isDouble={true} 
          />
          <ServiceButton 
            label="Task" 
            icon={Hash} 
          />
          <ServiceButton 
            label="Forum" 
            icon={Bell} 
          />
          <ServiceButton 
            label="Resource" 
            icon={Users} 
          />
        </div>
      </div>
    </div>
  );
};

// Explicit export to ensure TS recognizes this as a module
export default ServiceSection;