import { useCallback, useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import type { Lang } from '../data/menu';
import { ui } from '../i18n';
import { asset } from '../utils/asset';

const STORAGE_KEY = 'assyria-menu-music';
const VOLUME = 0.4;

/**
 * Background music toggle.
 * - Always starts stopped: nothing plays until the guest taps (and nothing downloads, preload="none").
 * - Loops at a low volume.
 * - Pauses when the tab is hidden, and resumes on return only if it was playing.
 * - Remembers the guest's last choice in localStorage, but never autoplays because of it.
 */
export function MusicToggle({ lang }: { lang: Lang }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const resumeOnReturn = useRef(false);

  const remember = (on: boolean) => {
    try {
      localStorage.setItem(STORAGE_KEY, on ? 'on' : 'off');
    } catch {
      /* storage unavailable */
    }
  };

  const toggle = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
      remember(false);
      return;
    }
    audio.volume = VOLUME;
    try {
      await audio.play(); // first play is what triggers the download
      setPlaying(true);
      remember(true);
    } catch {
      setPlaying(false); // blocked or failed to load: stay in the stopped state
    }
  }, [playing]);

  // Pause while the tab is hidden; resume on return only if it was playing
  useEffect(() => {
    const onVisibility = () => {
      const audio = audioRef.current;
      if (!audio) return;
      if (document.hidden) {
        resumeOnReturn.current = !audio.paused;
        if (!audio.paused) audio.pause();
      } else if (resumeOnReturn.current) {
        resumeOnReturn.current = false;
        audio.play().catch(() => setPlaying(false));
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  const label = playing ? ui.musicStop[lang] : ui.musicPlay[lang];

  return (
    <>
      <audio ref={audioRef} src={asset('/audio/bg-music.mp3')} preload="none" loop />
      <button
        type="button"
        onClick={toggle}
        aria-label={label}
        aria-pressed={playing}
        title={label}
        className={`relative shrink-0 grid size-11 place-items-center rounded-full border transition-colors active:scale-[0.97] ${
          playing
            ? 'border-brand bg-brand text-white hover:bg-brand-dark'
            : 'border-brand/30 bg-brand-50 text-brand hover:bg-brand-100'
        }`}
      >
        {playing ? (
          <span dir="ltr" className="flex items-center gap-[3px]" aria-hidden>
            <Volume2 className="size-4" />
            {/* small equalizer bars while playing */}
            <span className="music-bars flex h-3 items-end gap-[2px]">
              <span />
              <span />
              <span />
            </span>
          </span>
        ) : (
          <VolumeX className="size-[18px]" aria-hidden />
        )}
      </button>
    </>
  );
}
