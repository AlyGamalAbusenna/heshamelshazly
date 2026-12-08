import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Globe, Menu, X } from "lucide-react";
import { UI_COPY, type Lang } from "../data/content";

interface NavbarProps {
  lang: Lang;
  onToggleLang: () => void;
  onNavigateHome: (sectionId?: string) => void;
}

export function Navbar({ lang, onToggleLang, onNavigateHome }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = UI_COPY[lang];

  const handleLinkClick = (sectionId?: string) => {
    setMobileOpen(false);
    onNavigateHome(sectionId);
  };

  const sectionItems = [
    { id: "about", label: t.nav.about },
    { id: "works", label: t.nav.works },
    { id: "dubbing", label: t.nav.dubbing },
    { id: "voiceover", label: t.nav.voiceover },
    { id: "media", label: t.nav.media },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#090A10]/85 backdrop-blur-md">
      {/* Strict 3-Zone Top Bar Contract */}
      <div className="mx-auto flex h-14 max-w-[1280px] items-center justify-between gap-6 px-4 sm:h-16 md:gap-8 md:px-10">
        {/* Zone 1: Handwritten Signature Wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick("top")}
          className={`text-white transition-colors hover:text-[#FFB703] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFB703] ${
            lang === "ar"
              ? "font-signature-ar text-2xl sm:text-[1.75rem] leading-none"
              : "font-signature-en text-3xl sm:text-[2.1rem] leading-none tracking-wide"
          }`}
        >
          {t.brand}
        </button>

        {/* Zone 2: Ordered Single-Line Navigation Links */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-6 text-sm font-bold text-[#D6D9E8] md:flex lg:gap-8"
        >
          {sectionItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleLinkClick(item.id)}
              className="underline-offset-8 transition-colors hover:text-[#FFB703] hover:underline whitespace-nowrap shrink-0"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: Language Switch + Mobile Drawer */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleLang}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#FFB703] px-3.5 py-1.5 text-xs font-extrabold text-[#090A10] transition-transform hover:scale-[1.03] active:scale-[0.98] whitespace-nowrap shrink-0 sm:px-4 sm:py-2"
          >
            <Globe className="h-3.5 w-3.5" />
            <span>{t.langToggle}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/8 text-white md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-white/10 bg-[#090A10] md:hidden"
          >
            <div className="flex flex-col gap-1 px-5 py-3">
              {sectionItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLinkClick(item.id)}
                  className="rounded-xl px-3 py-2.5 text-start text-sm font-bold text-[#F8F6F0] hover:bg-white/8 hover:text-[#FFB703]"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
