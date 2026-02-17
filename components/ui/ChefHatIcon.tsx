interface ChefHatIconProps {
  className?: string;
  size?: number;
}

export default function ChefHatIcon({ className = "", size = 24 }: ChefHatIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* 2D Chef Hat - Exact match to the image */}
      {/* Top puffy section with smooth curves */}
      <path
        d="M6 8C6.2 7.5 6.8 7 7.5 7C8 7 8.5 7.2 9 7.5C9.5 7.8 10 8.1 10.5 8.3C11 8.5 11.5 8.7 12 8.8C12.5 8.7 13 8.5 13.5 8.3C14 8.1 14.5 7.8 15 7.5C15.5 7.2 16 7 16.5 7C17.2 7 17.8 7.5 18 8"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      {/* Left side curve */}
      <path
        d="M6 8C6 9 6.1 10 6.3 11C6.5 12 6.8 13 7.2 13.8C7.6 14.6 8.2 15.2 9 15.6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      {/* Right side curve */}
      <path
        d="M18 8C18 9 17.9 10 17.7 11C17.5 12 17.2 13 16.8 13.8C16.4 14.6 15.8 15.2 15 15.6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      {/* Bottom band - top curved line */}
      <path
        d="M9 15.6C9.5 15.8 10 15.9 10.5 16C11 16.1 11.5 16.1 12 16C12.5 15.9 13 15.8 13.5 15.6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      {/* Bottom band - top edge */}
      <path
        d="M8.5 16.5C9 16.6 9.5 16.7 10 16.7C10.5 16.7 11 16.7 11.5 16.7C12 16.7 12.5 16.7 13 16.7C13.5 16.7 14 16.6 14.5 16.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      {/* Bottom band - bottom edge */}
      <path
        d="M7.5 18C8 18 8.5 18.1 9 18.1C9.5 18.1 10 18.1 10.5 18.1C11 18.1 11.5 18.1 12 18.1C12.5 18.1 13 18.1 13.5 18.1C14 18.1 14.5 18.1 15 18.1C15.5 18.1 16 18 16.5 18"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      {/* Left rounded corner */}
      <path
        d="M7.5 18C7.7 17.7 8 17.3 8.5 16.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      {/* Right rounded corner */}
      <path
        d="M16.5 18C16.3 17.7 16 17.3 14.5 16.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}
