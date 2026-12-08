import { useState } from "react";
import { ExternalLink, Play } from "lucide-react";
import { UI_COPY, VIDEO_APPEARANCES, type Lang } from "../data/content";

interface InterviewsSectionProps {
  lang: Lang;
}

export function InterviewsSection({ lang }: InterviewsSectionProps) {
  const [selectedId, setSelectedId] = useState(VIDEO_APPEARANCES[0].id);
  const [autoplayCurrent, setAutoplayCurrent] = useState(false);

  const activeVideo =
    VIDEO_APPEARANCES.find((v) => v.id === selectedId) || VIDEO_APPEARANCES[0];
  const t = UI_COPY[lang].media;

  const handleSelectVideo = (id: string) => {
    setSelectedId(id);
    setAutoplayCurrent(true);
  };

  return (
    <section id="media" className="bg-[#0B0D16] py-12 text-[#F8F6F0] md:py-24">
      <div className="mx-auto max-w-[1280px] px-5 md:px-10">
        <h2 className="font-display text-2xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl">
          {t.title}
        </h2>

        {/* Left = Playlist, Right = Extended Active Video Player */}
        <div
          dir="ltr"
          className="mt-6 grid grid-cols-1 items-stretch gap-4 sm:mt-10 sm:gap-6 lg:grid-cols-12"
        >
          {/* LEFT COLUMN: Compact Interview Playlist */}
          <div
            dir={lang === "ar" ? "rtl" : "ltr"}
            className="order-2 flex flex-col gap-2.5 lg:order-1 lg:col-span-4"
          >
            {VIDEO_APPEARANCES.map((vid) => {
              const isSelected = vid.id === activeVideo.id;
              return (
                <button
                  key={vid.id}
                  type="button"
                  onClick={() => handleSelectVideo(vid.id)}
                  className={`group flex w-full items-center gap-3 rounded-2xl p-2 text-start transition-all sm:p-2.5 ${
                    isSelected
                      ? "bg-[#171B2E] ring-2 ring-[#FFB703]"
                      : "bg-white/[0.04] ring-1 ring-white/10 hover:bg-white/[0.08]"
                  }`}
                >
                  <div className="relative aspect-video w-20 shrink-0 overflow-hidden rounded-xl bg-black sm:w-28">
                    <img
                      src={`https://i.ytimg.com/vi/${vid.youtubeId}/hqdefault.jpg`}
                      alt={lang === "ar" ? vid.titleAr : vid.titleEn}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <span
                      className={`absolute inset-0 flex items-center justify-center transition-colors ${
                        isSelected ? "bg-[#FFB703]/25" : "bg-black/30 group-hover:bg-black/15"
                      }`}
                    >
                      <span
                        className={`flex h-6 w-6 items-center justify-center rounded-full sm:h-7 sm:w-7 ${
                          isSelected ? "bg-[#FFB703] text-[#090A10]" : "bg-black/70 text-white"
                        }`}
                      >
                        <Play className="ms-0.5 h-3 w-3 fill-current sm:h-3.5 sm:w-3.5" />
                      </span>
                    </span>
                  </div>

                  <div className="min-w-0 flex-1">
                    <p
                      className={`font-display line-clamp-2 text-xs font-bold leading-snug sm:text-sm ${
                        isSelected ? "text-[#FFB703]" : "text-white"
                      }`}
                    >
                      {lang === "ar" ? vid.titleAr : vid.titleEn}
                    </p>
                    <div className="mt-1 flex items-center gap-1.5 text-[11px] text-[#9FA5BD] sm:text-xs">
                      <span className="truncate">
                        {lang === "ar" ? vid.channelAr : vid.channelEn}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums shrink-0">{vid.duration}</span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* RIGHT COLUMN: Extended Featured Video Player */}
          <div
            dir={lang === "ar" ? "rtl" : "ltr"}
            className="order-1 flex flex-col overflow-hidden rounded-2xl bg-[#121524] ring-1 ring-white/12 sm:rounded-3xl lg:order-2 lg:col-span-8"
          >
            <div className="relative aspect-video w-full flex-1 bg-black">
              <iframe
                key={`${activeVideo.youtubeId}-${autoplayCurrent ? "1" : "0"}`}
                src={`https://www.youtube.com/embed/${activeVideo.youtubeId}?rel=0${
                  autoplayCurrent ? "&autoplay=1" : ""
                }`}
                title={lang === "ar" ? activeVideo.titleAr : activeVideo.titleEn}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-4 py-3 sm:px-6 sm:py-4">
              <div className="min-w-0">
                <h3 className="font-display truncate text-sm font-extrabold text-white sm:text-xl">
                  {lang === "ar" ? activeVideo.titleAr : activeVideo.titleEn}
                </h3>
                <p className="mt-0.5 text-xs font-medium text-[#9FA5BD]">
                  {lang === "ar" ? activeVideo.channelAr : activeVideo.channelEn}
                </p>
              </div>

              <a
                href={`https://www.youtube.com/watch?v=${activeVideo.youtubeId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-[#FF2E5B] whitespace-nowrap shrink-0"
              >
                <span>{t.watchOnYoutube}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
