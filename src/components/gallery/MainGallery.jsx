import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { GALLERY_DESIGNS } from '../../data/galleryData';
import { PERSONAL_INFO } from '../../data/portfolioData';
import GalleryImageCard from './GalleryImageCard';
import VerticalCategoryTitle from './VerticalCategoryTitle';
import ProjectNavigation from './ProjectNavigation';
import FullscreenImagePreview from './FullscreenImagePreview';

gsap.registerPlugin(ScrollTrigger);

function getCircularOffset(index, progress, total) {
  let diff = index - progress;
  const half = total / 2;
  while (diff > half) diff -= total;
  while (diff < -half) diff += total;
  return diff;
}

export default function MainGallery() {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [smoothProgress, setSmoothProgress] = useState(0);
  const [hoveredId, setHoveredId] = useState(null);
  const [previewItem, setPreviewItem] = useState(null);
  const [dimensions, setDimensions] = useState({ width: 320, height: 390 });

  const progressObjRef = useRef({ value: 0 });
  const wheelAccumRef = useRef(0);
  const wheelTimeoutRef = useRef(null);
  const touchStartXRef = useRef(null);

  const total = GALLERY_DESIGNS.length;

  // Responsive card sizing
  useEffect(() => {
    const updateSize = () => {
      const vw = window.innerWidth;
      if (vw < 640) {
        setDimensions({ width: 220, height: 280 });
      } else if (vw < 1024) {
        setDimensions({ width: 280, height: 350 });
      } else {
        setDimensions({ width: 340, height: 410 });
      }
    };
    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  // GSAP ScrollTrigger entrance reveal for the gallery stage
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        stageRef.current,
        { opacity: 0, y: 36 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Smooth GSAP tween whenever activeIndex changes
  const animateToIndex = useCallback(
    (nextIndex) => {
      const normalized = ((nextIndex % total) + total) % total;
      setActiveIndex(normalized);

      // Find shortest circular path for smooth tween
      const current = progressObjRef.current.value;
      const offset = getCircularOffset(normalized, ((current % total) + total) % total, total);
      const target = current + offset;

      gsap.to(progressObjRef.current, {
        value: target,
        duration: 0.72,
        ease: 'power3.out',
        onUpdate: () => {
          const val = progressObjRef.current.value;
          setSmoothProgress(((val % total) + total) % total);
        },
      });
    },
    [total]
  );

  // Mouse wheel & trackpad horizontal/vertical gallery stepping inside stage
  useEffect(() => {
    const stageEl = stageRef.current;
    if (!stageEl) return undefined;

    const handleWheel = (e) => {
      if (previewItem) return;

      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (Math.abs(delta) < 4) return;

      // Allow normal page scroll at boundaries when scrolling vertically so visitor is never trapped
      const scrollingDown = delta > 0;
      const scrollingUp = delta < 0;
      const isHorizontalTrackpad = Math.abs(e.deltaX) > Math.abs(e.deltaY);

      if (!isHorizontalTrackpad) {
        if (scrollingUp && activeIndex === 0) return;
        if (scrollingDown && activeIndex === total - 1) return;
      }

      e.preventDefault();
      wheelAccumRef.current += delta;

      if (Math.abs(wheelAccumRef.current) >= 48) {
        const dir = wheelAccumRef.current > 0 ? 1 : -1;
        wheelAccumRef.current = 0;
        animateToIndex(activeIndex + dir);
      }

      clearTimeout(wheelTimeoutRef.current);
      wheelTimeoutRef.current = setTimeout(() => {
        wheelAccumRef.current = 0;
      }, 160);
    };

    stageEl.addEventListener('wheel', handleWheel, { passive: false });
    return () => {
      stageEl.removeEventListener('wheel', handleWheel);
      clearTimeout(wheelTimeoutRef.current);
    };
  }, [activeIndex, animateToIndex, previewItem, total]);

  const activeItem = GALLERY_DESIGNS[activeIndex];

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="relative min-h-screen w-full py-20 bg-[#0B0F14] flex flex-col justify-between overflow-hidden"
    >
      {/* Subtle radial glow behind 3D stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[480px] rounded-full bg-[#F59E0B]/8 blur-[130px]"
      />

      {/* Top Editorial Header (Matches reference layout structure with Dheeraj's brand) */}
      <div className="relative z-20 max-w-7xl mx-auto w-full px-4 sm:px-8 flex items-start justify-between gap-4">
        <div>
          <span className="text-xs font-heading font-semibold tracking-[0.26em] uppercase text-[#F59E0B]">
            GRAPHIC DESIGN GALLERY
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#F5F5F5] mt-1">
            {PERSONAL_INFO.fullName} <span className="text-[#A1A1AA] font-normal">• Visual Works</span>
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden sm:inline-flex items-center gap-1.5 text-[11px] font-mono tracking-[0.2em] uppercase text-[#A1A1AA]">
            <Maximize2 className="w-3.5 h-3.5 text-[#F59E0B]" />
            Click Artwork to Preview
          </span>
          <div className="hidden md:block text-[11px] font-mono tracking-[0.22em] uppercase text-[#A1A1AA]/80">
            @{PERSONAL_INFO.brandLogo.toLowerCase()}
          </div>
        </div>
      </div>

      {/* Main 3D Curved Horizontal Stage */}
      <div
        ref={stageRef}
        onTouchStart={(e) => {
          touchStartXRef.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (touchStartXRef.current === null) return;
          const diff = touchStartXRef.current - e.changedTouches[0].clientX;
          if (Math.abs(diff) > 36) {
            animateToIndex(activeIndex + (diff > 0 ? 1 : -1));
          }
          touchStartXRef.current = null;
        }}
        className="relative flex-1 min-h-[430px] sm:min-h-[500px] w-full flex items-center justify-center my-6 gallery-stage-perspective"
      >
        {/* Cards Container */}
        <div
          className="relative w-full h-[340px] sm:h-[440px]"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {GALLERY_DESIGNS.map((item, idx) => {
            const offset = getCircularOffset(idx, smoothProgress, total);
            return (
              <div
                key={item.id}
                style={{
                  position: 'absolute',
                  left: '50%',
                  top: '50%',
                  transform: `translate(-${dimensions.width / 2}px, -${dimensions.height / 2}px)`,
                  transformStyle: 'preserve-3d',
                }}
              >
                <GalleryImageCard
                  item={item}
                  offset={offset}
                  cardWidth={dimensions.width}
                  cardHeight={dimensions.height}
                  isHovered={hoveredId === item.id}
                  onMouseEnter={() => setHoveredId(item.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onClick={(clickedItem) => setPreviewItem(clickedItem)}
                />
              </div>
            );
          })}
        </div>

        {/* Large Vertical Category Title centered through composition */}
        <VerticalCategoryTitle
          title={activeItem.category}
          activeKey={activeItem.id}
        />

        {/* Prev / Next Quick Step Controls */}
        <button
          type="button"
          onClick={() => animateToIndex(activeIndex - 1)}
          aria-label="Previous design"
          className="absolute left-3 sm:left-8 z-30 w-10 h-10 rounded-full bg-[#111820]/85 border border-[#29313B] hover:border-[#F59E0B] text-[#F5F5F5] flex items-center justify-center backdrop-blur-md transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <button
          type="button"
          onClick={() => animateToIndex(activeIndex + 1)}
          aria-label="Next design"
          className="absolute right-3 sm:right-8 z-30 w-10 h-10 rounded-full bg-[#111820]/85 border border-[#29313B] hover:border-[#F59E0B] text-[#F5F5F5] flex items-center justify-center backdrop-blur-md transition-colors"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Bottom Horizontal Project Navigation */}
      <div className="relative z-20 space-y-3 pb-2">
        <ProjectNavigation
          items={GALLERY_DESIGNS}
          activeIndex={activeIndex}
          onSelect={(idx) => animateToIndex(idx)}
        />
        <p className="text-center text-[11px] font-mono tracking-[0.18em] uppercase text-[#A1A1AA]/70">
          Scroll or swipe inside gallery to switch artworks • Click any card for fullscreen strip
        </p>
      </div>

      {/* Part 2: Fullscreen Image Preview Mode */}
      <AnimatePresence>
        {previewItem && (
          <FullscreenImagePreview
            items={GALLERY_DESIGNS}
            selectedItem={previewItem}
            onClose={() => setPreviewItem(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
