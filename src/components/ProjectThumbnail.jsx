/**
 * Clean UI preview thumbnails for the 3 featured projects.
 */
export function ProjectThumbnail({ type }) {
  switch (type) {
    case 'accesslens':
      return <AccessLensThumb />;
    case 'zonelock':
      return <ZoneLockThumb />;
    case 'musicmack':
      return <MusicMackThumb />;
    default:
      return <AccessLensThumb />;
  }
}

function Frame({ children, label }) {
  return (
    <div
      className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#f6f8fc] to-[#ebf0f8] px-4 pt-3.5 pb-3 select-none"
      aria-hidden="true"
    >
      <div className="dot-grid-bg pointer-events-none absolute inset-0 opacity-60" />
      <div className="relative z-10 flex min-h-0 flex-1 w-full flex-col justify-center">
        {children}
      </div>
      {label && (
        <span className="relative z-10 mt-2 shrink-0 self-end pr-0.5 font-mono text-[10px] font-medium leading-tight tracking-wide text-[#526075] whitespace-nowrap">
          {label}
        </span>
      )}
    </div>
  );
}

function AccessLensThumb() {
  return (
    <Frame label="DOM + axe-core · Rule-Based Audit">
      <div className="w-full rounded-xl border border-[#d6deea] bg-white shadow-[0_6px_18px_-10px_rgba(15,37,68,0.16)] overflow-hidden">
        <div className="flex items-center justify-between border-b border-[#e9edf4] bg-[#fafbfd] px-3 py-1.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#cbd5e1]" />
            <span className="h-2 w-2 rounded-full bg-[#cbd5e1]" />
            <span className="h-2 w-2 rounded-full bg-[#cbd5e1]" />
          </div>
          <span className="rounded bg-[#eff4ff] px-2 py-0.5 font-mono text-[9.5px] font-semibold text-[#1d4ed8]">
            AccessLens Scanner
          </span>
        </div>
        <div className="grid grid-cols-[1.2fr_1fr] gap-2 p-2.5">
          <div className="space-y-1.5 rounded-lg border border-dashed border-[#93c5fd] bg-[#f8fbff] p-2">
            <div className="h-2 w-16 rounded bg-[#0f2544]/80" />
            <div className="flex items-center gap-1.5 rounded border border-[#bfdbfe] bg-white px-2 py-1">
              <span className="h-3 w-3 rounded-sm bg-[#dbeafe]" />
              <span className="h-1.5 flex-1 rounded bg-[#cbd5e1]" />
            </div>
            <div className="rounded border border-[#fecaca] bg-[#fef2f2] px-2 py-0.5">
              <span className="font-mono text-[8.5px] font-semibold text-[#b91c1c]">
                missing alt=&quot;&quot;
              </span>
            </div>
            <div className="rounded border border-[#fde68a] bg-[#fffbeb] px-2 py-0.5">
              <span className="font-mono text-[8.5px] font-semibold text-[#b45309]">
                unlabeled &lt;input&gt;
              </span>
            </div>
          </div>
          <div className="flex flex-col justify-between space-y-1">
            {['Image alt text', 'Form labels', 'Heading order'].map((rule) => (
              <div
                key={rule}
                className="flex items-center justify-between rounded-md border border-[#e4e8ef] bg-[#fafbfc] px-2 py-1"
              >
                <span className="text-[9.5px] font-medium text-[#344054]">{rule}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#1d4ed8]" />
              </div>
            ))}
            <div className="rounded-md bg-[#0f2544] px-2 py-1 text-center font-mono text-[8.5px] font-medium text-[#dbeafe]">
              WCAG Checklist
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
}

function ZoneLockThumb() {
  return (
    <Frame label="Geolocation · Haversine · AES">
      <div className="relative h-[142px] w-full overflow-hidden rounded-xl border border-[#d6deea] bg-white shadow-[0_6px_18px_-10px_rgba(15,37,68,0.16)]">
        <svg className="h-full w-full" viewBox="0 0 320 142" fill="none">
          <rect width="320" height="142" fill="#f6f9fc" />
          <path d="M0 34H320M0 78H320M0 116H320M52 0V142M128 0V142M216 0V142M278 0V142" stroke="#e4ebf3" strokeWidth="1" />
          <path d="M-10 124C64 96 112 62 192 52C250 45 288 30 330 14" stroke="#cbd5e1" strokeWidth="3.5" />
          <path d="M24 -10C58 46 108 82 184 108C234 125 272 134 316 146" stroke="#dde5ef" strokeWidth="2.5" />
          <circle cx="164" cy="68" r="46" fill="#2563eb" fillOpacity="0.06" stroke="#2563eb" strokeOpacity="0.28" strokeDasharray="4 4" />
          <circle cx="164" cy="68" r="24" fill="#2563eb" fillOpacity="0.09" stroke="#1d4ed8" strokeOpacity="0.45" />
          <path d="M98 92 Q132 36 164 68" stroke="#0f2544" strokeWidth="1.75" strokeDasharray="3 3" />
          <circle cx="98" cy="92" r="5" fill="#0f2544" />
          <circle cx="98" cy="92" r="9" stroke="#0f2544" strokeOpacity="0.25" strokeWidth="1.5" />
          <circle cx="164" cy="68" r="6" fill="#1d4ed8" stroke="#ffffff" strokeWidth="2" />
        </svg>
        <div className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-md border border-[#d6deea] bg-white/95 px-2 py-1 shadow-xs">
          <span className="h-2 w-2 rounded-full bg-[#15803d]" />
          <span className="font-mono text-[9px] font-semibold text-[#0f2544]">Zone Verified</span>
        </div>
        <div className="absolute bottom-3 right-3 rounded-md bg-[#0f2544] px-2 py-1 font-mono text-[9px] font-medium text-[#dbeafe]">
          AES · d = haversine(φ, λ)
        </div>
      </div>
    </Frame>
  );
}

function MusicMackThumb() {
  const bars = [12, 21, 16, 28, 19, 32, 23, 14, 25, 18, 30, 21, 13, 26, 19, 29, 16];
  return (
    <Frame label="JavaScript · Apple Music API">
      <div className="w-full rounded-xl border border-[#d6deea] bg-white p-3 shadow-[0_6px_18px_-10px_rgba(15,37,68,0.16)]">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#0f2544] to-[#1d4ed8]">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 18V5l12-2v13" />
              <circle cx="6" cy="18" r="3" />
              <circle cx="18" cy="16" r="3" />
            </svg>
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <span className="truncate font-display text-[13px] font-bold text-[#0f2544]">
                Music Mack
              </span>
              <span className="rounded bg-[#eff4ff] px-1.5 py-0.5 font-mono text-[8.5px] font-semibold text-[#1d4ed8]">
                API
              </span>
            </div>
            <p className="truncate text-[10.5px] text-[#6b7a90]">
              Interactive Discovery &amp; Playback
            </p>
          </div>
        </div>

        <div className="mt-3 flex h-9 items-end justify-between gap-1 rounded-lg bg-[#f6f8fc] px-2.5 py-1">
          {bars.map((h, i) => (
            <span
              key={i}
              style={{ height: `${h}px` }}
              className={`w-full rounded-full ${i < 9 ? 'bg-[#1d4ed8]' : 'bg-[#cbd5e1]'}`}
            />
          ))}
        </div>

        <div className="mt-2.5 flex items-center justify-between text-[9.5px] font-mono text-[#6b7a90]">
          <span>GET /discover</span>
          <span className="text-[#0f2544] font-semibold">Full Stack</span>
        </div>
      </div>
    </Frame>
  );
}
