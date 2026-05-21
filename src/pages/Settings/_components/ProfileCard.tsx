import { Pencil } from 'lucide-react'

export default function ProfileCard() {
  return (
    <div className="rounded-[14px] border border-[#E6E8EE] bg-white p-5 shadow-[0_2px_8px_rgba(0,0,0,0.03)]">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-5">
          <img
            src="icons/profile_icon.svg"
            alt="profile"
            className="h-[96px] w-[96px] rounded-full border border-[#173D90] object-cover"
          />

          <div>
            <h2 className="text-[20px] font-semibold text-[#173D90]">Solomon Kassahun</h2>
            <p className="mt-1 text-[12px] text-[#6B7280]">solomon.kassahun@aii.gov.et</p>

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
  )
}
