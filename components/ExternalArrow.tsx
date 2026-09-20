export default function ExternalArrow({ className = 'arrow arrow-external' }: { className?: string }) {
  return (
    <span className={className} aria-hidden="true">
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        focusable="false"
      >
        <path d="M7 17L17 7" />
        <path d="M8 7H17V16" />
      </svg>
    </span>
  );
}

