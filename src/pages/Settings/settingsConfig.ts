import { Bell, Edit3, Info, Lock, User } from 'lucide-react';

export type SettingsView = 'main' | 'account' | 'edit' | 'security' | 'preferences' | 'about';

// Shared profile values used by the account, edit, and summary views.
export const profile = {
  name: 'Girma Tefera',
  email: 'girmafr@gmail.com',
  cardId: '1092302',
  title: 'Coordinator',
  firstName: 'Girma',
  lastName: 'Tefera',
  dateOfBirth: 'Feb 12, 1980',
  gender: 'Male',
  phone: '081892319321',
  city: 'Bandung',
  province: 'West Java',
  address: 'Jl. Sekar Wangi 20 A, Bancangan',
};

// Cards on the settings home screen map directly to these nested views.
export const settingsSections: Array<{
  view: Exclude<SettingsView, 'main'>;
  title: string;
  subtitle: string;
  icon: React.ElementType;
  color: string;
}> = [
  {
    view: 'account',
    title: 'Account Information',
    subtitle: 'Personal details and contact data',
    icon: User,
    color: 'bg-blue-50 text-[var(--color-primary)]',
  },
  {
    view: 'edit',
    title: 'Edit Account',
    subtitle: 'Update your profile fields',
    icon: Edit3,
    color: 'bg-indigo-50 text-indigo-600',
  },
  {
    view: 'security',
    title: 'Security',
    subtitle: 'Manage password and access',
    icon: Lock,
    color: 'bg-red-50 text-red-500',
  },
  {
    view: 'preferences',
    title: 'Preferences',
    subtitle: 'Notification and language settings',
    icon: Bell,
    color: 'bg-emerald-50 text-emerald-600',
  },
  {
    view: 'about',
    title: 'About',
    subtitle: 'Application overview and support',
    icon: Info,
    color: 'bg-orange-50 text-orange-500',
  },
];
