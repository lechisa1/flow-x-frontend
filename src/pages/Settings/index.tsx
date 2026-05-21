import { useState } from 'react'
import NotificationPreferencesSection from './_components/NotificationPreferencesSection'
import PersonalInfoForm from './_components/PersonalInfoForm'
import ProfileCard from './_components/ProfileCard'
import RolePermissionsSection from './_components/RolePermissionsSection'
import SecuritySettingsSection from './_components/SecuritySettingsSection'
import { defaultPermissions, defaultChannels, defaultTypes } from './_data/defaults'

export default function SettingsPage() {
  const [permissions, setPermissions] = useState(defaultPermissions)
  const [channels, setChannels] = useState(defaultChannels)
  const [types, setTypes] = useState(defaultTypes)
  const [securitySettings, setSecuritySettings] = useState({
    twoFactor: false,
    loginAlerts: false,
  })

  const togglePermission = (id: string) => {
    setPermissions((current) =>
      current.map((permission) =>
        permission.id === id
          ? {
              ...permission,
              granted: !permission.granted,
              status: permission.granted ? 'Restricted' : 'Granted',
            }
          : permission
      )
    )
  }

  const toggleChannel = (id: string) => {
    setChannels((current) =>
      current.map((channel) =>
        channel.id === id
          ? { ...channel, enabled: !channel.enabled }
          : channel
      )
    )
  }

  const toggleType = (id: string) => {
    setTypes((current) =>
      current.map((type) => (type.id === id ? { ...type, enabled: !type.enabled } : type))
    )
  }

  return (
    <div className="h-screen overflow-y-auto bg-[var(--color-dashboard-bg)] px-4 py-5 text-[#173D90] md:px-6">
      <div className="mx-auto flex w-full max-w-[1900px] flex-col gap-6">
        {/* Header */}
        <div>
          <h1 className="text-[26px] font-semibold">Profile & Settings</h1>
          <p className="mt-1 text-[12px] text-[#6B7280]">
            Manage your account information and preferences
          </p>
        </div>

        <ProfileCard />
        <PersonalInfoForm />
        <RolePermissionsSection permissions={permissions} onTogglePermission={togglePermission} />
        <NotificationPreferencesSection
          channels={channels}
          types={types}
          onToggleChannel={toggleChannel}
          onToggleType={toggleType}
        />
        <SecuritySettingsSection
          twoFactorEnabled={securitySettings.twoFactor}
          loginAlertsEnabled={securitySettings.loginAlerts}
          onToggleTwoFactor={() =>
            setSecuritySettings((current) => ({
              ...current,
              twoFactor: !current.twoFactor,
            }))
          }
          onToggleLoginAlerts={() =>
            setSecuritySettings((current) => ({
              ...current,
              loginAlerts: !current.loginAlerts,
            }))
          }
        />
      </div>
    </div>
  )
}
