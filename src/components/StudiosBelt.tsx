import type { Lang } from "../data/content";

interface StudiosBeltProps {
  lang: Lang;
}

interface StudioPartner {
  id: string;
  name: string;
  logo: string;
  darkInk?: boolean; // True when the official SVG has dark/black strokes that need light treatment on dark canvas
  glow: string;
  heightClass: string;
}

const STUDIO_PARTNERS: StudioPartner[] = [
  {
    id: "disney",
    name: "Disney",
    logo: "/logos/disney.svg",
    darkInk: true,
    glow: "rgba(59, 130, 246, 0.55)",
    heightClass: "h-8 sm:h-10",
  },
  {
    id: "pixar",
    name: "Pixar",
    logo: "/logos/pixar.svg",
    darkInk: true,
    glow: "rgba(255, 209, 102, 0.5)",
    heightClass: "h-5 sm:h-6",
  },
  {
    id: "nickelodeon",
    name: "Nickelodeon",
    logo: "/logos/nickelodeon.svg",
    glow: "rgba(255, 103, 0, 0.55)",
    heightClass: "h-7 sm:h-9",
  },
  {
    id: "mbc-masr",
    name: "MBC Masr",
    logo: "/logos/mbc_masr.svg",
    glow: "rgba(211, 25, 32, 0.65)",
    heightClass: "h-12 sm:h-16",
  },
  {
    id: "mbc-masr-2",
    name: "MBC Masr 2",
    logo: "/logos/mbc_masr_2.svg",
    glow: "rgba(225, 29, 72, 0.6)",
    heightClass: "h-10 sm:h-13",
  },
  {
    id: "mbc-action",
    name: "MBC Action",
    logo: "/logos/mbc_action.svg",
    glow: "rgba(239, 68, 68, 0.6)",
    heightClass: "h-7 sm:h-9",
  },
  {
    id: "mbc-3",
    name: "MBC 3",
    logo: "/logos/mbc3.svg",
    glow: "rgba(6, 214, 160, 0.6)",
    heightClass: "h-9 sm:h-11",
  },
  {
    id: "watchit",
    name: "WATCH IT",
    logo: "/logos/watchit.svg",
    glow: "rgba(219, 164, 34, 0.65)",
    heightClass: "h-9 sm:h-12",
  },
  {
    id: "dreamworks",
    name: "DreamWorks Animation",
    logo: "/logos/dreamworks.svg",
    darkInk: true,
    glow: "rgba(56, 189, 248, 0.55)",
    heightClass: "h-9 sm:h-11",
  },
  {
    id: "shahid",
    name: "MBC Shahid",
    logo: "/logos/shahid.svg",
    darkInk: true,
    glow: "rgba(16, 185, 129, 0.55)",
    heightClass: "h-7 sm:h-9",
  },
  {
    id: "warner",
    name: "Warner Bros.",
    logo: "/logos/warner.svg",
    glow: "rgba(64, 71, 255, 0.55)",
    heightClass: "h-9 sm:h-11",
  },
  {
    id: "sony",
    name: "Sony Pictures",
    logo: "/logos/sony.svg",
    darkInk: true,
    glow: "rgba(96, 165, 250, 0.5)",
    heightClass: "h-7 sm:h-9",
  },
  {
    id: "nogoum",
    name: "Nogoum FM",
    logo: "/logos/nogoum.svg",
    glow: "rgba(252, 175, 38, 0.55)",
    heightClass: "h-9 sm:h-11",
  },
];

export function StudiosBelt({ lang }: StudiosBeltProps) {
  return (
    <div
      dir="ltr"
      data-lang={lang}
      className="belt-pause-on-hover relative overflow-hidden border-y border-white/10 bg-[#0D0F18] py-5 sm:py-7"
    >
      {/* Edge fade masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-14 bg-gradient-to-r from-[#0D0F18] to-transparent sm:w-24"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-14 bg-gradient-to-l from-[#0D0F18] to-transparent sm:w-24"
      />

      <div className="belt-track belt-logos-ltr">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex shrink-0 items-center gap-8 px-4 sm:gap-14 sm:px-7">
            {STUDIO_PARTNERS.map((partner) => (
              <div
                key={`${dup}-${partner.id}`}
                title={partner.name}
                className="group relative flex h-14 items-center justify-center rounded-xl px-3.5 transition-all duration-300 ease-out hover:scale-110 sm:h-20 sm:px-5"
              >
                {/* Hover ambient glow */}
                <span
                  aria-hidden="true"
                  style={{ background: `radial-gradient(circle, ${partner.glow}, transparent 72%)` }}
                  className="pointer-events-none absolute -inset-3 rounded-full opacity-0 blur-xl transition-opacity duration-300 group-hover:opacity-100"
                />

                {/* For dark-ink SVGs, illuminate cleanly on hover while keeping dimmed silver grayscale at rest */}
                <img
                  src={partner.logo}
                  alt={partner.name}
                  loading="lazy"
                  className={`relative z-10 w-auto object-contain transition-all duration-300 ${partner.heightClass} ${
                    partner.darkInk
                      ? "brightness-0 invert opacity-35 group-hover:opacity-100 group-hover:drop-shadow-[0_0_12px_rgba(255,255,255,0.75)]"
                      : "grayscale opacity-35 brightness-90 group-hover:grayscale-0 group-hover:opacity-100 group-hover:brightness-110"
                  }`}
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
