export function LearnGridLogo({ theme = 'dark', size = 'md' }) {
  const iconSize = size === 'sm' ? 'h-6 w-6' : size === 'lg' ? 'h-8 w-8' : 'h-7 w-7';
  const textSize = size === 'sm' ? 'text-[17px]' : size === 'lg' ? 'text-[22px]' : 'text-[19px]';
  const textColor = theme === 'dark' ? 'text-white' : 'text-[#101210]';

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        viewBox="0 0 32 32"
        className={iconSize}
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M16 2.5L21.5 8L16 13.5L10.5 8L16 2.5Z"
          fill="#A3F730"
        />
        <path
          d="M24 10.5L29.5 16L24 21.5L18.5 16L24 10.5Z"
          fill="#A3F730"
        />
        <path
          d="M8 10.5L13.5 16L8 21.5L2.5 16L8 10.5Z"
          fill="#A3F730"
          fillOpacity="0.88"
        />
        <path
          d="M16 18.5L21.5 24L16 29.5L10.5 24L16 18.5Z"
          fill="#A3F730"
          fillOpacity="0.72"
        />
      </svg>
      <span className={`font-display font-bold tracking-[-0.03em] ${textSize} ${textColor}`}>
        Tution<span className={theme === 'dark' ? 'text-white/80' : 'text-[#4D534B]'}>Grid</span>
      </span>
    </span>
  );
}
