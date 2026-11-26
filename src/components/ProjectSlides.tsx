"use client";

import { useState } from "react";
import Image from "next/image";
import type { ProjectSlide } from "@/data/portfolio";

interface ProjectSlidesProps {
  slides: ProjectSlide[];
}

export function ProjectSlides({ slides }: ProjectSlidesProps) {
  const [lightboxSlide, setLightboxSlide] = useState<ProjectSlide | null>(null);

  return (
    <>
      {lightboxSlide && (
        <div
          onClick={() => setLightboxSlide(null)}
          className="fixed inset-0 z-[99999] bg-white/[0.94] flex flex-col items-center justify-center p-6 cursor-zoom-out"
        >
          <button
            type="button"
            aria-label="Close lightbox"
            onClick={() => setLightboxSlide(null)}
            className="fixed top-8 right-8 w-8 h-8 flex items-center justify-center cursor-pointer"
          >
            <span className="relative block w-5 h-5">
              <span className="absolute left-1/2 top-0 w-[2px] h-5 bg-[#282828] rotate-45 block" />
              <span className="absolute left-1/2 top-0 w-[2px] h-5 bg-[#282828] -rotate-45 block" />
            </span>
          </button>
          <div className="relative max-w-[92vw] max-h-[85vh] flex items-center justify-center">
            <Image
              src={lightboxSlide.src}
              alt={lightboxSlide.alt}
              width={1920}
              height={1280}
              className="max-w-full max-h-[85vh] w-auto h-auto object-contain"
            />
          </div>
          {lightboxSlide.caption && (
            <p className="mt-4 text-[14px] text-[#757575] text-center">
              {lightboxSlide.caption}
            </p>
          )}
        </div>
      )}

      <div id="project-modules">
        {slides.map((slide, index) => {
          const widthStyle = slide.widthPercent ? `${slide.widthPercent}%` : "82%";
          return (
            <div
              key={index}
              className="mx-auto pb-[60px] md:pb-[110px] max-w-full"
              style={{ width: widthStyle }}
            >
              <div
                onClick={() => setLightboxSlide(slide)}
                className="cursor-zoom-in bg-black/[0.03]"
              >
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  width={1920}
                  height={1280}
                  priority={index === 0}
                  className="block mx-auto max-w-full w-full h-auto"
                />
              </div>
              {slide.caption && (
                <div className="mx-auto max-w-[800px] w-full pt-[14px]">
                  <p className="text-[#757575] text-[15px] font-normal leading-[20px] text-center">
                    {slide.caption}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </>
  );
}
