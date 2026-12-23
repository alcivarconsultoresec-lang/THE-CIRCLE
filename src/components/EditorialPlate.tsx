interface EditorialPlateProps {
  index: string;
  label: string;
  bg: string;
  ink: string;
  accent: string;
  motif: 'rings' | 'horizon' | 'grid' | 'arch' | 'waves' | 'orbit';
  className?: string;
}

export function EditorialPlate({
  index,
  label,
  bg,
  ink,
  accent,
  motif,
  className = '',
}: EditorialPlateProps) {
  return (
    <div
      className={`editorial-plate ${className}`}
      style={{ backgroundColor: bg, color: ink }}
      aria-hidden="true"
    >
      <svg
        className="editorial-plate-svg"
        viewBox="0 0 400 300"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        {motif === 'rings' && (
          <>
            <circle cx="235" cy="150" r="105" stroke={accent} strokeWidth="1.4" opacity="0.55" />
            <circle cx="170" cy="150" r="76" stroke={ink} strokeWidth="1" opacity="0.35" />
            <circle cx="235" cy="150" r="24" fill={accent} opacity="0.85" />
          </>
        )}
        {motif === 'orbit' && (
          <>
            <ellipse cx="200" cy="150" rx="145" ry="62" transform="rotate(-18 200 150)" stroke={accent} strokeWidth="1.3" opacity="0.65" />
            <ellipse cx="200" cy="150" rx="115" ry="44" transform="rotate(24 200 150)" stroke={ink} strokeWidth="1" opacity="0.35" />
            <circle cx="200" cy="150" r="16" fill={accent} />
          </>
        )}
        {motif === 'grid' && (
          <>
            <line x1="70" y1="60" x2="330" y2="240" stroke={accent} strokeWidth="1.2" opacity="0.45" />
            <line x1="330" y1="60" x2="70" y2="240" stroke={ink} strokeWidth="1" opacity="0.28" />
            <rect x="130" y="80" width="140" height="140" stroke={ink} strokeWidth="1.2" opacity="0.4" />
            <circle cx="200" cy="150" r="28" stroke={accent} strokeWidth="1.5" />
          </>
        )}
        {motif === 'arch' && (
          <>
            <path d="M110 280 V140 A90 90 0 0 1 290 140 V280" stroke={accent} strokeWidth="1.5" opacity="0.65" />
            <path d="M148 280 V148 A52 52 0 0 1 252 148 V280" stroke={ink} strokeWidth="1" opacity="0.35" />
            <circle cx="200" cy="118" r="14" fill={accent} opacity="0.9" />
          </>
        )}
        {motif === 'horizon' && (
          <>
            <line x1="20" y1="168" x2="380" y2="168" stroke={ink} strokeWidth="1.1" opacity="0.4" />
            <path d="M135 168 A65 65 0 0 1 265 168" fill={accent} opacity="0.82" />
            <line x1="60" y1="202" x2="340" y2="202" stroke={ink} strokeWidth="1" opacity="0.25" />
            <line x1="100" y1="230" x2="300" y2="230" stroke={ink} strokeWidth="1" opacity="0.2" />
          </>
        )}
        {motif === 'waves' && (
          <>
            <path d="M20 120 Q110 70 200 120 T380 120" stroke={accent} strokeWidth="1.4" opacity="0.55" />
            <path d="M20 160 Q110 110 200 160 T380 160" stroke={ink} strokeWidth="1.1" opacity="0.32" />
            <path d="M20 200 Q110 150 200 200 T380 200" stroke={accent} strokeWidth="1.2" opacity="0.4" />
          </>
        )}
      </svg>

      <div className="editorial-plate-meta">
        <span className="label-micro">{index}</span>
        <span className="label-micro">{label}</span>
      </div>
    </div>
  );
}
