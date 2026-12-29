import { Award, Cloud, ExternalLink, Trophy, Users } from 'lucide-react';
import { achievements } from '../data/achievements';
import { useReveal } from '../hooks/useReveal';
import { SectionHeader } from './SectionHeader';

const ICON_MAP = {
  Hackathon: Trophy,
  Leadership: Users,
  Simulation: Award,
  Cloud: Cloud,
};

export function Achievements() {
  const [listRef, listVisible] = useReveal();

  return (
    <section id="achievements" className="border-b border-[#e4e8ef] bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          title="Achievements & Certifications"
          description="Hackathon recognition, leadership experience, and completed technical programs. Click any certificate card to view the PDF."
        />

        <div
          ref={listRef}
          className={`reveal ${listVisible ? 'is-visible' : ''} mt-8 grid grid-cols-1 gap-5 md:grid-cols-2`}
        >
          {achievements.map((item) => {
            const Icon = ICON_MAP[item.category] || Award;
            const content = (
              <div className="flex h-full flex-col">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#dbeafe] bg-[#eff4ff] text-[#1d4ed8]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="rounded-md bg-[#f1f5f9] px-2.5 py-1 text-[11.5px] font-semibold text-[#344054]">
                    {item.category}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-[18px] font-bold text-[#0f2544] group-hover:text-[#1d4ed8] transition-colors">
                  {item.title}
                </h3>

                <p className="mt-1 text-[13.5px] font-medium text-[#526075]">
                  {item.issuer}
                  {item.date ? ` · ${item.date}` : ''}
                </p>

                <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#475569]">
                  {item.description}
                </p>

                {item.certificateUrl && (
                  <div className="mt-auto pt-4 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#1d4ed8]">
                    View Certificate
                    <ExternalLink className="h-3.5 w-3.5" />
                  </div>
                )}
              </div>
            );

            if (item.certificateUrl) {
              return (
                <a
                  key={item.id}
                  href={item.certificateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card-elevated group block h-full rounded-2xl p-6 transition-colors hover:border-[#93c5fd]"
                  aria-label={`Open ${item.title} certificate PDF in a new tab`}
                >
                  {content}
                </a>
              );
            }

            return (
              <article key={item.id} className="card-elevated h-full rounded-2xl p-6">
                {content}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
