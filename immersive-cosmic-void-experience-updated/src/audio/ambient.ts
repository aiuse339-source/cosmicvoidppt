/**
 * User-supplied ambient soundtrack.
 * Playback begins after the site's existing sound/enter interaction.
 */
let audio: HTMLAudioElement | null = null;
let fadeTimer: ReturnType<typeof setInterval> | null = null;
let playing = false;

function getAudio() {
  if (!audio) {
    audio = new Audio("/ambient.mpeg");
    audio.loop = true;
    audio.preload = "auto";
    audio.volume = 0;
  }
  return audio;
}

function fadeTo(target: number, duration: number) {
  const element = getAudio();
  if (fadeTimer) clearInterval(fadeTimer);
  const start = element.volume;
  const steps = Math.max(1, Math.round(duration / 40));
  let step = 0;
  fadeTimer = setInterval(() => {
    step++;
    element.volume = Math.max(0, Math.min(1, start + (target - start) * (step / steps)));
    if (step >= steps) {
      if (fadeTimer) clearInterval(fadeTimer);
      fadeTimer = null;
      if (target === 0 && !playing) element.pause();
    }
  }, 40);
}

export function startAudio() {
  try {
    const element = getAudio();
    playing = true;
    void element.play().then(() => fadeTo(0.62, 1200)).catch(() => {
      // Browser playback can be blocked until the next user interaction.
    });
  } catch {
    // Audio unavailable.
  }
}

export function stopAudio() {
  playing = false;
  if (!audio) return;
  fadeTo(0, 500);
}

export function setAudioSection(_i: number, _chapter: number) {
  // The supplied soundtrack plays continuously across all sections.
}

// The original generated UI sound effects are intentionally disabled so the
// uploaded soundtrack is the only audio source in the experience.
export function blip(_freq = 660) {}
export function whoosh() {}
