import { Database } from 'lucide-react';

export function EmptyState({
  icon: Icon = Database,
  title,
  description,
  action,
  dark = false,
  compact = false,
}) {
  return (
    <div
      className={`flex flex-col items-center justify-center rounded-2xl border border-dashed text-center ${
        compact ? 'px-5 py-8' : 'px-6 py-12'
      } ${
        dark
          ? 'border-white/14 bg-[#192030]/60 text-white'
          : 'border-[#D4DCEB] bg-[#F8FAFE] text-[#1E293B]'
      }`}
    >
      <span
        className={`inline-flex items-center justify-center rounded-xl ${
          compact ? 'h-9 w-9' : 'h-11 w-11'
        } ${
          dark ? 'bg-[#2C3A57] text-[#9EB4EC]' : 'bg-[#E1E8FA] text-[#4C649B]'
        }`}
      >
        <Icon className={compact ? 'h-4 w-4' : 'h-5 w-5'} aria-hidden="true" />
      </span>
      <h3 className={`mt-3 font-display font-semibold ${compact ? 'text-[14.5px]' : 'text-[16.5px]'}`}>
        {title}
      </h3>
      {description && (
        <p
          className={`mt-1 max-w-md leading-relaxed ${compact ? 'text-[12.5px]' : 'text-[13.5px]'} ${
            dark ? 'text-[#9FB0CB]' : 'text-[#64748B]'
          }`}
        >
          {description}
        </p>
      )}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
