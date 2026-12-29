import { profile } from '../data/profile';

export function Monogram({ size = 'md', className = '' }) {
  const sizes = {
    sm: 'h-8 w-8 text-xs rounded-lg',
    md: 'h-9 w-9 text-[13px] rounded-[10px]',
    lg: 'h-12 w-12 text-base rounded-xl',
    xl: 'h-16 w-16 text-xl rounded-2xl',
  };

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center bg-[#0f2544] font-display font-bold tracking-tight text-white shadow-sm ring-1 ring-[#1d4ed8]/25 ${sizes[size]} ${className}`}
      aria-hidden="true"
    >
      {profile.monogram}
    </span>
  );
}
