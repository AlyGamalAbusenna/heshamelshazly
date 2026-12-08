import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { CAREER_MILESTONES, HESHAM_STICKER_PHOTO, UI_COPY, type Lang } from "../data/content";

interface AboutTrackSectionProps {
  lang: Lang;
}

export function AboutTrackSection({ lang }: AboutTrackSectionProps) {
  const [openId, setOpenId] = useState<string | null>(CAREER_MILESTONES[0].id);
  const t = UI_COPY[lang].about;

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#10121D] py-14 text-[#F8F6F0] md:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-5 md:px-10">
        {/* Heading */}
        <div className="mb-8 md:mb-12">
          <h2 className="font-display text-2xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl">
            {t.title}
          </h2>
          <p className="mt-1.5 text-sm font-medium text-[#FFB703] sm:text-base">{t.subtitle}</p>
        </div>

        {/* Sticker Portrait + Sequential Expandable Career Track */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Die-Cut Vinyl Sticker Photo (No Background!) */}
          <div className="flex justify-center lg:col-span-4">
            <motion.div
              whileHover={{ rotate: 0, scale: 1.05 }}
              transition={{ type: "spring", stiffness: 280, damping: 18 }}
              className="relative w-36 -rotate-3 cursor-pointer sm:w-52 lg:w-72"
            >
              {/* Soft colored vinyl glow behind sticker */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-4 rounded-full bg-[#FFB703]/22 blur-2xl"
              />
              <img
                src={HESHAM_STICKER_PHOTO}
                alt={UI_COPY[lang].brand}
                className="relative z-10 h-auto w-full object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.6)]"
              />
            </motion.div>
          </div>

          {/* Sequential Connected Track Nodes — Minimal by default, Click to Extend */}
          <div className="relative lg:col-span-8">
            {/* Continuous Track Rail Line */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-4 bottom-4 start-[15px] w-0.5 bg-gradient-to-b from-[#FFB703] via-[#FF2E5B] to-[#06D6A0] sm:start-[19px]"
            />

            <div className="space-y-3">
              {CAREER_MILESTONES.map((milestone, idx) => {
                const isOpen = openId === milestone.id;
                const nodeColors = [
                  "bg-[#FFB703] text-[#090A10]",
                  "bg-[#FF6B35] text-white",
                  "bg-[#FF2E5B] text-white",
                  "bg-[#38BDF8] text-[#090A10]",
                  "bg-[#06D6A0] text-[#090A10]",
                ];
                const dotColor = nodeColors[idx % nodeColors.length];

                return (
                  <div key={milestone.id} className="relative ps-10 sm:ps-12">
                    {/* Track Station Node */}
                    <button
                      type="button"
                      onClick={() => setOpenId(isOpen ? null : milestone.id)}
                      aria-label={lang === "ar" ? milestone.titleAr : milestone.titleEn}
                      className={`absolute top-3.5 start-0 flex h-8 w-8 items-center justify-center rounded-full font-mono text-[11px] font-black shadow-lg ring-4 ring-[#10121D] transition-transform sm:h-10 sm:w-10 sm:text-xs ${dotColor} ${
                        isOpen ? "scale-110" : "hover:scale-105"
                      }`}
                    >
                      0{idx + 1}
                    </button>

                    {/* Expandable Station Card */}
                    <div
                      className={`overflow-hidden rounded-2xl transition-colors ${
                        isOpen
                          ? "bg-[#181C2E] ring-1 ring-[#FFB703]/45"
                          : "bg-white/[0.04] ring-1 ring-white/10 hover:bg-white/[0.07]"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenId(isOpen ? null : milestone.id)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-start sm:px-5 sm:py-4"
                      >
                        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                          <span className="font-mono text-sm font-bold tabular-nums text-[#FFB703] sm:text-base">
                            {milestone.year}
                          </span>
                          <h3 className="font-display text-sm font-extrabold text-white sm:text-lg">
                            {lang === "ar" ? milestone.titleAr : milestone.titleEn}
                          </h3>
                        </div>

                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-[#9FA5BD] transition-transform duration-200 ${
                            isOpen ? "rotate-180 text-[#FFB703]" : ""
                          }`}
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                            className="overflow-hidden"
                          >
                            <div className="border-t border-white/10 px-4 pt-3 pb-4 sm:px-5">
                              <p className="text-xs leading-6 text-[#D6D9E8] sm:text-sm sm:leading-7">
                                {lang === "ar" ? milestone.detailAr : milestone.detailEn}
                              </p>
                              <p className="mt-2.5 text-xs font-bold text-[#06D6A0]">
                                {lang === "ar" ? milestone.highlightsAr : milestone.highlightsEn}
                              </p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
