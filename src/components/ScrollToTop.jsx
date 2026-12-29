import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 420);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Scroll back to top"
      className="fixed bottom-6 right-6 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#cbd5e1] bg-white/95 text-[#0f2544] shadow-md backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0f2544] hover:bg-[#0f2544] hover:text-white"
    >
      <ArrowUp className="h-4 w-4" />
    </button>
  );
}
