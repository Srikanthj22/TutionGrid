export function StatusBadge({ status = 'Active', size = 'sm' }) {
  const isActive = status === 'Active';
  const padding = size === 'md' ? 'px-3 py-1 text-xs' : 'px-2.5 py-0.5 text-[11px]';

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full font-medium tracking-wide ${padding} ${
        isActive
          ? 'bg-[#ECFBD4] text-[#254A05] border border-[#CBEB9B]'
          : 'bg-[#EEF0EC] text-[#5B6159] border border-[#D8DCD4]'
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          isActive ? 'bg-[#5BA809]' : 'bg-[#8A9087]'
        }`}
        aria-hidden="true"
      />
      {status}
    </span>
  );
}
