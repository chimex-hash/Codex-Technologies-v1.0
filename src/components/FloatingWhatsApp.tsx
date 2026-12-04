import React, { useState } from 'react';
import { WhatsAppIcon } from './WhatsAppIcon';

interface FloatingWhatsAppProps {
  phoneNumber?: string;
  defaultMessage?: string;
}

export const FloatingWhatsApp: React.FC<FloatingWhatsAppProps> = ({
  phoneNumber = '2348136581961',
  defaultMessage = 'Hello Daniel, I would like to inquire about building a web or mobile application with Codex Technologies.'
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(defaultMessage)}`;

  return (
    <aside
      aria-label="Direct WhatsApp Contact"
      className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 flex items-center gap-3 select-none"
    >
      {/* Tooltip / Prompt bubble on desktop and tablet */}
      <div
        className={`hidden sm:flex items-center gap-2 py-2 px-3.5 rounded-full bg-slate-900/95 dark:bg-[#0c121e]/95 text-white border border-emerald-500/30 backdrop-blur-md shadow-xl transition-all duration-300 pointer-events-none ${
          isHovered ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-2'
        }`}
      >
        <span className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse" />
        <span className="text-xs font-medium whitespace-nowrap">
          Chat with Daniel <span className="font-mono text-emerald-400 text-[11px]">(08136581961)</span>
        </span>
      </div>

      {/* Floating Action Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="relative group flex items-center justify-center w-14 h-14 sm:w-15 sm:h-15 rounded-full bg-[#25D366] hover:bg-[#20ba59] active:scale-95 text-white transition-all duration-300 cursor-pointer shadow-[0_4px_20px_rgba(37,211,102,0.5)] hover:shadow-[0_6px_30px_rgba(37,211,102,0.85)]"
        aria-label="Chat directly with Daniel on WhatsApp at 08136581961"
        title="Chat with Daniel on WhatsApp (08136581961)"
      >
        {/* Continuous Soft Glowing Halo Wave */}
        <span
          className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-30 pointer-events-none duration-[2500ms]"
          aria-hidden="true"
        />

        {/* Secondary Inner Pulse Ring */}
        <span
          className="absolute -inset-1 rounded-full bg-emerald-400/25 blur-sm group-hover:bg-emerald-400/40 transition-colors pointer-events-none"
          aria-hidden="true"
        />

        {/* WhatsApp Brand Icon */}
        <div className="relative z-10 flex items-center justify-center text-white drop-shadow-sm group-hover:scale-110 transition-transform duration-200">
          <WhatsAppIcon className="w-7 h-7 sm:w-8 sm:h-8" />
        </div>

        {/* Online Status Indicator badge on top corner */}
        <span
          className="absolute top-0 right-0 w-3.5 h-3.5 bg-emerald-300 border-2 border-white dark:border-[#090d14] rounded-full shadow-sm"
          title="Online & Available"
          aria-hidden="true"
        />
      </a>
    </aside>
  );
};
