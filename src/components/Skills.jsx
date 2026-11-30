import React from 'react';
import { motion } from 'framer-motion';
import {
  Code,
  Layers,
  Database,
  PenTool,
  Wrench,
  FileCode2,
  Braces,
  Atom,
  Coffee,
  Leaf,
  Wind,
  GitBranch,
  Github,
  Figma,
  Image as ImageIcon,
  Sparkles,
} from 'lucide-react';
import { SKILL_CATEGORIES, TECH_STACK_GRID } from '../data/portfolioData';

const CATEGORY_ICONS = {
  Programming: Code,
  'Frameworks & Libraries': Layers,
  Databases: Database,
  'Designing Tools': PenTool,
  'Tools & Platforms': Wrench,
};

const TECH_ICONS = {
  html5: FileCode2,
  css3: Layers,
  javascript: Braces,
  react: Atom,
  java: Coffee,
  springboot: Leaf,
  bootstrap: Layers,
  tailwind: Wind,
  mysql: Database,
  git: GitBranch,
  github: Github,
  figma: Figma,
  photoshop: ImageIcon,
  canva: Sparkles,
};

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative py-24 bg-[#111820]/60 border-t border-b border-[#29313B]/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mb-12"
        >
          <span className="text-xs font-heading font-semibold tracking-[0.26em] uppercase text-[#F59E0B]">
            MY EXPERTISE
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F5F5F5] mt-2">
            Skills &amp; Technologies
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* LEFT COLUMN: Categorized Skill Bars (without invented percentages) */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 space-y-5"
          >
            {SKILL_CATEGORIES.map((group, groupIdx) => {
              const Icon = CATEGORY_ICONS[group.category] || Code;
              return (
                <div
                  key={group.category}
                  className="p-5 rounded-2xl bg-[#171E27] border border-[#29313B] hover:border-[#F59E0B]/50 transition-colors"
                >
                  <div className="flex items-center justify-between mb-3.5">
                    <div className="flex items-center gap-2.5">
                      <Icon className="w-4 h-4 text-[#F59E0B]" />
                      <h3 className="font-heading text-sm sm:text-base font-semibold text-[#F5F5F5] tracking-wide">
                        {group.category}
                      </h3>
                    </div>
                    <span className="text-[11px] font-mono text-[#A1A1AA]">
                      {group.items.length} {group.items.length === 1 ? 'skill' : 'skills'}
                    </span>
                  </div>

                  {/* Clean horizontal accent bar without fabricated percentages */}
                  <div className="h-1 w-full rounded-full bg-[#0B0F14] overflow-hidden mb-4">
                    <motion.div
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: groupIdx * 0.1 }}
                      style={{ originX: 0 }}
                      className="h-full w-full bg-gradient-to-r from-[#F59E0B] via-[#FBBF24] to-[#D97706]/50"
                    />
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1.5 rounded-lg bg-[#111820] border border-[#29313B] text-xs font-medium text-[#F5F5F5] hover:border-[#F59E0B]/70 hover:text-[#F59E0B] transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </motion.div>

          {/* RIGHT COLUMN: Technology Icon Grid */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-3 xl:grid-cols-4 gap-4"
          >
            {TECH_STACK_GRID.map((tech, idx) => {
              const Icon = TECH_ICONS[tech.key] || Code;
              return (
                <motion.div
                  key={tech.name}
                  initial={{ opacity: 0, scale: 0.94 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: idx * 0.03 }}
                  className="group p-5 rounded-2xl bg-[#171E27] border border-[#29313B] hover:border-[#F59E0B]/70 flex flex-col items-center justify-center text-center gap-3 transition-all duration-300 hover:-translate-y-1 hover:shadow-glowOrangeSoft"
                >
                  <div
                    className="w-11 h-11 rounded-xl bg-[#111820] border border-[#29313B] group-hover:border-[#F59E0B]/50 flex items-center justify-center transition-colors"
                    style={{ color: tech.accent }}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-heading font-medium text-[#F5F5F5] group-hover:text-[#F59E0B] transition-colors">
                    {tech.name}
                  </span>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
