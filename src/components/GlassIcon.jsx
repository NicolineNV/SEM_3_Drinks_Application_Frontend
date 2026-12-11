function GlassIcon({ shape, color = "var(--color-gold)", size = 72 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 72"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinejoin="round"
      style={{ color: color }}
      aria-hidden="true"
    >
      {shape === "highball" && (
        <>
          <rect x="18" y="6" width="28" height="60" rx="4" />
          <rect
            x="22"
            y="30"
            width="20"
            height="32"
            fill="currentColor"
            opacity="0.2"
            stroke="none"
          />
        </>
      )}

      {shape === "martini" && (
        <>
          <path d="M6 6h52L32 36z" />
          <path d="M32 36v26M20 64h24" />
        </>
      )}

      {shape === "flute" && (
        <>
          <path d="M20 8h24v16L32 40 20 24z" />
          <path d="M32 40v28" />
        </>
      )}

      {shape === "rocks" && (
        <>
          <path d="M14 22h36l-4 40H18z" />
          <circle cx="32" cy="40" r="7" />
        </>
      )}

      {shape === "bottle" && (
        <>
          <path d="M27 4h10v1216 8v44H21V2416-8z" />
          <path d="M21 40h22" />
        </>
      )}
    </svg>
  );
}

export default GlassIcon;
