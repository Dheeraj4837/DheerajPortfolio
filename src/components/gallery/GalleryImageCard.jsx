import React from 'react';
import { Layers } from 'lucide-react';

/**
 * Renders either the real graphic design artwork image (when `imagePath` is set)
 * or a clean dark-themed architectural specimen artboard (no stock photos or AI art).
 */
export function ArtworkVisual({ item, className = '' }) {
  if (item.imagePath) {
    return (
      <img
        src={item.imagePath}
        alt={`${item.brandName} — ${item.projectTitle}`}
        draggable={false}
        className={`w-full h-full object-cover select-none ${className}`}
      />
    );
  }

  return (
    <div
      className={`relative w-full h-full bg-[#111820] overflow-hidden flex flex-col justify-between p-5 sm:p-6 select-none ${className}`}
    >
      {/* Subtle geometric studio grid */}
      <div aria-hidden="true" className="absolute inset-0 bg-grid-pattern opacity-45" />
      <div
        aria-hidden="true"
        className="absolute -top-16 -right-16 w-48 h-48 rounded-full blur-3xl opacity-25"
        style={{ backgroundColor: item.accentColor || '#F59E0B' }}
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-16 -left-16 w-48 h-48 rounded-full blur-3xl opacity-15"
        style={{ backgroundColor: item.accentColor || '#D97706' }}
      />

      {/* Specimen header */}
      <div className="relative z-10 flex items-center justify-between border-b border-[#29313B] pb-3">
        <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#F59E0B]">
          {item.specimenCode}
        </span>
        <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#A1A1AA]">
          {item.aspectRatio}
        </span>
      </div>

      {/* Geometric poster composition */}
      <div className="relative z-10 my-auto flex flex-col items-center justify-center text-center gap-4 py-4">
        <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full border border-[#F59E0B]/50 flex items-center justify-center bg-[#0B0F14]/80">
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl rotate-45 border border-[#F59E0B]/70 flex items-center justify-center">
            <Layers className="w-6 h-6 -rotate-45 text-[#F59E0B]" />
          </div>
        </div>
        <div className="space-y-1">
          <p className="font-heading text-base sm:text-lg font-semibold text-[#F5F5F5] tracking-wide">
            {item.projectTitle}
          </p>
          <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#A1A1AA]">
            {item.category}
          </p>
        </div>
      </div>

      {/* Specimen footer */}
      <div className="relative z-10 flex items-center justify-between border-t border-[#29313B] pt-3 text-[10px] font-mono text-[#A1A1AA]">
        <span className="truncate">{item.brandName}</span>
        <span className="text-[#F59E0B]/85 shrink-0">ADD ARTWORK IN DATA</span>
      </div>
    </div>
  );
}

export default function GalleryImageCard({
  item,
  offset,
  isHovered,
  onMouseEnter,
  onMouseLeave,
  onClick,
  cardWidth,
  cardHeight,
}) {
  const absOffset = Math.abs(offset);
  const isVisible = absOffset <= 2.15;

  if (!isVisible) return null;

  // Concave curved 3D perspective matching reference video
  const translateX = offset * (cardWidth * 1.04);
  const rotateY = -offset * 24; // left (+deg) & right (-deg) angle outer edges outward
  const translateZ = Math.pow(absOffset, 1.35) * 65 + (isHovered ? 85 : 0);
  const baseScale = 1 - Math.min(absOffset, 1.5) * 0.05;
  const scale = isHovered ? baseScale * 1.07 : baseScale;
  const opacity = absOffset > 1.45 ? Math.max(0, 1 - (absOffset - 1.45) * 1.6) : 1;
  const zIndex = isHovered ? 35 : Math.round(20 - absOffset * 6);

  return (
    <div
      role="button"
      tabIndex={absOffset < 1.2 ? 0 : -1}
      aria-label={`Open ${item.projectTitle} (${item.brandName}) in fullscreen preview`}
      onClick={() => onClick(item)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick(item);
        }
      }}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      style={{
        width: `${cardWidth}px`,
        height: `${cardHeight}px`,
        transform: `translate3d(${translateX}px, 0px, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
        opacity,
        zIndex,
        transition:
          'transform 420ms cubic-bezier(0.22, 1, 0.36, 1), opacity 320ms ease, border-color 300ms ease, box-shadow 300ms ease',
      }}
      className={`gallery-card-3d absolute left-0 top-0 cursor-pointer rounded-sm overflow-hidden border ${
        isHovered
          ? 'border-[#F59E0B] shadow-[0_24px_60px_rgba(245,158,11,0.22)]'
          : 'border-[#29313B]/90 shadow-[0_22px_50px_rgba(0,0,0,0.7)]'
      }`}
    >
      <div
        className="w-full h-full relative group"
        style={{ marginLeft: 0 }}
      >
        <ArtworkVisual item={item} />

        {/* Subtle bottom gradient caption on hover */}
        <div
          className={`absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#0B0F14]/95 via-[#0B0F14]/65 to-transparent transition-opacity duration-300 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#F59E0B]">
            {item.category}
          </p>
          <p className="font-heading text-sm font-semibold text-[#F5F5F5] mt-0.5">
            {item.projectTitle}
          </p>
        </div>
      </div>
    </div>
  );
}
