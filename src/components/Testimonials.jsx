import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, Star, Edit3 } from 'lucide-react';
import { TESTIMONIALS } from '../data/portfolioData';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  // Order cards cleanly around activeIndex on desktop while showing carousel controls
  const orderedTestimonials = TESTIMONIALS.map(
    (_, idx) => TESTIMONIALS[(activeIndex + idx) % TESTIMONIALS.length]
  );

  return (
    <section
      id="testimonials"
      className="relative py-24 bg-[#111820]/60 border-t border-b border-[#29313B]/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
          >
            <span className="text-xs font-heading font-semibold tracking-[0.26em] uppercase text-[#F59E0B]">
              TESTIMONIALS
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F5F5F5] mt-2">
              What People Say
            </h2>
            <p className="text-xs text-[#A1A1AA] mt-2 inline-flex items-center gap-1.5">
              <Edit3 className="w-3.5 h-3.5 text-[#F59E0B]" />
              <span>
                Editable placeholder cards — update with verified reviews in{' '}
                <code className="text-[#F59E0B]">src/data/portfolioData.js</code>.
              </span>
            </p>
          </motion.div>

          {/* Carousel Controls */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous testimonial"
              className="w-11 h-11 rounded-full bg-[#171E27] border border-[#29313B] hover:border-[#F59E0B] text-[#F5F5F5] flex items-center justify-center transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next testimonial"
              className="w-11 h-11 rounded-full bg-[#171E27] border border-[#29313B] hover:border-[#F59E0B] text-[#F5F5F5] flex items-center justify-center transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* 3-Card Carousel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -18 }}
            transition={{ duration: 0.35 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {orderedTestimonials.map((item, idx) => (
              <article
                key={item.id}
                className={`p-7 rounded-2xl bg-[#171E27] border transition-all duration-300 flex flex-col justify-between space-y-6 ${
                  idx === 0
                    ? 'border-[#F59E0B]/60 shadow-glowOrangeSoft'
                    : 'border-[#29313B]'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Quote className="w-6 h-6 text-[#F59E0B]/70" />
                    {item.isPlaceholder && (
                      <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#111820] border border-[#29313B] text-[#F59E0B]">
                        Editable Placeholder
                      </span>
                    )}
                  </div>

                  <p className="text-sm text-[#A1A1AA] leading-relaxed italic">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="pt-4 border-t border-[#29313B] flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-11 h-11 rounded-full bg-[#111820] border border-[#F59E0B]/40 flex items-center justify-center font-heading font-semibold text-xs text-[#F59E0B] shrink-0">
                      {item.initials}
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-heading text-sm font-semibold text-[#F5F5F5] truncate">
                        {item.name}
                      </h3>
                      <p className="text-xs text-[#A1A1AA] truncate">{item.designation}</p>
                    </div>
                  </div>

                  {/* Star Rating (unfilled placeholder until verified rating provided) */}
                  <div
                    className="flex items-center gap-0.5 shrink-0"
                    title={
                      item.rating
                        ? `${item.rating} out of 5`
                        : 'Rating placeholder — set numeric rating in portfolioData.js'
                    }
                  >
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`w-3.5 h-3.5 ${
                          item.rating && star <= item.rating
                            ? 'text-[#F59E0B] fill-[#F59E0B]'
                            : 'text-[#29313B]'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Carousel Indicators */}
        <div className="flex items-center justify-center gap-2 mt-8">
          {TESTIMONIALS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Show testimonial ${idx + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                activeIndex === idx ? 'w-7 bg-[#F59E0B]' : 'w-2 bg-[#29313B] hover:bg-[#A1A1AA]'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
