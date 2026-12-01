import React from 'react';
import { Github, Linkedin, Mail, Heart } from 'lucide-react';
import { PERSONAL_INFO, SERVICES } from '../data/portfolioData';

const QUICK_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact' },
];

export default function Footer() {
  return (
    <footer className="bg-[#0B0F14] border-t border-[#29313B] pt-14 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#29313B]">
          {/* LEFT: DHEERAJ.DEV Logo, Short Description, Social Icons */}
          <div className="md:col-span-5 space-y-4">
            <a href="#home" className="inline-flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#111820] border border-[#29313B] flex items-center justify-center">
                <span className="font-heading font-bold text-xs text-orange-gradient">
                  {PERSONAL_INFO.shortMark}
                </span>
              </div>
              <span className="font-heading font-bold text-lg tracking-wider text-[#F5F5F5]">
                {PERSONAL_INFO.brandLogo}
              </span>
            </a>

            <p className="text-sm text-[#A1A1AA] leading-relaxed max-w-sm">
              Front-end Engineer &amp; UI/UX Designer crafting responsive, modern web
              applications and thoughtful user experiences.
            </p>

            <div className="flex items-center gap-3 pt-1">
              {PERSONAL_INFO.socialLinks.github && (
                <a
                  href={PERSONAL_INFO.socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="w-9 h-9 rounded-lg bg-[#111820] border border-[#29313B] hover:border-[#F59E0B] text-[#A1A1AA] hover:text-[#F59E0B] flex items-center justify-center transition-colors"
                >
                  <Github className="w-4 h-4" />
                </a>
              )}
              {PERSONAL_INFO.socialLinks.linkedin && (
                <a
                  href={PERSONAL_INFO.socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-9 h-9 rounded-lg bg-[#111820] border border-[#29313B] hover:border-[#F59E0B] text-[#A1A1AA] hover:text-[#F59E0B] flex items-center justify-center transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              )}
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                aria-label="Email"
                className="w-9 h-9 rounded-lg bg-[#111820] border border-[#29313B] hover:border-[#F59E0B] text-[#A1A1AA] hover:text-[#F59E0B] flex items-center justify-center transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* MIDDLE: Quick Links */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="font-heading text-xs font-semibold tracking-[0.22em] uppercase text-[#F5F5F5]">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {QUICK_LINKS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="text-sm text-[#A1A1AA] hover:text-[#F59E0B] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* RIGHT: Services */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="font-heading text-xs font-semibold tracking-[0.22em] uppercase text-[#F5F5F5]">
              Services
            </h3>
            <ul className="space-y-2.5">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="text-sm text-[#A1A1AA] hover:text-[#F59E0B] transition-colors"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A1A1AA]">
          <p>© 2026 Dheeraj Kumar. All Rights Reserved.</p>
          <p className="inline-flex items-center gap-1.5">
            <span>Built with passion</span>
            <Heart className="w-3.5 h-3.5 text-[#F59E0B] fill-[#F59E0B]" />
          </p>
        </div>
      </div>
    </footer>
  );
}
