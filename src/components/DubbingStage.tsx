import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  DUBBING_CHARACTERS,
  HESHAM_CARTOON_IMAGE,
  UI_COPY,
  type DubbingCharacterItem,
  type Lang,
} from "../data/content";
import { DUBBING_WORKS, type WorkItem } from "../data/filmography";
import { TiltPosterCard } from "./TiltPosterCard";
import { CharacterDetailModal } from "./CharacterDetailModal";

interface DubbingStageProps {
  lang: Lang;
  onSelectWork: (work: WorkItem) => void;
  onOpenAllDubbing: () => void;
}

const WAVE_BAR_COUNT = 22;
const WAVE_INDICES = Array.from({ length: WAVE_BAR_COUNT }, (_, i) => i);

export function DubbingStage({ lang, onSelectWork, onOpenAllDubbing }: DubbingStageProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const lampRef = useRef<HTMLButtonElement>(null);
  const lastWaveUpdateRef = useRef(0);

  const [hopCount, setHopCount] = useState(0);
  const [lightOn, setLightOn] = useState(true);
  const [selectedChar, setSelectedChar] = useState<DubbingCharacterItem | null>(null);
  const [hoveredChar, setHoveredChar] = useState<DubbingCharacterItem | null>(null);
  const [cursorRatioX, setCursorRatioX] = useState(0.5);
  const [cursorEnergy, setCursorEnergy] = useState(0.25);

  const activeAccent = hoveredChar?.accent ?? "#FFD166";
  const activeGlowRgb = hoveredChar?.glowRgb ?? "255, 209, 102";

  // Live cursor spotlight inside the dubbing studio
  const spotX = useMotionValue(50);
  const spotY = useMotionValue(30);
  const smoothSpotX = useSpring(spotX, { stiffness: 160, damping: 24 });
  const smoothSpotY = useSpring(spotY, { stiffness: 160, damping: 24 });
  const spotlightGradient = useMotionTemplate`radial-gradient(540px circle at ${smoothSpotX}% ${smoothSpotY}%, rgba(${activeGlowRgb}, 0.28), rgba(6, 214, 160, 0.08) 46%, transparent 72%)`;

  // Lamp head angle & neck lean tracking the cursor
  const headAngleRaw = useMotionValue(12);
  const neckLeanRaw = useMotionValue(0);
  const headAngle = useSpring(headAngleRaw, { stiffness: 220, damping: 18 });
  const neckLean = useSpring(neckLeanRaw, { stiffness: 180, damping: 20 });

  // Cartoon character parallax tilt
  const charX = useMotionValue(0);
  const charY = useMotionValue(0);
  const smoothCharX = useSpring(charX, { stiffness: 140, damping: 18 });
  const smoothCharY = useSpring(charY, { stiffness: 140, damping: 18 });
  const charRotateY = useTransform(smoothCharX, [-1, 1], [-8, 8]);
  const charRotateX = useTransform(smoothCharY, [-1, 1], [6, -6]);

  const t = UI_COPY[lang].dubbing;
  const beltItems = DUBBING_WORKS.slice(0, 14);
  const DirArrow = lang === "ar" ? ArrowLeft : ArrowRight;

  const handleStageMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (selectedChar) return;
    const section = sectionRef.current;
    if (!section) return;
    const rect = section.getBoundingClientRect();
    const rx = (e.clientX - rect.left) / rect.width;
    const ry = (e.clientY - rect.top) / rect.height;

    spotX.set(rx * 100);
    spotY.set(ry * 100);
    charX.set((rx - 0.5) * 2);
    charY.set((ry - 0.5) * 2);

    const now = performance.now();
    if (now - lastWaveUpdateRef.current > 50) {
      lastWaveUpdateRef.current = now;
      setCursorRatioX(rx);
      setCursorEnergy(Math.min(1, 0.35 + Math.abs(e.movementX) * 0.035 + Math.abs(e.movementY) * 0.025));
    }

    const lampEl = lampRef.current;
    if (lampEl) {
      const lRect = lampEl.getBoundingClientRect();
      const lx = lRect.left + lRect.width / 2;
      const ly = lRect.top + lRect.height * 0.3;
      const dx = e.clientX - lx;
      const dy = e.clientY - ly;
      const deg = (Math.atan2(dy, dx) * 180) / Math.PI;
      headAngleRaw.set(Math.max(-38, Math.min(48, deg * 0.42)));
      neckLeanRaw.set(Math.max(-14, Math.min(14, (dx / rect.width) * 28)));
    }
  };

  const handleStageMouseLeave = () => {
    charX.set(0);
    charY.set(0);
    headAngleRaw.set(12);
    neckLeanRaw.set(0);
    setCursorEnergy(0.2);
  };

  const toggleLamp = () => {
    setHopCount((c) => c + 1);
    setLightOn((prev) => !prev);
  };

  return (
    <section
      id="dubbing"
      ref={sectionRef}
      onMouseMove={handleStageMouseMove}
      onMouseLeave={handleStageMouseLeave}
      className={`relative overflow-hidden py-12 text-white transition-colors duration-500 md:py-24 ${
        lightOn
          ? "bg-gradient-to-b from-[#0A1842] via-[#102863] to-[#08153A]"
          : "bg-[#03050C]"
      }`}
    >
      {/* Dynamic Cursor-Following Pixar Spotlight Wash */}
      <motion.div
        aria-hidden="true"
        style={{ background: spotlightGradient }}
        animate={{ opacity: lightOn ? 1 : 0 }}
        transition={{ duration: 0.4 }}
        className="pointer-events-none absolute inset-0"
      />

      {/* Darkout overlay when lamp light is off */}
      <motion.div
        aria-hidden="true"
        animate={{ opacity: lightOn ? 0 : 0.72 }}
        transition={{ duration: 0.45 }}
        className="pointer-events-none absolute inset-0 z-10 bg-[#020308]"
      />

      <div className="relative mx-auto max-w-[1280px] px-5 md:px-10">
        {/* Top Row: Pixar Lamp Wordmark + Compact Mini Character Mosaic + Cartoon Alter-Ego */}
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* Column 1: Pixar Lamp Wordmark + Compact 16-Character Grid + Soundwave */}
          <div className="flex flex-col justify-between gap-5 lg:col-span-7 sm:gap-6">
            {/* Heading + All Dubbing Button */}
            <div className="relative z-30 flex flex-wrap items-end justify-between gap-3">
              <h2
                dir={lang === "ar" ? "rtl" : "ltr"}
                className="font-display flex items-end text-4xl leading-none font-black tracking-tight text-white sm:text-7xl lg:text-[5.25rem]"
              >
                <span className={lightOn ? "opacity-100" : "opacity-30 transition-opacity duration-500"}>
                  {t.titleBefore}
                </span>

                {/* Interactive Pixar Lamp */}
                <button
                  ref={lampRef}
                  type="button"
                  data-cursor="lamp"
                  onClick={toggleLamp}
                  aria-label={lightOn ? "Turn off light" : "Turn on light"}
                  aria-pressed={lightOn}
                  className="group relative z-30 mx-0.5 inline-flex flex-col items-center justify-end focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFD166]"
                >
                  <AnimatePresence mode="popLayout">
                    {hopCount > 0 && lightOn && (
                      <motion.span
                        key={hopCount}
                        initial={{ scale: 0.4, opacity: 0.9 }}
                        animate={{ scale: 2.2, opacity: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                        aria-hidden="true"
                        style={{ borderColor: activeAccent }}
                        className="pointer-events-none absolute bottom-1 h-12 w-12 rounded-full border-2 sm:h-16 sm:w-16"
                      />
                    )}
                  </AnimatePresence>

                  <motion.div
                    key={`hop-${hopCount}`}
                    initial={hopCount === 0 ? false : { y: 0, scaleY: 1, scaleX: 1 }}
                    animate={
                      hopCount === 0
                        ? { y: [0, -4, 0] }
                        : {
                            y: [0, -32, 4, -20, 5, 0],
                            scaleY: [1, 1.14, 0.76, 1.1, 0.82, 1],
                            scaleX: [1, 0.9, 1.18, 0.92, 1.14, 1],
                          }
                    }
                    transition={
                      hopCount === 0
                        ? { duration: 2.8, repeat: Infinity, ease: "easeInOut" }
                        : { duration: 0.72, times: [0, 0.22, 0.42, 0.64, 0.82, 1] }
                    }
                    className="relative h-16 w-14 origin-bottom sm:h-28 sm:w-24"
                  >
                    <svg
                      viewBox="0 0 120 140"
                      className="h-full w-full overflow-visible drop-shadow-[0_10px_20px_rgba(0,0,0,0.5)]"
                      aria-hidden="true"
                    >
                      <defs>
                        <linearGradient id="lampMetal" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor={lightOn ? "#FFFFFF" : "#64748B"} />
                          <stop offset="55%" stopColor={lightOn ? "#DCE6FF" : "#475569"} />
                          <stop offset="100%" stopColor={lightOn ? "#8AA1D6" : "#1E293B"} />
                        </linearGradient>
                        <linearGradient id="lampBeam" x1="50%" y1="0%" x2="50%" y2="100%">
                          <stop offset="0%" stopColor={activeAccent} stopOpacity={lightOn ? "0.85" : "0"} />
                          <stop offset="65%" stopColor={activeAccent} stopOpacity={lightOn ? "0.26" : "0"} />
                          <stop offset="100%" stopColor={activeAccent} stopOpacity="0" />
                        </linearGradient>
                      </defs>

                      <ellipse cx="56" cy="130" rx="28" ry="7" fill="#060B1E" opacity="0.6" />
                      <path
                        d="M32 128 C34 118, 78 118, 80 128 Z"
                        fill="url(#lampMetal)"
                        stroke="#1D326B"
                        strokeWidth="2.5"
                      />
                      <rect
                        x="51"
                        y="114"
                        width="10"
                        height="8"
                        rx="3"
                        fill={lightOn ? activeAccent : "#475569"}
                      />

                      <motion.g
                        style={{
                          rotate: neckLean,
                          transformOrigin: "56px 118px",
                        }}
                      >
                        <line x1="54" y1="116" x2="36" y2="78" stroke="url(#lampMetal)" strokeWidth="5.5" strokeLinecap="round" />
                        <line x1="60" y1="114" x2="42" y2="76" stroke="#9BB2E8" strokeWidth="2.2" strokeLinecap="round" />
                        <circle cx="38" cy="77" r="5.5" fill={lightOn ? "#FF6B35" : "#475569"} stroke="#FFF9EB" strokeWidth="2" />
                        <line x1="39" y1="76" x2="64" y2="42" stroke="url(#lampMetal)" strokeWidth="5.5" strokeLinecap="round" />

                        <motion.g
                          style={{
                            rotate: headAngle,
                            transformOrigin: "64px 42px",
                          }}
                        >
                          {lightOn && (
                            <polygon points="74,46 138,154 24,154" fill="url(#lampBeam)" />
                          )}
                          <circle cx="64" cy="42" r="5" fill={lightOn ? "#06D6A0" : "#334155"} stroke="#FFF9EB" strokeWidth="2" />
                          <rect x="61" y="29" width="14" height="14" rx="4" transform="rotate(28 68 36)" fill="url(#lampMetal)" />
                          <path
                            d="M66 28 L96 48 L88 64 L54 44 Z"
                            fill="url(#lampMetal)"
                            stroke="#1D326B"
                            strokeWidth="2.5"
                            strokeLinejoin="round"
                          />
                          <circle cx="74" cy="55" r="7.5" fill={lightOn ? "#FFF3B0" : "#334155"} />
                          {lightOn && <circle cx="74" cy="55" r="13" fill={activeAccent} opacity="0.45" />}
                        </motion.g>
                      </motion.g>
                    </svg>
                  </motion.div>

                  <motion.span
                    key={`squash-${hopCount}`}
                    animate={
                      hopCount > 0
                        ? { scaleY: [1, 0.35, 0.85, 0.45, 1], scaleX: [1, 1.35, 1.05, 1.25, 1] }
                        : { scaleY: 1, scaleX: 1 }
                    }
                    transition={{ duration: 0.7 }}
                    style={{
                      backgroundColor: lightOn ? activeAccent : "#475569",
                      boxShadow: lightOn ? `0 0 24px rgba(${activeGlowRgb}, 0.85)` : "none",
                    }}
                    className="mt-[-7px] block h-2 w-8 rounded-full transition-colors duration-300 sm:mt-[-10px] sm:h-2.5 sm:w-11"
                  />
                </button>

                <span className={lightOn ? "opacity-100" : "opacity-30 transition-opacity duration-500"}>
                  {t.titleAfter}
                </span>
              </h2>

              <button
                type="button"
                onClick={onOpenAllDubbing}
                className="inline-flex items-center gap-2 rounded-xl bg-[#FFD166] px-4 py-2 text-xs font-black text-[#091538] shadow-[0_10px_28px_rgba(255,209,102,0.28)] transition-transform hover:scale-[1.03] whitespace-nowrap shrink-0 sm:px-5 sm:py-3 sm:text-sm"
              >
                <span>{t.viewAllDubbing}</span>
                <DirArrow className="h-4 w-4" />
              </button>
            </div>

            {/* Compact 24-Character Mosaic right under "دوبلاج" (Hover grows slightly, Click expands full details) */}
            <div className="relative z-20">
              <div className="grid grid-cols-6 gap-1.5 sm:grid-cols-8 sm:gap-1.5">
                {DUBBING_CHARACTERS.map((char) => {
                  const isHovered = hoveredChar?.id === char.id;
                  return (
                    <button
                      key={char.id}
                      type="button"
                      onMouseEnter={() => setHoveredChar(char)}
                      onMouseLeave={() => setHoveredChar(null)}
                      onClick={() => setSelectedChar(char)}
                      aria-label={`${lang === "ar" ? char.characterAr : char.characterEn} — ${lang === "ar" ? char.cartoonAr : char.cartoonEn}`}
                      style={{
                        borderColor: isHovered ? char.accent : "rgba(255,255,255,0.14)",
                        boxShadow: isHovered
                          ? `0 8px 20px rgba(0,0,0,0.55), 0 0 16px rgba(${char.glowRgb}, 0.65)`
                          : "none",
                      }}
                      className="group relative aspect-square w-full overflow-hidden rounded-lg border bg-[#07102B] transition-transform duration-200 ease-out hover:z-30 hover:scale-[1.22] focus-visible:outline-2 focus-visible:outline-[#FFD166] sm:rounded-xl"
                    >
                      <img
                        src={char.image}
                        alt={lang === "ar" ? char.characterAr : char.characterEn}
                        loading="lazy"
                        className="h-full w-full object-cover object-top grayscale brightness-90 contrast-110 transition-all duration-200 ease-out group-hover:grayscale-0 group-hover:brightness-100 group-hover:contrast-100"
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Reactive Colorful Studio Soundwave */}
            <div className="rounded-2xl bg-[#07102B]/75 p-3 ring-1 ring-white/10 sm:p-4">
              <div aria-hidden="true" className="flex h-9 items-end justify-between gap-1 sm:h-14 sm:gap-1.5">
                {WAVE_INDICES.map((idx) => {
                  const barPos = idx / (WAVE_BAR_COUNT - 1);
                  const dist = Math.abs(barPos - cursorRatioX);
                  const proximity = Math.max(0.14, 1 - dist * 2.4);
                  const harmonic = 0.65 + 0.35 * Math.sin(idx * 0.9 + hopCount * 2.1);
                  const scaleY = lightOn
                    ? Math.min(1, Math.max(0.16, proximity * harmonic * (0.45 + cursorEnergy * 0.85)))
                    : 0.14;

                  const barColor =
                    idx % 3 === 0
                      ? activeAccent
                      : idx % 3 === 1
                        ? "#FF6B35"
                        : "#06D6A0";

                  return (
                    <motion.div
                      key={idx}
                      animate={{ scaleY }}
                      transition={{ type: "spring", stiffness: 320, damping: 20 }}
                      style={{ backgroundColor: barColor }}
                      className="h-full w-full origin-bottom rounded-t-md transition-colors duration-300"
                    />
                  );
                })}
              </div>
            </div>
          </div>

          {/* Column 2: Clean Cartoon Alter-Ego Portrait */}
          <div className="flex justify-center lg:col-span-5 lg:flex-col">
            <motion.div
              style={{
                rotateX: charRotateX,
                rotateY: charRotateY,
                transformPerspective: 1000,
                boxShadow: lightOn
                  ? `0 24px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(${activeGlowRgb}, 0.45)`
                  : "0 24px 60px rgba(0,0,0,0.6)",
              }}
              className="relative aspect-[3/3.6] w-52 overflow-hidden rounded-3xl bg-[#0B173D] transition-shadow duration-300 sm:w-72 lg:aspect-auto lg:h-full lg:min-h-[380px] lg:w-full"
            >
              <img
                src={HESHAM_CARTOON_IMAGE}
                alt={UI_COPY[lang].brand}
                className="h-full w-full object-cover object-top"
              />
            </motion.div>
          </div>
        </div>
      </div>

      {/* Moving Conveyor Belt of Official Dubbing Movie Posters */}
      <div
        dir="ltr"
        className="belt-pause-on-hover relative z-20 mt-8 overflow-hidden py-3 sm:mt-14 sm:py-4"
      >
        <div className="belt-track belt-posters-med-ltr">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0 gap-3 px-1.5 sm:gap-5 sm:px-2.5">
              {beltItems.map((work) => (
                <div key={`${dup}-${work.id}`} className="w-28 shrink-0 sm:w-44 md:w-52">
                  <TiltPosterCard
                    work={work}
                    lang={lang}
                    variant="dark"
                    compact
                    onSelect={onSelectWork}
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Expanded Character Details Modal */}
      <CharacterDetailModal
        character={selectedChar}
        lang={lang}
        onClose={() => setSelectedChar(null)}
        onSelectCharacter={setSelectedChar}
      />
    </section>
  );
}
