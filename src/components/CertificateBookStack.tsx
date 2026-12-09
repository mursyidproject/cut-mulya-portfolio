"use client";

import { useState } from "react";
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FileCheck2,
} from "lucide-react";
import type { SupportingCertificateItem } from "@/data/portfolio";

interface CertificateBookStackProps {
  certificates: SupportingCertificateItem[];
}

export function CertificateBookStack({
  certificates,
}: CertificateBookStackProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!certificates.length) return null;

  const total = certificates.length;
  const current = certificates[activeIndex];
  const remainingCount = Math.max(total - 1, 0);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          {certificates.map((cert, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={cert.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-gradient-to-r from-[#BE185D] via-[#C2410C] to-[#D97706] text-white shadow-xs"
                    : "border border-[#F1E8EA] bg-white text-[#64748B] hover:border-[#F59E0B]/60 hover:text-[#1E293B]"
                }`}
              >
                <span>0{index + 1}</span>
                <span className="max-w-[165px] truncate">{cert.shortLabel}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <span className="mr-1 text-xs font-medium text-[#64748B]">
            Lembar {activeIndex + 1} dari {total}
          </span>
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Sertifikat sebelumnya"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#F1E8EA] bg-white text-[#1E293B] transition-colors hover:border-[#F59E0B]/60 hover:text-[#BE185D]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Sertifikat berikutnya"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#F1E8EA] bg-white text-[#1E293B] transition-colors hover:border-[#F59E0B]/60 hover:text-[#BE185D]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="relative pt-3 pb-5">
        {Array.from({ length: remainingCount }, (_, idx) => {
          const layer = idx + 1;
          const offsetPx = layer * 7;
          const scaleVal = Math.max(0.92, 1 - layer * 0.022);
          const opacityVal = Math.max(0.45, 0.9 - layer * 0.14);

          return (
            <div
              key={`stack-layer-${layer}`}
              aria-hidden="true"
              style={{
                transform: `translate3d(0, ${offsetPx}px, 0) scale(${scaleVal})`,
                opacity: opacityVal,
                zIndex: Math.max(1, 10 - layer),
              }}
              className="pointer-events-none absolute inset-x-3 top-3 bottom-5 rounded-[28px] border border-[#E7D8C9] bg-gradient-to-b from-[#FFFDF7] to-[#FDE68A]/45 transition-all duration-300"
            />
          );
        })}

        <article
          key={current.id}
          className="book-spread-surface relative z-20 overflow-hidden rounded-[28px] border border-[#EBD8C3] transition-all duration-300"
        >
          <div
            aria-hidden="true"
            className="book-spine-crease pointer-events-none absolute inset-y-0 left-1/2 hidden w-12 -translate-x-1/2 md:block"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 top-0 h-3 rounded-b-full bg-gradient-to-b from-[#E6D2B5]/45 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 bottom-0 h-4 rounded-t-full bg-gradient-to-t from-[#D97706]/12 to-transparent"
          />

          <div className="relative grid md:grid-cols-2">
            <div className="flex flex-col justify-between border-b border-[#EEDCC8]/80 p-6 sm:p-8 md:rounded-l-[28px] md:border-r md:border-b-0 md:bg-[radial-gradient(130%_100%_at_100%_50%,rgba(120,53,15,0.06),transparent_65%)]">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-[#BE185D] ring-1 ring-[#F3D5DE]">
                    <BookOpen className="h-3.5 w-3.5 text-[#D97706]" />
                    <span>{current.category}</span>
                  </span>
                  <span className="text-xs font-medium text-[#64748B]">
                    {current.year}
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-semibold leading-snug text-[#1E293B]">
                  {current.title}
                </h3>

                <p className="mt-1.5 text-sm font-medium text-[#B45309]">
                  {current.issuer}
                </p>

                <p className="mt-4 text-sm leading-7 text-[#64748B]">
                  {current.summary}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#EEDCC8]/80 pt-4">
                <span className="inline-flex items-center gap-2 text-xs font-medium text-[#1E293B]">
                  <FileCheck2 className="h-4 w-4 text-[#BE185D]" />
                  <span>{current.shortLabel}</span>
                </span>

                <a
                  href={encodeURI(current.fileUrl)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#BE185D] via-[#C2410C] to-[#D97706] px-4 py-2 text-xs font-medium text-white shadow-xs transition-all duration-200 hover:brightness-105"
                >
                  <span>Lihat Sertifikat</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-8 md:rounded-r-[28px] md:bg-[radial-gradient(130%_100%_at_0%_50%,rgba(120,53,15,0.06),transparent_65%)]">
              <div className="space-y-4">
                <p className="text-xs font-semibold tracking-wider text-[#B45309] uppercase">
                  Ringkasan & Rekap Berkas Pendukung
                </p>

                <div className="rounded-2xl border border-[#F3E2CE] bg-white/85 p-4">
                  <p className="text-xs font-semibold text-[#1E293B]">
                    Nilai Tambah Kompetensi
                  </p>
                  <p className="mt-1.5 text-sm leading-6 text-[#64748B]">
                    {current.keyTakeaway}
                  </p>
                </div>

                <div className="rounded-2xl border border-[#F1E8EA] bg-white/75 p-4">
                  <p className="text-xs font-semibold text-[#1E293B]">
                    Daftar Urutan Berkas ({total} Dokumen)
                  </p>
                  <ul className="mt-2.5 space-y-1.5 text-xs text-[#64748B]">
                    {certificates.map((item, idx) => (
                      <li
                        key={item.id}
                        className={`flex items-center justify-between rounded-lg px-2.5 py-1.5 ${
                          idx === activeIndex
                            ? "bg-[#FEF3C7]/75 font-semibold text-[#1E293B]"
                            : ""
                        }`}
                      >
                        <span className="truncate">
                          {idx + 1}. {item.title}
                        </span>
                        <span className="ml-2 shrink-0 text-[11px] text-[#B45309]">
                          {item.shortLabel}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#EEDCC8]/80 pt-4 text-xs text-[#64748B]">
                <span>Tampilan halaman buku terbuka</span>
                <button
                  type="button"
                  onClick={handleNext}
                  className="font-semibold text-[#BE185D] transition-colors hover:text-[#D97706]"
                >
                  Lembar berikutnya →
                </button>
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}