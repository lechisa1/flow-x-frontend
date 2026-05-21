import React from 'react'

export default function Toggle({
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
