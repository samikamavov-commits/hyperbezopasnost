export function LogoMark({ className = '', size = 34 }: { className?: string; size?: number }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      {/* Broken perimeter frame */}
      <path d="M10 3H3V10" stroke="currentColor" strokeWidth="1.4" />
      <path d="M22 3H29V10" stroke="currentColor" strokeWidth="1.4" />
      <path d="M29 22V29H22" stroke="currentColor" strokeWidth="1.4" />
      <path d="M10 29H3V22" stroke="currentColor" strokeWidth="1.4" />
      {/* Inner trace */}
      <path d="M10 16H15.5L18 11H23" stroke="currentColor" strokeWidth="1.2" opacity="0.7" />
      <path d="M15.5 16L18.5 21H22" stroke="currentColor" strokeWidth="1.2" opacity="0.7" />
      <circle cx="10" cy="16" r="1.6" fill="currentColor" />
      <circle cx="23" cy="11" r="1.2" fill="currentColor" opacity="0.7" />
      <circle cx="22" cy="21" r="1.2" fill="currentColor" opacity="0.7" />
      {/* Signal dot at the break (top right gap) */}
      <circle cx="26" cy="6" r="2.2" fill="var(--signal, #FF4F2E)" />
    </svg>
  );
}

export function LogoWordmark({ className = '' }: { className?: string }) {
  return <span className={`brand-wordmark ${className}`.trim()}>Гипербезопасность</span>;
}
