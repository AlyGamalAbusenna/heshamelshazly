import { ArrowLeft, ArrowRight } from "lucide-react";
import { ACTING_WORKS, type WorkItem } from "../data/filmography";
import { UI_COPY, type Lang } from "../data/content";
import { TiltPosterCard } from "./TiltPosterCard";

interface ActingBeltSectionProps {
  lang: Lang;
  onSelectWork: (work: WorkItem) => void;
  onOpenAllWorks: () => void;
}

export function ActingBeltSection({ lang, onSelectWork, onOpenAllWorks }: ActingBeltSectionProps) {
  const t = UI_COPY[lang].works;
  const beltItems = ACTING_WORKS.slice(0, 16);
  const DirArrow = lang === "ar" ? ArrowLeft : ArrowRight;

  return (
    <section
      id="works"
      className="relative overflow-hidden bg-[#FAF7F2] py-12 text-[#0E0E14] md:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-5 md:px-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-2xl font-black tracking-tight text-[#0E0E14] sm:text-4xl lg:text-5xl">
            {t.title}
          </h2>

          <button
            type="button"
            onClick={onOpenAllWorks}
            className="inline-flex items-center gap-2 rounded-xl bg-[#0E0E14] px-4 py-2.5 text-xs font-extrabold text-white transition-transform hover:scale-[1.03] hover:bg-[#FF2E5B] whitespace-nowrap shrink-0 sm:px-5 sm:py-3 sm:text-sm"
          >
            <span>{t.viewAllWorks}</span>
            <DirArrow className="h-4 w-4 text-[#FFB703]" />
          </button>
        </div>
      </div>

      {/* Continuous Moving Conveyor Belt — Compact Cards on Mobile */}
      <div dir="ltr" className="belt-pause-on-hover relative mt-6 overflow-hidden py-3 sm:mt-10 sm:py-4">
        <div className="belt-track belt-posters-slow-ltr">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0 gap-3 px-1.5 sm:gap-5 sm:px-2.5">
              {beltItems.map((work) => (
                <div key={`${dup}-${work.id}`} className="w-28 shrink-0 sm:w-44 md:w-52">
                  <TiltPosterCard
                    work={work}
                    lang={lang}
                    variant="light"
                    compact
                    onSelect={onSelectWork}
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
