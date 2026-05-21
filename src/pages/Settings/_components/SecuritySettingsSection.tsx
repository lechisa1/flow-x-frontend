import { Pencil } from 'lucide-react'
import Toggle from './Toggle'

type SecuritySettingsSectionProps = {
  twoFactorEnabled: boolean
  loginAlertsEnabled: boolean
  onToggleTwoFactor: () => void
  onToggleLoginAlerts: () => void
}

export default function SecuritySettingsSection({
  twoFactorEnabled,
  loginAlertsEnabled,
  onToggleTwoFactor,
  onToggleLoginAlerts,
}: SecuritySettingsSectionProps) {
  return (
    <div className="mt-10 rounded-[14px] border border-[#E5E7EB] bg-white p-5">
      <div>
        <h2 className="text-[18px] font-semibold">Security Settings</h2>
        <p className="mt-1 text-[12px] text-[#6B7280]">
          Manage your account security and authentication
        </p>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="rounded-[14px] border border-[#E6E8EE] bg-white p-5 shadow-[0_2px_8px_rgba(0,0,0,0.03)]">
          <h3 className="mb-5 text-[18px] font-semibold">Password</h3>

          <div className="rounded-xl border border-[#E5E7EB] p-5">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h4 className="text-[16px] font-semibold">Change Password</h4>
                <p className="mt-3 text-[13px] text-[#6B7280]">Last changed 30 days ago</p>
              </div>

              <button className="flex h-[48px] items-center gap-2 rounded-xl border border-[#D8DCE5] px-5 text-[14px] font-semibold text-[#173D90] hover:bg-[#F8FAFC]">
                <Pencil size={15} />
                Change Password
              </button>
            </div>
          </div>
        </div>

        <div className="rounded-[14px] border border-[#E6E8EE] bg-white p-5 shadow-[0_2px_8px_rgba(0,0,0,0.03)]">
          <h3 className="mb-5 text-[18px] font-semibold">Two-Factor Authentication</h3>

          <div className="flex items-center justify-between rounded-xl border border-[#E5E7EB] p-5">
            <div>
              <h4 className="text-[16px] font-semibold">Enable 2FA</h4>
              <p className="mt-2 max-w-[220px] text-[13px] leading-[18px] text-[#6B7280]">
                Add an extra layer of security to your account
              </p>
            </div>

            <Toggle
              enabled={twoFactorEnabled}
              onChange={onToggleTwoFactor}
              label="Toggle two-factor authentication"
            />
          </div>
        </div>

        <div className="rounded-[14px] border border-[#E6E8EE] bg-white p-5 shadow-[0_2px_8px_rgba(0,0,0,0.03)]">
          <h3 className="mb-5 text-[18px] font-semibold">Login Alerts</h3>

          <div className="flex items-center justify-between rounded-xl border border-[#E5E7EB] p-5">
            <p className="text-[15px] text-[#6B7280]">Notify me of new login attempts</p>

            <Toggle
              enabled={loginAlertsEnabled}
              onChange={onToggleLoginAlerts}
              label="Toggle login alerts"
            />
          </div>
        </div>
      </div>

      <div className="mt-8 max-w-[620px] rounded-[14px] border border-[#E6E8EE] bg-white p-5 shadow-[0_2px_8px_rgba(0,0,0,0.03)]">
        <h3 className="mb-5 text-[18px] font-semibold">Session Management</h3>

        <div>
          <label className="mb-3 block text-[15px] font-semibold">Session Time out (minute)</label>

          <input
            className="h-[52px] w-full rounded-lg border border-[#E5E7EB] bg-[#FAFAFA] px-4 text-[14px] outline-none placeholder:text-[#B1B5C3]"
            placeholder="30 Minute"
          />
        </div>
      </div>

      <div className="mt-10 flex justify-end pb-10">
        <button className="h-[56px] rounded-2xl bg-[#173D90] px-10 text-[16px] font-semibold text-white transition hover:opacity-90">
          Save Preferences
        </button>
      </div>
    </div>
  )
}
