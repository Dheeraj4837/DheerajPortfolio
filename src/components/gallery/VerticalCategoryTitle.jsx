import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function VerticalCategoryTitle({ title, activeKey }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-25 flex items-center justify-center overflow-hidden"
      style={{ zIndex: 26 }}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={activeKey}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -24 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="vertical-gallery-title select-none text-center"
        >
          <span className="font-heading font-bold uppercase tracking-[0.16em] text-3xl sm:text-5xl md:text-6xl text-[#F5F5F5] drop-shadow-[0_6px_28px_rgba(0,0,0,0.9)]">
            {title}
          </span>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
