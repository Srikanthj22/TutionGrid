import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const VARIANT_CLASSES = {
  primary:
    'bg-[#A3F730] text-[#0B0D0A] hover:bg-[#B4FF4D] border border-[#A3F730] hover:border-[#B4FF4D]',
  secondaryDark:
    'bg-transparent text-white border border-white/55 hover:border-white hover:bg-white/8',
  secondaryLight:
    'bg-white text-[#101210] border border-[#CDD2C7] hover:border-[#101210] hover:bg-[#F6F7F4]',
  dark:
    'bg-[#101210] text-white border border-[#101210] hover:bg-[#232722]',
  whatsapp:
    'bg-[#1A8F4D] text-white border border-[#1A8F4D] hover:bg-[#15773F]',
  ghostDark:
    'bg-transparent text-white/85 hover:text-white border border-transparent hover:bg-white/8',
  ghostLight:
    'bg-transparent text-[#4D534B] hover:text-[#101210] border border-transparent hover:bg-[#ECEFE8]',
};

const ARROW_CIRCLE_CLASSES = {
  primary: 'bg-[#0B0D0A] text-[#A3F730]',
  secondaryDark: 'bg-white text-[#0B0D0A]',
  secondaryLight: 'bg-[#101210] text-white',
  dark: 'bg-[#A3F730] text-[#0B0D0A]',
  whatsapp: 'bg-white/18 text-white',
  ghostDark: 'bg-[#A3F730] text-[#0B0D0A]',
  ghostLight: 'bg-[#101210] text-white',
};

const SIZE_CLASSES = {
  sm: 'h-9 px-4 text-[13px] gap-2',
  md: 'h-11 px-5 text-[14px] gap-2.5',
  lg: 'h-12 px-6 text-[15px] gap-3',
};

/**
 * Unified button supporting React Router `to`, external `href`, or native `<button>`.
 * Set `showArrow` to render the signature circular arrow badge from the LearnGrid design system.
 */
export function Button({
  variant = 'primary',
  size = 'md',
  showArrow = false,
  to,
  href,
  external = false,
  icon: Icon,
  className = '',
  children,
  ...props
}) {
  const classes = [
    'group inline-flex items-center justify-center rounded-md font-medium whitespace-nowrap transition-all duration-200 cursor-pointer disabled:opacity-55 disabled:cursor-not-allowed',
    VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary,
    SIZE_CLASSES[size] || SIZE_CLASSES.md,
    className,
  ].join(' ');

  const inner = (
    <>
      {Icon && <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />}
      <span>{children}</span>
      {showArrow && (
        <span
          className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
            ARROW_CIRCLE_CLASSES[variant] || ARROW_CIRCLE_CLASSES.primary
          }`}
          aria-hidden="true"
        >
          <ArrowUpRight className="h-3 w-3 stroke-[2.5]" />
        </span>
      )}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {inner}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        className={classes}
        {...props}
      >
        {inner}
      </a>
    );
  }

  return (
    <button className={classes} {...props}>
      {inner}
    </button>
  );
}
