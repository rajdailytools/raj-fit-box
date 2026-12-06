interface LogoProps {
  compact?: boolean;
  className?: string;
}

export function Logo({ compact = false, className = '' }: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 select-none whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="34"
        height="34"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Outer Fitness Box */}
        <rect
          x="3"
          y="3"
          width="58"
          height="58"
          rx="16"
          className="fill-[#16834A] dark:fill-[#1D9A58]"
        />
        {/* Subtle inner geometric frame */}
        <rect
          x="8.5"
          y="8.5"
          width="47"
          height="47"
          rx="11.5"
          stroke="#B8E9CA"
          strokeOpacity="0.38"
          strokeWidth="2"
        />
        {/* Dumbbell Outer Plates */}
        <rect x="13.5" y="25" width="5" height="14" rx="2.5" fill="#B8E9CA" />
        <rect x="45.5" y="25" width="5" height="14" rx="2.5" fill="#B8E9CA" />
        {/* Dumbbell Inner Plates */}
        <rect x="19.5" y="20.5" width="6.5" height="23" rx="3.25" fill="#FFFFFF" />
        <rect x="38" y="20.5" width="6.5" height="23" rx="3.25" fill="#FFFFFF" />
        {/* Dumbbell Center Bar */}
        <rect x="26" y="29" width="12" height="6" rx="2" fill="#36B879" />
      </svg>
      {!compact && (
        <span className="text-[19px] font-extrabold tracking-tight text-[#202B25] dark:text-[#ECF5F0]">
          Raj<span className="text-[#16834A] dark:text-[#36B879]">Fit</span>Box
        </span>
      )}
    </span>
  );
}
