import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Github,
  Linkedin,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

const INITIAL_FORM = {
  name: '',
  email: '',
  projectType: '',
  budgetRange: '',
  message: '',
};

const CONTACT_ENDPOINT =
  import.meta.env.VITE_CONTACT_ENDPOINT ||
  `https://formsubmit.co/ajax/${PERSONAL_INFO.email}`;

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [socialNotice, setSocialNotice] = useState('');

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.projectType) {
      nextErrors.projectType = 'Please select a project type.';
    }
    if (!form.budgetRange) {
      nextErrors.budgetRange = 'Please select a budget range.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please enter a brief message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({
        type: 'error',
        message: 'Please fix the highlighted fields before sending.',
      });
      return;
    }

    setStatus({ type: 'submitting', message: '' });

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 15000);

    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        signal: controller.signal,
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          projectType: form.projectType,
          budgetRange: form.budgetRange,
          message: form.message.trim(),
          _subject: `Portfolio Inquiry: ${form.projectType} — ${form.name.trim()}`,
          _template: 'table',
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok || data.success === 'false' || data.success === false) {
        throw new Error(
          data.message || 'Submission service rejected the request. Please try again.'
        );
      }

      setStatus({
        type: 'success',
        message:
          'Message sent successfully! Thank you for reaching out — I will get back to you soon.',
      });
      setForm(INITIAL_FORM);
      setErrors({});
    } catch (err) {
      const isTimeout = err?.name === 'AbortError';
      setStatus({
        type: 'error',
        message: isTimeout
          ? `Request timed out. Please try again or email directly at ${PERSONAL_INFO.email}.`
          : err?.message ||
            `Unable to submit via FormSubmit right now. You can email directly at ${PERSONAL_INFO.email}.`,
      });
    } finally {
      clearTimeout(timeoutId);
    }
  };

  const handleSocialClick = (e, label, url) => {
    if (!url) {
      e.preventDefault();
      setSocialNotice(`Add your ${label} URL in src/data/portfolioData.js`);
      setTimeout(() => setSocialNotice(''), 3200);
    }
  };

  return (
    <section
      id="contact"
      className="relative py-24 bg-[#111820]/60 border-t border-[#29313B]/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="max-w-2xl mb-12"
        >
          <span className="text-xs font-heading font-semibold tracking-[0.26em] uppercase text-[#F59E0B]">
            GET IN TOUCH
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F5F5F5] mt-2 leading-tight">
            Let&apos;s Build Something Amazing Together
          </h2>
          <p className="text-[#A1A1AA] text-base leading-relaxed mt-4">
            Have a project in mind? Let&apos;s discuss how we can bring your ideas to life.
            I&apos;m always excited to explore new opportunities and create meaningful digital
            experiences.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT SIDE: Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            noValidate
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 p-6 sm:p-8 rounded-3xl bg-[#171E27] border border-[#29313B] shadow-cardDark space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-medium text-[#A1A1AA] mb-2">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={form.name}
                  onChange={handleChange('name')}
                  placeholder="Enter your full name"
                  className={`w-full px-4 py-3 rounded-xl bg-[#111820] border text-sm text-[#F5F5F5] placeholder-[#A1A1AA]/50 focus:outline-none transition-colors ${
                    errors.name
                      ? 'border-red-500/80 focus:border-red-500'
                      : 'border-[#29313B] focus:border-[#F59E0B]'
                  }`}
                />
                {errors.name && (
                  <p className="text-xs text-red-400 mt-1.5">{errors.name}</p>
                )}
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-xs font-medium text-[#A1A1AA] mb-2">
                  Your Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={form.email}
                  onChange={handleChange('email')}
                  placeholder="you@example.com"
                  className={`w-full px-4 py-3 rounded-xl bg-[#111820] border text-sm text-[#F5F5F5] placeholder-[#A1A1AA]/50 focus:outline-none transition-colors ${
                    errors.email
                      ? 'border-red-500/80 focus:border-red-500'
                      : 'border-[#29313B] focus:border-[#F59E0B]'
                  }`}
                />
                {errors.email && (
                  <p className="text-xs text-red-400 mt-1.5">{errors.email}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="contact-project-type" className="block text-xs font-medium text-[#A1A1AA] mb-2">
                  Project Type
                </label>
                <select
                  id="contact-project-type"
                  value={form.projectType}
                  onChange={handleChange('projectType')}
                  className={`w-full px-4 py-3 rounded-xl bg-[#111820] border text-sm text-[#F5F5F5] focus:outline-none transition-colors ${
                    errors.projectType
                      ? 'border-red-500/80 focus:border-red-500'
                      : 'border-[#29313B] focus:border-[#F59E0B]'
                  }`}
                >
                  <option value="">Select Project Type</option>
                  <option value="Frontend Development">Frontend Development</option>
                  <option value="UI/UX Design">UI/UX Design</option>
                  <option value="Full Stack Development">Full Stack Development</option>
                  <option value="Web Design">Web Design</option>
                  <option value="Graphic Design">Graphic Design</option>
                </select>
                {errors.projectType && (
                  <p className="text-xs text-red-400 mt-1.5">{errors.projectType}</p>
                )}
              </div>

              <div>
                <label htmlFor="contact-budget" className="block text-xs font-medium text-[#A1A1AA] mb-2">
                  Budget Range
                </label>
                <select
                  id="contact-budget"
                  value={form.budgetRange}
                  onChange={handleChange('budgetRange')}
                  className={`w-full px-4 py-3 rounded-xl bg-[#111820] border text-sm text-[#F5F5F5] focus:outline-none transition-colors ${
                    errors.budgetRange
                      ? 'border-red-500/80 focus:border-red-500'
                      : 'border-[#29313B] focus:border-[#F59E0B]'
                  }`}
                >
                  <option value="">Select Budget Range</option>
                  <option value="Under ₹15,000 / $200">Under ₹15,000 / $200</option>
                  <option value="₹15,000 – ₹40,000 / $200–$500">₹15,000 – ₹40,000 / $200–$500</option>
                  <option value="₹40,000+ / $500+">₹40,000+ / $500+</option>
                  <option value="Full-Time / Role Opportunity">Full-Time / Role Opportunity</option>
                  <option value="Let's Discuss">Let&apos;s Discuss</option>
                </select>
                {errors.budgetRange && (
                  <p className="text-xs text-red-400 mt-1.5">{errors.budgetRange}</p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-xs font-medium text-[#A1A1AA] mb-2">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={5}
                value={form.message}
                onChange={handleChange('message')}
                placeholder="Tell me about your project, goals, and timeline..."
                className={`w-full px-4 py-3 rounded-xl bg-[#111820] border text-sm text-[#F5F5F5] placeholder-[#A1A1AA]/50 focus:outline-none transition-colors resize-y ${
                  errors.message
                    ? 'border-red-500/80 focus:border-red-500'
                    : 'border-[#29313B] focus:border-[#F59E0B]'
                }`}
              />
              {errors.message && (
                <p className="text-xs text-red-400 mt-1.5">{errors.message}</p>
              )}
            </div>

            {status.type !== 'idle' && status.message && (
              <div
                className={`flex items-start gap-2.5 p-3.5 rounded-xl border text-xs sm:text-sm ${
                  status.type === 'success'
                    ? 'bg-[#22C55E]/10 border-[#22C55E]/40 text-[#22C55E]'
                    : 'bg-red-500/10 border-red-500/40 text-red-400'
                }`}
              >
                {status.type === 'success' ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                )}
                <span>{status.message}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={status.type === 'submitting'}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-orange-gradient text-[#0B0F14] font-heading font-semibold text-sm tracking-wider uppercase shadow-glowOrange hover:brightness-110 disabled:opacity-60 transition-all duration-300"
            >
              {status.type === 'submitting' ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>SENDING...</span>
                </>
              ) : (
                <>
                  <span>SEND MESSAGE</span>
                  <Send className="w-4 h-4" />
                </>
              )}
            </button>
          </motion.form>

          {/* RIGHT SIDE: Contact Information */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="p-6 sm:p-8 rounded-3xl bg-[#171E27] border border-[#29313B] shadow-cardDark space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#111820] border border-[#29313B] flex items-center justify-center text-[#F59E0B] shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs uppercase tracking-wider text-[#A1A1AA]">Email</p>
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="text-sm sm:text-base font-medium text-[#F5F5F5] hover:text-[#F59E0B] break-all transition-colors"
                  >
                    {PERSONAL_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#111820] border border-[#29313B] flex items-center justify-center text-[#F59E0B] shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#A1A1AA]">Phone</p>
                  <a
                    href={`tel:${PERSONAL_INFO.phone.replace(/\s+/g, '')}`}
                    className="text-sm sm:text-base font-medium text-[#F5F5F5] hover:text-[#F59E0B] transition-colors"
                  >
                    {PERSONAL_INFO.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#111820] border border-[#29313B] flex items-center justify-center text-[#F59E0B] shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#A1A1AA]">Location</p>
                  <p className="text-sm sm:text-base font-medium text-[#F5F5F5]">
                    {PERSONAL_INFO.location}
                  </p>
                </div>
              </div>

              <div className="pt-5 border-t border-[#29313B]">
                <p className="text-xs uppercase tracking-wider text-[#A1A1AA] mb-3">
                  Connect Online
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={PERSONAL_INFO.socialLinks.github || '#'}
                    target={PERSONAL_INFO.socialLinks.github ? '_blank' : undefined}
                    rel="noreferrer"
                    onClick={(e) => handleSocialClick(e, 'GitHub', PERSONAL_INFO.socialLinks.github)}
                    aria-label="GitHub Profile"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#111820] border border-[#29313B] hover:border-[#F59E0B] text-xs font-medium text-[#F5F5F5] hover:text-[#F59E0B] transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    <span>GitHub</span>
                  </a>

                  <a
                    href={PERSONAL_INFO.socialLinks.linkedin || '#'}
                    target={PERSONAL_INFO.socialLinks.linkedin ? '_blank' : undefined}
                    rel="noreferrer"
                    onClick={(e) =>
                      handleSocialClick(e, 'LinkedIn', PERSONAL_INFO.socialLinks.linkedin)
                    }
                    aria-label="LinkedIn Profile"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#111820] border border-[#29313B] hover:border-[#F59E0B] text-xs font-medium text-[#F5F5F5] hover:text-[#F59E0B] transition-colors"
                  >
                    <Linkedin className="w-4 h-4" />
                    <span>LinkedIn</span>
                  </a>
                </div>
                {socialNotice && (
                  <p className="text-xs text-[#F59E0B] mt-3">{socialNotice}</p>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
