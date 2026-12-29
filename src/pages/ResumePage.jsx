import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Download,
  ExternalLink,
  FileText,
  FolderOpen,
  GraduationCap,
  Trophy,
} from 'lucide-react';
import { profile } from '../data/profile';
import { educationList } from '../data/education';
import { achievements } from '../data/achievements';
import { projects } from '../data/projects';
import { useResumeStatus } from '../hooks/useResumeStatus';

export function ResumePage() {
  const { status, isAvailable, resumePath, downloadFilename } = useResumeStatus();

  useEffect(() => {
    document.title = `Resume — ${profile.name} | Software Engineer Portfolio`;
  }, []);

  return (
    <main id="main-content" className="min-h-[calc(100vh-72px)] bg-[#f4f6f9] py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        {/* Top bar */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#1d4ed8] transition-colors hover:text-[#0f2544]"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Portfolio
            </Link>
            <h1 className="mt-2 font-display text-3xl font-bold text-[#0f2544]">
              Resume — {profile.name}
            </h1>
            <p className="mt-1 text-[14.5px] text-[#526075]">
              {profile.degree} · {profile.university}, Bhimtal · CGPA {profile.cgpa}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {isAvailable && (
              <>
                <a
                  href={resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#cbd5e1] bg-white px-4 py-2.5 text-[13.5px] font-semibold text-[#0f2544] transition-colors hover:border-[#0f2544] hover:bg-[#f8fafc]"
                >
                  Open Raw PDF
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <a
                  href={resumePath}
                  download={downloadFilename}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0f2544] px-4 py-2.5 text-[13.5px] font-semibold text-white shadow-sm transition-colors hover:bg-[#17345e]"
                >
                  <Download className="h-4 w-4" />
                  Download Resume
                </a>
              </>
            )}
          </div>
        </div>

        {/* Viewer Area */}
        {status === 'checking' && (
          <div className="rounded-2xl border border-[#e4e8ef] bg-white p-12 text-center shadow-xs">
            <FileText className="mx-auto h-10 w-10 text-[#94a3b8]" />
            <p className="mt-3 text-[15px] font-medium text-[#344054]">
              Checking for <code className="font-mono text-[#0f2544]">{downloadFilename}</code>…
            </p>
          </div>
        )}

        {status === 'available' && (
          <div className="overflow-hidden rounded-2xl border border-[#d6deea] bg-white shadow-[0_10px_30px_-14px_rgba(15,37,68,0.16)]">
            <div className="flex items-center justify-between border-b border-[#e4e8ef] bg-[#fafbfc] px-5 py-3">
              <span className="inline-flex items-center gap-2 font-mono text-[12px] font-medium text-[#344054]">
                <FileText className="h-4 w-4 text-[#1d4ed8]" />
                {downloadFilename}
              </span>
              <span className="text-[12px] text-[#6b7a90]">Embedded PDF Viewer</span>
            </div>
            <iframe
              src={resumePath}
              title={`${profile.name} Resume PDF`}
              className="h-[78vh] min-h-[640px] w-full border-0 bg-[#eef2f7]"
            />
          </div>
        )}

        {status === 'missing' && (
          <div className="space-y-6">
            {/* Honest placeholder alert */}
            <div className="rounded-2xl border border-[#fde68a] bg-[#fffbeb] p-6 sm:p-8">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#b45309] ring-1 ring-[#fcd34d]">
                  <FolderOpen className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-display text-xl font-bold text-[#78350f]">
                    Resume PDF Not Uploaded Yet
                  </h2>
                  <p className="mt-2 max-w-[65ch] text-[14.5px] leading-relaxed text-[#92400e]">
                    The resume PDF could not be loaded right now. Please try again shortly or reach
                    out via email at{' '}
                    <a href={`mailto:${profile.email}`} className="font-semibold underline">
                      {profile.email}
                    </a>
                    .
                  </p>
                </div>
              </div>
            </div>

            {/* Verified quick profile overview while awaiting PDF */}
            <div className="rounded-2xl border border-[#e4e8ef] bg-white p-6 sm:p-8 shadow-xs">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#1d4ed8]">
                Verified Portfolio Summary
              </p>
              <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2">
                <div>
                  <h3 className="flex items-center gap-2 font-display text-base font-bold text-[#0f2544]">
                    <GraduationCap className="h-4 w-4 text-[#1d4ed8]" />
                    Education
                  </h3>
                  {educationList.map((edu) => (
                    <div key={edu.id} className="mt-2 text-[14px] text-[#475569]">
                      <p className="font-semibold text-[#182230]">{edu.institution}</p>
                      <p>
                        {edu.degree} — {edu.branch}
                      </p>
                      <p>{edu.location}</p>
                      <p className="mt-1 font-semibold text-[#1d4ed8]">
                        {edu.scoreLabel}: {edu.scoreValue}
                      </p>
                    </div>
                  ))}
                </div>

                <div>
                  <h3 className="flex items-center gap-2 font-display text-base font-bold text-[#0f2544]">
                    <Trophy className="h-4 w-4 text-[#1d4ed8]" />
                    Achievements
                  </h3>
                  {achievements.map((item) => (
                    <div key={item.id} className="mt-2 text-[14px] text-[#475569]">
                      <p className="font-semibold text-[#182230]">{item.title}</p>
                      <p className="mt-0.5">{item.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-[#e4e8ef]">
                <h3 className="font-display text-base font-bold text-[#0f2544]">
                  Featured Projects
                </h3>
                <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 text-[14px] text-[#344054]">
                  {projects.map((p) => (
                    <li key={p.id} className="rounded-lg border border-[#e4e8ef] bg-[#fafbfc] px-3.5 py-2.5">
                      <span className="font-semibold text-[#0f2544]">{p.title}</span>
                      <span className="block text-[12px] text-[#6b7a90]">{p.categoryLabel}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
