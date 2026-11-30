import React from 'react';
import { X } from 'lucide-react';

export default function CloseImageButton({ onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#111820]/90 border border-[#29313B] hover:border-[#F59E0B] text-xs font-heading font-semibold tracking-[0.24em] uppercase text-[#F5F5F5] hover:text-[#F59E0B] backdrop-blur-md transition-all duration-300 shadow-cardDark"
    >
      <X className="w-3.5 h-3.5 group-hover:rotate-90 transition-transform duration-300" />
      <span>CLOSE IMAGE</span>
    </button>
  );
}
