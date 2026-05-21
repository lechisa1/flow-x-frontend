import { Bell } from 'lucide-react'
import Toggle from './Toggle'
import type { ChannelItem, NotificationTypeItem } from '../_data/defaults'

type NotificationPreferencesSectionProps = {
  channels: ChannelItem[]
  types: NotificationTypeItem[]
  onToggleChannel: (id: string) => void
  onToggleType: (id: string) => void
}

export default function NotificationPreferencesSection({
  channels,
  types,
  onToggleChannel,
  onToggleType,
}: NotificationPreferencesSectionProps) {
  return (
    <div className="rounded-[14px] border border-[#E5E7EB] bg-white p-5">
      <h2 className="text-[18px] font-semibold">Notification Preferences</h2>
      <p className="text-[12px] text-[#6B7280]">
        Manage how you receive notifications and updates
      </p>

      <div className="mt-8">
        <h3 className="text-[16px] font-semibold">Notification Channels</h3>

        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {channels.map((item) => {
            const Icon = item.icon

            return (
              <div
                key={item.id}
                className="flex items-center justify-between rounded-2xl border border-[#ECEEF3] bg-white p-5"
              >
                <div className="flex gap-3">
                  <Icon className="mt-1 text-[#173D90]" size={18} />

                  <div>
                    <h4 className="text-[16px] font-semibold">{item.title}</h4>
                    <p className="mt-1 text-[12px] text-[#6B7280]">{item.desc}</p>
                  </div>
                </div>

                <Toggle
                  enabled={item.enabled}
                  onChange={() => onToggleChannel(item.id)}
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
              key={item.id}
              className="flex items-center justify-between rounded-2xl border border-[#ECEEF3] bg-white p-5"
            >
              <div className="flex gap-3">
                <Bell className="mt-1 text-[#173D90]" size={18} />

                <div>
                  <h4 className="text-[16px] font-semibold">{item.title}</h4>
                  <p className="mt-1 text-[12px] text-[#6B7280]">{item.desc}</p>
                </div>
              </div>

              <Toggle
                enabled={item.enabled}
                onChange={() => onToggleType(item.id)}
                label={`Toggle ${item.title}`}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
