import { useEffect, useRef, useState } from "react";
import { motion, useInView, useMotionValue, useSpring, useTransform } from "motion/react";
import { HESHAM_HERO_PHOTO, UI_COPY, type Lang } from "../data/content";
import { ACTING_WORKS, DUBBING_WORKS } from "../data/filmography";
import { StudiosBelt } from "./StudiosBelt";

interface HeroSectionProps {
  lang: Lang;
}

function AnimatedStat({
  target,
  suffix = "",
  label,
  accent,
}: {
  target: number;
  suffix?: string;
  label: string;
  accent: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-30px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1200;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, target]);

  return (
    <div ref={ref} className="flex flex-col">
      <span className={`font-mono text-2xl font-bold tabular-nums sm:text-4xl md:text-5xl ${accent}`}>
        {count}
        {suffix}
      </span>
      <span className="mt-1 text-[11px] font-medium text-[#B8BCCF] sm:text-sm">{label}</span>
    </div>
  );
}

export function HeroSection({ lang }: HeroSectionProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const smoothX = useSpring(mx, { stiffness: 130, damping: 20 });
  const smoothY = useSpring(my, { stiffness: 130, damping: 20 });
  const imgRotateY = useTransform(smoothX, [-1, 1], [-6, 6]);
  const imgRotateX = useTransform(smoothY, [-1, 1], [5, -5]);
  const frameOffsetX = useTransform(smoothX, [-1, 1], [-10, 10]);
  const frameOffsetY = useTransform(smoothY, [-1, 1], [-8, 8]);

  const t = UI_COPY[lang];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    mx.set(((e.clientX - rect.left) / rect.width - 0.5) * 2);
    my.set(((e.clientY - rect.top) / rect.height - 0.5) * 2);
  };

  const handleMouseLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <section
      id="top"
      ref={stageRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative overflow-hidden bg-[#090A10] pt-20 text-[#F8F6F0] md:pt-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 start-1/4 h-[380px] w-[380px] rounded-full bg-[#FF2E5B]/12 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-16 end-1/4 h-[360px] w-[360px] rounded-full bg-[#FFB703]/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-[1280px] px-5 pb-8 md:px-10 md:pb-16">
        {/* Compact on Mobile so full Hero fits cleanly in one frame; dramatic split on Desktop */}
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* Typographic Column */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="text-xs font-bold text-[#FFB703] sm:text-sm"
            >
              {t.hero.kicker}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="font-display mt-2.5 max-w-2xl text-balance text-3xl leading-[1.15] font-black tracking-tight text-white sm:mt-4 sm:text-5xl lg:text-[4rem]"
            >
              <span className="block">{t.hero.headlineLine1}</span>
              <span className="mt-1 block text-[#FFB703]">{t.hero.headlineLine2}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="mt-3 max-w-xl text-sm leading-relaxed text-[#C7CAD9] sm:mt-5 sm:text-lg"
            >
              {t.hero.lead}
            </motion.p>
          </div>

          {/* Single Clean Grayscale Portrait — Compact on Mobile, Full Height on Desktop */}
          <div className="flex justify-center lg:col-span-5 lg:flex-col">
            <div className="relative flex w-52 items-center justify-center sm:w-72 lg:w-full lg:flex-1">
              <motion.div
                aria-hidden="true"
                style={{ x: frameOffsetX, y: frameOffsetY }}
                className="pointer-events-none absolute -inset-1.5 rounded-[1.5rem] bg-gradient-to-tr from-[#FF2E5B]/45 via-transparent to-[#FFB703]/45 opacity-80 blur-[1px] lg:-inset-2 lg:rounded-[2rem]"
              />

              <motion.div
                style={{
                  rotateX: imgRotateX,
                  rotateY: imgRotateY,
                  transformPerspective: 1000,
                }}
                className="relative aspect-[4/4.3] w-full overflow-hidden rounded-[1.35rem] bg-[#131521] ring-1 ring-white/15 lg:aspect-auto lg:h-full lg:min-h-[430px] lg:rounded-[1.75rem]"
              >
                <img
                  src={HESHAM_HERO_PHOTO}
                  alt={t.brand}
                  className="h-full w-full object-cover object-top grayscale contrast-110"
                />
              </motion.div>
            </div>
          </div>
        </div>

        {/* Animated Scroll Counters */}
        <div className="mt-7 grid grid-cols-3 gap-4 border-t border-white/10 pt-5 sm:mt-14 sm:gap-8 sm:pt-9">
          <AnimatedStat
            target={ACTING_WORKS.length}
            label={t.stats.acting}
            accent="text-[#FF2E5B]"
          />
          <AnimatedStat
            target={DUBBING_WORKS.length}
            label={t.stats.dubbing}
            accent="text-[#06D6A0]"
          />
          <AnimatedStat
            target={30}
            suffix="+"
            label={t.stats.decades}
            accent="text-[#FFB703]"
          />
        </div>
      </div>

      {/* Real Official Studios Logo Belt */}
      <StudiosBelt lang={lang} />
    </section>
  );
}
