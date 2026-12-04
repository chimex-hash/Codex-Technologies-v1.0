import React from 'react';

export const AmbientLogoBackground: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none -z-10 overflow-hidden select-none bg-[#090d14]"
    >
      {/* Primary Radial Atmosphere */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-gradient-to-tr from-[#00E5B3]/10 via-blue-600/10 to-transparent rounded-full blur-[120px] will-change-transform opacity-70 animate-pulse duration-[8000ms]" />

      <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[500px] bg-gradient-to-br from-indigo-600/10 via-[#00E5B3]/5 to-transparent rounded-full blur-[140px] will-change-transform opacity-50" />

      {/* Cyber Grid Texture with low opacity */}
      <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:32px_32px] opacity-20" />

      {/* Blurred Ethereal Logo Animation Container */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[450px] sm:w-[650px] sm:h-[600px] flex items-center justify-center opacity-15 hover:opacity-20 transition-opacity duration-1000 blur-[36px] will-change-transform scale-125">
        <svg
          viewBox="0 0 160 140"
          className="w-full h-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Ambient Octagonal White C */}
          <path
            d="M 88 30 
               L 64 30 
               L 36 58 
               L 36 82 
               L 64 110 
               L 88 110 
               L 88 93 
               L 69 93 
               L 53 76 
               L 53 64 
               L 69 47 
               L 88 47 
               Z"
            fill="#FFFFFF"
            className="animate-[pulse_6s_ease-in-out_infinite]"
          />

          {/* Continually Animated Cyan Crossing Line 1 */}
          <path
            d="M 68 40 
               L 84 40 
               L 120 98 
               L 104 98 
               Z"
            fill="#00E5B3"
            className="animate-[pulse_4s_ease-in-out_infinite]"
          />

          {/* Continually Animated Cyan Crossing Line 2 */}
          <path
            d="M 68 98 
               L 84 98 
               L 120 40 
               L 104 40 
               Z"
            fill="#00E5B3"
            className="animate-[pulse_5s_ease-in-out_infinite]"
          />

          {/* Ethereal Crossing Energy Beam Lines */}
          <line
            x1="0"
            y1="20"
            x2="160"
            y2="120"
            stroke="#00E5B3"
            strokeWidth="3"
            strokeDasharray="40 80"
            className="animate-[pulse_3s_ease-in-out_infinite] opacity-60"
          />
          <line
            x1="0"
            y1="120"
            x2="160"
            y2="20"
            stroke="#00E5B3"
            strokeWidth="3"
            strokeDasharray="40 80"
            className="animate-[pulse_3.5s_ease-in-out_infinite] opacity-60"
          />
        </svg>
      </div>
    </div>
  );
};
