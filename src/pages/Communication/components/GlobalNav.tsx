import React from 'react';
import { ChevronDown, ChevronLeft } from 'lucide-react';
import { TEAM_OPTIONS, TeamOption } from '../data/navData';

export const GlobalNav: React.FC = () => {
  return (
    <div className="flex items-center justify-between w-full font-jost mb-3 px-1">
      {/* Left side: Back & Team Select */}
      <div className="flex items-center gap-6">
        <button className="flex items-center gap-2 px-5 py-2.5 bg-[#E7EBF4] text-[#143481] rounded-[10px] font-text text-xs transition-all hover:bg-blue-100 group">
          <ChevronLeft size={16} strokeWidth={3} className="transition-transform group-hover:-translate-x-0.5" />
          Back
        </button>

        <div className="relative w-[380px]">
          <select className="appearance-none w-full bg-white border border-transparent rounded-[14px] px-6 py-3.5 text-[14px] font-medium text-slate-400 focus:outline-none cursor-pointer shadow-sm">
            <option>Search Team</option>
            {TEAM_OPTIONS.map((team: TeamOption, i: number) => (
              <option key={team.id || i} value={team.id}>
                {team.label}
              </option>
            ))}
          </select>
          <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-300">
            <ChevronDown size={18} strokeWidth={2} />
          </div>
        </div>
      </div>

      {/* Right side: User Email Search */}
      <div className="flex items-center gap-2 font-text">
        <div className="relative">
          {/* Label positioning adjusted to match the "floated" design in Figma */}
          <label className="absolute -top-2.5 left-4 px-1.5 text-[10px] font-text font-text text-slate-400 bg-[#F8FAFC] capitalize tracking-widest z-10">
            User Email
          </label>
          <input 
            type="email" 
            placeholder="Email"
            className="w-[540px] bg-white border border-slate-200 rounded-[12px] px-5 py-3 text-[14px] outline-none placeholder:text-slate-200 focus:border-[#143481] transition-all shadow-sm"
          />
        </div>

        <button className="bg-[#143481] text-white px-8 py-3.5 rounded-[12px] font-text text-xs shadow-md shadow-blue-900/10 hover:bg-[#0d2766] transition-all tracking-wide">
          Search
        </button>
      </div>
    </div>
  );
};