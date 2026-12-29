import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, FileText } from 'lucide-react';
import { profile } from '../data/profile';
import { Monogram } from '../components/Monogram';

export function NotFound() {
  useEffect(() => {
    document.title = `Page Not Found — ${profile.name}`;
  }, []);

  return (
    <main
      id="main-content"
      className="flex min-h-[calc(100vh-144px)] items-center justify-center bg-[#fafbfc] px-5 py-20"
    >
      <div className="max-w-md text-center">
        <Monogram size="xl" className="mx-auto" />
        <p className="mt-6 font-mono text-sm font-semibold uppercase tracking-[0.16em] text-[#1d4ed8]">
          Error 404
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-[#0f2544] sm:text-4xl">
          Page not found
        </h1>
        <p className="mt-3 text-[15.5px] leading-relaxed text-[#526075]">
          The page you&apos;re looking for doesn&apos;t exist or may have been moved. You can head
          back to the main portfolio or view the resume page.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-lg bg-[#0f2544] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#17345e]"
          >
            <ArrowLeft className="h-4 w-4" />
            Return Home
          </Link>
          <Link
            to="/resume"
            className="inline-flex items-center gap-2 rounded-lg border border-[#cbd5e1] bg-white px-5 py-2.5 text-sm font-semibold text-[#0f2544] transition-colors hover:bg-[#f4f6f9]"
          >
            <FileText className="h-4 w-4 text-[#1d4ed8]" />
            View Resume
          </Link>
        </div>
      </div>
    </main>
  );
}
