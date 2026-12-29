import { GraduationCap, Mail, MapPin } from 'lucide-react';
import { profile } from '../data/profile';
import { useReveal } from '../hooks/useReveal';
import { SectionHeader } from './SectionHeader';

const STRENGTHS = [
  'Problem-solving',
  'Continuous learning',
  'Team collaboration',
  'Software development',
  'Technical curiosity',
];

export function About() {
  const [contentRef, contentVisible] = useReveal();
  const [panelRef, panelVisible] = useReveal();

  return (
    <section id="about" className="border-b border-[#e4e8ef] bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader title="About Me" />

        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div
            ref={contentRef}
            className={`reveal ${contentVisible ? 'is-visible' : ''} lg:col-span-7`}
          >
            <div className="space-y-4 text-[16px] leading-[1.75] text-[#344054]">
              <p>
                I&apos;m Mohd Hifzan, a Computer Science Engineering student at Graphic Era Hill
                University, Bhimtal. I enjoy transforming ideas into functional web applications
                and exploring how software engineering can solve real-world problems.
              </p>
              <p>
                My technical interests include full-stack development, backend engineering, data
                structures and algorithms, and building interactive browser-based applications.
              </p>
              <p>
                I believe in learning by building. Through academic projects, independent
                development, and hackathons, I continuously work on improving my programming
                fundamentals and engineering practices.
              </p>
            </div>

            <div className="mt-7 flex flex-wrap gap-2">
              {STRENGTHS.map((label) => (
                <span
                  key={label}
                  className="rounded-lg border border-[#e4e8ef] bg-[#fafbfc] px-3 py-1.5 text-[13px] font-medium text-[#344054]"
                >
                  {label}
                </span>
              ))}
            </div>
          </div>

          <div
            ref={panelRef}
            className={`reveal ${panelVisible ? 'is-visible' : ''} lg:col-span-5`}
          >
            <div className="rounded-2xl border border-[#e4e8ef] bg-[#fafbfc] p-6">
              <h3 className="font-display text-sm font-bold text-[#0f2544]">
                Quick Details
              </h3>
              <dl className="mt-4 divide-y divide-[#e4e8ef] text-[14px]">
                <div className="flex items-start justify-between gap-4 py-3">
                  <dt className="text-[#6b7a90]">Name</dt>
                  <dd className="text-right font-semibold text-[#0f2544]">{profile.name}</dd>
                </div>
                <div className="flex items-start justify-between gap-4 py-3">
                  <dt className="flex items-center gap-1.5 text-[#6b7a90]">
                    <GraduationCap className="h-3.5 w-3.5" />
                    University
                  </dt>
                  <dd className="text-right font-medium text-[#182230]">{profile.university}</dd>
                </div>
                <div className="flex items-start justify-between gap-4 py-3">
                  <dt className="flex items-center gap-1.5 text-[#6b7a90]">
                    <MapPin className="h-3.5 w-3.5" />
                    Location
                  </dt>
                  <dd className="text-right font-medium text-[#182230]">Nainital, Uttarakhand</dd>
                </div>
                <div className="flex items-start justify-between gap-4 py-3">
                  <dt className="text-[#6b7a90]">CGPA</dt>
                  <dd className="text-right font-semibold text-[#1d4ed8]">{profile.cgpa}</dd>
                </div>
                <div className="flex items-start justify-between gap-4 py-3">
                  <dt className="flex items-center gap-1.5 text-[#6b7a90]">
                    <Mail className="h-3.5 w-3.5" />
                    Email
                  </dt>
                  <dd className="text-right min-w-0">
                    <a
                      href={`mailto:${profile.email}`}
                      className="break-all font-medium text-[#1d4ed8] hover:underline"
                    >
                      {profile.email}
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
