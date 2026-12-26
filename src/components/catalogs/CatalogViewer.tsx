'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import { FaChevronLeft, FaChevronRight, FaDownload, FaTimes, FaWhatsapp } from 'react-icons/fa';
import { Catalog, catalogPage, catalogPdf } from '@/data/catalogs';
import { BUSINESS } from '@/constants/business';

/** Full-screen catalogue: one page at a time, swiped on phones, arrows and keyboard on a computer. */
export default function CatalogViewer({ catalog, onClose }: { catalog: Catalog; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(1);

  useEffect(() => {
    const el = dialog.current;
    if (el && !el.open) el.showModal();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = overflow;
    };
  }, []);

  const go = useCallback(
    (to: number) => {
      const target = strip.current?.children[Math.min(Math.max(to, 1), catalog.pages) - 1];
      target?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    },
    [catalog.pages],
  );

  // The strip runs right to left, so scrollLeft counts down from zero.
  const onScroll = () => {
    const el = strip.current;
    if (el) setPage(Math.min(catalog.pages, Math.round(Math.abs(el.scrollLeft) / el.clientWidth) + 1));
  };

  const message = encodeURIComponent(`السلام عليكم، شاهدت كتالوج ${catalog.name} في الموقع وأريد عرض سعر`);
  const arrow =
    'absolute top-1/2 hidden -translate-y-1/2 rounded-full bg-white/90 p-3 text-[#2F4236] shadow-lg transition-opacity hover:bg-white disabled:opacity-30 md:block';

  return (
    <dialog
      ref={dialog}
      aria-label={`كتالوج ${catalog.name}`}
      onClose={onClose}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') go(page + 1);
        if (e.key === 'ArrowRight') go(page - 1);
      }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none bg-[#2F4236] p-0 text-white backdrop:bg-black/70"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between gap-3 px-4 py-3">
          <p className="min-w-0 truncate font-bold">
            كتالوج {catalog.name}
            <span className="ms-3 text-sm font-normal text-white/80" aria-live="polite">
              صفحة {page} من {catalog.pages}
            </span>
          </p>
          <button type="button" onClick={() => dialog.current?.close()} aria-label="إغلاق الكتالوج" className="rounded-full bg-white/15 p-3 hover:bg-white/25">
            <FaTimes className="h-4 w-4" />
          </button>
        </div>

        <div className="relative min-h-0 flex-1">
          <div ref={strip} onScroll={onScroll} dir="rtl" className="flex h-full snap-x snap-mandatory overflow-x-auto [scrollbar-width:none]">
            {Array.from({ length: catalog.pages }, (_, i) => (
              <div key={i} className="relative h-full w-full shrink-0 snap-center">
                {/* Sits behind the picture, so a slow connection does not show an empty screen. */}
                <span aria-hidden="true" className="absolute inset-0 grid place-items-center text-sm text-white/70">
                  جارٍ تحميل الصفحة…
                </span>
                <Image
                  src={catalogPage(catalog, i + 1)}
                  alt={`كتالوج ${catalog.name}، صفحة ${i + 1}`}
                  fill
                  unoptimized
                  loading={i < 2 ? 'eager' : 'lazy'}
                  sizes="100vw"
                  className="object-contain px-2 md:px-20"
                />
              </div>
            ))}
          </div>
          <button type="button" onClick={() => go(page - 1)} disabled={page === 1} aria-label="الصفحة السابقة" className={`${arrow} right-4`}>
            <FaChevronRight className="h-5 w-5" />
          </button>
          <button type="button" onClick={() => go(page + 1)} disabled={page === catalog.pages} aria-label="الصفحة التالية" className={`${arrow} left-4`}>
            <FaChevronLeft className="h-5 w-5" />
          </button>
        </div>

        <div className="mx-auto grid w-full max-w-xl grid-cols-2 gap-3 px-4 py-3">
          <a href={catalogPdf(catalog)} download className="flex items-center justify-center gap-2 rounded-lg bg-white px-3 py-3 font-semibold text-[#2F4236] hover:bg-gray-100">
            <FaDownload className="h-4 w-4" />
            تحميل PDF
          </a>
          <a
            href={`https://wa.me/${BUSINESS.phone.primary.replace('+', '')}?text=${message}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-lg bg-green-600 px-3 py-3 font-semibold text-white hover:bg-green-700"
          >
            <FaWhatsapp className="h-5 w-5" />
            اطلب السعر
          </a>
        </div>
      </div>
    </dialog>
  );
}
