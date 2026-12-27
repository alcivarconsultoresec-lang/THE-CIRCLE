import type { CSSProperties } from 'react';

type Props = { compact?: boolean };

export function BrandLogo({ compact = false }: Props) {
  return (
    <span className={`tc-brand-lockup${compact ? ' tc-brand-lockup--compact' : ''}`} aria-label="THE CIRCLE">
      <svg className="tc-brand-globe" viewBox="0 0 64 64" role="img" aria-label="Planeta Tierra animado" style={{ '--globe-duration': '28s' } as CSSProperties}>
        <defs>
          <radialGradient id="tc-globe-ocean" cx="32%" cy="26%" r="78%">
            <stop offset="0" stopColor="#F7C99B" />
            <stop offset=".42" stopColor="#C45B4B" />
            <stop offset="1" stopColor="#57172B" />
          </radialGradient>
          <radialGradient id="tc-globe-light" cx="28%" cy="22%" r="76%">
            <stop offset="0" stopColor="#FFF5D9" stopOpacity=".62" />
            <stop offset="1" stopColor="#FFF5D9" stopOpacity="0" />
          </radialGradient>
          <clipPath id="tc-globe-clip"><circle cx="32" cy="32" r="27" /></clipPath>
        </defs>
        <circle cx="32" cy="32" r="29" fill="none" stroke="#D9B77C" strokeOpacity=".55" strokeWidth=".8" />
        <g clipPath="url(#tc-globe-clip)">
          <circle cx="32" cy="32" r="27" fill="url(#tc-globe-ocean)" />
          <g className="tc-brand-globe__continents">
            <path d="M12 17l5-5 8 1 3 5-4 4-1 6-5 3-3-5-5-2z M27 31l5-2 5 4-1 7-4 5-2 9-4-5-1-8-4-5z M39 12l8 1 4 5-3 5-6-1-4-5z M43 31l7-3 7 5-2 8-7 4-4-5z" fill="#F0D6A8" opacity=".9" />
            <path d="M8 31c8-4 15-5 24-3 9 2 17 1 26-3" fill="none" stroke="#FFF0D5" strokeOpacity=".26" strokeWidth="1" />
          </g>
          <circle cx="32" cy="32" r="27" fill="url(#tc-globe-light)" />
          <ellipse cx="32" cy="32" rx="11" ry="27" fill="none" stroke="#FFF0D5" strokeOpacity=".38" strokeWidth="1" />
          <ellipse cx="32" cy="32" rx="22" ry="27" fill="none" stroke="#FFF0D5" strokeOpacity=".18" strokeWidth=".7" />
          <path d="M7 32h50M11 21c13 5 29 5 42 0M11 43c13-5 29-5 42 0" fill="none" stroke="#FFF0D5" strokeOpacity=".22" strokeWidth=".8" />
        </g>
        <path d="M12 12A28 28 0 0 1 54 17" fill="none" stroke="#F0D6A8" strokeWidth="1.2" strokeLinecap="round" opacity=".8" />
      </svg>
      <span className="tc-brand-lockup__type"><strong>THE</strong><b>CIRCLE</b></span>
    </span>
  );
}
