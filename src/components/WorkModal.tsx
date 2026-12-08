import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import type { WorkItem } from "../data/filmography";
import { UI_COPY, type Lang } from "../data/content";

interface WorkModalProps {
  work: WorkItem | null;
  lang: Lang;
  onClose: () => void;
}

export function WorkModal({ work, lang, onClose }: WorkModalProps) {
  useEffect(() => {
    if (!work) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [work, onClose]);

  const t = UI_COPY[lang].works;

  return (
    <AnimatePresence>
      {work && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/82 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={lang === "ar" ? work.titleAr : work.titleEn}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="relative grid w-full max-w-2xl grid-cols-1 overflow-hidden rounded-3xl bg-[#0F1220] text-white ring-1 ring-white/15 shadow-2xl sm:grid-cols-12"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label={t.close}
              className="absolute top-4 end-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/65 text-white ring-1 ring-white/20 transition-colors hover:bg-[#FF2E5B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFB703]"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex items-center justify-center bg-[#080A14] sm:col-span-5">
              <img
                src={work.poster}
                alt={lang === "ar" ? work.titleAr : work.titleEn}
                referrerPolicy="no-referrer"
                className={`h-full max-h-[400px] w-full sm:max-h-none ${
                  work.poster.endsWith(".svg") ? "object-contain p-8" : "object-cover"
                }`}
              />
            </div>

            <div className="flex flex-col justify-center p-6 sm:col-span-7 sm:p-8">
              <p className="text-xs font-bold text-[#FFB703]">
                {work.studio
                  ? `${work.studio} · ${lang === "ar" ? "دوبلاج" : "Dubbing"}`
                  : lang === "ar"
                    ? work.metaAr
                    : work.metaEn}
              </p>

              <h3 className="font-display mt-2 text-2xl font-black text-white sm:text-3xl">
                {lang === "ar" ? work.titleAr : work.titleEn}
              </h3>

              {work.titleAr !== work.titleEn && (
                <p className="mt-1 text-sm text-[#9FA5BD]">
                  {lang === "ar" ? work.titleEn : work.titleAr}
                </p>
              )}

              <dl className="mt-6 space-y-3 border-t border-white/10 pt-5 text-sm">
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[#9FA5BD]">{t.yearLabel}</dt>
                  <dd className="font-mono font-bold tabular-nums text-white">{work.year}</dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <dt className="shrink-0 text-[#9FA5BD]">{t.typeLabel}</dt>
                  <dd className="text-end font-medium text-white">
                    {lang === "ar" ? work.genreAr || "-" : work.genreEn || "-"}
                  </dd>
                </div>
                {(work.roleAr || work.roleEn) && (
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-[#9FA5BD]">{t.roleLabel}</dt>
                    <dd className="font-bold text-[#06D6A0]">
                      {lang === "ar" ? work.roleAr : work.roleEn}
                    </dd>
                  </div>
                )}
              </dl>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
