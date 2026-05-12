import React from 'react';
import CommunicationView from './CommunicationView';

export default function MessagingModule() {
  return (
    <div className="w-full h-screen max-h-screen overflow-hidden bg-[#F1F5F9] flex flex-col antialiased font-semibold font-nunitosans">
      <CommunicationView />
    </div>
  );
}