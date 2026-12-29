import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Download, Menu, X, FileText } from 'lucide-react';
import { profile } from '../data/profile';
import { Monogram } from './Monogram';
import { useResumeStatus } from '../hooks/useResumeStatus';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const isHomePage = location.pathname === '/';
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { isAvailable, resumePath, downloadFilename } = useResumeStatus();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isHomePage) {
      if (location.pathname === '/resume') {
        setActiveSection('resume');
      } else {
        setActiveSection('');
      }
      return;
    }

    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visibleEntries.length > 0) {
          setActiveSection(visibleEntries[0].target.id);
        }
      },
      {
        rootMargin: '-22% 0px -58% 0px',
        threshold: [0.05, 0.2, 0.45, 0.7],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHomePage, location.pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setMobileOpen(false);

    if (isHomePage) {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setActiveSection(id);
      }
    } else {
      navigate(`/#${id}`);
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-200 ${
        scrolled || mobileOpen
          ? 'border-b border-[#e4e8ef] bg-white/92 backdrop-blur-md shadow-[0_1px_3px_rgba(15,37,68,0.04)]'
          : 'border-b border-transparent bg-[#fafbfc]/85 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        {/* Left: Monogram + Name */}
        <Link
          to="/"
          onClick={(e) => {
            if (isHomePage) {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
              setActiveSection('home');
            }
            setMobileOpen(false);
          }}
          className="flex shrink-0 items-center gap-3 rounded-lg pr-2 transition-opacity hover:opacity-85"
          aria-label="Mohd Hifzan — Home"
        >
          <Monogram size="md" />
          <div className="flex flex-col leading-tight">
            <span className="font-display text-[15px] font-bold tracking-tight text-[#0f2544] whitespace-nowrap">
              {profile.name}
            </span>
          </div>
        </Link>

        {/* Right: Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-0.5">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`/#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative rounded-lg px-2.5 py-2 text-[13.5px] font-medium whitespace-nowrap transition-colors ${
                  isActive
                    ? 'text-[#0f2544]'
                    : 'text-[#526075] hover:bg-[#f1f4f9] hover:text-[#0f2544]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    className="absolute inset-x-2.5 -bottom-[1px] h-[2px] rounded-full bg-[#1d4ed8]"
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}

          <div className="ml-3 pl-3 border-l border-[#e4e8ef]">
            {isAvailable ? (
              <a
                href={resumePath}
                download={downloadFilename}
                className="inline-flex items-center gap-2 rounded-lg bg-[#0f2544] px-3.5 py-2 text-[13px] font-semibold text-white whitespace-nowrap shadow-xs transition-all hover:bg-[#17345e] active:translate-y-[1px]"
              >
                <Download className="h-3.5 w-3.5" />
                Download Resume
              </a>
            ) : (
              <Link
                to="/resume"
                className="inline-flex items-center gap-2 rounded-lg bg-[#0f2544] px-3.5 py-2 text-[13px] font-semibold text-white whitespace-nowrap shadow-xs transition-all hover:bg-[#17345e] active:translate-y-[1px]"
                title="View resume page and upload status"
              >
                <FileText className="h-3.5 w-3.5" />
                Download Resume
              </Link>
            )}
          </div>
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#e4e8ef] bg-white text-[#0f2544] transition-colors hover:bg-[#f4f6f9] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-[#e4e8ef] bg-white px-5 pb-6 pt-3 shadow-lg lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`/#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex items-center justify-between rounded-lg px-3.5 py-2.5 text-[14.5px] font-medium transition-colors ${
                    isActive
                      ? 'bg-[#eff4ff] text-[#1d4ed8]'
                      : 'text-[#344054] hover:bg-[#f4f6f9] hover:text-[#0f2544]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="h-1.5 w-1.5 rounded-full bg-[#1d4ed8]" aria-hidden="true" />
                  )}
                </a>
              );
            })}

            <div className="mt-3 pt-3 border-t border-[#e4e8ef]">
              {isAvailable ? (
                <a
                  href={resumePath}
                  download={downloadFilename}
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#0f2544] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#17345e]"
                >
                  <Download className="h-4 w-4" />
                  Download Resume
                </a>
              ) : (
                <Link
                  to="/resume"
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#0f2544] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#17345e]"
                >
                  <FileText className="h-4 w-4" />
                  Download Resume
                </Link>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
