import { useEffect, useMemo, useState } from "react";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight, Search, X } from "lucide-react";
import { ALL_WORKS, type WorkItem } from "../data/filmography";
import { UI_COPY, type Lang } from "../data/content";
import { TiltPosterCard } from "./TiltPosterCard";

export type ArchiveFilterKey = "all" | "actor" | "dubbing" | "voiceover" | "movie" | "series" | "other";

interface ExtendedWorksPageProps {
  lang: Lang;
  initialFilter: ArchiveFilterKey;
  onBack: () => void;
  onSelectWork: (work: WorkItem) => void;
}

export function ExtendedWorksPage({
  lang,
  initialFilter,
  onBack,
  onSelectWork,
}: ExtendedWorksPageProps) {
  const [filter, setFilter] = useState<ArchiveFilterKey>(initialFilter);
  const [query, setQuery] = useState("");

  useEffect(() => {
    setFilter(initialFilter);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [initialFilter]);

  const t = UI_COPY[lang].works;
  const BackArrow = lang === "ar" ? ArrowRight : ArrowLeft;

  const isLiveActionActor = (w: WorkItem) => w.category === "actor" && !w.isAnimated;

  const filteredWorks = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_WORKS.filter((w) => {
      if (filter === "dubbing" && w.category !== "dubbing") return false;
      if (filter === "actor" && !isLiveActionActor(w)) return false;
      if (filter === "voiceover" && w.category !== "voiceover") return false;
      // Cinema & Series tabs strictly display live-action acting works (never dubbing/animated)
      if (filter === "movie" && (!isLiveActionActor(w) || w.mediaType !== "movie")) return false;
      if (filter === "series" && (!isLiveActionActor(w) || w.mediaType !== "series")) return false;
      if (filter === "other" && w.category !== "writer" && w.category !== "other") return false;

      if (!q) return true;
      return (
        w.titleAr.toLowerCase().includes(q) ||
        w.titleEn.toLowerCase().includes(q) ||
        w.roleAr.toLowerCase().includes(q) ||
        w.roleEn.toLowerCase().includes(q) ||
        String(w.year).includes(q)
      );
    }).sort((a, b) => b.year - a.year);
  }, [filter, query]);

  const tabs: { key: ArchiveFilterKey; label: string; count: number }[] = [
    { key: "all", label: t.tabs.all, count: ALL_WORKS.length },
    { key: "actor", label: t.tabs.actor, count: ALL_WORKS.filter((w) => isLiveActionActor(w)).length },
    { key: "movie", label: t.tabs.movie, count: ALL_WORKS.filter((w) => isLiveActionActor(w) && w.mediaType === "movie").length },
    { key: "series", label: t.tabs.series, count: ALL_WORKS.filter((w) => isLiveActionActor(w) && w.mediaType === "series").length },
    { key: "dubbing", label: t.tabs.dubbing, count: ALL_WORKS.filter((w) => w.category === "dubbing").length },
    { key: "voiceover", label: t.tabs.voiceover, count: ALL_WORKS.filter((w) => w.category === "voiceover").length },
    {
      key: "other",
      label: t.tabs.other,
      count: ALL_WORKS.filter((w) => w.category === "writer" || w.category === "other").length,
    },
  ];

  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="min-h-screen bg-[#FAF7F2] pt-24 pb-24 text-[#0E0E14] md:pt-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 md:px-10">
        {/* Back Button + Title + Search */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-2 rounded-xl bg-[#0E0E14] px-4 py-2 text-xs font-bold text-[#FFB703] transition-transform hover:scale-[1.03] whitespace-nowrap"
            >
              <BackArrow className="h-4 w-4" />
              <span>{t.backHome}</span>
            </button>

            <h1 className="font-display mt-4 text-3xl font-black tracking-tight text-[#0E0E14] sm:text-5xl">
              {t.archiveTitle}
            </h1>
          </div>

          <div className="relative w-full md:w-80">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 start-3.5 h-4 w-4 -translate-y-1/2 text-[#5B5D6B]"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              aria-label={t.searchPlaceholder}
              className="w-full rounded-xl bg-white py-3 ps-10 pe-10 text-sm text-[#0E0E14] ring-1 ring-[#0E0E14]/14 placeholder:text-[#787A88] focus:ring-2 focus:ring-[#FF2E5B] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label={t.close}
                className="absolute top-1/2 end-3 -translate-y-1/2 rounded-md p-1 text-[#5B5D6B] hover:text-[#0E0E14]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label={t.archiveTitle}
          className="mt-8 flex flex-wrap items-center gap-2 border-b border-[#0E0E14]/10 pb-5"
        >
          {tabs.map((tab) => {
            const active = filter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(tab.key)}
                className={`relative inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF2E5B] ${
                  active
                    ? "text-white"
                    : "bg-[#EFEAE0] text-[#2C2D38] hover:bg-[#E4DDD0] hover:text-[#0E0E14]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="extendedArchiveTab"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-[#0E0E14]"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
                <span
                  className={`relative z-10 font-mono text-xs tabular-nums ${
                    active ? "text-[#FFB703]" : "text-[#636574]"
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Full Grid of All Matching Works */}
        {filteredWorks.length > 0 ? (
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 lg:gap-5">
            {filteredWorks.map((work) => (
              <TiltPosterCard
                key={`${work.category}-${work.id}`}
                work={work}
                lang={lang}
                variant="light"
                compact
                onSelect={onSelectWork}
              />
            ))}
          </div>
        ) : (
          <div className="mt-12 rounded-2xl bg-white py-14 text-center ring-1 ring-[#0E0E14]/10">
            <p className="text-base font-medium text-[#5B5D6B]">{t.empty}</p>
          </div>
        )}
      </div>
    </motion.section>
  );
}
