import { useEffect, useState } from 'react';
import { HERO_IMAGE, WEDDING_TARGET_ISO } from '../data/weddingData';
import { SaveTheDateCardButton } from './SaveTheDateCardButton';

interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isComplete: boolean;
}

function calculateTimeLeft(): CountdownState {
  const targetMs = new Date(WEDDING_TARGET_ISO).getTime();
  const nowMs = Date.now();
  const diff = targetMs - nowMs;

  if (diff <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isComplete: true,
    };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, minutes, seconds, isComplete: false };
}

function padTwo(value: number): string {
  return String(value).padStart(2, '0');
}

export function HeroSection() {
  const [countdown, setCountdown] = useState<CountdownState>(() => calculateTimeLeft());
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCountdown(calculateTimeLeft());
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const countdownUnits = [
    { label: 'Days', value: String(countdown.days) },
    { label: 'Hours', value: padTwo(countdown.hours) },
    { label: 'Minutes', value: padTwo(countdown.minutes) },
    { label: 'Seconds', value: padTwo(countdown.seconds) },
  ];

  return (
    <section
      id="top"
      aria-label="The Wedding of Idowu and Simbiat"
      className="relative w-full min-h-[650px] h-[94svh] max-h-[820px] lg:h-[750px] lg:max-h-[750px] overflow-hidden bg-[#261F1A]"
    >
      {/* Background Hero Portrait with Cropping-Proof Focal Point */}
      {!imgError ? (
        <img
          src={HERO_IMAGE}
          alt="Idowu and Simbiat celebrating together in a sunlit stone courtyard with blush-peach roses"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="absolute inset-0 h-full w-full object-cover object-[center_15%]"
        />
      ) : (
        <div
          className="absolute inset-0 bg-gradient-to-br from-[#3A2E26] via-[#2B221D] to-[#4A3828]"
          aria-hidden="true"
        />
      )}

      {/* Clean Contrast Overlay: subtle bg-black/35 + bottom gradient scrim (no white haze) */}
      <div
        className="absolute inset-0 bg-black/35"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/25"
        aria-hidden="true"
      />

      {/* Hero Editorial Content */}
      <div className="relative z-10 h-full max-w-6xl mx-auto px-6 sm:px-10 pt-20 pb-10 sm:pb-12 flex flex-col justify-end items-center text-center">
        {/* Couple Names: 3 centered lines on mobile/tablet (<1024px), single horizontal line on desktop (>=1024px) */}
        <h1 className="font-editorial text-white font-normal tracking-wide leading-[1.02] drop-shadow-[0_2px_18px_rgba(0,0,0,0.4)]">
          {/* Mobile & Tablet (< 1024px): 3 stacked centered lines with px-6 protection */}
          <span className="flex flex-col items-center lg:hidden px-6">
            <span className="text-5xl sm:text-6xl tracking-[0.04em]">Idowu</span>
            <span className="text-3xl sm:text-4xl italic text-[#D4AF37] my-1 font-normal">
              &amp;
            </span>
            <span className="text-5xl sm:text-6xl tracking-[0.04em]">Simbiat</span>
          </span>

          {/* Desktop (>= 1024px): Single Horizontal Line */}
          <span className="hidden lg:inline-block text-7xl xl:text-[5.25rem] tracking-[0.03em] whitespace-nowrap">
            Idowu <span className="italic text-[#D4AF37] mx-2 font-normal">&amp;</span> Simbiat
          </span>
        </h1>

        {/* Hairline Peach & Gold Accent */}
        <div
          className="mt-5 mb-4 flex items-center justify-center gap-3"
          aria-hidden="true"
        >
          <span className="h-px w-10 sm:w-16 bg-gradient-to-r from-transparent to-[#D4AF37]" />
          <span className="h-1.5 w-1.5 rotate-45 bg-[#FADADD]" />
          <span className="h-px w-10 sm:w-16 bg-gradient-to-l from-transparent to-[#D4AF37]" />
        </div>

        {/* Exact Event Subtext */}
        <p className="max-w-2xl text-sm sm:text-base text-white/95 font-normal tracking-[0.03em] leading-relaxed">
          Together with their families{' '}
          <span className="text-[#D4AF37] mx-1" aria-hidden="true">
            •
          </span>{' '}
          Save The Date: December 19th, 2026{' '}
          <span className="text-[#D4AF37] mx-1" aria-hidden="true">
            •
          </span>{' '}
          Arigidi Akoko, Ondo State
        </p>

        {/* Live Countdown Timer to December 19, 2026 at 10:00 AM WAT */}
        <div
          className="mt-7 w-full max-w-lg border border-[#D4AF37]/45 bg-black/40 backdrop-blur-md px-4 py-4 sm:px-7 sm:py-5 rounded-3xl"
          aria-live="polite"
          aria-label="Countdown to the wedding ceremony"
        >
          {countdown.isComplete ? (
            <div className="py-1">
              <p className="font-editorial text-2xl sm:text-3xl text-[#FADADD] italic">
                Today We Celebrate Forever
              </p>
              <p className="mt-1 text-xs sm:text-sm text-white/85 tracking-wide">
                December 19th, 2026 · Arigidi Akoko, Ondo State
              </p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-4 divide-x divide-[#D4AF37]/30">
                {countdownUnits.map((unit) => (
                  <div key={unit.label} className="px-2 sm:px-3 flex flex-col items-center">
                    <span className="font-editorial text-3xl sm:text-4xl font-semibold text-white tabular-nums leading-none">
                      {unit.value}
                    </span>
                    <span className="mt-1.5 text-[11px] sm:text-xs font-medium tracking-[0.14em] text-[#FADADD]">
                      {unit.label}
                    </span>
                  </div>
                ))}
              </div>
              <p className="mt-3 pt-2.5 border-t border-white/10 text-[11px] sm:text-xs text-[#D4AF37] tracking-[0.12em]">
                Counting down to 10:00 AM WAT · December 19, 2026
              </p>
            </>
          )}
        </div>

        {/* 1-Tap Downloadable Save-The-Date Card Action */}
        <div className="mt-4 flex items-center justify-center">
          <SaveTheDateCardButton />
        </div>
      </div>
    </section>
  );
}
