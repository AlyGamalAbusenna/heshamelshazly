import { useRef, useState } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from "motion/react";
import { Film, Mic } from "lucide-react";
import type { WorkItem } from "../data/filmography";
import type { Lang } from "../data/content";

interface TiltPosterCardProps {
  work: WorkItem;
  lang: Lang;
  onSelect: (work: WorkItem) => void;
  variant?: "dark" | "light";
  compact?: boolean;
}

export function TiltPosterCard({
  work,
  lang,
  onSelect,
  variant = "light",
  compact = false,
}: TiltPosterCardProps) {
  const cardRef = useRef<HTMLButtonElement>(null);
  const [imgError, setImgError] = useState(false);

  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);

  const rotateX = useSpring(useTransform(py, [0, 1], [10, -10]), { stiffness: 280, damping: 22 });
  const rotateY = useSpring(useTransform(px, [0, 1], [-10, 10]), { stiffness: 280, damping: 22 });
  const glareOpacity = useSpring(0, { stiffness: 220, damping: 25 });
  const glareX = useTransform(px, [0, 1], [0, 100]);
  const glareY = useTransform(py, [0, 1], [0, 100]);
  const glareBg = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.65), transparent 60%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width);
    py.set((e.clientY - rect.top) / rect.height);
    glareOpacity.set(0.28);
  };

  const handleMouseLeave = () => {
    px.set(0.5);
    py.set(0.5);
    glareOpacity.set(0);
  };

  const title = lang === "ar" ? work.titleAr : work.titleEn;
  const role = lang === "ar" ? work.roleAr : work.roleEn;
  const categoryLabel =
    work.category === "dubbing"
      ? lang === "ar"
        ? "دوبلاج"
        : "Dubbing"
      : work.category === "voiceover"
        ? lang === "ar"
          ? "فويس أوفر"
          : "Voice Over"
        : work.category === "writer"
          ? lang === "ar"
            ? "تأليف"
            : "Writer"
          : work.mediaType === "movie"
            ? lang === "ar"
              ? "فيلم"
              : "Film"
            : work.mediaType === "program"
              ? lang === "ar"
                ? "برنامج"
                : "Program"
              : lang === "ar"
                ? "مسلسل"
                : "Series";

  const isSvgPoster = work.poster.endsWith(".svg");

  const isDark = variant === "dark";

  return (
    <motion.button
      ref={cardRef}
      type="button"
      data-cursor="poster"
      onClick={() => onSelect(work)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 900,
      }}
      whileHover={{ y: -6 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.18 }}
      className={`group relative flex w-full flex-col overflow-hidden rounded-2xl text-start focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFB703] ${
        isDark
          ? "bg-[#111E42] ring-1 ring-white/12 hover:ring-[#FFD166]/60"
          : "bg-white ring-1 ring-[#0E0E14]/10 hover:ring-[#FF2E5B]/50"
      }`}
    >
      {/* Poster Container */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#12131D]">
        {!imgError && work.poster ? (
          <img
            src={work.poster}
            alt={title}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className={`h-full w-full transition-transform duration-500 ease-out group-hover:scale-105 ${
              isSvgPoster ? "object-contain p-6" : "object-cover"
            }`}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#132B66] via-[#0B142C] to-[#1D1128] p-4 text-center">
            {work.category === "dubbing" ? (
              <Mic className="h-8 w-8 text-[#FFD166]" />
            ) : (
              <Film className="h-8 w-8 text-[#FF2E5B]" />
            )}
            <span className="font-display text-sm font-bold text-white/90">{title}</span>
          </div>
        )}

        {/* Cursor-tracked dynamic glare */}
        <motion.div
          aria-hidden="true"
          style={{
            opacity: glareOpacity,
            background: glareBg,
          }}
          className="pointer-events-none absolute inset-0 mix-blend-overlay"
        />

        {/* Measured bottom scrim for crisp year / studio text */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/85 via-black/35 to-transparent"
        />

        {/* Minimal unboxed metadata inside poster corner */}
        <div className="pointer-events-none absolute inset-x-3 bottom-2.5 flex items-center justify-between text-xs font-medium text-white/95">
          <span className="font-mono tabular-nums tracking-tight">{work.year}</span>
          {work.studio && (
            <span className="font-display text-[11px] font-bold tracking-wide text-[#FFD166]">
              {work.studio}
            </span>
          )}
        </div>
      </div>

      {/* Clean Minimal Caption — zero pill sandwiches */}
      <div className={`flex flex-1 flex-col justify-between ${compact ? "p-3" : "p-4"}`}>
        <h3
          className={`font-display line-clamp-1 font-bold tracking-tight ${
            compact ? "text-sm" : "text-[15px]"
          } ${isDark ? "text-white" : "text-[#0E0E14]"}`}
        >
          {title}
        </h3>

        <div
          className={`mt-1 flex items-center gap-1.5 text-xs ${
            isDark ? "text-[#CBD5F5]/80" : "text-[#4A4B58]"
          }`}
        >
          <span className="shrink-0 font-medium">{categoryLabel}</span>
          {role && (
            <>
              <span aria-hidden="true">·</span>
              <span className="truncate">{role}</span>
            </>
          )}
        </div>
      </div>
    </motion.button>
  );
}
