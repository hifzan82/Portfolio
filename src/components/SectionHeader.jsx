import { useReveal } from '../hooks/useReveal';

export function SectionHeader({ title, description, align = 'left', className = '' }) {
  const [ref, isVisible] = useReveal();
  const isCenter = align === 'center';

  return (
    <div
      ref={ref}
      className={`reveal ${isVisible ? 'is-visible' : ''} ${
        isCenter ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'
      } ${className}`}
    >
      <h2 className="font-display text-[1.9rem] font-bold tracking-tight text-[#0f2544] sm:text-[2.15rem] sm:leading-[1.2]">
        {title}
      </h2>
      {description && (
        <p className="mt-2.5 text-[15.5px] leading-relaxed text-[#526075]">
          {description}
        </p>
      )}
    </div>
  );
}
