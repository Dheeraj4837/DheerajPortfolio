import React from 'react';

export default function ProjectNavigation({ items, activeIndex, onSelect }) {
  return (
    <div className="relative z-20 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 px-4">
      {items.map((item, idx) => {
        const isActive = idx === activeIndex;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelect(idx)}
            className={`text-[11px] sm:text-xs font-heading tracking-[0.2em] uppercase transition-all duration-300 py-1 ${
              isActive
                ? 'text-[#F59E0B] font-semibold scale-105'
                : 'text-[#A1A1AA]/45 hover:text-[#F5F5F5]/85'
            }`}
          >
            {item.projectTitle}
          </button>
        );
      })}
    </div>
  );
}
