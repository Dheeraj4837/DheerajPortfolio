import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { animate, stagger } from 'animejs';
import {
  ArrowRight,
  LayoutGrid,
  Github,
  Linkedin,
  Mail,
  UserCheck,
  Sparkles,
} from 'lucide-react';
import { HERO_FLOATING_LABELS, PERSONAL_INFO } from '../data/portfolioData';

export default function Hero() {
  const [socialNotice, setSocialNotice] = useState('');
  const nameHeadingRef = useRef(null);

  useEffect(() => {
    const headingEl = nameHeadingRef.current;
    if (!headingEl) return undefined;

    const chars = headingEl.querySelectorAll('.hero-name-char');
    if (!chars.length) return undefined;

    const textAnim = animate(chars, {
      y: [
        { to: '-2.75rem', ease: 'outExpo', duration: 600 },
        { to: 0, ease: 'outBounce', duration: 800, delay: 100 },
      ],
      rotate: {
        from: '-1turn',
        delay: 0,
      },
      delay: stagger(50),
      ease: 'inOutCirc',
      loopDelay: 1000,
      loop: true,
    });

    return () => {
      textAnim?.revert();
    };
  }, []);

  const handleSocialClick = (e, label, url) => {
    if (!url) {
      e.preventDefault();
      setSocialNotice(`Add your ${label} URL in src/data/portfolioData.js`);
      setTimeout(() => setSocialNotice(''), 3200);
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-28 pb-20 overflow-hidden bg-[#0B0F14]"
    >
      {/* Subtle architectural grid & ambient glow */}
      <div aria-hidden="true" className="absolute inset-0 bg-grid-pattern opacity-35 pointer-events-none" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 w-[620px] h-[620px] rounded-full hero-radial-glow blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-40 w-[440px] h-[440px] rounded-full bg-[#D97706]/10 blur-[120px]"
      />

      {/* Ambient Floating Particles */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {[
          { top: '18%', left: '12%', size: 'w-1.5 h-1.5', dur: 5 },
          { top: '34%', left: '46%', size: 'w-1 h-1', dur: 7 },
          { top: '72%', left: '22%', size: 'w-1.5 h-1.5', dur: 6 },
          { top: '24%', left: '84%', size: 'w-2 h-2', dur: 8 },
          { top: '68%', left: '78%', size: 'w-1 h-1', dur: 5.5 },
        ].map((p, idx) => (
          <motion.span
            key={idx}
            style={{ top: p.top, left: p.left }}
            animate={{ y: [0, -18, 0], opacity: [0.25, 0.85, 0.25] }}
            transition={{ duration: p.dur, repeat: Infinity, ease: 'easeInOut' }}
            className={`absolute ${p.size} rounded-full bg-[#F59E0B] shadow-[0_0_12px_#F59E0B]`}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* LEFT COLUMN */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="lg:col-span-6 space-y-6"
          >
            {/* Small Intro */}
            <div className="inline-flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-heading tracking-[0.26em] uppercase text-[#F59E0B]">
                {PERSONAL_INFO.intro}
              </span>
            </div>

            {/* Main Heading */}
            <div className="space-y-3 pt-4">
              <h1
                ref={nameHeadingRef}
                aria-label={`${PERSONAL_INFO.firstName} ${PERSONAL_INFO.lastName}`}
                className="relative font-heading text-5xl sm:text-6xl xl:text-7xl font-bold tracking-tight text-[#F5F5F5] leading-[1.06] select-none overflow-visible"
              >
                {/* Faint static ghost layer matching TextAnimationRef */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-[0.14] select-none"
                >
                  <span className="inline-block whitespace-nowrap text-[#F5F5F5]">
                    {PERSONAL_INFO.firstName}
                  </span>{' '}
                  <span className="inline-block whitespace-nowrap text-[#F59E0B]">
                    {PERSONAL_INFO.lastName}
                  </span>
                </span>

                {/* Animated foreground characters */}
                <span aria-hidden="true" className="relative z-10 inline-block whitespace-nowrap">
                  {PERSONAL_INFO.firstName.split('').map((char, idx) => (
                    <span
                      key={`fn-${idx}`}
                      className="hero-name-char inline-block will-change-transform"
                    >
                      {char}
                    </span>
                  ))}
                </span>{' '}
                <span aria-hidden="true" className="relative z-10 inline-block whitespace-nowrap">
                  {PERSONAL_INFO.lastName.split('').map((char, idx) => (
                    <span
                      key={`ln-${idx}`}
                      className="hero-name-char inline-block text-orange-gradient will-change-transform"
                    >
                      {char}
                    </span>
                  ))}
                </span>
              </h1>
              <p className="font-heading text-xl sm:text-2xl font-medium text-[#F5F5F5]/90 flex items-center gap-2">
                <span>{PERSONAL_INFO.roleTitle}</span>
                <span className="inline-block w-[2px] h-6 bg-[#F59E0B] animate-pulse" />
              </p>
            </div>

            {/* Description */}
            <p className="text-[#A1A1AA] text-base sm:text-lg leading-relaxed max-w-xl">
              {PERSONAL_INFO.heroDescription}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#contact"
                className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-orange-gradient text-[#0B0F14] font-heading font-semibold text-sm tracking-wider uppercase shadow-glowOrange hover:brightness-110 transition-all duration-300"
              >
                <span>HIRE ME</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#projects"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#111820] border border-[#29313B] hover:border-[#F59E0B]/70 text-[#F5F5F5] font-heading font-semibold text-sm tracking-wider uppercase transition-all duration-300"
              >
                <LayoutGrid className="w-4 h-4 text-[#F59E0B]" />
                <span>VIEW MY WORK</span>
              </a>
            </div>

            {/* Availability Indicator */}
            <div className="flex items-center gap-2.5 pt-1">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#22C55E] opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#22C55E]" />
              </span>
              <span className="text-xs font-medium tracking-[0.18em] uppercase text-[#A1A1AA]">
                {PERSONAL_INFO.availabilityText}
              </span>
            </div>

            {/* Social Icons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={PERSONAL_INFO.socialLinks.github || '#'}
                target={PERSONAL_INFO.socialLinks.github ? '_blank' : undefined}
                rel="noreferrer"
                onClick={(e) => handleSocialClick(e, 'GitHub', PERSONAL_INFO.socialLinks.github)}
                aria-label="GitHub Profile"
                className="w-11 h-11 rounded-xl bg-[#111820] border border-[#29313B] hover:border-[#F59E0B] hover:text-[#F59E0B] text-[#A1A1AA] flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5"
              >
                <Github className="w-5 h-5" />
              </a>

              <a
                href={PERSONAL_INFO.socialLinks.linkedin || '#'}
                target={PERSONAL_INFO.socialLinks.linkedin ? '_blank' : undefined}
                rel="noreferrer"
                onClick={(e) => handleSocialClick(e, 'LinkedIn', PERSONAL_INFO.socialLinks.linkedin)}
                aria-label="LinkedIn Profile"
                className="w-11 h-11 rounded-xl bg-[#111820] border border-[#29313B] hover:border-[#F59E0B] hover:text-[#F59E0B] text-[#A1A1AA] flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5"
              >
                <Linkedin className="w-5 h-5" />
              </a>

              <a
                href={PERSONAL_INFO.socialLinks.email}
                aria-label="Email Dheeraj Kumar"
                className="w-11 h-11 rounded-xl bg-[#111820] border border-[#29313B] hover:border-[#F59E0B] hover:text-[#F59E0B] text-[#A1A1AA] flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5"
              >
                <Mail className="w-5 h-5" />
              </a>

              {socialNotice && (
                <span className="text-xs text-[#F59E0B] bg-[#171E27] border border-[#F59E0B]/40 px-3 py-1.5 rounded-lg">
                  {socialNotice}
                </span>
              )}
            </div>
          </motion.div>

          {/* RIGHT COLUMN – Portrait & Animated Orbital Rings */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15, ease: 'easeOut' }}
            className="lg:col-span-6 flex items-center justify-center"
          >
            <div className="relative w-[300px] h-[340px] sm:w-[400px] sm:h-[440px] flex items-center justify-center">
              {/* Glowing orange aura */}
              <div
                aria-hidden="true"
                className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-gradient-to-tr from-[#D97706]/30 via-[#F59E0B]/20 to-transparent blur-2xl"
              />

              {/* Outer dashed orbital ring */}
              <motion.div
                aria-hidden="true"
                animate={{ rotate: 360 }}
                transition={{ duration: 34, repeat: Infinity, ease: 'linear' }}
                className="absolute w-[290px] h-[290px] sm:w-[390px] sm:h-[390px] rounded-full border border-dashed border-[#F59E0B]/35"
              >
                <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[#F59E0B] shadow-[0_0_12px_#F59E0B]" />
              </motion.div>

              {/* Inner glowing ring */}
              <motion.div
                aria-hidden="true"
                animate={{ rotate: -360 }}
                transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
                className="absolute w-[250px] h-[250px] sm:w-[340px] sm:h-[340px] rounded-full border-2 border-[#F59E0B]/45 shadow-[0_0_40px_rgba(245,158,11,0.2)]"
              >
                <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-[#FBBF24]" />
              </motion.div>

              {/* Portrait Container (uses real photo if provided; otherwise verified DK emblem frame — never a random person's photo) */}
              <div className="relative z-10 w-[224px] h-[270px] sm:w-[290px] sm:h-[340px] rounded-[2rem] overflow-hidden bg-gradient-to-b from-[#171E27] via-[#111820] to-[#0B0F14] border border-[#F59E0B]/45 shadow-cardDark flex flex-col items-center justify-center">
                {PERSONAL_INFO.profileImage ? (
                  <img
                    src={PERSONAL_INFO.profileImage}
                    alt={`${PERSONAL_INFO.fullName} Portrait`}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="relative w-full h-full flex flex-col items-center justify-center p-6 text-center">
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(245,158,11,0.18),transparent_65%)]"
                    />
                    <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full border-2 border-[#F59E0B]/60 bg-[#0B0F14]/90 flex items-center justify-center shadow-glowOrange mb-4">
                      <span className="font-heading font-bold text-3xl sm:text-4xl text-orange-gradient tracking-wider">
                        {PERSONAL_INFO.shortMark}
                      </span>
                    </div>
                    <p className="relative font-heading font-semibold text-base sm:text-lg text-[#F5F5F5]">
                      {PERSONAL_INFO.fullName}
                    </p>
                    <p className="relative text-xs text-[#A1A1AA] mt-1">
                      B.Tech CSE &apos;{PERSONAL_INFO.graduationYear}
                    </p>
                    <div className="relative mt-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#171E27] border border-[#29313B] text-[11px] text-[#F59E0B]">
                      <UserCheck className="w-3.5 h-3.5" />
                      <span>Portrait Slot Ready</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Floating Tech Badges */}
              {HERO_FLOATING_LABELS.map((item) => (
                <motion.div
                  key={item.name}
                  animate={{ y: [0, -8, 0] }}
                  transition={{
                    duration: 3.6,
                    delay: item.delay,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className={`hidden sm:flex absolute z-20 ${item.position} items-center gap-2 px-3.5 py-2 rounded-xl bg-[#111820]/95 backdrop-blur-md border border-[#29313B] hover:border-[#F59E0B]/70 shadow-cardDark transition-colors`}
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#F59E0B]" />
                  <span className="text-xs font-heading font-medium text-[#F5F5F5]">
                    {item.name}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Mobile Floating Tech Labels Strip */}
        <div className="sm:hidden flex flex-wrap justify-center gap-2 mt-8">
          {HERO_FLOATING_LABELS.map((item) => (
            <span
              key={item.name}
              className="px-3 py-1.5 rounded-lg bg-[#111820] border border-[#29313B] text-xs font-heading text-[#F5F5F5]"
            >
              {item.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
