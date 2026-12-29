/** Discreet floating presentation controls. */
import { useCallback, useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CHAPTERS, SECTIONS } from "@/data/sections";
import { Icon, MagButton, Segmented, Toggle } from "@/components/ui";
import { cn } from "@/utils/cn";
import { nav, rt, setQuality, settings, type Quality } from "@/state/store";
import { useEscape, useRaf } from "@/lib/hooks";

function toggleFullscreen() {
  if (document.fullscreenElement) document.exitFullscreen?.();
  else document.documentElement.requestFullscreen?.().catch(() => {});
}

export default function HUD() {
  const index = nav.use((s) => s.index);
  const overlay = settings.use((s) => s.overlay);
  const sound = settings.use((s) => s.sound);
  const tier = settings.use((s) => s.tier);
  const quality = settings.use((s) => s.quality);
  const reduced = settings.use((s) => s.reducedMotion);
  const fs = settings.use((s) => s.fullscreen);
  const webgl = settings.use((s) => s.webgl);
  const bar = useRef<HTMLDivElement>(null);
  const meta = SECTIONS[index];

  useRaf(() => {
    if (bar.current) bar.current.style.transform = `scaleX(${rt.p / (SECTIONS.length - 1)})`;
  });
  useEffect(() => {
    const h = () => settings.set({ fullscreen: !!document.fullscreenElement });
    document.addEventListener("fullscreenchange", h);
    return () => document.removeEventListener("fullscreenchange", h);
  }, []);
  const close = useCallback(() => settings.set({ overlay: null }), []);
  useEscape(overlay !== null, close);

  return (
    <div className="pointer-events-none fixed inset-0 z-30 select-none">
      {/* top-left: brand + chapter */}
      <div className="absolute left-5 top-5 sm:left-8 sm:top-7">
        <button
          onClick={() => rt.goTo(0)}
          className="pointer-events-auto font-display text-[13px] font-medium uppercase tracking-[0.32em] text-ink/90 transition-colors hover:text-cyan"
        >
          Holes<span className="text-cyan"> in </span>Space
        </button>
        <AnimatePresence mode="wait">
          <motion.div
            key={meta.chapter}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.4 }}
            className="mono-label mt-2 !text-[9.5px] !text-ink/50"
          >
            Ch. {CHAPTERS[meta.chapter].no} — {CHAPTERS[meta.chapter].name}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* top-right: controls */}
      <div className="pointer-events-auto absolute right-4 top-4 flex items-center gap-2 sm:right-7 sm:top-6">
        <MagButton variant="icon" title={sound ? "Mute sound" : "Enable sound"} pressed={sound} onClick={() => settings.set({ sound: !sound })}>
          <Icon name={sound ? "sound" : "mute"} />
        </MagButton>
        <MagButton variant="icon" title="Settings: graphics & motion" pressed={overlay === "settings"} onClick={() => settings.set({ overlay: overlay === "settings" ? null : "settings" })}>
          <Icon name="gear" />
        </MagButton>
        <MagButton variant="icon" title={fs ? "Exit fullscreen (Esc)" : "Fullscreen"} pressed={fs} onClick={toggleFullscreen}>
          <Icon name={fs ? "exit" : "full"} />
        </MagButton>
        <MagButton variant="icon" title="Chapters" onClick={() => settings.set({ overlay: "chapters" })}>
          <Icon name="menu" />
        </MagButton>
      </div>

      {/* settings popover */}
      <AnimatePresence>
        {overlay === "settings" && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.25 }}
            data-scroll-lock
            data-keep-focus
            className="glass pointer-events-auto absolute right-4 top-[62px] w-[min(340px,calc(100vw-2rem))] p-5 sm:right-7 sm:top-[70px]"
          >
            <div className="mb-4 flex items-center justify-between">
              <span className="mono-label">Display &amp; motion</span>
              <button onClick={close} aria-label="Close settings" className="text-ink/50 hover:text-cyan">
                <Icon name="close" size={14} />
              </button>
            </div>
            <div className="mono-label mb-2 !text-ink/50">Graphics quality</div>
            <Segmented<Quality>
              value={quality}
              onChange={setQuality}
              options={[
                { value: "auto", label: "Auto" },
                { value: "high", label: "High" },
                { value: "medium", label: "Med" },
                { value: "low", label: "Low" },
                { value: "2d", label: "2D" },
              ]}
            />
            <p className="mt-2 text-[11px] leading-relaxed text-ink/45">
              Active tier: <span className="font-mono text-cyan">{tier.toUpperCase()}</span>
              {!webgl && " · WebGL unavailable, 2D fallback in use"}
              {quality === "auto" && " · adapts to your frame-rate (tuned for integrated GPUs)"}
            </p>
            <div className="my-4 h-px bg-white/10" />
            <Toggle on={reduced} onChange={(v) => settings.set({ reducedMotion: v })} label="Reduced motion" hint="Calmer transitions, no camera drift" />
            <div className="my-4 h-px bg-white/10" />
            <Toggle on={sound} onChange={(v) => settings.set({ sound: v })} label="Ambient sound" hint="Generative space drone" />
            <div className="my-4 h-px bg-white/10" />
            <div className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1.5 font-mono text-[10.5px] text-ink/55">
              <span className="text-cyan">↑ ↓</span>
              <span>previous / next section</span>
              <span className="text-cyan">Space</span>
              <span>next section (Shift = back)</span>
              <span className="text-cyan">Esc</span>
              <span>close overlays · exit fullscreen</span>
              <span className="text-cyan">Ctrl+scroll</span>
              <span>zoom inside 3D models</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* left rail */}
      <nav aria-label="Section navigation" className="pointer-events-auto absolute left-4 top-1/2 hidden -translate-y-1/2 flex-col gap-[5px] md:flex sm:left-7">
        {SECTIONS.map((s, i) => {
          const active = i === index;
          const chapterStart = i > 0 && SECTIONS[i - 1].chapter !== s.chapter;
          return (
            <div key={s.id} className={cn(chapterStart && "mt-3")}>
              <button
                onClick={() => rt.goTo(i)}
                aria-label={`Go to ${s.no} ${s.title}`}
                aria-current={active}
                className="group relative flex h-[10px] items-center"
              >
                <span
                  className={cn(
                    "block h-[2px] rounded-full transition-all duration-500",
                    active ? "w-8 bg-cyan shadow-[0_0_10px_#83e8ff]" : "w-3 bg-ink/25 group-hover:w-6 group-hover:bg-ink/70"
                  )}
                />
                <span className="pointer-events-none absolute left-10 whitespace-nowrap rounded-full border border-cyan/20 bg-void/80 px-3 py-1 font-mono text-[9.5px] uppercase tracking-[0.14em] text-ink/80 opacity-0 transition-opacity group-hover:opacity-100">
                  {s.no} · {s.short}
                </span>
              </button>
            </div>
          );
        })}
      </nav>

      {/* bottom: prev / progress / next */}
      <div className="pointer-events-auto absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-3 sm:bottom-6">
        <MagButton variant="icon" title="Previous section (↑)" disabled={index === 0} onClick={rt.prev}>
          <Icon name="up" />
        </MagButton>
        <div className="glass flex w-[min(52vw,290px)] flex-col gap-1.5 !rounded-full px-5 py-2">
          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em]">
            <span className="text-cyan">{meta.no}</span>
            <span className="truncate px-2 text-ink/70">{meta.short}</span>
            <span className="text-ink/40">{SECTIONS.length}</span>
          </div>
          <div className="relative h-[2px] overflow-hidden rounded-full bg-white/10">
            <div ref={bar} className="absolute inset-0 origin-left bg-gradient-to-r from-cosmic via-cyan to-nebula" style={{ transform: "scaleX(0)" }} />
          </div>
        </div>
        <MagButton variant="icon" title="Next section (↓ / Space)" disabled={index === SECTIONS.length - 1} onClick={rt.next}>
          <Icon name="down" />
        </MagButton>
      </div>

      {/* chapters overlay */}
      <AnimatePresence>
        {overlay === "chapters" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            data-scroll-lock
            className="pointer-events-auto absolute inset-0 overflow-y-auto bg-void/90 px-6 py-20 backdrop-blur-md sm:px-14"
          >
            <button onClick={close} aria-label="Close chapters" className="absolute right-6 top-6 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-ink/60 hover:text-cyan sm:right-10">
              Close <span className="text-ink/30">Esc</span> <Icon name="close" size={16} />
            </button>
            <div className="mono-label mb-8">Navigate the journey</div>
            <div className="grid gap-x-10 gap-y-10 md:grid-cols-2 xl:grid-cols-4">
              {CHAPTERS.map((c, ci) => (
                <motion.div key={c.no} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 * ci + 0.1, duration: 0.6 }}>
                  <div className="font-mono text-xs text-cyan">CHAPTER {c.no}</div>
                  <div className="display mt-2 text-[28px] text-ink">{c.name}</div>
                  <div className="mt-1 text-[13px] text-ink/45">{c.blurb}</div>
                  <ul className="mt-5 space-y-1 border-l hairline">
                    {SECTIONS.filter((s) => s.chapter === ci).map((s) => {
                      const i = SECTIONS.indexOf(s);
                      return (
                        <li key={s.id}>
                          <button
                            onClick={() => {
                              close();
                              setTimeout(() => rt.goTo(i), 120);
                            }}
                            className={cn(
                              "group -ml-px flex w-full items-baseline gap-3 border-l py-1.5 pl-4 text-left transition-colors",
                              i === index ? "border-cyan text-ink" : "border-transparent text-ink/60 hover:border-cyan/60 hover:text-ink"
                            )}
                          >
                            <span className="font-mono text-[10px] text-cyan/80">{s.no}</span>
                            <span className="text-[14px]">{s.title}</span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
