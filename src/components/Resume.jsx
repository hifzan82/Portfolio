import { Link } from 'react-router-dom';
import { Download, ExternalLink, FileText } from 'lucide-react';
import { profile } from '../data/profile';
import { useResumeStatus } from '../hooks/useResumeStatus';
import { useReveal } from '../hooks/useReveal';

export function Resume() {
  const [sectionRef, sectionVisible] = useReveal();
  const { isAvailable, resumePath, downloadFilename } = useResumeStatus();

  return (
    <section id="resume" className="border-b border-[#e4e8ef] bg-[#f4f6f9] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div
          ref={sectionRef}
          className={`reveal ${sectionVisible ? 'is-visible' : ''} flex flex-col justify-between gap-6 rounded-2xl border border-[#dce3ec] bg-white p-7 shadow-xs sm:p-10 md:flex-row md:items-center`}
        >
          <div className="max-w-xl">
            <h2 className="font-display text-2xl font-bold text-[#0f2544] sm:text-3xl">
              Want to Know More About My Experience?
            </h2>
            <p className="mt-2.5 text-[15.5px] leading-relaxed text-[#475569]">
              Explore my academic background, technical skills, projects, and achievements in my
              resume.
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-3">
            <Link
              to="/resume"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[#0f2544] px-5 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#17345e]"
            >
              <FileText className="h-4 w-4" />
              View Resume
              <ExternalLink className="h-3.5 w-3.5 opacity-80" />
            </Link>

            {isAvailable ? (
              <a
                href={resumePath}
                download={downloadFilename}
                className="inline-flex items-center gap-2 rounded-lg border border-[#cbd5e1] bg-white px-5 py-2.5 text-[14px] font-semibold text-[#0f2544] transition-colors hover:bg-[#f4f6f9]"
              >
                <Download className="h-4 w-4 text-[#1d4ed8]" />
                Download Resume
              </a>
            ) : (
              <a
                href={profile.resume.path}
                download={profile.resume.downloadFilename}
                className="inline-flex items-center gap-2 rounded-lg border border-[#cbd5e1] bg-white px-5 py-2.5 text-[14px] font-semibold text-[#0f2544] transition-colors hover:bg-[#f4f6f9]"
              >
                <Download className="h-4 w-4 text-[#1d4ed8]" />
                Download Resume
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
