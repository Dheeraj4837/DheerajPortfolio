import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import CloseImageButton from './CloseImageButton';
import { ArtworkVisual } from './GalleryImageCard';
import { PERSONAL_INFO } from '../../data/portfolioData';

export default function FullscreenImagePreview({
  items,
  selectedItem,
  onClose,
}) {
  const [hoveredUid, setHoveredUid] = useState(null);
  const trackRef = useRef(null);
  const offsetRef = useRef(0);
  const isPausedRef = useRef(false);
  const rafRef = useRef(null);

  // Build repeated seamless strip centered around the clicked artwork
  const selectedIdx = Math.max(
    0,
    items.findIndex((entry) => entry.id === selectedItem?.id)
  );
  const reordered = [
    ...items.slice(selectedIdx),
    ...items.slice(0, selectedIdx),
  ];
  const repeatedItems = [...reordered, ...reordered, ...reordered];

  // Lock body scroll and support Escape key to close preview
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  // Smooth continuous horizontal marquee (pauses on hover & resumes from exact position)
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;

    // Start so the selected (middle-copy first) item is prominently centered in the viewport
    const setWidth = track.scrollWidth / 3;
    const featuredHalf = window.innerWidth < 640 ? 140 : 195;
    offsetRef.current = -setWidth + window.innerWidth / 2 - featuredHalf - 32;

    let lastTime = performance.now();

    const animate = (now) => {
      const dt = Math.min(now - lastTime, 50);
      lastTime = now;

      if (!isPausedRef.current && track) {
        // Gentle cinematic drift speed (px/ms)
        offsetRef.current -= dt * 0.055;
        const singleWidth = track.scrollWidth / 3;
        if (singleWidth > 0 && Math.abs(offsetRef.current) >= singleWidth * 2) {
          offsetRef.current += singleWidth;
        }
        track.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [items.length]);

  const handleCardEnter = (uid) => {
    isPausedRef.current = true;
    setHoveredUid(uid);
  };

  const handleCardLeave = () => {
    isPausedRef.current = false;
    setHoveredUid(null);
  };

  // Vertical staggered offsets matching reference video composition
  const verticalStagger = [0, -34, 24, -18, 32, -26];

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Fullscreen Graphic Design Preview"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.32 }}
      className="fixed inset-0 z-50 bg-[#0B0F14]/98 backdrop-blur-2xl flex flex-col justify-between overflow-hidden select-none"
    >
      {/* Top Bar with Branding Left, CLOSE IMAGE Center, Handle Right */}
      <div className="relative z-30 w-full px-6 sm:px-10 pt-6 pb-4 flex items-center justify-between">
        <div className="hidden sm:flex flex-col">
          <span className="font-heading text-xs font-semibold tracking-[0.2em] uppercase text-[#F5F5F5]">
            {PERSONAL_INFO.fullName}
          </span>
          <span className="text-[10px] font-mono tracking-[0.18em] uppercase text-[#A1A1AA]">
            Graphic Design Showcase
          </span>
        </div>

        <div className="mx-auto sm:mx-0">
          <CloseImageButton onClick={onClose} />
        </div>

        <div className="hidden sm:block text-[11px] font-mono tracking-[0.22em] uppercase text-[#F59E0B]">
          ESC TO CLOSE
        </div>
      </div>

      {/* Central Continuous Horizontal Strip (No Mouse Wheel Animation in Preview Mode) */}
      <div className="relative flex-1 flex items-center overflow-hidden">
        {/* Background vertical title of initially selected project */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center z-0 opacity-20"
        >
          <span className="vertical-gallery-title font-heading font-bold uppercase text-5xl sm:text-7xl tracking-[0.18em] text-[#F5F5F5]">
            {selectedItem?.category || 'DESIGN'}
          </span>
        </div>

        <div
          ref={trackRef}
          className="relative z-10 flex items-center gap-8 sm:gap-12 will-change-transform px-8"
        >
          {repeatedItems.map((item, idx) => {
            const uid = `${item.id}-${idx}`;
            const isHovered = hoveredUid === uid;
            const isFeatured = idx === reordered.length;
            const yShift = verticalStagger[idx % verticalStagger.length];

            return (
              <div
                key={uid}
                onMouseEnter={() => handleCardEnter(uid)}
                onMouseLeave={handleCardLeave}
                style={{
                  transform: `translateY(${isHovered ? 0 : yShift}px) scale(${
                    isHovered ? 1.12 : isFeatured ? 1.04 : 0.96
                  })`,
                  zIndex: isHovered ? 40 : isFeatured ? 20 : 10,
                  transition: 'transform 380ms cubic-bezier(0.22, 1, 0.36, 1), border-color 280ms ease, box-shadow 280ms ease',
                }}
                className={`relative shrink-0 rounded-sm overflow-hidden border cursor-pointer ${
                  isFeatured
                    ? 'w-[280px] h-[360px] sm:w-[390px] sm:h-[480px]'
                    : 'w-[230px] h-[300px] sm:w-[310px] sm:h-[390px]'
                } ${
                  isHovered
                    ? 'border-[#F59E0B] shadow-[0_28px_70px_rgba(245,158,11,0.28)]'
                    : 'border-[#29313B] shadow-[0_20px_50px_rgba(0,0,0,0.75)]'
                }`}
              >
                <ArtworkVisual item={item} />

                {/* Hover Metadata Overlay */}
                <div
                  className={`absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#0B0F14]/95 via-[#0B0F14]/70 to-transparent transition-opacity duration-300 ${
                    isHovered || isFeatured ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#F59E0B]">
                    {item.brandName} • {item.category}
                  </p>
                  <p className="font-heading text-base font-semibold text-[#F5F5F5] mt-0.5">
                    {item.projectTitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Subtle Interaction Hint */}
      <div className="relative z-30 pb-6 px-6 text-center">
        <p className="text-[11px] font-mono tracking-[0.2em] uppercase text-[#A1A1AA]">
          Hover any artwork to pause &amp; inspect • Click{' '}
          <span className="text-[#F59E0B]">CLOSE IMAGE</span> or press ESC to return
        </p>
      </div>
    </motion.div>
  );
}
