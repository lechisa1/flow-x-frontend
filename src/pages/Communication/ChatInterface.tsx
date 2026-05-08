import React from 'react';
import { Paperclip, Plus, Search, ChevronDown, Eye, FileText, ChevronLeft, ArrowLeftRight } from 'lucide-react';

const ChatInterface: React.FC = () => {
  return (
    <div className="flex h-full min-h-0 gap-6 bg-[#F1F5F9] p-6 relative font-sans">
      {/* LEFT ASIDE: CONTACTS */}
      <aside className="w-[300px] bg-white rounded-[1.5rem] p-5 shadow-sm border border-gray-100 flex flex-col shrink-0 min-h-0">
        <div className="flex justify-between items-center mb-5 px-1">
          <h3 className="font-bold text-xl text-[#A7A9AF]">Group</h3>
          <button className="bg-[#143481] text-white p-2 rounded-lg shadow-md">
            <Plus size={18} />
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto space-y-2 custom-scrollbar">
          {/* Active Group */}
          <div className="flex items-center gap-3 p-3 bg-[#F8FAFF] rounded-2xl border border-blue-50">
            <div className="w-12 h-12 bg-[#143481] rounded-full flex items-center justify-center text-white font-bold">PA</div>
            <div className="flex-1 min-w-0">
              <p className="font-bold text-[#143481] text-sm truncate">Project Alpha Team</p>
              <p className="text-[10px] text-gray-400 font-semibold uppercase">15 Experts</p>
            </div>
          </div>

          <h3 className="font-bold text-xl text-[#A7A9AF] pt-4 pb-2">Direct Message</h3>
          <div className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-2xl transition-colors cursor-pointer">
            <div className="w-12 h-12 bg-gray-200 rounded-full" />
            <div className="flex-1 min-w-0">
              <p className="font-bold text-gray-700 text-sm truncate">Solomon Abebe</p>
              <p className="text-[10px] text-gray-400 font-semibold uppercase">Director</p>
            </div>
          </div>
        </div>
      </aside>

      {/* CENTER SECTION: CHAT */}
      <section className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4 flex-1 max-w-lg">
            <button className="flex items-center gap-1 px-3 py-2 bg-white border border-gray-100 rounded-lg font-bold text-xs shadow-sm text-[#143481]">
              <ChevronLeft size={16} strokeWidth={3} /> Back
            </button>
            <div className="relative flex-1">
              <input type="text" placeholder="Search Team" className="w-full h-11 bg-white border border-gray-200 rounded-lg px-4 text-sm outline-none shadow-sm" />
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <span className="absolute -top-2 left-3 px-1 bg-[#F1F5F9] text-[9px] font-bold text-gray-500 z-10 uppercase">User Email</span>
              <input type="email" placeholder="Email" className="h-11 w-48 bg-white border border-gray-200 rounded-lg px-3 text-xs outline-none shadow-sm" />
            </div>
            <button className="h-11 px-6 bg-[#143481] text-white rounded-lg font-bold text-sm shadow-md">Search</button>
          </div>
        </header>

        <div className="flex-1 bg-white rounded-[1.5rem] shadow-sm flex flex-col border border-gray-100 overflow-hidden min-h-0">
          {/* Chat Profile Bar */}
          <div className="px-8 py-5 flex justify-between items-center border-b border-gray-50">
            <div className="flex gap-4 items-center">
              <div className="w-10 h-10 rounded-full bg-[#143481] flex items-center justify-center text-white font-bold text-xs">SA</div>
              <div>
                <h2 className="text-base font-bold text-[#143481] leading-none">Solomon Abebe</h2>
                <p className="text-[10px] text-gray-400 mt-1 font-semibold uppercase">SolomonAbebea.aii@gov.et</p>
              </div>
            </div>
            <button className="bg-[#143481] text-white px-5 py-2.5 rounded-lg flex items-center gap-2 text-sm font-bold shadow-lg">
              <ArrowLeftRight size={16} /> Switch
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 min-h-0 p-8 overflow-y-auto bg-white space-y-8">
            {/* Incoming Message */}
            <div className="flex items-end gap-3 justify-start">
              <div className="w-10 h-10 rounded-full bg-gray-100 shrink-0" />
              <div className="max-w-[60%] bg-[#F1F5F9] text-[#1F2937] text-xs font-medium px-6 py-5 rounded-[24px] rounded-tl-none shadow-sm leading-relaxed">
                Good morning. I've reviewed the initial report on the AI Communication Platform. Can you brief me on the current progress?
              </div>
            </div>

            {/* Outgoing Message (Me) */}
            <div className="flex items-end gap-3 justify-end">
              <div className="max-w-[60%] bg-[#E9EEF7] text-[#1F2937] text-xs font-medium px-6 py-5 rounded-[24px] rounded-br-none shadow-sm leading-relaxed">
                Good morning, Dr. Hana. Yes, we've completed the core architecture design and finalized the main modules: hierarchical chat, document sharing, and reporting.
              </div>
              <div className="w-10 h-10 rounded-full border-2 border-blue-500 shrink-0" />
            </div>
          </div>

          {/* Input Footer */}
          <footer className="p-8 bg-white border-t border-gray-50">
            <div className="flex items-center gap-4 bg-white border border-gray-100 rounded-lg px-6 py-2">
              <Paperclip className="text-gray-400 cursor-pointer" size={18} />
              <input className="flex-1 bg-transparent outline-none text-sm font-medium text-gray-700 h-10" placeholder="Type here..." />
              <button className="bg-[#143481] text-white px-8 py-2 rounded-lg font-bold text-xs uppercase tracking-wider shadow-md">
                Send
              </button>
            </div>
          </footer>
        </div>
      </section>

      {/* RIGHT ASIDE: FILES */}
      <aside className="w-[340px] bg-white rounded-[1.5rem] p-6 shadow-sm border border-gray-100 shrink-0 flex flex-col min-h-0">
        <h3 className="font-bold text-[#143481] text-lg mb-6">Uploaded files (6 Files)</h3>
        <div className="space-y-3 overflow-y-auto flex-1">
          <div className="flex items-center justify-between gap-3 p-4 bg-[#F8FAFF] rounded-2xl border border-gray-50">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-[#FFE6E6] rounded-xl flex items-center justify-center relative">
                <FileText className="text-[#FF4053]" size={20} />
                <span className="absolute -bottom-1 -right-1 bg-[#FF4053] text-[7px] text-white px-1.5 py-0.5 rounded-md font-bold">.PDF</span>
              </div>
              <div>
                <p className="text-xs font-bold text-[#143481]">Design_Final.pdf</p>
                <p className="text-[9px] font-bold text-gray-400 uppercase">Pdf File</p>
              </div>
            </div>
            <Eye className="text-gray-300 hover:text-[#143481] cursor-pointer" size={16} />
          </div>
        </div>
      </aside>
    </div>
  );
};

export default ChatInterface;