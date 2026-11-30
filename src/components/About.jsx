import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  User,
  Mail,
  MapPin,
  GraduationCap,
  Calendar,
  Download,
  AlertCircle,
} from 'lucide-react';
import { ABOUT_INFO, PERSONAL_INFO } from '../data/portfolioData';

function AnimatedCounter({ value, suffix }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let frame = 0;
    const totalFrames = 36;
    const timer = setInterval(() => {
      frame += 1;
      const progress = Math.min(frame / totalFrames, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(value * eased));
      if (frame >= totalFrames) clearInterval(timer);
    }, 28);
    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <span ref={ref} className="font-heading text-3xl sm:text-4xl font-bold text-orange-gradient">
      {count}
      {suffix}
    </span>
  );
}

const DETAIL_ICONS = {
  Name: User,
  Email: Mail,
  Location: MapPin,
  Education: GraduationCap,
  Graduation: Calendar,
};

export default function About() {
  const [resumeStatus, setResumeStatus] = useState('');

  const handleResumeDownload = async () => {
    setResumeStatus('');
    try {
      const response = await fetch(PERSONAL_INFO.resumePath, { method: 'HEAD' });
      const contentType = response.headers.get('content-type') || '';
      if (!response.ok || contentType.includes('text/html')) {
        setResumeStatus(
          'Resume PDF not added yet. Place your file at public/assets/Dheeraj-Kumar-Resume.pdf.'
        );
        return;
      }
      const link = document.createElement('a');
      link.href = PERSONAL_INFO.resumePath;
      link.download = 'Dheeraj-Kumar-Resume.pdf';
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch {
      setResumeStatus(
        'Resume PDF not added yet. Place your file at public/assets/Dheeraj-Kumar-Resume.pdf.'
      );
    }
  };

  return (
    <section
      id="about"
      className="relative py-24 bg-[#111820]/60 border-t border-b border-[#29313B]/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Narrative + Stats + Resume Button */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-3">
              <span className="text-xs font-heading font-semibold tracking-[0.25em] uppercase text-[#F59E0B]">
                {ABOUT_INFO.sectionLabel}
              </span>
              <span className="h-[1px] w-10 bg-[#F59E0B]/60" />
            </div>

            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F5F5F5] leading-tight">
              {ABOUT_INFO.heading}
            </h2>

            <div className="space-y-4 text-[#A1A1AA] text-base leading-relaxed">
              {ABOUT_INFO.paragraphs.map((text, idx) => (
                <p key={idx}>{text}</p>
              ))}
            </div>

            {/* Four Achievement / Statistic Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
              {ABOUT_INFO.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="p-4 rounded-2xl bg-[#171E27] border border-[#29313B] hover:border-[#F59E0B]/60 transition-all duration-300 hover:-translate-y-1"
                >
                  <AnimatedCounter value={stat.number} suffix={stat.suffix} />
                  <p className="text-xs text-[#A1A1AA] mt-1.5 leading-snug">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* Download Resume Button */}
            <div className="pt-2 space-y-3">
              <button
                type="button"
                onClick={handleResumeDownload}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#171E27] border border-[#F59E0B]/70 text-xs sm:text-sm font-heading font-semibold tracking-wider uppercase text-[#F5F5F5] hover:bg-orange-gradient hover:text-[#0B0F14] hover:border-transparent hover:shadow-glowOrange transition-all duration-300"
              >
                <span>DOWNLOAD RESUME</span>
                <Download className="w-4 h-4" />
              </button>

              {resumeStatus && (
                <p className="flex items-center gap-2 text-xs text-[#F59E0B] bg-[#171E27] border border-[#F59E0B]/40 px-4 py-2.5 rounded-xl max-w-lg">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{resumeStatus}</span>
                </p>
              )}
            </div>
          </motion.div>

          {/* Right Personal Information Card + Signature */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="relative p-6 sm:p-8 rounded-3xl bg-[#171E27] border border-[#29313B] shadow-cardDark overflow-hidden">
              <div
                aria-hidden="true"
                className="absolute -top-20 -right-20 w-52 h-52 rounded-full bg-[#F59E0B]/10 blur-3xl pointer-events-none"
              />

              <h3 className="font-heading text-lg font-semibold text-[#F5F5F5] mb-6 flex items-center justify-between">
                <span>Developer Profile</span>
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#F59E0B] bg-[#F59E0B]/10 px-2.5 py-1 rounded-full border border-[#F59E0B]/30">
                  CSE &apos;25
                </span>
              </h3>

              <div className="space-y-4">
                {ABOUT_INFO.details.map((item) => {
                  const Icon = DETAIL_ICONS[item.label] || User;
                  return (
                    <div
                      key={item.label}
                      className="flex items-start gap-3.5 pb-3.5 border-b border-[#29313B]/80 last:border-b-0 last:pb-0"
                    >
                      <div className="w-9 h-9 rounded-xl bg-[#111820] border border-[#29313B] flex items-center justify-center shrink-0 text-[#F59E0B]">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs uppercase tracking-wider text-[#A1A1AA]">
                          {item.label}
                        </p>
                        <p className="text-sm sm:text-base font-medium text-[#F5F5F5] break-words mt-0.5">
                          {item.value}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Signature accent matching reference */}
            <div className="flex items-center justify-between px-4">
              <span className="font-signature text-4xl text-[#F59E0B]/90 select-none">
                {PERSONAL_INFO.fullName}
              </span>
              <span className="text-xs uppercase tracking-[0.2em] text-[#A1A1AA]">
                Patna, India
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
