import React, { useEffect, useRef } from 'react'
import { Search, X } from 'lucide-react'

export type GlobalSearchResultItem = {
  id: string | number
  title: string
  subtitle?: string
  route: string
}

export type GlobalSearchResultGroup = {
  id: string
  label: string
  icon: React.ElementType
  items: GlobalSearchResultItem[]
}

type GlobalSearchModalProps = {
  isOpen: boolean
  query: string
  groups: GlobalSearchResultGroup[]
  onQueryChange: (value: string) => void
  onClose: () => void
  onSelectResult: (route: string) => void
}

export default function GlobalSearchModal(props: GlobalSearchModalProps) {
  const { isOpen, query, groups, onQueryChange, onClose, onSelectResult } = props
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus()
    }
  }, [isOpen])

  if (!isOpen) return null

  const hasQuery = query.trim().length > 0
  const hasAnyResults = groups.some((group) => group.items.length > 0)

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-900/40 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div className="w-full max-w-[820px] overflow-hidden rounded-[16px] bg-white shadow-[0_20px_60px_rgba(15,23,42,0.25)] animate-in fade-in zoom-in duration-200">
        <div className="flex items-center gap-3 border-b border-slate-100 px-5 py-4">
          <div className="relative flex-1">
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(event) => onQueryChange(event.target.value)}
              placeholder="Search across the system..."
              className="h-[46px] w-full rounded-[8px] border border-slate-200 bg-white px-4 pr-10 text-[14px] outline-none placeholder:text-slate-300"
            />
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-2 text-slate-500 transition-colors hover:bg-slate-50"
            aria-label="Close search"
          >
            <X size={18} />
          </button>
        </div>

        <div className="max-h-[520px] overflow-y-auto px-5 py-4">
          {!hasQuery && (
            <div className="rounded-lg border border-dashed border-slate-200 bg-slate-50 px-4 py-6 text-center text-[14px] text-slate-500">
              Start typing to search across resources and users.
            </div>
          )}

          {hasQuery && !hasAnyResults && (
            <div className="rounded-lg border border-slate-100 bg-white px-4 py-6 text-center text-[14px] text-slate-500">
              No results found. Try a different keyword.
            </div>
          )}

          {groups.map((group) => {
            if (group.items.length === 0) return null
            const Icon = group.icon

            return (
              <section key={group.id} className="mb-6">
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--color-primary)]/10 text-[var(--color-primary)]">
                      <Icon size={14} />
                    </span>
                    <h3 className="text-[14px] font-semibold text-[var(--color-primary)]">{group.label}</h3>
                  </div>
                  <span className="text-[12px] text-slate-400">{group.items.length}</span>
                </div>
                <div className="space-y-2">
                  {group.items.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onSelectResult(item.route)}
                      className="w-full rounded-[10px] border border-slate-100 bg-white px-4 py-3 text-left transition-colors hover:bg-[var(--color-primary)]/5"
                    >
                      <div className="flex items-start gap-3">
                        <span className="mt-0.5 flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-primary)]/10 text-[var(--color-primary)]">
                          <Icon size={14} />
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="text-[14px] font-semibold text-slate-800">
                            {item.title}
                          </div>
                          {item.subtitle && (
                            <div className="mt-1 text-[12px] text-slate-500">{item.subtitle}</div>
                          )}
                        </div>
                        <span className="mt-0.5 inline-flex rounded-full bg-[var(--color-primary)]/10 px-2 py-0.5 text-[11px] font-semibold text-[var(--color-primary)]">
                          {group.label}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </section>
            )
          })}
        </div>
      </div>
    </div>
  )
}
