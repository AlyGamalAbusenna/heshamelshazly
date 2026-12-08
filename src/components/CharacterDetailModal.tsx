import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { DUBBING_CHARACTERS, UI_COPY, type DubbingCharacterItem, type Lang } from "../data/content";

interface CharacterDetailModalProps {
  character: DubbingCharacterItem | null;
  lang: Lang;
  onClose: () => void;
  onSelectCharacter: (char: DubbingCharacterItem) => void;
}

export function CharacterDetailModal({
  character,
  lang,
  onClose,
  onSelectCharacter,
}: CharacterDetailModalProps) {
  const [posterError, setPosterError] = useState(false);
  const t = UI_COPY[lang].dubbing;
  const closeLabel = UI_COPY[lang].works.close;

  useEffect(() => {
    setPosterError(false);
  }, [character?.id]);

  useEffect(() => {
    if (!character) return;
    const idx = DUBBING_CHARACTERS.findIndex((c) => c.id === character.id);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") {
        const next = DUBBING_CHARACTERS[(idx + 1) % DUBBING_CHARACTERS.length];
        onSelectCharacter(next);
      }
      if (e.key === "ArrowLeft") {
        const prev =
          DUBBING_CHARACTERS[(idx - 1 + DUBBING_CHARACTERS.length) % DUBBING_CHARACTERS.length];
        onSelectCharacter(prev);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [character, onClose, onSelectCharacter]);

  const currentIdx = character
    ? DUBBING_CHARACTERS.findIndex((c) => c.id === character.id)
    : -1;

  const goPrev = () => {
    if (currentIdx < 0) return;
    onSelectCharacter(
      DUBBING_CHARACTERS[(currentIdx - 1 + DUBBING_CHARACTERS.length) % DUBBING_CHARACTERS.length]
    );
  };

  const goNext = () => {
    if (currentIdx < 0) return;
    onSelectCharacter(DUBBING_CHARACTERS[(currentIdx + 1) % DUBBING_CHARACTERS.length]);
  };

  return (
    <AnimatePresence>
      {character && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={lang === "ar" ? character.characterAr : character.characterEn}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[95] flex items-center justify-center bg-black/82 p-3 backdrop-blur-md sm:p-5"
        >
          <motion.div
            key={character.id}
            initial={{ opacity: 0, scale: 0.86, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.88, y: 20 }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            style={{
              boxShadow: `0 32px 95px rgba(0,0,0,0.8), 0 0 0 1px rgba(${character.glowRgb}, 0.5)`,
            }}
            className="relative w-full max-w-2xl overflow-hidden rounded-3xl bg-[#0A1536] text-white"
          >
            {/* Close & Prev/Next Controls */}
            <div className="absolute top-3 end-3 z-20 flex items-center gap-2 sm:top-4 sm:end-4">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous character"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-sm transition-colors hover:bg-white/25"
              >
                {lang === "ar" ? (
                  <ChevronRight className="h-5 w-5" />
                ) : (
                  <ChevronLeft className="h-5 w-5" />
                )}
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next character"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-sm transition-colors hover:bg-white/25"
              >
                {lang === "ar" ? (
                  <ChevronLeft className="h-5 w-5" />
                ) : (
                  <ChevronRight className="h-5 w-5" />
                )}
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label={closeLabel}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-sm transition-colors hover:bg-[#FF2E5B]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Large Expanded Character Hero Image */}
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#060E24] sm:aspect-[16/9]">
              <img
                src={character.image}
                alt={lang === "ar" ? character.characterAr : character.characterEn}
                className="h-full w-full object-cover object-top"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0A1536] via-[#0A1536]/60 to-transparent" />
            </div>

            {/* Character & Cartoon Details Block */}
            <div className="relative -mt-6 px-5 pb-6 sm:px-7 sm:pb-7">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-black">
                    <span
                      style={{ color: character.accent }}
                      className="font-mono uppercase tracking-wider"
                    >
                      {character.studio}
                    </span>
                    <span className="text-white/25">·</span>
                    <span className="font-mono text-[#A6B6DC] tabular-nums">
                      {character.year}
                    </span>
                  </div>

                  <h3 className="font-display mt-1 text-2xl font-black text-white sm:text-3xl">
                    {lang === "ar" ? character.characterAr : character.characterEn}
                  </h3>

                  <p
                    style={{ color: character.accent }}
                    className="mt-1 text-sm font-extrabold sm:text-base"
                  >
                    {t.cartoonLabel}: {lang === "ar" ? character.cartoonAr : character.cartoonEn}
                  </p>

                  <p className="mt-3 text-xs leading-relaxed text-[#D4DEF5] sm:text-sm">
                    {lang === "ar" ? character.summaryAr : character.summaryEn}
                  </p>
                </div>

                {/* Official Cartoon Poster Reference Thumbnail (with referrerPolicy="no-referrer" so ElCinema CDN loads cleanly) */}
                {!posterError && character.moviePoster && (
                  <div className="w-16 shrink-0 overflow-hidden rounded-xl bg-[#07102B] ring-1 ring-white/15 shadow-lg sm:w-20">
                    <img
                      src={character.moviePoster}
                      alt={lang === "ar" ? character.cartoonAr : character.cartoonEn}
                      referrerPolicy="no-referrer"
                      onError={() => setPosterError(true)}
                      className="aspect-[3/4] w-full object-cover"
                    />
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
