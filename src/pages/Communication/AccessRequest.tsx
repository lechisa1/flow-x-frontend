import React from 'react';
import { Lock, CheckCircle, Plus, Mail } from 'lucide-react';

interface AccessRequestProps {
  status: 'locked' | 'pending' | 'active';
  onSendRequest: () => void;
}

const AccessRequest: React.FC<AccessRequestProps> = ({ status, onSendRequest }) => {
  return (
    <div className="h-full flex flex-col items-center justify-center bg-white rounded-[2.5rem] shadow-sm border border-gray-100">
      <div className="flex items-center gap-4 mb-12">
        <Lock className="text-[#F39C12] text-3xl" />
        <h2 className="text-[#F39C12] text-4xl font-semibold">Messaging Access</h2>
      </div>
      
      <div className="relative mb-12">
        <div className="bg-[#FF9F43] p-12 rounded-[2rem] shadow-xl">
          <Mail className="text-white text-5xl" />
        </div>
        <div className="absolute -bottom-4 -right-4 bg-white rounded-full p-3 shadow-lg">
           <Plus className="text-[#FF9F43]" />
        </div>
      </div>

      {status === 'locked' ? (
        <button onClick={onSendRequest} className="bg-[#FF9F43] text-white px-10 py-5 rounded-2xl font-bold">
          Request Access
        </button>
      ) : (
        <div className="text-green-600 flex items-center gap-2">
          <CheckCircle /> Request Sent
        </div>
      )}
    </div>
  );
};

export default AccessRequest;