import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ExternalLink,
  Github,
  CheckCircle2,
  X,
  Layers,
  ShieldCheck,
  TrendingUp,
  BookOpen,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';

const PROJECT_ICONS = {
  'nou-e-gyan-portal': BookOpen,
  'investiq-website': TrendingUp,
  'blog-website': ShieldCheck,
};

function ProjectPreviewFrame({ project }) {
  if (project.screenshot) {
    return (
      <img
        src={project.screenshot}
        alt={`${project.title} screenshot`}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
      />
    );
  }

  const Icon = PROJECT_ICONS[project.id] || Layers;

  // Clean architectural blueprint preview when real screenshots are not yet supplied
  return (
    <div className="relative w-full h-full bg-[#0B0F14] p-5 flex flex-col justify-between overflow-hidden group-hover:scale-[1.03] transition-transform duration-500">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-grid-pattern opacity-45"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-10 -right-10 w-36 h-36 rounded-full blur-2xl opacity-30"
        style={{ backgroundColor: project.accent }}
      />

      {/* Mock window chrome */}
      <div className="relative z-10 flex items-center justify-between border-b border-[#29313B] pb-3">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#29313B]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#29313B]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]/70" />
        </div>
        <span className="text-[10px] font-mono uppercase tracking-widest text-[#A1A1AA]">
          {project.category}
        </span>
      </div>

      {/* Central structural blueprint */}
      <div className="relative z-10 my-auto flex items-center gap-4 py-3">
        <div className="w-12 h-12 rounded-2xl bg-[#171E27] border border-[#F59E0B]/40 flex items-center justify-center text-[#F59E0B] shrink-0">
          <Icon className="w-6 h-6" />
        </div>
        <div className="space-y-1.5 min-w-0">
          <p className="font-heading font-semibold text-sm text-[#F5F5F5] truncate">
            {project.title}
          </p>
          <p className="text-[11px] text-[#A1A1AA]">
            {project.features[0]} • {project.technologies.slice(0, 3).join(' / ')}
          </p>
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between text-[10px] font-mono text-[#A1A1AA]/80 pt-2 border-t border-[#29313B]/70">
        <span>PREVIEW BLUEPRINT</span>
        <span className="text-[#F59E0B]">ADD SCREENSHOT IN DATA</span>
      </div>
    </div>
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="relative py-24 bg-[#0B0F14]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
          >
            <span className="text-xs font-heading font-semibold tracking-[0.26em] uppercase text-[#F59E0B]">
              MY WORK
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F5F5F5] mt-2">
              Some of My Recent Work
            </h2>
          </motion.div>

          <p className="text-sm text-[#A1A1AA] max-w-md">
            Full-stack and frontend web applications engineered with clean architecture,
            authentication, and responsive UI systems.
          </p>
        </div>

        {/* Three Large Project Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
          {PROJECTS.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group flex flex-col rounded-3xl bg-[#171E27] border border-[#29313B] hover:border-[#F59E0B]/70 overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-glowOrangeSoft"
            >
              {/* Thumbnail / Preview Frame */}
              <div className="relative h-52 overflow-hidden border-b border-[#29313B]">
                <ProjectPreviewFrame project={project} />
              </div>

              {/* Card Body */}
              <div className="p-6 flex flex-col flex-1 justify-between space-y-5">
                <div className="space-y-4">
                  <div>
                    <span className="text-[11px] font-mono uppercase tracking-wider text-[#F59E0B]">
                      {project.category}
                    </span>
                    <h3 className="font-heading text-2xl font-bold text-[#F5F5F5] mt-1">
                      {project.title}
                    </h3>
                  </div>

                  <p className="text-sm text-[#A1A1AA] leading-relaxed">
                    {project.description}
                  </p>

                  {/* Key Features */}
                  <ul className="space-y-1.5">
                    {project.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2 text-xs text-[#F5F5F5]/85"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#F59E0B] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-4 pt-2">
                  {/* Technology Badges */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md bg-[#111820] border border-[#29313B] text-[11px] font-medium text-[#A1A1AA]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-3 pt-2 border-t border-[#29313B]">
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-orange-gradient text-[#0B0F14] font-heading font-semibold text-xs tracking-wider uppercase hover:brightness-110 transition-all"
                      >
                        <span>VIEW PROJECT</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-orange-gradient text-[#0B0F14] font-heading font-semibold text-xs tracking-wider uppercase hover:brightness-110 transition-all"
                      >
                        <span>VIEW PROJECT</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </button>
                    )}

                    {/* Only render GitHub button when an actual repository URL is provided */}
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} GitHub Repository`}
                        className="w-10 h-10 rounded-xl bg-[#111820] border border-[#29313B] hover:border-[#F59E0B] text-[#F5F5F5] flex items-center justify-center transition-colors"
                      >
                        <Github className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Project Overview Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-[#0B0F14]/85 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl rounded-3xl bg-[#171E27] border border-[#29313B] p-6 sm:p-8 shadow-cardDark space-y-5"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-xs font-mono uppercase tracking-wider text-[#F59E0B]">
                    {selectedProject.category}
                  </span>
                  <h3 className="font-heading text-2xl font-bold text-[#F5F5F5] mt-1">
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="p-2 rounded-xl bg-[#111820] border border-[#29313B] text-[#A1A1AA] hover:text-[#F5F5F5]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <p className="text-sm text-[#A1A1AA] leading-relaxed">
                {selectedProject.description}
              </p>

              <div>
                <h4 className="font-heading text-xs uppercase tracking-widest text-[#F5F5F5] mb-3">
                  Implemented Features
                </h4>
                <ul className="space-y-2">
                  {selectedProject.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-2.5 text-sm text-[#F5F5F5]/90">
                      <CheckCircle2 className="w-4 h-4 text-[#F59E0B] shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-heading text-xs uppercase tracking-widest text-[#F5F5F5] mb-3">
                  Technology Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-lg bg-[#111820] border border-[#29313B] text-xs text-[#F59E0B]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
