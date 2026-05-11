import React from 'react';
import { MoreVertical } from 'lucide-react';
import { getResourceIconPath, type ResourceEntry } from './resourceConfig';

type ResourceCardProps = {
	resource: ResourceEntry;
	isSelected: boolean;
	onClick: () => void;
};

export default function ResourceCard({ resource, isSelected, onClick }: ResourceCardProps) {
	return (
		<button
			onClick={onClick}
			className={`group flex h-[212px] w-[239px] flex-col rounded-[9px] border bg-white px-3.5 py-3 text-left shadow-[0px_24px_45px_0px_rgba(20,52,129,0.12)] transition-all hover:-translate-y-0.5 hover:shadow-[0px_24px_45px_0px_rgba(20,52,129,0.15)] ${
				isSelected ? 'border-[#A8B8DF]' : 'border-transparent'
			}`}
		>
			{/* Keep the icon and overflow menu aligned at the top of the card. */}
			<div className="flex items-start justify-between">
				<img src={getResourceIconPath(resource.type)} alt={resource.type} className="h-[65px] w-[56px] object-contain" />
				<div className="-mr-1 rounded-full p-1 text-[#AEB4BD] transition-colors group-hover:bg-slate-50 group-hover:text-slate-500">
					<MoreVertical size={17} />
				</div>
			</div>

			<h4 className="mt-2 line-clamp-1 font-title text-[12px] font-bold leading-tight text-[var(--color-primary)]">
				{resource.title}
			</h4>
			<p className="mt-1.5 line-clamp-2 text-[9px] leading-[1.5] text-slate-500">
				{resource.summary}
			</p>

			{/* Push the metadata block to the bottom so every card keeps the same visual rhythm. */}
			<div className="mt-auto grid grid-cols-2 gap-x-3 text-[9px] leading-tight text-slate-400">
				<div>
					<p>{resource.size}</p>
					<div className="mt-1.5 flex items-center gap-1.5">
						<img
							src="/icons/profile_icon.svg"
							alt={resource.author}
							className="h-[17px] w-[17px] rounded-full"
						/>
						<p className="truncate">{resource.author}</p>
					</div>
				</div>
				<div className="text-right">
					<p>{resource.updated}</p>
				</div>
			</div>

			<div className="mt-2 truncate rounded-[5px] bg-[#F1F3F8] px-2.5 py-0.5 text-[8px] leading-tight text-slate-400">
				{resource.tags ?? 'proposal, project | Template'}
			</div>
		</button>
	);
}
