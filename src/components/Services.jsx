import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Palette, Server, MonitorSmartphone, ArrowRight } from 'lucide-react';
import { SERVICES } from '../data/portfolioData';

const SERVICE_ICONS = {
  'frontend-development': Code2,
  'ui-ux-design': Palette,
  'full-stack-development': Server,
  'web-design': MonitorSmartphone,
};

export default function Services() {
  return (
    <section id="services" className="relative py-24 bg-[#0B0F14]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="text-xs font-heading font-semibold tracking-[0.26em] uppercase text-[#F59E0B]">
            WHAT I DO
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F5F5F5] mt-2">
            My Services
          </h2>
        </motion.div>

        {/* Four Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {SERVICES.map((service, index) => {
            const Icon = SERVICE_ICONS[service.id] || Code2;
            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="group relative flex flex-col justify-between p-7 rounded-2xl bg-[#171E27] border border-[#29313B] hover:border-[#F59E0B]/80 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-glowOrangeSoft overflow-hidden"
              >
                {/* Top corner glow on hover */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-16 -right-16 w-40 h-40 rounded-full bg-[#F59E0B]/15 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />

                <div>
                  {/* Unique Line Icon */}
                  <div className="w-12 h-12 rounded-xl bg-[#111820] border border-[#29313B] group-hover:border-[#F59E0B]/60 flex items-center justify-center text-[#F59E0B] mb-6 transition-colors">
                    <Icon className="w-6 h-6 stroke-[1.75]" />
                  </div>

                  <h3 className="font-heading text-xl font-semibold text-[#F5F5F5] mb-3">
                    {service.title}
                  </h3>

                  <p className="text-sm text-[#A1A1AA] leading-relaxed mb-5">
                    {service.description}
                  </p>
                </div>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 text-xs font-heading font-semibold tracking-[0.16em] uppercase text-[#F59E0B] group-hover:text-[#FBBF24] transition-colors mt-2"
                >
                  <span>LEARN MORE</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                </a>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
