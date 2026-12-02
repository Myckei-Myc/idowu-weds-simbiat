interface OrnamentalDividerProps {
  className?: string;
}

export function OrnamentalDivider({ className = '' }: OrnamentalDividerProps) {
  return (
    <div
      className={`flex items-center justify-center gap-3 ${className}`}
      aria-hidden="true"
    >
      <span className="h-px w-12 sm:w-20 bg-gradient-to-r from-transparent via-[#F7CAC9] to-[#C5A059]" />
      <svg
        width="18"
        height="18"
        viewBox="0 0 18 18"
        fill="none"
        className="shrink-0 text-[#C5A059]"
      >
        <path
          d="M9 1.5L11.2 6.8L16.5 9L11.2 11.2L9 16.5L6.8 11.2L1.5 9L6.8 6.8L9 1.5Z"
          stroke="currentColor"
          strokeWidth="1"
          fill="#FADADD"
          fillOpacity="0.45"
        />
        <circle cx="9" cy="9" r="1.5" fill="currentColor" />
      </svg>
      <span className="h-px w-12 sm:w-20 bg-gradient-to-l from-transparent via-[#F7CAC9] to-[#C5A059]" />
    </div>
  );
}
