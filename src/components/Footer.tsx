import { ArrowLeft, ArrowRight, ArrowUp } from "lucide-react";
import { HESHAM_HERO_PHOTO, QUENEU_LOGO, UI_COPY, type Lang } from "../data/content";

interface FooterProps {
  lang: Lang;
  onNavigateHome: (sectionId?: string) => void;
}

export function Footer({ lang, onNavigateHome }: FooterProps) {
  const t = UI_COPY[lang];
  const isAr = lang === "ar";
  const RowArrow = isAr ? ArrowLeft : ArrowRight;

  const sectionLinks: Array<{
    key: string;
    label: string;
    onClick: () => void;
  }> = [
    { key: "home", label: t.footer.home, onClick: () => onNavigateHome("top") },
    { key: "about", label: t.nav.about, onClick: () => onNavigateHome("about") },
    { key: "works", label: t.nav.works, onClick: () => onNavigateHome("works") },
    { key: "dubbing", label: t.nav.dubbing, onClick: () => onNavigateHome("dubbing") },
    { key: "voiceover", label: t.nav.voiceover, onClick: () => onNavigateHome("voiceover") },
    { key: "media", label: t.nav.media, onClick: () => onNavigateHome("media") },
  ];

  return (
    <footer className="border-t border-white/10 bg-gradient-to-b from-[#110F22] to-[#0B0A16] pt-12 pb-8 text-[#F8F6F0] sm:pt-16 sm:pb-10">
      <div className="mx-auto max-w-[1260px] px-5 sm:px-8 lg:px-12 lg:pr-20">
        {/* Upper Block: Brand Medallion + 2-Column Site Sections Grid */}
        <div className="grid grid-cols-1 items-start gap-10 pb-10 sm:pb-14 lg:grid-cols-12 lg:gap-12">
          {/* Identity Side (Right in RTL, Left in LTR) */}
          <div className="flex items-center gap-4 sm:gap-6 lg:col-span-5">
            <button
              type="button"
              onClick={() => onNavigateHome("top")}
              aria-label={t.brand}
              className="group relative h-20 w-20 shrink-0 rounded-full bg-[#151329] p-[5px] ring-1 ring-white/20 shadow-[0_14px_34px_rgba(0,0,0,0.45)] transition-transform duration-300 hover:scale-105 sm:h-28 sm:w-28"
            >
              <div className="h-full w-full overflow-hidden rounded-full ring-2 ring-[#F8F6F0]/80">
                <img
                  src={HESHAM_HERO_PHOTO}
                  alt={t.brand}
                  loading="lazy"
                  className="h-full w-full object-cover object-top grayscale contrast-110 transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </button>

            <div className="min-w-0">
              <button
                type="button"
                onClick={() => onNavigateHome("top")}
                className="text-start text-2xl font-black tracking-tight text-white transition-colors hover:text-[#FFB703] sm:text-4xl"
              >
                {t.brand}
              </button>
              <p className="mt-1.5 text-xs font-medium text-[#A4AAC2] sm:mt-2 sm:text-sm">
                {t.footer.subtitle}
              </p>
            </div>
          </div>

          {/* Site Sections Grid (Left in RTL, Right in LTR) */}
          <div className="lg:col-span-7">
            <p className="mb-3 text-xs font-bold tracking-wide text-[#9BA2BA] sm:mb-4 sm:text-sm">
              {t.footer.sectionsTitle}
            </p>

            <nav
              aria-label={t.footer.sectionsTitle}
              className="grid grid-cols-2 gap-x-6 sm:gap-x-10"
            >
              {sectionLinks.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={item.onClick}
                  className="group flex items-center justify-between border-t border-white/15 py-3.5 text-start transition-colors hover:border-[#FFB703]/45 sm:py-4"
                >
                  <span className="text-sm font-extrabold text-[#F3F5FC] transition-colors group-hover:text-[#FFB703] sm:text-lg">
                    {item.label}
                  </span>
                  <RowArrow
                    className={`h-4 w-4 shrink-0 text-white/55 transition-all duration-200 group-hover:text-[#FFB703] ${
                      isAr
                        ? "group-hover:-translate-x-1"
                        : "group-hover:translate-x-1"
                    }`}
                  />
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Bottom Utility Row: Copyright + Powered by Queneu & Back to Top */}
        <div className="flex flex-col-reverse items-center justify-between gap-4 border-t border-white/12 pt-6 sm:flex-row sm:pt-7">
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 sm:justify-start">
            <span className="text-xs font-medium text-[#959CB4] sm:text-sm">
              © {t.brand}
            </span>

            <div className="inline-flex items-center gap-2.5">
              <span dir="ltr" className="text-xs font-normal tracking-wide text-[#B4BACD] sm:text-sm">
                {t.footer.poweredBy}{" "}
                <strong className="font-extrabold text-[#F2F5FC]">
                  {t.footer.queneu}
                </strong>
              </span>
              <img
                src={QUENEU_LOGO}
                alt="Queneu"
                className="h-6 w-auto object-contain drop-shadow-[0_0_10px_rgba(232,163,56,0.35)] sm:h-7"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="group inline-flex items-center gap-2 text-xs font-bold text-[#D9DFEF] transition-colors hover:text-[#FFB703] sm:text-sm"
          >
            <span>{t.footer.backTop}</span>
            <ArrowUp className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
