export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  theme = 'light',
  className = '',
}) {
  const alignClass = align === 'center' ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl';
  const titleColor = theme === 'dark' ? 'text-white' : 'text-[#101210]';
  const descColor = theme === 'dark' ? 'text-white/70' : 'text-[#4D534B]';
  const eyebrowColor = theme === 'dark' ? 'text-white/75' : 'text-[#3F463D]';

  return (
    <div className={`${alignClass} ${className}`}>
      {eyebrow && (
        <div
          className={`mb-3 inline-flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.12em] ${eyebrowColor}`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#A3F730]" aria-hidden="true" />
          <span>{eyebrow}</span>
        </div>
      )}
      <h2
        className={`font-display text-3xl font-semibold tracking-[-0.03em] leading-[1.12] sm:text-4xl ${titleColor}`}
      >
        {title}
      </h2>
      {description && (
        <p className={`mt-3.5 text-[15px] leading-relaxed sm:text-base ${descColor}`}>
          {description}
        </p>
      )}
    </div>
  );
}
