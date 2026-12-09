"use client";

import { useState } from "react";

interface ProfileFrameProps {
  src: string;
  alt: string;
}

export function ProfileFrame({ src, alt }: ProfileFrameProps) {
  const [imageMissing, setImageMissing] = useState(false);

  return (
    <div className="relative mx-auto w-full max-w-[320px] lg:mx-0 lg:ml-auto">
      <div
        aria-hidden="true"
        className="animate-glow-pulse pointer-events-none absolute inset-x-4 top-6 bottom-2 rounded-full bg-gradient-to-tr from-[#FFF1F2] via-[#FEF3C7]/90 to-[#FDE68A]/55 blur-2xl"
      />

      <div className="animate-float-slow relative aspect-[4/5] w-full overflow-hidden">
        {imageMissing ? (
          <div className="flex h-full w-full flex-col items-center justify-center rounded-2xl border border-[#F1E8EA] bg-gradient-to-br from-[#FFF1F2] via-[#FFFBEB] to-[#FEF3C7]/70 px-6 text-center">
            <span className="text-4xl font-semibold tracking-tight text-[#BE185D]">
              CM
            </span>
            <p className="mt-3 text-xs leading-relaxed text-[#64748B]">
              Tambahkan foto ke{" "}
              <code className="text-[#1E293B]">public/pasfoto.png</code>
            </p>
          </div>
        ) : (
          <div
            className="relative h-full w-full"
            style={{
              WebkitMaskImage:
                "radial-gradient(ellipse 76% 80% at 50% 44%, #000 58%, rgba(0,0,0,0.55) 78%, transparent 100%), linear-gradient(to bottom, #000 68%, transparent 100%)",
              WebkitMaskComposite: "source-in",
              maskImage:
                "radial-gradient(ellipse 76% 80% at 50% 44%, #000 58%, rgba(0,0,0,0.55) 78%, transparent 100%), linear-gradient(to bottom, #000 68%, transparent 100%)",
              maskComposite: "intersect",
            }}
          >
            <img
              src={src}
              alt={alt}
              onError={() => setImageMissing(true)}
              className="h-full w-full object-cover object-top transition-transform duration-700 ease-out hover:scale-[1.03]"
            />
          </div>
        )}
      </div>
    </div>
  );
}