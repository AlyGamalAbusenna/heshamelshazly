import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import type { Lang } from "./data/content";
import type { WorkItem } from "./data/filmography";
import { InteractiveCursor } from "./components/InteractiveCursor";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { AboutTrackSection } from "./components/AboutTrackSection";
import { ActingBeltSection } from "./components/ActingBeltSection";
import { DubbingStage } from "./components/DubbingStage";
import { VoiceOverSection } from "./components/VoiceOverSection";
import { InterviewsSection } from "./components/InterviewsSection";
import { ExtendedWorksPage, type ArchiveFilterKey } from "./components/ExtendedWorksPage";
import { FloatingSocialSidebar } from "./components/FloatingSocialSidebar";
import { Footer } from "./components/Footer";
import { WorkModal } from "./components/WorkModal";

export default function App() {
  const [lang, setLang] = useState<Lang>("ar");
  const [view, setView] = useState<"home" | "archive">("home");
  const [archiveFilter, setArchiveFilter] = useState<ArchiveFilterKey>("all");
  const [selectedWork, setSelectedWork] = useState<WorkItem | null>(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const dir = lang === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    document.title =
      lang === "ar"
        ? "هشام الشاذلي | Hesham El-Shazly"
        : "Hesham El-Shazly | Actor & Voice Artist";
  }, [lang]);

  const toggleLang = () => setLang((prev) => (prev === "ar" ? "en" : "ar"));

  const handleOpenArchive = (initialFilter: ArchiveFilterKey = "all") => {
    setArchiveFilter(initialFilter);
    setView("archive");
  };

  const handleNavigateHome = (sectionId?: string) => {
    if (view !== "home") {
      setView("home");
      window.setTimeout(() => {
        if (!sectionId || sectionId === "top") {
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
        }
      }, 60);
    } else if (!sectionId || sectionId === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div dir={lang === "ar" ? "rtl" : "ltr"} className="min-h-screen bg-[#090A10]">
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="fixed top-0 inset-x-0 z-[70] h-[3px] origin-left bg-gradient-to-r from-[#FF2E5B] via-[#FFB703] to-[#06D6A0]"
      />

      {/* Custom Cursor strictly inside #dubbing */}
      <InteractiveCursor />

      {/* Top Bar */}
      <Navbar
        lang={lang}
        onToggleLang={toggleLang}
        onNavigateHome={handleNavigateHome}
      />

      {/* Collapsible Right-Side Colored Social Rail */}
      <FloatingSocialSidebar lang={lang} isArchivePage={view === "archive"} />

      <main>
        {view === "home" ? (
          <>
            {/* 1. Hero + Animated Counters + Official Studios Logo Belt */}
            <HeroSection lang={lang} />
            {/* 2. About Hesham El-Shazly (Die-Cut Sticker + Expandable Career Track) */}
            <AboutTrackSection lang={lang} />
            {/* 3. Cinema & Drama Moving Poster Belt */}
            <ActingBeltSection
              lang={lang}
              onSelectWork={setSelectedWork}
              onOpenAllWorks={() => handleOpenArchive("actor")}
            />
            {/* 4. Dubbing Stage (Pixar Lamp + Mini Characters Mosaic + Moving Dubbing Poster Belt) */}
            <DubbingStage
              lang={lang}
              onSelectWork={setSelectedWork}
              onOpenAllDubbing={() => handleOpenArchive("dubbing")}
            />
            {/* 5. Dedicated Voice Over Stage (Solo <=1m Audio + MBC Masr / Top 20 / Knock Out Logos) */}
            <VoiceOverSection lang={lang} />
            {/* 6. Side-by-Side Interviews Theater */}
            <InterviewsSection lang={lang} />
          </>
        ) : (
          <ExtendedWorksPage
            lang={lang}
            initialFilter={archiveFilter}
            onBack={() => handleNavigateHome("top")}
            onSelectWork={setSelectedWork}
          />
        )}
      </main>

      {/* Footer with Site Sections + Transparent Queneu Logo */}
      <Footer
        lang={lang}
        onNavigateHome={handleNavigateHome}
      />

      <WorkModal work={selectedWork} lang={lang} onClose={() => setSelectedWork(null)} />
    </div>
  );
}
