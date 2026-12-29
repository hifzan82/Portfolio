import { useEffect, useState } from 'react';
import { profile } from '../data/profile';

/**
 * Checks whether the actual resume PDF exists at /resume/Mohd_Hifzan_Resume.pdf.
 * Explicitly verifies the Content-Type header contains 'pdf' so that an SPA
 * fallback serving index.html (HTTP 200) is never mistaken for a real PDF.
 */
export function useResumeStatus() {
  const [status, setStatus] = useState('checking'); // 'checking' | 'available' | 'missing'

  useEffect(() => {
    let active = true;

    const controller = new AbortController();

    async function checkPdf() {
      try {
        const res = await fetch(profile.resume.path, {
          method: 'HEAD',
          cache: 'no-store',
          signal: controller.signal,
        });
        const contentType = (res.headers.get('content-type') || '').toLowerCase();
        if (!active) return;

        if (res.ok && contentType.includes('pdf')) {
          setStatus('available');
        } else {
          setStatus('missing');
        }
      } catch {
        if (active && !controller.signal.aborted) setStatus('missing');
      }
    }

    checkPdf();
    return () => {
      active = false;
      controller.abort();
    };
  }, []);

  return {
    status,
    isAvailable: status === 'available',
    resumePath: profile.resume.path,
    downloadFilename: profile.resume.downloadFilename,
  };
}
