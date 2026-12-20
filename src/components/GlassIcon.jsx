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
          <path
            d="M14 13h36L32 33z"
            fill="currentColor"
            opacity="0.2"
            stroke="none"
          />
          <path d="M6 6h52L32 36z" />
          <path d="M32 36v26M20 64h24" />
        </>
      )}

      {shape === "flute" && (
        <>
          <path
            d="M24.5 12h15l-1.5 22-6 9-6-9z"
            fill="currentColor"
            opacity="0.2"
            stroke="none"
          />
          <path d="M22 4h20l-2 30-8 12-8-12z" />
          <path d="M32 46v20M24 66h16" />
        </>
      )}

      {shape === "rocks" && (
        <>
          <path
            d="M18 40h28l-2 19H20z"
            fill="currentColor"
            opacity="0.2"
            stroke="none"
          />
          <path d="M14 22h36l-4 40H18z" />
          <circle cx="32" cy="40" r="7" />
        </>
      )}

      {shape === "bottle" && (
        <>
          <path
            d="M20 34h24v28a2 2 0 0 1-2 2H22a2 2 0 0 1-2-2z"
            fill="currentColor"
            opacity="0.2"
            stroke="none"
          />
          <path d="M28 4h8v12c0 4 10 6 10 14v34a2 2 0 0 1-2 2H20a2 2 0 0 1-2-2V30c0-8 10-10 10-14z" />
          <path d="M27 9h10" />
          <rect
            x="22"
            y="38"
            width="20"
            height="14"
            rx="2"
            style={{ fill: "var(--color-card)" }}
          />
        </>
      )}
    </svg>
  );
}

export default GlassIcon;
