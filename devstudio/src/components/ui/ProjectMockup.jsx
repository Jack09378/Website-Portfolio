export default function ProjectMockup({ type }) {
  if (type === 'corporate') {
    return (
      <div className="relative w-full h-full bg-gradient-to-br from-[#0F172A] via-[#0B1120] to-[#05070B] p-4 flex flex-col justify-between overflow-hidden select-none">
        <div className="absolute -top-10 -right-10 w-36 h-36 rounded-full bg-indigo-500/20 blur-2xl" />
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-indigo-400" />
            <div className="h-2 w-16 rounded bg-white/30" />
          </div>
          <div className="flex gap-2">
            <div className="h-1.5 w-6 rounded bg-white/15" />
            <div className="h-1.5 w-6 rounded bg-white/15" />
            <div className="h-4 w-12 rounded-full bg-indigo-500/80" />
          </div>
        </div>
        <div className="grid grid-cols-5 gap-3 my-auto py-3">
          <div className="col-span-3 space-y-2">
            <div className="h-2 w-14 rounded-full bg-cyan-400/40" />
            <div className="h-3.5 w-full rounded bg-white/85" />
            <div className="h-3.5 w-4/5 rounded bg-white/70" />
            <div className="h-2 w-3/4 rounded bg-white/25 pt-1" />
            <div className="flex gap-2 pt-2">
              <div className="h-5 w-16 rounded-full bg-indigo-500" />
              <div className="h-5 w-14 rounded-full border border-white/20" />
            </div>
          </div>
          <div className="col-span-2 rounded-t-full bg-gradient-to-b from-indigo-500/30 to-cyan-500/10 border border-white/10 flex flex-col items-center justify-end p-2">
            <div className="w-full h-12 rounded-lg bg-white/10 border border-white/10 p-1.5 space-y-1">
              <div className="h-1.5 w-8 rounded bg-emerald-400/80" />
              <div className="h-2 w-12 rounded bg-white/60" />
            </div>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/10">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-6 rounded bg-white/[0.04] border border-white/5" />
          ))}
        </div>
      </div>
    );
  }

  if (type === 'ecommerce') {
    return (
      <div className="relative w-full h-full bg-gradient-to-br from-[#13111C] via-[#0D0F18] to-[#05070B] p-4 flex flex-col justify-between overflow-hidden select-none">
        <div className="absolute -bottom-8 -left-8 w-36 h-36 rounded-full bg-violet-500/20 blur-2xl" />
        <div className="flex items-center justify-between pb-2 border-b border-white/10">
          <div className="h-2 w-14 rounded bg-white/50" />
          <div className="flex items-center gap-2">
            <div className="h-4 w-16 rounded-full bg-white/5 border border-white/10" />
            <div className="w-5 h-5 rounded-full bg-violet-500/30 border border-violet-400/40 flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-violet-300" />
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 my-auto py-2">
          <div className="rounded-xl bg-white/[0.04] border border-white/10 p-2.5 flex flex-col justify-between">
            <div className="h-16 rounded-lg bg-gradient-to-tr from-violet-500/30 to-fuchsia-500/20 mb-2 flex items-center justify-center">
              <div className="w-8 h-8 rounded-full border-2 border-white/30" />
            </div>
            <div className="flex items-center justify-between">
              <div className="h-2 w-12 rounded bg-white/70" />
              <div className="h-2 w-6 rounded bg-violet-400" />
            </div>
          </div>
          <div className="rounded-xl bg-white/[0.04] border border-white/10 p-2.5 flex flex-col justify-between">
            <div className="h-16 rounded-lg bg-gradient-to-tr from-indigo-500/30 to-cyan-500/20 mb-2 flex items-center justify-center">
              <div className="w-7 h-7 rounded-md rotate-12 border-2 border-white/30" />
            </div>
            <div className="flex items-center justify-between">
              <div className="h-2 w-14 rounded bg-white/70" />
              <div className="h-2 w-6 rounded bg-cyan-400" />
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between rounded-lg bg-violet-500/15 border border-violet-400/25 px-3 py-1.5">
          <div className="h-2 w-20 rounded bg-white/70" />
          <div className="h-4 w-14 rounded-full bg-violet-500" />
        </div>
      </div>
    );
  }

  if (type === 'dashboard') {
    return (
      <div className="relative w-full h-full bg-gradient-to-br from-[#0B1324] via-[#0A0E17] to-[#05070B] p-4 flex gap-3 overflow-hidden select-none">
        <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-cyan-500/15 blur-2xl" />
        <div className="w-10 rounded-lg bg-white/[0.03] border border-white/10 p-1.5 flex flex-col items-center gap-2">
          <div className="w-5 h-5 rounded-md bg-cyan-500/30 border border-cyan-400/40" />
          <div className="w-4 h-1.5 rounded bg-white/20 mt-2" />
          <div className="w-4 h-1.5 rounded bg-white/40" />
          <div className="w-4 h-1.5 rounded bg-white/20" />
          <div className="w-4 h-1.5 rounded bg-white/20" />
        </div>
        <div className="flex-1 flex flex-col justify-between gap-2">
          <div className="grid grid-cols-3 gap-2">
            {[
              { c: 'bg-cyan-400/80', v: 'w-10' },
              { c: 'bg-indigo-400/80', v: 'w-8' },
              { c: 'bg-emerald-400/80', v: 'w-11' },
            ].map((stat, idx) => (
              <div
                key={idx}
                className="rounded-lg bg-white/[0.04] border border-white/10 p-2 space-y-1.5"
              >
                <div className="h-1.5 w-6 rounded bg-white/25" />
                <div className={`h-2.5 ${stat.v} rounded ${stat.c}`} />
              </div>
            ))}
          </div>
          <div className="flex-1 rounded-lg bg-white/[0.03] border border-white/10 p-2.5 flex items-end gap-1.5">
            {[38, 62, 48, 80, 68, 92, 74, 88].map((h, i) => (
              <div
                key={i}
                style={{ height: `${h}%` }}
                className="flex-1 rounded-t bg-gradient-to-t from-indigo-500/40 to-cyan-400/80"
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (type === 'landing') {
    return (
      <div className="relative w-full h-full bg-gradient-to-br from-[#120E24] via-[#0B0D18] to-[#05070B] p-4 flex flex-col items-center justify-center text-center overflow-hidden select-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(99,102,241,0.28),transparent_60%)]" />
        <div className="relative z-10 flex flex-col items-center space-y-2.5 w-full max-w-[200px]">
          <div className="px-2.5 py-0.5 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-[9px] text-indigo-300 font-medium">
            NEW RELEASE
          </div>
          <div className="h-3.5 w-40 rounded bg-white/90" />
          <div className="h-3 w-28 rounded bg-gradient-to-r from-indigo-400 to-cyan-400" />
          <div className="h-1.5 w-36 rounded bg-white/30" />
          <div className="flex gap-2 pt-2">
            <div className="h-6 w-20 rounded-full bg-white text-[9px] text-slate-950 font-semibold flex items-center justify-center">
              Get Started
            </div>
            <div className="h-6 w-16 rounded-full border border-white/20" />
          </div>
        </div>
      </div>
    );
  }

  if (type === 'portal') {
    return (
      <div className="relative w-full h-full bg-gradient-to-br from-[#0A191E] via-[#0A0F18] to-[#05070B] p-4 flex flex-col justify-between overflow-hidden select-none">
        <div className="absolute -top-8 -left-8 w-32 h-32 rounded-full bg-emerald-500/15 blur-2xl" />
        <div className="flex items-center justify-between">
          <div className="h-2.5 w-24 rounded bg-white/70" />
          <div className="px-2 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-[9px] text-emerald-300">
            Live Slots
          </div>
        </div>
        <div className="grid grid-cols-7 gap-1.5 my-2">
          {Array.from({ length: 14 }).map((_, i) => (
            <div
              key={i}
              className={`h-6 rounded-md border flex items-center justify-center text-[9px] ${
                i === 9
                  ? 'bg-emerald-500/30 border-emerald-400 text-emerald-200 font-semibold'
                  : 'bg-white/[0.03] border-white/10 text-white/40'
              }`}
            >
              {i + 10}
            </div>
          ))}
        </div>
        <div className="rounded-lg bg-white/[0.04] border border-white/10 p-2 flex items-center justify-between">
          <div className="space-y-1">
            <div className="h-2 w-20 rounded bg-white/70" />
            <div className="h-1.5 w-14 rounded bg-emerald-400/60" />
          </div>
          <div className="h-5 w-16 rounded-md bg-emerald-500/80" />
        </div>
      </div>
    );
  }

  // studio
  return (
    <div className="relative w-full h-full bg-gradient-to-br from-[#16161D] via-[#0D0E14] to-[#05070B] p-4 flex flex-col justify-between overflow-hidden select-none">
      <div className="flex items-center justify-between border-b border-white/10 pb-2">
        <div className="h-2 w-16 rounded bg-white/60" />
        <div className="h-1.5 w-10 rounded bg-white/25" />
      </div>
      <div className="grid grid-cols-3 gap-2 flex-1 py-2.5">
        <div className="col-span-2 rounded-lg bg-gradient-to-br from-slate-700/40 to-slate-900/80 border border-white/10 p-2 flex flex-col justify-end">
          <div className="h-2 w-20 rounded bg-white/75 mb-1" />
          <div className="h-1.5 w-12 rounded bg-white/35" />
        </div>
        <div className="flex flex-col gap-2">
          <div className="flex-1 rounded-lg bg-indigo-500/15 border border-white/10" />
          <div className="flex-1 rounded-lg bg-cyan-500/15 border border-white/10" />
        </div>
      </div>
    </div>
  );
}
