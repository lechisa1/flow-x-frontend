import type { PermissionItem } from '../_data/defaults'

type RolePermissionsSectionProps = {
  permissions: PermissionItem[]
  onTogglePermission: (id: string) => void
}

export default function RolePermissionsSection({ permissions, onTogglePermission }: RolePermissionsSectionProps) {
  return (
    <div className="border-t border-[#E5E7EB] pt-5">
      <h2 className="text-[18px] font-semibold">Role & Permissions</h2>
      <p className="text-[12px] text-[#6B7280]">View your role-based access permissions</p>

      <div className="mt-6 flex items-start gap-4">
        <img
          src="icons/role_expert.svg"
          alt="Role Expert"
          className="h-[40px] w-[40px] object-contain -mt-[-4px]"
        />

        <div>
          <h3 className="text-[18px] font-semibold">System development division expert</h3>
          <p className="mt-1 text-[13px] text-[#6B7280]">Full Expert Access</p>
          <p className="mt-3 text-[14px] font-medium">
            Review escalations, assign to QA officers, and approve final fixes
          </p>
        </div>
      </div>

      <div className="mt-8 rounded-[14px] bg-[#FCFCFD] p-5">
        <h3 className="mb-6 text-[18px] font-semibold">System Permissions</h3>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {permissions.map((permission) => (
            <div
              key={permission.id}
              className="rounded-2xl border border-[#ECEEF3] bg-white p-5 shadow-[0_2px_10px_rgba(0,0,0,0.04)]"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex min-w-0 gap-3">
                  <label className="relative mt-1 flex h-[20px] w-[20px] shrink-0 cursor-pointer items-center justify-center">
                    <input
                      type="checkbox"
                      checked={permission.granted}
                      onChange={() => onTogglePermission(permission.id)}
                      aria-label={`Toggle ${permission.title}`}
                      className="peer sr-only"
                    />
                    <span className="flex h-[20px] w-[20px] items-center justify-center rounded-full border-2 border-[#8A94A6] bg-white transition peer-checked:border-[#16A34A] peer-checked:[&>span]:opacity-100 peer-focus-visible:ring-2 peer-focus-visible:ring-[#16A34A]/25">
                      <span className="h-[9px] w-[5px] -translate-y-[1px] rotate-45 border-b-[3px] border-r-[3px] border-[#16A34A] opacity-0 transition" />
                    </span>
                  </label>

                  <div className="min-w-0">
                    <h4 className="text-[16px] font-semibold">{permission.title}</h4>
                    <p className="mt-2 text-[12px] leading-[18px] text-[#6B7280]">
                      {permission.desc}
                    </p>
                  </div>
                </div>

                <span
                  className={`min-w-[82px] shrink-0 rounded-full px-3 py-1 text-center text-[12px] font-medium text-white ${
                    permission.granted ? 'bg-[#173D90]' : 'bg-[#E24627]'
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
  )
}
