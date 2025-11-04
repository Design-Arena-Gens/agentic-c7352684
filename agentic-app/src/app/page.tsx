import { SceneIllustration } from "@/components/scene-illustration";

const storyBeats = [
  {
    time: "Late afternoon",
    title: "The scent that stops her",
    description:
      "Warm sugar and vanilla escape the open door, wrapping her patched coat in a hug she has been saving for.",
    takeaway: "Hope can arrive disguised as frosting.",
  },
  {
    time: "Through the glass",
    title: "An entire galaxy of cakes",
    description:
      "Cotton candy skies on mille-feuille peaks, chocolate rivers, and strawberries polished like tiny moons glimmer behind the glass.",
    takeaway: "She imagines how one slice could rewrite today.",
  },
  {
    time: "A quiet promise",
    title: "Pocketful of copper wishes",
    description:
      "She counts her coins—three shy pennies, a bent button, and a note that reads 'for bright days.' Not enough yet.",
    takeaway: "Dreams grow while waiting patiently.",
  },
];

const kindnessIdeas = [
  {
    label: "Pay-it-forward board",
    blurb:
      "Add her name to a doodled star so the sweet staff knows a treat is already covered.",
  },
  {
    label: "Warm hands, warmer cocoa",
    blurb:
      "Drop off little mitten vouchers and a cocoa cup card for the next chilly evening.",
  },
  {
    label: "Story seed jar",
    blurb:
      "Leave encouragement notes in a jar; each whisper grows into courage when read aloud.",
  },
];

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-radial from-rose-50 via-sky-50 to-emerald-100 pb-24">
      <div className="pointer-events-none absolute inset-0">
        <div className="floating-blob top-24 left-1/4 h-64 w-64 bg-rose-200/40" />
        <div className="floating-blob top-[-80px] right-[-120px] h-96 w-96 bg-sky-200/40" />
        <div className="floating-blob bottom-[-120px] left-[-100px] h-96 w-96 bg-emerald-200/50" />
      </div>

      <main className="relative mx-auto flex w-full max-w-6xl flex-col gap-20 px-6 pt-20 sm:px-10 lg:px-14">
        <header className="flex flex-col gap-12 lg:flex-row lg:items-center">
          <div className="w-full space-y-8 lg:w-7/12">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-rose-500 shadow-soft">
              Soft Storytelling
            </span>
            <h1 className="text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
              A hopeful girl pauses at the cake shop window, dreaming in pastel
              frosting light.
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-slate-600">
              The city rushes on, yet she stands completely still, eyes wide,
              cheeks touched by the glow of sugar-dusted dreams. The cakes are
              galaxies, and for a breathless moment she imagines the taste of
              celebration melting on her tongue.
            </p>
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="story-chip text-rose-500">hand-me-down mittens</div>
              <div className="story-chip text-amber-500">
                caramel clouds at twilight
              </div>
              <div className="story-chip text-sky-500">windowpanes of wonder</div>
            </div>
          </div>
          <div className="w-full max-w-xl lg:w-5/12">
            <SceneIllustration />
          </div>
        </header>

        <section className="grid gap-10 rounded-[42px] border border-white/60 bg-white/80 p-10 shadow-soft backdrop-blur-md lg:grid-cols-[1fr_0.9fr]">
          <div className="space-y-6">
            <h2 className="text-3xl font-semibold text-slate-900">
              Every step is a beat in her sugar-song.
            </h2>
            <p className="text-base leading-relaxed text-slate-600">
              The cake shop becomes a stage where resilience performs in soft
              slippers. Her story is stitched with courage; each glance inside
              is a promise to her future self that delight is worth reaching
              for.
            </p>
            <div className="inline-flex items-center gap-3 rounded-2xl bg-emerald-100/80 px-5 py-3 text-sm font-medium text-emerald-700 shadow-soft">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
              Tonight&apos;s wish meter: <span className="font-bold">92%</span>{" "}
              ready to sparkle.
            </div>
          </div>
          <ul className="grid gap-6">
            {storyBeats.map((beat) => (
              <li
                key={beat.title}
                className="group relative overflow-hidden rounded-3xl border border-white/70 bg-white/90 p-6 shadow-soft transition-transform duration-300 hover:-translate-y-1 hover:shadow-lift"
              >
                <div className="pointer-events-none absolute -right-10 top-8 h-32 w-32 rounded-full bg-rose-100/60 blur-2xl transition group-hover:scale-125" />
                <p className="text-xs font-semibold uppercase tracking-widest text-rose-400">
                  {beat.time}
                </p>
                <h3 className="mt-3 text-xl font-semibold text-slate-900">
                  {beat.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {beat.description}
                </p>
                <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-rose-50 px-4 py-1 text-xs font-semibold text-rose-500 shadow-inner">
                  <span className="h-1.5 w-1.5 rounded-full bg-rose-400" />
                  {beat.takeaway}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section className="grid gap-12 lg:grid-cols-[0.75fr_1fr]">
          <div className="space-y-6 rounded-[36px] border border-white/60 bg-white/80 p-8 shadow-soft backdrop-blur">
            <h2 className="text-2xl font-semibold text-slate-900">
              If you were passing by…
            </h2>
            <p className="text-base leading-relaxed text-slate-600">
              Little gestures can bake sunshine right into the evening. Add one
              tiny kindness and watch her shoulders settle, her smile stretch,
              her eyes believe.
            </p>

            <div className="space-y-5">
              {kindnessIdeas.map((idea) => (
                <div
                  key={idea.label}
                  className="rounded-3xl border border-white/70 bg-gradient-to-br from-white to-rose-50/70 p-5 shadow-inner"
                >
                  <p className="text-sm font-semibold uppercase tracking-wide text-rose-400">
                    {idea.label}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {idea.blurb}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative flex flex-col gap-8 rounded-[36px] border border-white/50 bg-white/80 p-8 shadow-soft backdrop-blur">
            <div>
              <h2 className="text-2xl font-semibold text-slate-900">
                A wish penned on crinkled paper
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                <span className="font-semibold text-rose-500">
                  &ldquo;One day, I&apos;ll share cake with everyone who waits beside
                  windows.&rdquo;
                </span>{" "}
                She folds the note, tucks it next to her coins, and promises to
                keep believing.
              </p>
            </div>
            <div className="rounded-3xl bg-gradient-to-r from-rose-200/70 via-amber-200/70 to-sky-200/70 p-6 text-slate-700 shadow-inner">
              <p className="text-sm leading-relaxed">
                When you support a pay-it-forward treat, the bakery adds her
                name to a sparkling ledger. On cold nights, they brew cinnamon
                tea and whisper, &lsquo;Your slice is waiting.&rsquo;
              </p>
            </div>
            <button
              type="button"
              className="inline-flex items-center justify-center rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-[0_18px_35px_-20px_rgba(15,23,42,0.9)] transition hover:-translate-y-0.5 hover:bg-slate-800"
            >
              Sponsor a sweet moment
            </button>
            <div className="flex flex-wrap items-center gap-4 rounded-3xl border border-white/70 bg-white/80 p-4 text-xs font-medium uppercase tracking-widest text-slate-500 shadow-inner">
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-rose-400" />
                Frosting Forecast: streaks of strawberry sunrise
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-sky-400" />
                Lights-on time: 6:42 pm, perfect for dreaming
              </span>
            </div>
          </div>
        </section>

        <footer className="flex flex-col gap-4 rounded-3xl border border-white/70 bg-white/70 px-8 py-6 text-center text-sm text-slate-500 shadow-inner sm:flex-row sm:items-center sm:justify-between">
          <p className="font-medium text-slate-600">
            Her heart says tomorrow tastes like strawberry shortcake.
          </p>
          <p className="text-xs uppercase tracking-[0.3em] text-rose-400">
            Keep looking for the sweetness.
          </p>
        </footer>
      </main>
    </div>
  );
}
