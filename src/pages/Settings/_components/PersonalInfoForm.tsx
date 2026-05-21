import { useRef, useState } from 'react'

const personalFields = [
  { id: 'full-name', label: 'Full Name', value: 'Solomon Kassahun' },
  { id: 'email-address', label: 'Email Address', value: 'solomon.kassahun@aii.gov.et' },
  { id: 'phone-number', label: 'Phone Number', value: '+251-911-223-344' },
  { id: 'organization', label: 'Organization', value: 'Ethiopian AI Institute' },
  { id: 'department', label: 'Department', value: 'System Development' },
  { id: 'role', label: 'Role', value: 'Developer' },
]

const bioField = {
  id: 'bio-description',
  label: 'Bio Description',
  value: 'Focused on building reliable internal tools and services.',
}

export default function PersonalInfoForm() {
  const [formValues, setFormValues] = useState<Record<string, string>>(() => {
    const entries = personalFields.map((field) => [field.id, field.value])
    entries.push([bioField.id, bioField.value])
    return Object.fromEntries(entries)
  })
  const [editingFieldId, setEditingFieldId] = useState<string | null>(null)
  const inputRefs = useRef<Record<string, HTMLInputElement | HTMLTextAreaElement | null>>({})

  const startEditing = (id: string) => {
    setEditingFieldId(id)
    requestAnimationFrame(() => {
      inputRefs.current[id]?.focus()
    })
  }

  const stopEditing = () => {
    setEditingFieldId(null)
  }

  return (
    <div>
      <h2 className="text-[18px] font-semibold">Personal Information</h2>
      <p className="text-[12px] text-[#6B7280]">
        Update your personal details and contact information
      </p>

      <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {personalFields.map((field) => (
          <div key={field.id}>
            <div className="mb-2 flex items-center justify-between">
              <label htmlFor={field.id} className="text-[14px] font-semibold">
                {field.label}
              </label>
              <button
                type="button"
                onClick={() => startEditing(field.id)}
                className="text-[12px] font-semibold text-[var(--color-primary)] hover:opacity-80"
              >
                Edit
              </button>
            </div>
            <input
              id={field.id}
              ref={(node) => {
                inputRefs.current[field.id] = node
              }}
              value={formValues[field.id] ?? ''}
              readOnly={editingFieldId !== field.id}
              onChange={(event) =>
                setFormValues((current) => ({ ...current, [field.id]: event.target.value }))
              }
              onBlur={stopEditing}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === 'Escape') {
                  event.currentTarget.blur()
                }
              }}
              className="h-[50px] w-full rounded-lg border border-[#E5E7EB] bg-white px-4 text-[13px] outline-none placeholder:text-[#B1B5C3]"
              placeholder={field.label}
            />
          </div>
        ))}
      </div>

      <div className="mt-6 max-w-[560px]">
        <div className="mb-2 flex items-center justify-between">
          <label htmlFor={bioField.id} className="text-[14px] font-semibold">
            {bioField.label}
          </label>
          <button
            type="button"
            onClick={() => startEditing(bioField.id)}
            className="text-[12px] font-semibold text-[var(--color-primary)] hover:opacity-80"
          >
            Edit
          </button>
        </div>
        <textarea
          id={bioField.id}
          ref={(node) => {
            inputRefs.current[bioField.id] = node
          }}
          value={formValues[bioField.id] ?? ''}
          readOnly={editingFieldId !== bioField.id}
          onChange={(event) =>
            setFormValues((current) => ({ ...current, [bioField.id]: event.target.value }))
          }
          onBlur={stopEditing}
          onKeyDown={(event) => {
            if (event.key === 'Enter' || event.key === 'Escape') {
              event.currentTarget.blur()
            }
          }}
          className="h-[90px] w-full rounded-lg border border-[#E5E7EB] bg-white p-4 text-[13px] outline-none placeholder:text-[#B1B5C3]"
          placeholder="bio"
        />
      </div>
    </div>
  )
}
