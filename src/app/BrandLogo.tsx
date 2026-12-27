type Props = { compact?: boolean };

export function BrandLogo({ compact = false }: Props) {
  return (
    <span className={`tc-brand-lockup${compact ? ' tc-brand-lockup--compact' : ''}`} aria-label="THE CIRCLE">
      <svg className="tc-brand-orbit" viewBox="0 0 64 64" role="img" aria-label="Símbolo circular animado">
        <defs>
          <linearGradient id="tc-circle-main" x1="8%" y1="5%" x2="92%" y2="95%">
            <stop offset="0" stopColor="#F7DDB0" />
            <stop offset=".48" stopColor="#C97958" />
            <stop offset="1" stopColor="#8C3547" />
          </linearGradient>
          <linearGradient id="tc-circle-glint" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0" stopColor="#FFF4DF" stopOpacity=".9" />
            <stop offset="1" stopColor="#FFF4DF" stopOpacity="0" />
          </linearGradient>
        </defs>
        <circle className="tc-brand-orbit__halo" cx="32" cy="32" r="28" fill="none" stroke="#D9B77C" strokeOpacity=".15" strokeWidth="1" />
        <g className="tc-brand-orbit__ring">
          <circle cx="32" cy="32" r="23" fill="none" stroke="url(#tc-circle-main)" strokeWidth="4.2" strokeLinecap="round" strokeDasharray="128 17" />
          <circle cx="32" cy="32" r="23" fill="none" stroke="url(#tc-circle-glint)" strokeWidth="1.1" strokeLinecap="round" strokeDasharray="36 109" />
        </g>
        <g className="tc-brand-orbit__counter">
          <circle cx="32" cy="32" r="16.5" fill="none" stroke="#F0D6A8" strokeOpacity=".72" strokeWidth="1.15" strokeDasharray="72 32" strokeLinecap="round" />
          <circle cx="32" cy="32" r="3" fill="#F0D6A8" opacity=".9" />
        </g>
        <circle cx="52.5" cy="19" r="2.2" fill="#F5C98E" className="tc-brand-orbit__spark" />
      </svg>
      <span className="tc-brand-lockup__type"><strong>THE</strong><b>CIRCLE</b></span>
    </span>
  );
}
