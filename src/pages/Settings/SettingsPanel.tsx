import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { profile } from './settingsConfig';

export function SettingsPanel({ children }: { children: React.ReactNode }) {
  return (
    // Shared white panel shell for the detailed settings views.
    <div className="rounded-[16px] border border-slate-100 bg-white p-3.5 shadow-sm shadow-slate-200/10">
      {children}
    </div>
  );
}

export function SectionTitle({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <h2 className={`mb-2.5 font-title text-[15px] font-bold text-[var(--color-primary)] ${className}`}>{children}</h2>;
}

export function InfoGrid({ items }: { items: [string, string][] }) {
  return (
    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map(([label, value]) => (
        // Keep the address block full width so long text stays readable.
        <div key={`${label}-${value}`} className={label === 'Address' ? 'lg:col-span-3' : ''}>
          <p className="text-[9px] font-bold capitalize tracking-[0.16em] text-slate-300">{label}</p>
          <p className="mt-1 text-[12px] font-semibold text-slate-700">{value}</p>
        </div>
      ))}
    </div>
  );
}

export function SettingsInput({ label, value, icon: Icon }: { label: string; value: string; icon?: React.ElementType }) {
  return (
    <label className="block">
      <span className="text-[9px] font-bold capitalize tracking-[0.14em] text-slate-400">{label}</span>
      <span className="mt-1.5 flex h-9 items-center rounded-xl border border-slate-200 bg-slate-50 px-3 text-[12px] font-semibold text-slate-700">
        <input value={value} readOnly className="w-full bg-transparent outline-none" />
        {Icon ? <Icon size={14} className="text-[var(--color-primary)]" /> : null}
      </span>
    </label>
  );
}

export function ProfileCard() {
  return (
    // Overview card at the top of the account information view.
    <div className="rounded-[16px] border border-slate-100 bg-white p-3.5 shadow-sm shadow-slate-200/10">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <img src="/icons/profile_icon.svg" alt={profile.name} className="h-14 w-14 rounded-full border border-slate-100 object-cover" />
        <div className="min-w-0">
          <p className="text-[9px] capitalize tracking-[0.22em] text-slate-400">Profile summary</p>
          <h3 className="mt-1 font-title text-[18px] font-bold text-[var(--color-primary)]">{profile.name}</h3>
          <p className="mt-1 text-[12px] font-medium text-slate-500">{profile.title}</p>
          <p className="mt-2 text-[12px] text-slate-600">{profile.email}</p>
        </div>
      </div>

      <div className="mt-3.5 grid gap-2.5 sm:grid-cols-2">
        <ProfileStat label="Card ID" value={profile.cardId} />
        <ProfileStat label="Phone" value={profile.phone} />
        <ProfileStat label="City" value={profile.city} />
        <ProfileStat label="Department" value={profile.title} />
      </div>
    </div>
  );
}

function ProfileStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-slate-50 px-3 py-2.5">
      <p className="text-[9px] font-bold capitalize tracking-[0.18em] text-slate-400">{label}</p>
      <p className="mt-1 text-[12px] font-semibold text-slate-700">{value}</p>
    </div>
  );
}

export function AboutPanel() {
  return (
    // Lightweight description of the product on the About screen.
    <div className="rounded-[16px] border border-slate-100 bg-slate-50 p-3.5">
      <div className="flex items-start gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-blue-50 text-[var(--color-primary)]">
          <ShieldCheck size={16} />
        </div>
        <div>
          <h3 className="font-title text-[15px] font-bold text-[var(--color-primary)]">Integrated Internal Communication</h3>
          <p className="mt-1.5 text-[12px] leading-5 text-slate-600">
            FlowX helps teams manage communication, resources, notices, users, and internal workflows from one system.
          </p>
        </div>
      </div>
    </div>
  );
}
