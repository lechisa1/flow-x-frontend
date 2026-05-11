import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowLeft, Calendar, Globe2, LogOut } from 'lucide-react';
import SettingsHome from './SettingsHome';
import { profile, SettingsView } from './settingsConfig';
import {
  AboutPanel,
  InfoGrid,
  ProfileCard,
  SectionTitle,
  SettingsInput,
  SettingsPanel,
} from './SettingsPanel';

export default function Settings() {
  const [activeView, setActiveView] = useState<SettingsView>('main');
  const [textMessages, setTextMessages] = useState(true);
  const [language, setLanguage] = useState('English (United States)');
  const [searchParams] = useSearchParams();

  // Keep the settings screen in sync with the `view` query parameter.
  useEffect(() => {
    const view = searchParams.get('view');
    if (view === 'account' || view === 'edit' || view === 'security' || view === 'preferences' || view === 'about') {
      setActiveView(view);
    } else {
      setActiveView('main');
    }
  }, [searchParams]);

  const handleLogout = () => {
    // Clear the demo session before sending the user back to the login page.
    localStorage.clear();
    window.location.href = '/login';
  };

  // Show a section-specific title when a nested settings view is active.
  const title = activeView === 'main' ? 'Settings' : getViewTitle(activeView);

  return (
    <div className="h-[calc(100vh-96px)] overflow-hidden bg-[var(--color-dashboard-bg)] p-3 animate-in fade-in duration-500 md:p-4">
      {activeView === 'main' ? (
        <header className="mb-3 flex items-start justify-between">
          <div>
            <h1 className="text-2xl font-bold font-title text-[var(--color-primary)]">Settings</h1>
            <p className="text-xs text-[var(--color-primary)] opacity-90">Review and configure application settings</p>
          </div>
          <div>
            <button
              onClick={handleLogout}
              className="inline-flex h-11 items-center justify-center rounded-xl bg-[var(--color-primary)] px-5 text-sm font-bold text-white shadow-md shadow-blue-900/10 transition hover:bg-slate-900"
            >
              <LogOut size={16} />
              <span className="ml-2">Logout</span>
            </button>
          </div>
        </header>
      ) : (
        <header className="mb-3 flex items-center gap-3">
          <button
            onClick={() => setActiveView('main')}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-100 bg-white text-[var(--color-primary)] shadow-sm transition hover:bg-slate-50"
          >
            <ArrowLeft size={16} />
          </button>
          <div>
            <h1 className="font-title text-[20px] font-bold text-[var(--color-primary)]">{title}</h1>
          </div>
        </header>
      )}

      {activeView === 'main' && <SettingsHome onNavigate={setActiveView} />}
      {activeView === 'account' && <AccountInformation />}
      {activeView === 'edit' && <EditAccount />}
      {activeView === 'security' && <SecuritySettings />}
      {activeView === 'preferences' && (
        <PreferenceSettings
          language={language}
          setLanguage={setLanguage}
          textMessages={textMessages}
          setTextMessages={setTextMessages}
        />
      )}
      {activeView === 'about' && <AboutSettings />}
    </div>
  );
}

function getViewTitle(view: SettingsView) {
  switch (view) {
    case 'account':
      return 'Account Information';
    case 'edit':
      return 'Edit Account';
    case 'security':
      return 'Security';
    case 'preferences':
      return 'Preferences';
    case 'about':
      return 'About';
    default:
      return 'Settings';
  }
}

function AccountInformation() {
  return (
    <div className="space-y-3">
      <ProfileCard />
      <SettingsPanel>
        <SectionTitle>Personal</SectionTitle>
        <InfoGrid
          items={[
            ['Card Id', profile.cardId],
            ['Title', profile.title],
            ['First Name', profile.firstName],
            ['Last Name', profile.lastName],
            ['Date of Birth', profile.dateOfBirth],
            ['Gender', profile.gender],
          ]}
        />
        <SectionTitle className="mt-5">Contact</SectionTitle>
        <InfoGrid
          items={[
            ['Phone Number', profile.phone],
            ['Email', profile.email],
            ['City', profile.city],
            ['Province', profile.province],
            ['Address', profile.address],
          ]}
        />
      </SettingsPanel>
    </div>
  );
}

function EditAccount() {
  return (
    <SettingsPanel>
      <SectionTitle>Personal</SectionTitle>
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
        <SettingsInput label="Card Id" value={profile.cardId} />
        <SettingsInput label="Title" value={profile.title} />
        <SettingsInput label="First Name" value={profile.firstName} />
        <SettingsInput label="Last Name" value={profile.lastName} />
        <SettingsInput label="Date of Birth" value={profile.dateOfBirth} icon={Calendar} />
        <div>
          <label className="text-xs font-bold text-slate-400">Gender</label>
          <div className="mt-3 flex h-11 items-center gap-6 rounded-lg border border-slate-100 bg-slate-50 px-3 text-sm font-semibold text-slate-700">
            <label className="flex items-center gap-2">
              <span className="flex h-4 w-4 items-center justify-center rounded-full border border-[var(--color-primary)]">
                <span className="h-2 w-2 rounded-full bg-[var(--color-primary)]" />
              </span>
              Male
            </label>
            <label className="flex items-center gap-2 text-slate-400">
              <span className="h-4 w-4 rounded-full border border-slate-300" />
              Female
            </label>
          </div>
        </div>
      </div>

      <SectionTitle className="mt-5">Contact</SectionTitle>
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
        <SettingsInput label="Phone Number" value={profile.phone} />
        <SettingsInput label="Email" value={profile.email} />
      </div>

      <button className="mt-5 inline-flex h-10 items-center justify-center rounded-lg bg-[var(--color-primary)] px-5 text-sm font-bold text-white shadow-md shadow-blue-900/10 transition hover:opacity-95">
        Save Changes
      </button>
    </SettingsPanel>
  );
}

function SecuritySettings() {
  return (
    <SettingsPanel>
      <SectionTitle>Security</SectionTitle>
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
        <SettingsInput label="Current Password" value="••••••••" />
        <SettingsInput label="New Password" value="••••••••" />
        <SettingsInput label="Confirm Password" value="••••••••" />
      </div>
      <div className="mt-4 rounded-xl border border-blue-100 bg-blue-50 px-4 py-2.5 text-[12px] font-medium leading-5 text-[var(--color-primary)]">
        Use a strong password and avoid reusing passwords from other systems.
      </div>
      <button className="mt-5 inline-flex h-10 items-center justify-center rounded-lg bg-[var(--color-primary)] px-5 text-sm font-bold text-white shadow-md shadow-blue-900/10 transition hover:opacity-95">
        Update Password
      </button>
    </SettingsPanel>
  );
}

function PreferenceSettings({
  language,
  setLanguage,
  textMessages,
  setTextMessages,
}: {
  language: string;
  setLanguage: (value: string) => void;
  textMessages: boolean;
  setTextMessages: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  return (
    <SettingsPanel>
      <SectionTitle>Notifications</SectionTitle>
      <div className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-4 py-2.5">
        <div>
          <p className="text-[13px] font-bold text-slate-800">Text messages</p>
          <p className="text-[11px] font-medium text-slate-400">Receive account updates by SMS.</p>
        </div>
        <button
          onClick={() => setTextMessages((prev) => !prev)}
          className={`flex h-6 w-11 items-center rounded-full p-1 transition-colors ${textMessages ? 'bg-[var(--color-primary)]' : 'bg-slate-300'}`}
        >
          <span className={`h-4 w-4 rounded-full bg-white transition-transform ${textMessages ? 'translate-x-5' : ''}`} />
        </button>
      </div>

      <SectionTitle className="mt-8">Language</SectionTitle>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
        {['Amharic', 'Afaan Oromo', 'English (United States)'].map((option) => (
          <button
            key={option}
            onClick={() => setLanguage(option)}
            className={`flex h-10 items-center justify-center gap-2 rounded-lg border px-3 text-[11px] font-bold transition-colors ${
              language === option
                ? 'border-[var(--color-primary)] bg-blue-50 text-[var(--color-primary)]'
                : 'border-slate-100 bg-white text-slate-500 hover:bg-slate-50'
            }`}
          >
            <Globe2 size={15} />
            {option}
          </button>
        ))}
      </div>
    </SettingsPanel>
  );
}

function AboutSettings() {
  return (
    <SettingsPanel>
      <SectionTitle>About FlowX</SectionTitle>
      <AboutPanel />
    </SettingsPanel>
  );
}
