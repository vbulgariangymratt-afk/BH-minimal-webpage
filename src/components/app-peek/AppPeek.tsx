import Image from 'next/image';
import { APP_PEEK } from '@/data/app';

/**
 * AppPeek
 *
 * The one real look at the app, framed like the david_derp.raw window in ImportantStuff.
 * The whole screenshot shrinks to fit any screen. It loads at full detail so pinch-zoom stays sharp.
 */
export function AppPeek() {
  return (
    <section
      id="app-peek"
      className="relative z-10 w-full bg-[#040406] px-6 sm:px-10 md:px-14 py-20 sm:py-28"
    >
      <div className="w-full max-w-6xl mx-auto flex flex-col gap-10 lg:pr-10">
        <div className="flex flex-col gap-5 max-w-2xl">
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight leading-[1.15]">
            {APP_PEEK.title}
          </h2>
          <p className="text-base sm:text-lg text-zinc-200 leading-relaxed">{APP_PEEK.quote}</p>
          <p className="font-mono text-xs sm:text-sm text-zinc-400 leading-relaxed">
            <span className="text-red-500 font-bold">&gt;</span> {APP_PEEK.note}
          </p>
        </div>

        <div className="-mx-4 sm:mx-0 rounded-xl sm:rounded-2xl bg-[#09090d] border border-white/[0.12] p-1.5 pt-3 sm:p-3 shadow-[0_25px_60px_rgba(0,0,0,0.9)]">
          <div className="flex items-center justify-between px-1 pb-2.5">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
            </div>
            <span className="font-mono text-[10px] text-zinc-400 tracking-wider">
              {APP_PEEK.windowLabel}
            </span>
          </div>
          <Image
            src={APP_PEEK.imageSrc}
            alt={APP_PEEK.imageAlt}
            width={2290}
            height={1118}
            className="block w-full h-auto rounded-md sm:rounded-xl border border-white/[0.08] bg-black"
            sizes="1100px"
          />
        </div>

        <p className="-mt-4 font-handwriting text-lg sm:text-xl text-zinc-200">{APP_PEEK.wallpaperNote}</p>
      </div>
    </section>
  );
}
