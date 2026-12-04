import React from 'react';

interface CodexLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  showTagline?: boolean;
}

export const CodexLogo: React.FC<CodexLogoProps> = ({
  className = '',
  size = 'md',
  showText = true,
  showTagline = false
}) => {
  const sizeMap = {
    sm: { icon: 'h-8 w-8', text: 'text-sm', sub: 'text-[9px]' },
    md: { icon: 'h-10 w-10', text: 'text-base', sub: 'text-[10px]' },
    lg: { icon: 'h-14 w-14', text: 'text-xl', sub: 'text-xs' },
    xl: { icon: 'h-24 w-24', text: 'text-3xl', sub: 'text-sm' }
  };

  const currentSize = sizeMap[size];

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* Precision Geometric SVG Icon matching the exact brandmark */}
      <div className={`relative ${currentSize.icon} shrink-0`}>
        <svg
          viewBox="0 0 120 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full drop-shadow-[0_0_12px_rgba(0,229,179,0.25)]"
        >
          {/* Octagonal C Mark (Adaptive slate-900 in light, white in dark) */}
          <path
            d="M 68 20 
               L 48 20 
               L 26 42 
               L 26 58 
               L 48 80 
               L 68 80 
               L 68 67 
               L 53 67 
               L 39 53 
               L 39 47 
               L 53 33 
               L 68 33 
               Z"
            className="fill-slate-900 dark:fill-white transition-colors duration-200"
          />

          {/* Cyan/Teal Intersecting X Bar 1 (Top-Left to Bottom-Right) */}
          <path
            d="M 52 28 
               L 65 28 
               L 92 68 
               L 79 68 
               Z"
            fill="#00E5B3"
          />

          {/* Cyan/Teal Intersecting X Bar 2 (Bottom-Left to Top-Right) */}
          <path
            d="M 52 68 
               L 65 68 
               L 92 28 
               L 79 28 
               Z"
            fill="#00E5B3"
          />
        </svg>
      </div>

      {showText && (
        <div className="flex flex-col leading-tight">
          <div className="flex items-center tracking-[0.18em]">
            <span
              className={`font-extrabold text-slate-900 dark:text-white font-display transition-colors duration-200 ${currentSize.text}`}
            >
              CODEX
            </span>
          </div>
          <span
            className={`font-mono tracking-[0.28em] text-slate-500 dark:text-slate-300 font-medium uppercase transition-colors duration-200 ${currentSize.sub}`}
          >
            TECHNOLOGIES
          </span>
          {showTagline && (
            <span className="font-mono text-[9px] tracking-[0.24em] text-[#00E5B3] mt-0.5 uppercase">
              Building What&apos;s Next.
            </span>
          )}
        </div>
      )}
    </div>
  );
};
