import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { SOCIAL_LINKS, type Lang } from "../data/content";
import { SocialIcon } from "./SocialIcon";

interface FloatingSocialSidebarProps {
  lang: Lang;
  isArchivePage: boolean;
}

export function FloatingSocialSidebar({ lang, isArchivePage }: FloatingSocialSidebarProps) {
  const [expanded, setExpanded] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth >= 768 : true
  );
  const [inDubbing, setInDubbing] = useState(false);

  useEffect(() => {
    if (isArchivePage) {
      setInDubbing(false);
      return;
    }

    const checkOverlap = () => {
      const dubbingEl = document.getElementById("dubbing");
      if (!dubbingEl) {
        setInDubbing(false);
        return;
      }
      const rect = dubbingEl.getBoundingClientRect();
      const midY = window.innerHeight / 2;
      setInDubbing(rect.top <= midY && rect.bottom >= midY);
    };

    checkOverlap();
    window.addEventListener("scroll", checkOverlap, { passive: true });
    window.addEventListener("resize", checkOverlap, { passive: true });
    return () => {
      window.removeEventListener("scroll", checkOverlap);
      window.removeEventListener("resize", checkOverlap);
    };
  }, [isArchivePage]);

  return (
    <aside
      dir="ltr"
      aria-label="Social Media"
      className="fixed right-0 top-1/2 z-[60] -translate-y-1/2"
    >
      <div className="flex items-center">
        {/* Compact collapse/expand arrow */}
        <motion.button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-label={expanded ? "Collapse social bar" : "Expand social bar"}
          aria-expanded={expanded}
          animate={{
            backgroundColor: inDubbing ? "#FFD166" : "rgba(15, 18, 32, 0.92)",
            color: inDubbing ? "#091538" : "#F8F6F0",
          }}
          transition={{ duration: 0.25 }}
          className={`flex h-11 w-6 items-center justify-center rounded-l-xl transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFB703] ${
            inDubbing
              ? "border-y-[3px] border-l-[3px] border-[#091538] shadow-[-3px_4px_0px_#091538]"
              : "border-y border-l border-white/15 backdrop-blur-md hover:text-[#FFB703]"
          }`}
        >
          {expanded ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </motion.button>

        {/* Collapsible Colored Icons Rail */}
        <motion.div
          initial={false}
          animate={{
            width: expanded ? "auto" : 0,
            opacity: expanded ? 1 : 0,
          }}
          transition={{ type: "spring", stiffness: 360, damping: 30 }}
          className="overflow-hidden"
        >
          <motion.div
            animate={
              inDubbing
                ? {
                    backgroundColor: "#FFF3B0",
                    borderColor: "#091538",
                    scale: 1.03,
                  }
                : {
                    backgroundColor: "rgba(12, 14, 24, 0.88)",
                    borderColor: "rgba(255, 255, 255, 0.14)",
                    scale: 1,
                  }
            }
            transition={{ type: "spring", stiffness: 300, damping: 22 }}
            className={`flex flex-col gap-2 px-2 py-2.5 backdrop-blur-md sm:gap-2.5 sm:px-2.5 sm:py-3 ${
              inDubbing
                ? "rounded-l-2xl border-y-[3px] border-l-[3px] shadow-[-5px_6px_0px_#091538]"
                : "border-y border-l shadow-2xl"
            }`}
          >
            {SOCIAL_LINKS.map((social, idx) => {
              const isImdb = social.type === "imdb";
              const cartoonTilt = idx % 2 === 0 ? -5 : 5;

              return (
                <motion.a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={lang === "ar" ? social.nameAr : social.nameEn}
                  aria-label={lang === "ar" ? social.nameAr : social.nameEn}
                  animate={
                    inDubbing
                      ? {
                          rotate: cartoonTilt,
                          borderRadius: "14px",
                        }
                      : {
                          rotate: 0,
                          borderRadius: "10px",
                        }
                  }
                  whileHover={{
                    scale: 1.14,
                    rotate: inDubbing ? -cartoonTilt * 1.4 : 0,
                  }}
                  whileTap={{ scale: 0.94 }}
                  transition={{ type: "spring", stiffness: 400, damping: 20 }}
                  style={{
                    background: inDubbing ? social.cartoonBg : social.brandBg,
                  }}
                  className={`flex h-9 w-9 items-center justify-center transition-shadow sm:h-10 sm:w-10 ${
                    inDubbing
                      ? "border-[2.5px] border-[#091538] text-[#091538] shadow-[3px_3px_0px_#091538]"
                      : isImdb
                        ? "text-[#090A10] shadow-md"
                        : "text-white shadow-md"
                  }`}
                >
                  <SocialIcon type={social.type} className="h-4 w-4 sm:h-5 sm:w-5" />
                </motion.a>
              );
            })}
          </motion.div>
        </motion.div>
      </div>
    </aside>
  );
}
