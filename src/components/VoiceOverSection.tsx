import { useEffect, useRef, useState } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "motion/react";
import { Pause, Play } from "lucide-react";
import { UI_COPY, VOICE_SAMPLES, type Lang, type VoiceSample } from "../data/content";

interface VoiceOverSectionProps {
  lang: Lang;
}

const RADIAL_BARS = 56;
const RING_RADIUS = 77;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

interface VoiceOrbProps {
  sample: VoiceSample;
  lang: Lang;
  isActive: boolean;
  isPlaying: boolean;
  progress: number;
  currentTime: number;
  duration: number;
  analyserRef: React.MutableRefObject<AnalyserNode | null>;
  onSelect: () => void;
}

function VoiceOrb({
  sample,
  lang,
  isActive,
  isPlaying,
  progress,
  currentTime,
  duration,
  analyserRef,
  onSelect,
}: VoiceOrbProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const t = UI_COPY[lang].voiceover;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const size = 280;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const freqData = new Uint8Array(128);
    let phase = sample.id.length * 0.7;

    const draw = () => {
      phase += isPlaying ? 0.038 : 0.011;
      ctx.clearRect(0, 0, size, size);

      const cx = size / 2;
      const cy = size / 2;
      const innerR = 76;

      let avgEnergy = 0;
      if (isPlaying && analyserRef.current) {
        analyserRef.current.getByteFrequencyData(freqData);
        let sum = 0;
        for (let i = 2; i < 42; i++) sum += freqData[i];
        avgEnergy = sum / (40 * 255);
      }

      // Soft colored acoustic halo around the orb
      const haloR = innerR + 14 + avgEnergy * 30;
      const grad = ctx.createRadialGradient(cx, cy, innerR - 8, cx, cy, haloR + 28);
      grad.addColorStop(
        0,
        `rgba(${sample.glowRgb}, ${isPlaying ? 0.34 + avgEnergy * 0.32 : 0.09})`
      );
      grad.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, haloR + 28, 0, Math.PI * 2);
      ctx.fill();

      // 56 Real-Time Radial Frequency Rays
      for (let i = 0; i < RADIAL_BARS; i++) {
        const angle = (i / RADIAL_BARS) * Math.PI * 2 - Math.PI / 2;
        const binIdx = 2 + Math.floor((i % (RADIAL_BARS / 2)) * 1.6);
        const liveVal = isPlaying && analyserRef.current ? freqData[binIdx] / 255 : 0;
        const idleBreath = 0.07 + 0.05 * Math.sin(phase * 1.3 + i * 0.4);
        const magnitude = isPlaying ? Math.max(0.12, liveVal) : idleBreath;
        const barLen = 7 + magnitude * (isPlaying ? 50 : 14);

        const x1 = cx + Math.cos(angle) * (innerR + 7);
        const y1 = cy + Math.sin(angle) * (innerR + 7);
        const x2 = cx + Math.cos(angle) * (innerR + 7 + barLen);
        const y2 = cy + Math.sin(angle) * (innerR + 7 + barLen);

        ctx.strokeStyle = isPlaying
          ? `rgba(${sample.glowRgb}, ${0.45 + magnitude * 0.55})`
          : `rgba(${sample.glowRgb}, ${0.14 + magnitude * 0.25})`;
        ctx.lineWidth = isPlaying ? 2.8 : 1.8;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }

      rafRef.current = window.requestAnimationFrame(draw);
    };

    rafRef.current = window.requestAnimationFrame(draw);
    return () => {
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
    };
  }, [isPlaying, sample.glowRgb, sample.id, analyserRef]);

  const formatClock = (sec: number) => {
    const s = Math.max(0, Math.floor(sec));
    return `0:${String(s).padStart(2, "0")}`;
  };

  const dashOffset = RING_CIRCUMFERENCE * (1 - (isActive ? progress : 0));

  return (
    <div className="flex flex-col items-center text-center">
      {/* Sculptural Interactive Audio Orb */}
      <div className="relative flex h-[220px] w-[220px] items-center justify-center sm:h-[248px] sm:w-[248px] lg:h-[276px] lg:w-[276px]">
        {/* Real-Time Radial Frequency Canvas */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
        />

        {/* SVG Live Progress Ring Hugging the Orb Rim */}
        <svg
          viewBox="0 0 180 180"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 m-auto h-[146px] w-[146px] -rotate-90 sm:h-[164px] sm:w-[164px] lg:h-[180px] lg:w-[180px]"
        >
          <circle
            cx="90"
            cy="90"
            r={RING_RADIUS}
            fill="none"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth="2.5"
          />
          <circle
            cx="90"
            cy="90"
            r={RING_RADIUS}
            fill="none"
            stroke={sample.accent}
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeDasharray={RING_CIRCUMFERENCE}
            strokeDashoffset={dashOffset}
            style={{ transition: "stroke-dashoffset 150ms linear" }}
          />
        </svg>

        {/* Clickable Circular Logo Medallion */}
        <button
          type="button"
          onClick={onSelect}
          aria-label={`${lang === "ar" ? sample.channelAr : sample.channelEn} — ${isPlaying ? t.stop : t.play}`}
          style={{
            boxShadow: isPlaying
              ? `0 0 42px rgba(${sample.glowRgb}, 0.4), inset 0 0 24px rgba(${sample.glowRgb}, 0.16)`
              : "0 16px 38px rgba(0, 0, 0, 0.65)",
          }}
          className={`group relative z-10 flex h-[126px] w-[126px] items-center justify-center overflow-hidden rounded-full bg-[#10131F] transition-transform duration-300 ease-out hover:scale-[1.06] active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFB703] sm:h-[142px] sm:w-[142px] lg:h-[156px] lg:w-[156px] ${
            sample.fullBleed ? "p-0" : "p-4 sm:p-5"
          }`}
        >
          <img
            src={sample.logo}
            alt={lang === "ar" ? sample.channelAr : sample.channelEn}
            loading="lazy"
            className={
              sample.fullBleed
                ? "h-full w-full scale-[1.08] object-cover transition-transform duration-300 group-hover:scale-[1.15]"
                : "max-h-[76%] max-w-[88%] object-contain transition-transform duration-300 group-hover:scale-105"
            }
          />

          {/* Subtle dark vignette on full-bleed globe so play badge pops cleanly */}
          {sample.fullBleed && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent"
            />
          )}
        </button>

        {/* Floating Circular Play / Pause Badge on Bottom Edge of Orb */}
        <button
          type="button"
          onClick={onSelect}
          aria-label={isPlaying ? t.stop : t.play}
          style={{
            backgroundColor: isPlaying ? sample.accent : "#FFFFFF",
            color: isPlaying && sample.id === "mbc-masr-promo" ? "#FFFFFF" : "#090A0F",
            boxShadow: isPlaying
              ? `0 0 22px rgba(${sample.glowRgb}, 0.75)`
              : "0 8px 20px rgba(0,0,0,0.55)",
          }}
          className="absolute bottom-[34px] z-20 flex h-10 w-10 items-center justify-center rounded-full transition-transform duration-200 hover:scale-110 active:scale-95 sm:bottom-[38px] lg:bottom-[44px]"
        >
          {isPlaying ? (
            <Pause className="h-4 w-4 fill-current" />
          ) : (
            <Play className="h-4 w-4 translate-x-[1px] fill-current" />
          )}
        </button>
      </div>

      {/* Minimal Show Name, Timecode & Iconic Line Underneath */}
      <div className="-mt-2 max-w-[270px]">
        <div className="flex items-center justify-center gap-2">
          <h3 className="font-display text-lg font-black text-white sm:text-xl">
            {lang === "ar" ? sample.channelAr : sample.channelEn}
          </h3>
          <span
            style={{ color: isPlaying ? sample.accent : "rgba(255,255,255,0.42)" }}
            className="font-mono text-xs font-bold tabular-nums transition-colors"
          >
            {isActive && (isPlaying || currentTime > 0)
              ? `${formatClock(currentTime)} / ${formatClock(duration)}`
              : formatClock(sample.durationSec)}
          </span>
        </div>

        <p
          className={`mt-1.5 text-xs font-semibold leading-relaxed transition-colors duration-300 sm:text-sm ${
            isPlaying ? "text-white" : "text-[#9CA3BA]"
          }`}
        >
          {lang === "ar" ? sample.quoteAr : sample.quoteEn}
        </p>
      </div>
    </div>
  );
}

export function VoiceOverSection({ lang }: VoiceOverSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const sourceRef = useRef<MediaElementAudioSourceNode | null>(null);

  const [activeId, setActiveId] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const activeSample = VOICE_SAMPLES.find((s) => s.id === activeId) ?? null;
  const t = UI_COPY[lang].voiceover;

  // Ambient cursor wash matching currently active orb color
  const spotX = useMotionValue(50);
  const spotY = useMotionValue(45);
  const smoothX = useSpring(spotX, { stiffness: 130, damping: 24 });
  const smoothY = useSpring(spotY, { stiffness: 130, damping: 24 });
  const glowRgb = activeSample?.glowRgb ?? "255, 183, 3";
  const studioGlow = useMotionTemplate`radial-gradient(640px circle at ${smoothX}% ${smoothY}%, rgba(${glowRgb}, 0.16), transparent 68%)`;

  const ensureAudioGraph = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audioCtxRef.current) {
      const AudioContextCtor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioContextCtor) return;
      const ctx = new AudioContextCtor();
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      analyser.smoothingTimeConstant = 0.78;
      const source = ctx.createMediaElementSource(audio);
      source.connect(analyser);
      analyser.connect(ctx.destination);

      audioCtxRef.current = ctx;
      analyserRef.current = analyser;
      sourceRef.current = source;
    }

    if (audioCtxRef.current && audioCtxRef.current.state === "suspended") {
      void audioCtxRef.current.resume();
    }
  };

  useEffect(() => {
    return () => {
      if (audioCtxRef.current) {
        void audioCtxRef.current.close();
      }
    };
  }, []);

  const handleSelectSample = async (sample: VoiceSample) => {
    const audio = audioRef.current;
    if (!audio) return;

    ensureAudioGraph();

    if (sample.id === activeId) {
      if (isPlaying) {
        audio.pause();
        setIsPlaying(false);
      } else {
        try {
          await audio.play();
          setIsPlaying(true);
        } catch {
          setIsPlaying(false);
        }
      }
      return;
    }

    setActiveId(sample.id);
    setCurrentTime(0);
    setDuration(sample.durationSec);
    audio.src = sample.audioSrc;
    audio.currentTime = 0;
    try {
      await audio.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    spotX.set(((e.clientX - rect.left) / rect.width) * 100);
    spotY.set(((e.clientY - rect.top) / rect.height) * 100);
  };

  const progress = duration > 0 ? Math.min(1, currentTime / duration) : 0;

  return (
    <section
      id="voiceover"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative overflow-hidden border-t border-white/10 bg-[#090A0F] py-16 text-white md:py-28"
    >
      {/* Persistent Real HTML5 Audio Engine */}
      <audio
        ref={audioRef}
        preload="metadata"
        onLoadedMetadata={(e) => {
          const d = e.currentTarget.duration;
          if (Number.isFinite(d) && d > 0) setDuration(d);
        }}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onEnded={() => {
          setIsPlaying(false);
          setCurrentTime(0);
        }}
        onPause={() => setIsPlaying(false)}
        onPlay={() => setIsPlaying(true)}
      />

      {/* Ambient Color-Reactive Stage Wash */}
      <motion.div
        aria-hidden="true"
        style={{ background: studioGlow }}
        className="pointer-events-none absolute inset-0"
      />

      <div className="relative mx-auto max-w-[1200px] px-5 md:px-10">
        {/* Centered Editorial Heading + Versatility Slogan */}
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          {/* Glowing Minimal ON AIR Beacon */}
          <div
            className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 font-mono text-[11px] font-black tracking-[0.2em] transition-all duration-300 ${
              isPlaying
                ? "border-[#FF3B5C]/70 bg-[#2A0912] text-[#FF4D6D] shadow-[0_0_24px_rgba(225,29,72,0.5)]"
                : "border-white/12 bg-white/[0.03] text-white/40"
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full transition-all duration-300 ${
                isPlaying
                  ? "animate-pulse bg-[#FF3B5C] shadow-[0_0_10px_#FF3B5C]"
                  : "bg-white/25"
              }`}
            />
            <span>{t.onAir}</span>
          </div>

          <h2 className="font-display mt-4 text-3xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
            {t.title}
          </h2>

          {/* Signature Versatility Slogan */}
          <p className="font-display mt-3 bg-gradient-to-r from-[#FFF4D2] via-[#FFB703] to-[#FF6B35] bg-clip-text text-base font-extrabold leading-relaxed text-transparent sm:mt-4 sm:text-xl lg:text-2xl">
            {t.subtitle}
          </p>
        </div>

        {/* 3 Sculptural Audio-Reactive Circles Side by Side */}
        <div className="mt-10 grid grid-cols-1 items-start justify-items-center gap-8 sm:mt-14 sm:grid-cols-3 sm:gap-4 lg:gap-10">
          {VOICE_SAMPLES.map((sample) => (
            <VoiceOrb
              key={sample.id}
              sample={sample}
              lang={lang}
              isActive={activeId === sample.id}
              isPlaying={activeId === sample.id && isPlaying}
              progress={activeId === sample.id ? progress : 0}
              currentTime={activeId === sample.id ? currentTime : 0}
              duration={activeId === sample.id && duration > 0 ? duration : sample.durationSec}
              analyserRef={analyserRef}
              onSelect={() => void handleSelectSample(sample)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
