import {
  Bell,
  Mail,
  MessageSquarePlus,
  Pencil,
  Video,
} from 'lucide-react'
import { useState } from 'react'

const defaultPermissions = [
  {
    title: 'Start Conversations',
    desc: 'Ability to initiate chats with users',
    status: 'Granted',
    granted: true,
  },
  {
    title: 'Approve Chat Requests',
    desc: 'Approve user requests before messaging starts',
    status: 'Restricted',
    granted: false,
  },
  {
    title: 'Delete Messages',
    desc: 'Remove inappropriate or unwanted messages',
    status: 'Granted',
    granted: true,
  },
  {
    title: 'Create Tasks',
    desc: 'Create and assign new tasks',
    status: 'Granted',
    granted: true,
  },
  {
    title: 'Edit Tasks',
    desc: 'Modify task details and deadlines',
    status: 'Granted',
    granted: true,
  },
  {
    title: 'Delete Tasks',
    desc: 'Remove tasks from the system',
    status: 'Restricted',
    granted: false,
  },
  {
    title: 'View All Tasks',
    desc: 'Access all project tasks',
    status: 'Restricted',
    granted: false,
  },
  {
    title: 'Assign Tasks',
    desc: 'Assign tasks to team members or experts',
    status: 'Granted',
    granted: true,
  },
  {
    title: 'Change Task Status',
    desc: 'Update progress such as Pending, Ongoing, Completed',
    status: 'Granted',
    granted: true,
  },
]

const defaultChannels = [
  {
    title: 'Email Notifications',
    desc: 'Receive updates via email',
    enabled: true,
    icon: Mail,
  },
  {
    title: 'Message',
    desc: 'Receive updates on new incoming Messages',
    enabled: false,
    icon: MessageSquarePlus,
  },
  {
    title: 'Video Call',
    desc: 'Receive updates Video Call',
    enabled: false,
    icon: Video,
  },
]

const defaultTypes = [
  {
    title: 'New tasks Assigned',
    desc: 'When task is assigned to you',
    enabled: true,
  },
  {
    title: 'Status Updates',
    desc: 'When Task status changes',
    enabled: true,
  },
  {
    title: 'Forum Posted',
    desc: 'When posts are Published',
    enabled: true,
  },
  {
    title: 'Weekly Reports',
    desc: 'Summary of your activity and pending tasks',
    enabled: true,
  },
  {
    title: 'System Announcements',
    desc: 'Important system updates and news',
    enabled: true,
  },
]

function Toggle({
  enabled,
  onChange,
  label,
}: {
  enabled: boolean
  onChange: () => void
  label: string
}) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={enabled}
      onClick={onChange}
      className={`relative h-[28px] w-[48px] rounded-full transition ${
        enabled ? 'bg-[#173D90]' : 'bg-[#E5E7EB]'
      }`}
    >
      <div
        className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow-sm transition ${
          enabled ? 'right-1' : 'left-1'
        }`}
      />
    </button>
  )
}

export default function SettingsPage() {
  const [permissions, setPermissions] = useState(defaultPermissions)
  const [channels, setChannels] = useState(defaultChannels)
  const [types, setTypes] = useState(defaultTypes)
  const [securitySettings, setSecuritySettings] = useState({
    twoFactor: false,
    loginAlerts: false,
  })

  const togglePermission = (title: string) => {
    setPermissions((current) =>
      current.map((permission) =>
        permission.title === title
          ? {
              ...permission,
              granted: !permission.granted,
              status: permission.granted ? 'Restricted' : 'Granted',
            }
          : permission
      )
    )
  }

  const toggleChannel = (title: string) => {
    setChannels((current) =>
      current.map((channel) =>
        channel.title === title
          ? { ...channel, enabled: !channel.enabled }
          : channel
      )
    )
  }

  const toggleType = (title: string) => {
    setTypes((current) =>
      current.map((type) =>
        type.title === title ? { ...type, enabled: !type.enabled } : type
      )
    )
  }

  return (
    <div className="h-screen overflow-y-auto bg-[#F8F9FB] px-4 py-5 text-[#173D90] md:px-6">
      <div className="mx-auto flex w-full max-w-[1900px] flex-col gap-6">
        {/* Header */}
        <div>
          <h1 className="text-[26px] font-semibold">Profile & Settings</h1>
          <p className="mt-1 text-[12px] text-[#6B7280]">
            Manage your account information and preferences
          </p>
        </div>

        {/* Profile Card */}
        <div className="rounded-[14px] border border-[#E6E8EE] bg-white p-5 shadow-[0_2px_8px_rgba(0,0,0,0.03)]">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-5">
              <img
                src="icons/profile_icon.svg"
                alt="profile"
                className="h-[96px] w-[96px] rounded-full border border-[#173D90] object-cover"
              />

              <div>
                <h2 className="text-[20px] font-semibold text-[#173D90]">
                  Solomon Kassahun
                </h2>
                <p className="mt-1 text-[12px] text-[#6B7280]">
                  solomon.kassahun@aii.gov.et
                </p>

                <div className="mt-4 flex flex-wrap gap-3">
                  {['EAII', 'System Development', 'Developer'].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-[#E5E7EB] bg-[#FAFAFA] px-3 py-1 text-[11px] font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <p className="mt-4 text-[12px] text-[#6B7280]">
                  View and track system issues from sub city organizations
                </p>
              </div>
            </div>

            <button className="flex h-[48px] items-center gap-2 rounded-xl border border-[#E5E7EB] px-5 text-[14px] font-medium text-[#173D90] hover:bg-[#F8FAFC]">
              <Pencil size={16} />
              Edit Profile
            </button>
          </div>
        </div>

        {/* Personal Info */}
        <div>
          <h2 className="text-[18px] font-semibold">Personal Information</h2>
          <p className="text-[12px] text-[#6B7280]">
            Update your personal details and contact information
          </p>

          <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {[
              'Full Name',
              'Email Address',
              'Phone Number',
              'Organization',
              'Department',
              'Role',
            ].map((field) => (
              <div key={field}>
                <label className="mb-2 block text-[14px] font-semibold">
                  {field}
                </label>
                <input
                  className="h-[50px] w-full rounded-lg border border-[#E5E7EB] bg-white px-4 text-[13px] outline-none placeholder:text-[#B1B5C3]"
                  placeholder={field}
                />
              </div>
            ))}
          </div>

          <div className="mt-6 max-w-[560px]">
            <label className="mb-2 block text-[14px] font-semibold">
              Bio Description
            </label>
            <textarea
              className="h-[90px] w-full rounded-lg border border-[#E5E7EB] bg-white p-4 text-[13px] outline-none placeholder:text-[#B1B5C3]"
              placeholder="bio"
            />
          </div>
        </div>

        {/* Role & Permissions */}
        <div className="border-t border-[#E5E7EB] pt-5">
          <h2 className="text-[18px] font-semibold">Role & Permissions</h2>
          <p className="text-[12px] text-[#6B7280]">
            View your role-based access permissions
          </p>

          <div className="mt-6 flex items-start gap-4">
            <img src="icons/role_expert.svg" alt="Role Expert" className="h-[40px] w-[40px] object-contain -mt-[-4px]" />

            <div>
              <h3 className="text-[18px] font-semibold">
                System development division expert
              </h3>
              <p className="mt-1 text-[13px] text-[#6B7280]">
                Full Expert Access
              </p>
              <p className="mt-3 text-[14px] font-medium">
                Review escalations, assign to QA officers, and approve final fixes
              </p>
            </div>
          </div>

          <div className="mt-8 rounded-[14px] bg-[#FCFCFD] p-5">
            <h3 className="mb-6 text-[18px] font-semibold">
              System Permissions
            </h3>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
              {permissions.map((permission) => (
                <div
                  key={permission.title}
                  className="rounded-2xl border border-[#ECEEF3] bg-white p-5 shadow-[0_2px_10px_rgba(0,0,0,0.04)]"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex min-w-0 gap-3">
                      <label className="relative mt-1 flex h-[20px] w-[20px] shrink-0 cursor-pointer items-center justify-center">
                        <input
                          type="checkbox"
                          checked={permission.granted}
                          onChange={() => togglePermission(permission.title)}
                          aria-label={`Toggle ${permission.title}`}
                          className="peer sr-only"
                        />
                        <span className="flex h-[20px] w-[20px] items-center justify-center rounded-full border-2 border-[#8A94A6] bg-white transition peer-checked:border-[#16A34A] peer-checked:[&>span]:opacity-100 peer-focus-visible:ring-2 peer-focus-visible:ring-[#16A34A]/25">
                          <span className="h-[9px] w-[5px] -translate-y-[1px] rotate-45 border-b-[3px] border-r-[3px] border-[#16A34A] opacity-0 transition" />
                        </span>
                      </label>

                      <div className="min-w-0">
                        <h4 className="text-[16px] font-semibold">
                          {permission.title}
                        </h4>
                        <p className="mt-2 text-[12px] leading-[18px] text-[#6B7280]">
                          {permission.desc}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`min-w-[82px] shrink-0 rounded-full px-3 py-1 text-center text-[12px] font-medium text-white ${
                        permission.granted
                          ? 'bg-[#173D90]'
                          : 'bg-[#E24627]'
                      }`}
                    >
                      {permission.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Notification Preferences */}
        <div className="rounded-[14px] border border-[#E5E7EB] bg-white p-5">
          <h2 className="text-[18px] font-semibold">
            Notification Preferences
          </h2>
          <p className="text-[12px] text-[#6B7280]">
            Manage how you receive notifications and updates
          </p>

          <div className="mt-8">
            <h3 className="text-[16px] font-semibold">
              Notification Channels
            </h3>

            <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
              {channels.map((item) => {
                const Icon = item.icon

                return (
                  <div
                    key={item.title}
                    className="flex items-center justify-between rounded-2xl border border-[#ECEEF3] bg-white p-5"
                  >
                    <div className="flex gap-3">
                      <Icon className="mt-1 text-[#173D90]" size={18} />

                      <div>
                        <h4 className="text-[16px] font-semibold">
                          {item.title}
                        </h4>
                        <p className="mt-1 text-[12px] text-[#6B7280]">
                          {item.desc}
                        </p>
                      </div>
                    </div>

                    <Toggle
                      enabled={item.enabled}
                      onChange={() => toggleChannel(item.title)}
                      label={`Toggle ${item.title}`}
                    />
                  </div>
                )
              })}
            </div>
          </div>

          <div className="mt-10">
            <h3 className="text-[16px] font-semibold">Notification Types</h3>

            <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
              {types.map((item) => (
                <div
                  key={item.title}
                  className="flex items-center justify-between rounded-2xl border border-[#ECEEF3] bg-white p-5"
                >
                  <div className="flex gap-3">
                    <Bell className="mt-1 text-[#173D90]" size={18} />

                    <div>
                      <h4 className="text-[16px] font-semibold">
                        {item.title}
                      </h4>
                      <p className="mt-1 text-[12px] text-[#6B7280]">
                        {item.desc}
                      </p>
                    </div>
                  </div>

                  <Toggle
                    enabled={item.enabled}
                    onChange={() => toggleType(item.title)}
                    label={`Toggle ${item.title}`}
                  />
                </div>
              ))}
            </div>
          </div>        {/* Security Settings */}
        <div className="mt-10 rounded-[14px] border border-[#E5E7EB] bg-white p-5">
          <div>
            <h2 className="text-[18px] font-semibold">Security Settings</h2>
            <p className="mt-1 text-[12px] text-[#6B7280]">
              Manage your account security and authentication
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-3">
            {/* Password */}
            <div className="rounded-[14px] border border-[#E6E8EE] bg-white p-5 shadow-[0_2px_8px_rgba(0,0,0,0.03)]">
              <h3 className="mb-5 text-[18px] font-semibold">Password</h3>

              <div className="rounded-xl border border-[#E5E7EB] p-5">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h4 className="text-[16px] font-semibold">
                      Change Password
                    </h4>
                    <p className="mt-3 text-[13px] text-[#6B7280]">
                      Last changed 30 days ago
                    </p>
                  </div>

                  <button className="flex h-[48px] items-center gap-2 rounded-xl border border-[#D8DCE5] px-5 text-[14px] font-semibold text-[#173D90] hover:bg-[#F8FAFC]">
                    <Pencil size={15} />
                    Change Password
                  </button>
                </div>
              </div>
            </div>

            {/* 2FA */}
            <div className="rounded-[14px] border border-[#E6E8EE] bg-white p-5 shadow-[0_2px_8px_rgba(0,0,0,0.03)]">
              <h3 className="mb-5 text-[18px] font-semibold">
                Two-Factor Authentication
              </h3>

              <div className="flex items-center justify-between rounded-xl border border-[#E5E7EB] p-5">
                <div>
                  <h4 className="text-[16px] font-semibold">Enable 2FA</h4>
                  <p className="mt-2 max-w-[220px] text-[13px] leading-[18px] text-[#6B7280]">
                    Add an extra layer of security to your account
                  </p>
                </div>

                <Toggle
                  enabled={securitySettings.twoFactor}
                  onChange={() =>
                    setSecuritySettings((current) => ({
                      ...current,
                      twoFactor: !current.twoFactor,
                    }))
                  }
                  label="Toggle two-factor authentication"
                />
              </div>
            </div>

            {/* Login Alerts */}
            <div className="rounded-[14px] border border-[#E6E8EE] bg-white p-5 shadow-[0_2px_8px_rgba(0,0,0,0.03)]">
              <h3 className="mb-5 text-[18px] font-semibold">
                Login Alerts
              </h3>

              <div className="flex items-center justify-between rounded-xl border border-[#E5E7EB] p-5">
                <p className="text-[15px] text-[#6B7280]">
                  Notify me of new login attempts
                </p>

                <Toggle
                  enabled={securitySettings.loginAlerts}
                  onChange={() =>
                    setSecuritySettings((current) => ({
                      ...current,
                      loginAlerts: !current.loginAlerts,
                    }))
                  }
                  label="Toggle login alerts"
                />
              </div>
            </div>
          </div>

          {/* Session Management */}
          <div className="mt-8 max-w-[620px] rounded-[14px] border border-[#E6E8EE] bg-white p-5 shadow-[0_2px_8px_rgba(0,0,0,0.03)]">
            <h3 className="mb-5 text-[18px] font-semibold">
              Session Management
            </h3>

            <div>
              <label className="mb-3 block text-[15px] font-semibold">
                Session Time out (minute)
              </label>

              <input
                className="h-[52px] w-full rounded-lg border border-[#E5E7EB] bg-[#FAFAFA] px-4 text-[14px] outline-none placeholder:text-[#B1B5C3]"
                placeholder="30 Minute"
              />
            </div>
          </div>

          {/* Save Button */}
          <div className="mt-10 flex justify-end pb-10">
            <button className="h-[56px] rounded-2xl bg-[#173D90] px-10 text-[16px] font-semibold text-white transition hover:opacity-90">
              Save Preferences
            </button>
          </div>
        </div>
      </div>
      </div>
    </div>
  )
}
