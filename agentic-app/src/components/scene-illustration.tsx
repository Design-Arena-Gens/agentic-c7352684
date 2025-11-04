export function SceneIllustration() {
  return (
    <div className="relative w-full max-w-2xl overflow-hidden rounded-[48px] border border-white/60 bg-gradient-to-br from-rose-200 via-sky-100 to-emerald-100 p-10 shadow-[0_30px_70px_-40px_rgba(10,45,88,0.6)]">
      <div className="absolute inset-0 rounded-[42px] bg-white/40 backdrop-blur-sm" />

      <div className="relative grid aspect-[5/3] grid-cols-[1.2fr_0.8fr] items-end gap-6">
        <div className="relative h-full w-full">
          <div className="absolute bottom-0 left-0 right-0 h-24 rounded-full bg-emerald-200/60 blur-2xl" />

          <div className="absolute bottom-0 left-1/2 h-56 w-44 -translate-x-1/2 rounded-3xl bg-gradient-to-br from-rose-300 to-rose-400 shadow-lg">
            <div className="absolute left-1/2 top-[-48px] h-24 w-24 -translate-x-1/2 rounded-full bg-rose-200 shadow-md" />
            <div className="absolute inset-x-6 top-10 h-16 rounded-2xl bg-white/80 shadow-inner" />
            <div className="absolute inset-x-8 top-12 h-12 rounded-2xl border-2 border-white/60 bg-rose-50" />
            <div className="absolute inset-x-12 top-12 h-12 rounded-xl bg-gradient-to-br from-rose-200 to-amber-100" />
            <div className="absolute left-1/2 top-5 h-6 w-12 -translate-x-1/2 rounded-full bg-rose-500/70" />
          </div>

          <div className="absolute bottom-0 left-6 right-6 h-40 rounded-3xl border-4 border-white/70 bg-cyan-50/90 shadow-2xl">
            <div className="absolute inset-x-6 bottom-0 h-12 rounded-2xl bg-amber-300/80 shadow-inner" />
            <div className="absolute left-8 bottom-16 h-20 w-20 rounded-2xl border-2 border-white/70 bg-gradient-to-br from-sky-100 to-sky-200 shadow-inner">
              <div className="absolute inset-3 rounded-xl border border-white/60 bg-white/70" />
            </div>
            <div className="absolute bottom-16 right-12 h-24 w-16 rounded-b-full border-2 border-white/70 bg-emerald-200/90 shadow-md" />
            <div className="absolute bottom-16 left-1/2 h-16 w-24 -translate-x-1/2 rounded-lg border-2 border-white/70 bg-white/80 shadow-inner" />
            <div className="absolute inset-x-4 -top-3 h-6 rounded-full bg-rose-200/80 shadow-md" />
          </div>
        </div>

        <div className="relative flex h-full flex-col justify-end">
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-rose-200 via-transparent to-sky-200 opacity-80 blur-3xl" />

          <div className="relative mx-auto flex w-32 flex-col items-center gap-2">
            <div className="relative">
              <div className="h-28 w-24 rounded-[40px] bg-gradient-to-br from-slate-900 via-slate-800 to-slate-700 shadow-[0_18px_26px_-20px_rgba(15,23,42,1)]">
                <div className="absolute left-1/2 top-[-30px] h-16 w-16 -translate-x-1/2 rounded-full bg-gradient-to-br from-rose-200 to-rose-300 shadow-inner" />
                <div className="absolute inset-x-6 top-14 h-10 rounded-3xl bg-white/90 shadow-inner" />
                <div className="absolute inset-x-3 top-24 h-16 rounded-2xl bg-rose-400/80 shadow-inner" />
              </div>
              <div className="absolute -left-6 bottom-6 h-20 w-6 rotate-12 rounded-full bg-slate-600 shadow-inner" />
              <div className="absolute -right-6 bottom-6 h-20 w-6 -rotate-12 rounded-full bg-slate-600 shadow-inner" />
            </div>
            <div className="relative h-16 w-20 rounded-full bg-rose-300/70 shadow-inner">
              <div className="absolute inset-2 rounded-full border border-white/60" />
            </div>
            <div className="relative inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-1 text-xs font-semibold uppercase tracking-wide text-rose-500 shadow-md">
              hopeful
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-white/70 px-6 py-4 text-sm font-medium text-slate-600 shadow-inner">
        <span className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-rose-400" />
          Dreams smell like warm sugar tonight.
        </span>
        <span className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-amber-400" />
          Every light in the shop whispers &lsquo;maybe.&rsquo;
        </span>
      </div>
    </div>
  );
}
