import { GraduationCap, MapPin } from 'lucide-react';
import { educationList } from '../data/education';
import { useReveal } from '../hooks/useReveal';
import { SectionHeader } from './SectionHeader';

export function Education() {
  const [listRef, listVisible] = useReveal();

  return (
    <section id="education" className="border-b border-[#e4e8ef] bg-[#f4f6f9] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader title="Education" />

        <div
          ref={listRef}
          className={`reveal ${listVisible ? 'is-visible' : ''} mt-8 space-y-5`}
        >
          {educationList.map((edu) => (
            <article key={edu.id} className="card-elevated rounded-2xl p-6 sm:p-7">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#dbeafe] bg-[#eff4ff] text-[#1d4ed8]">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#0f2544]">
                      {edu.institution}
                    </h3>
                    <p className="mt-0.5 text-[15px] font-medium text-[#344054]">
                      {edu.degree} — {edu.branch}
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 text-[13.5px] text-[#6b7a90]">
                      <MapPin className="h-3.5 w-3.5 shrink-0" />
                      {edu.location}
                    </p>
                  </div>
                </div>

                <div className="shrink-0 sm:text-right">
                  <p className="text-[13px] font-medium text-[#526075]">{edu.timelineLabel}</p>
                  {edu.scoreValue && (
                    <p className="mt-1 inline-block rounded-md bg-[#eff4ff] px-2.5 py-1 text-[13.5px] font-semibold text-[#1d4ed8]">
                      {edu.scoreLabel}: {edu.scoreValue}
                    </p>
                  )}
                </div>
              </div>

              {edu.description && (
                <p className="mt-4 max-w-[72ch] text-[14.5px] leading-relaxed text-[#475569]">
                  {edu.description}
                </p>
              )}

              {edu.focusAreas.length > 0 && (
                <ul className="mt-4 flex flex-wrap gap-2">
                  {edu.focusAreas.map((area) => (
                    <li
                      key={area}
                      className="rounded-md border border-[#e4e8ef] bg-[#fafbfc] px-2.5 py-1 text-[12.5px] font-medium text-[#344054]"
                    >
                      {area}
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
