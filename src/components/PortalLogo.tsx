import React from 'react';

interface PortalLogoProps {
  inverted?: boolean;
  compact?: boolean;
}

export const PortalLogo: React.FC<PortalLogoProps> = ({
  inverted = false,
  compact = false,
}) => {
  const primary = inverted ? '#FFFFFF' : '#1650A3';
  const accent = '#F3B433';
  const subText = inverted ? 'rgba(255,255,255,0.82)' : '#4B5563';

  return (
    <span className="inline-flex items-center gap-2.5 select-none whitespace-nowrap shrink-0">
      <svg
        width={compact ? 30 : 38}
        height={compact ? 30 : 38}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect
          width="40"
          height="40"
          rx="8"
          fill={inverted ? 'rgba(255,255,255,0.14)' : '#1650A3'}
        />
        <path
          d="M11 26.5C15.5 22.5 24.5 22.5 29 26.5"
          stroke={accent}
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <path
          d="M13 18.5C16.5 14.5 23.5 14.5 27 18.5"
          stroke="#FFFFFF"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <circle cx="20" cy="11.2" r="2.3" fill={accent} />
      </svg>
      <span className="flex flex-col leading-none text-right">
        <span
          className={`${compact ? 'text-xl' : 'text-2xl md:text-[26px]'} font-extrabold tracking-tight`}
          style={{ color: primary }}
        >
          الشورى
        </span>
        {!compact && (
          <span
            className="text-[11px] font-medium mt-1"
            style={{ color: subText }}
          >
            بوابة الشورى الإخبارية
          </span>
        )}
      </span>
    </span>
  );
};
