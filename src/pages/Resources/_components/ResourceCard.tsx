import React from 'react';
import { MoreVertical, Pencil, Trash2 } from 'lucide-react';
import { getResourceIconPath, type ResourceEntry } from '../_data/resourceConfig';

type ResourceCardProps = {
  resource: ResourceEntry;
  isSelected: boolean;
  onClick: () => void;
  onEdit: () => void;
  onDelete: () => void;
};

export default function ResourceCard({ resource, isSelected, onClick, onEdit, onDelete }: ResourceCardProps) {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const handleCardKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onClick();
    }
  };

  return (
    <article
      onClick={onClick}
      role="button"
      tabIndex={0}
      aria-pressed={isSelected}
      onKeyDown={handleCardKeyDown}
      className={`group flex h-[255px] w-full max-w-[340px] flex-col rounded-[9px] border bg-white px-4 py-3.5 text-left shadow-[0px_6px_12px_0px_rgba(20,52,129,0.06)] transition-all hover:-translate-y-0.5 hover:shadow-[0px_8px_18px_0px_rgba(20,52,129,0.08)] ${
        isSelected ? 'border-[#A8B8DF]' : 'border-transparent'
      }`}
    >
      {/* Keep the icon and overflow menu aligned at the top of the card. */}
      <div className="flex items-start justify-between">
        <img src={getResourceIconPath(resource.type)} alt={resource.type} className="h-[80px] w-[70px] object-contain" />
        <div className="relative">
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            setIsMenuOpen((current) => !current);
          }}
          className="-mr-1 rounded-full p-1 text-[#AEB4BD] transition-colors group-hover:bg-slate-50 group-hover:text-slate-500"
          aria-label={`Open actions for ${resource.title}`}
        >
          <MoreVertical size={19} />
        </button>

        {isMenuOpen && (
          <div
            className="absolute right-0 top-8 z-20 w-[132px] overflow-hidden rounded-[8px] border border-slate-100 bg-white py-1 shadow-[0_6px_16px_rgba(15,23,42,0.08)]"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => {
                setIsMenuOpen(false);
                onEdit();
              }}
              className="flex w-full items-center gap-2 px-3 py-2 text-left text-[12px] font-semibold text-slate-700 transition-colors hover:bg-slate-50"
            >
              <Pencil size={13} />
              Edit
            </button>
            <button
              type="button"
              onClick={() => {
                setIsMenuOpen(false);
                onDelete();
              }}
              className="flex w-full items-center gap-2 px-3 py-2 text-left text-[12px] font-semibold text-red-600 transition-colors hover:bg-red-50"
            >
              <Trash2 size={13} />
              Delete
            </button>
          </div>
        )}
        </div>
      </div>

      <h4 className="mt-2.5 line-clamp-1 font-title text-[16px] font-bold leading-tight text-[var(--color-primary)]">
        {resource.title}
      </h4>
      <p className="mt-1.5 line-clamp-2 text-[12px] leading-[1.45] text-slate-500">
        {resource.summary}
      </p>

      {/* Push the metadata block to the bottom so every card keeps the same visual rhythm. */}
      <div className="mt-auto grid grid-cols-2 gap-x-3 text-[11px] leading-tight text-slate-400">
        <div>
          <p>{resource.size}</p>
          <div className="mt-1.5 flex items-center gap-1.5">
            <img
              src="/icons/profile_icon.svg"
              alt={resource.author}
              className="h-[20px] w-[20px] rounded-full"
            />
            <p className="truncate">{resource.author}</p>
          </div>
        </div>
        <div className="text-right">
          <p>{resource.updated}</p>
        </div>
      </div>

      <div className="mt-3 truncate rounded-[5px] bg-[#F1F3F8] px-2.5 py-1.5 text-[10px] leading-tight text-slate-400">
        {resource.tags ?? 'proposal, project | Template'}
      </div>
    </article>
  );
}
