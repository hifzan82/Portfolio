import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  FileText,
  GraduationCap,
  Mail,
  MapPin,
} from 'lucide-react';
import { profile } from '../data/profile';

export function Hero() {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="border-b border-[#e4e8ef] bg-[#fafbfc] pt-14 pb-20 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left column */}
          <div className="lg:col-span-7">
            <h1 className="font-display text-[2.4rem] font-bold leading-[1.1] tracking-[-0.03em] text-[#0f2544] sm:text-[3.1rem] lg:text-[3.5rem]">
              Hi, I&apos;m {profile.name}.
            </h1>

            <p className="mt-3.5 text-[17px] font-semibold text-[#1d4ed8] sm:text-[18.5px]">
              {profile.headline}
            </p>

            <p className="mt-5 max-w-[58ch] text-[16px] leading-[1.7] text-[#475569]">
              {profile.heroIntro}
            </p>

            <ul className="mt-7 flex flex-wrap gap-2.5" aria-label="Highlights">
              <li className="inline-flex items-center gap-2 rounded-lg border border-[#e4e8ef] bg-white px-3 py-1.5 text-[13px] font-medium text-[#182230]">
                <GraduationCap className="h-4 w-4 shrink-0 text-[#1d4ed8]" />
                {profile.degree}
              </li>
              <li className="inline-flex items-center gap-2 rounded-lg border border-[#e4e8ef] bg-white px-3 py-1.5 text-[13px] font-medium text-[#182230]">
                CGPA: {profile.cgpa}
              </li>
              <li className="inline-flex items-center gap-2 rounded-lg border border-[#bfdbfe] bg-[#eff4ff] px-3 py-1.5 text-[13px] font-semibold text-[#1e3a8a]">
                <Award className="h-4 w-4 shrink-0 text-[#1d4ed8]" />
                {profile.highlightAchievement}
              </li>
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="inline-flex items-center gap-2 rounded-lg bg-[#0f2544] px-5 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#17345e]"
              >
                Explore My Projects
                <ArrowRight className="h-4 w-4" />
              </button>

              <Link
                to="/resume"
                className="inline-flex items-center gap-2 rounded-lg border border-[#cbd5e1] bg-white px-5 py-2.5 text-[14px] font-semibold text-[#0f2544] transition-colors hover:bg-[#f4f6f9]"
              >
                <FileText className="h-4 w-4 text-[#1d4ed8]" />
                View Resume
              </Link>

              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-[14px] font-semibold text-[#344054] transition-colors hover:bg-[#eef2f7] hover:text-[#0f2544]"
              >
                <Mail className="h-4 w-4" />
                Contact Me
              </button>
            </div>
          </div>

          {/* Right column: Profile photo */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="w-full max-w-[360px] overflow-hidden rounded-2xl border border-[#dce3ec] bg-white shadow-[0_8px_28px_-16px_rgba(15,37,68,0.18)]">
              <div className="aspect-[575/542] w-full overflow-hidden bg-[#eef2f7]">
                <img
                  src={profile.photoUrl}
                  alt={profile.photoAlt}
                  loading="eager"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="flex items-center justify-between gap-3 border-t border-[#e4e8ef] px-4 py-3">
                <div className="min-w-0">
                  <p className="truncate text-[13.5px] font-semibold text-[#0f2544]">
                    {profile.university}
                  </p>
                  <p className="flex items-center gap-1 truncate text-[12px] text-[#6b7a90]">
                    <MapPin className="h-3 w-3 shrink-0" />
                    Bhimtal, Uttarakhand
                  </p>
                </div>
                <span className="shrink-0 rounded-md bg-[#eff4ff] px-2.5 py-1 text-[12px] font-semibold text-[#1d4ed8]">
                  {profile.cgpa}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
