'use client';

import Image from 'next/image';
import { useState } from 'react';
import { FaBookOpen, FaDownload } from 'react-icons/fa';
import { Catalog, catalogCover, catalogPdf, pagesLabel } from '@/data/catalogs';
import CatalogViewer from './CatalogViewer';

/** Catalogue cards with «تصفّح» (the on-site viewer) and «تحميل» (the PDF). `row` is one swipeable line on phones. */
export default function CatalogShelf({ items, layout = 'grid' }: { items: Catalog[]; layout?: 'grid' | 'row' }) {
  const [open, setOpen] = useState<Catalog | null>(null);
  const list =
    layout === 'row'
      ? '-mx-4 flex snap-x scroll-px-4 gap-4 overflow-x-auto px-4 pb-4 md:gap-6'
      : 'grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6 lg:grid-cols-4';

  return (
    <>
      <ul className={list}>
        {items.map((c) => (
          <li
            key={c.id}
            className={`flex flex-col overflow-hidden rounded-xl bg-white shadow-sm transition-shadow hover:shadow-md ${
              layout === 'row' ? 'w-[62vw] max-w-64 shrink-0 snap-start' : ''
            }`}
          >
            <button type="button" onClick={() => setOpen(c)} aria-label={`تصفّح كتالوج ${c.name}`} className="relative block aspect-[210/297] w-full overflow-hidden bg-[#EFE9DF]">
              <Image src={catalogCover(c)} alt={`غلاف كتالوج ${c.name} من العمودي للمفروشات`} fill sizes="(max-width: 768px) 62vw, 260px" className="object-cover transition-transform duration-500 hover:scale-[1.03]" />
            </button>
            <div className="flex flex-1 flex-col gap-2 p-3 md:p-4">
              <h3 className="font-bold leading-snug text-gray-900 md:text-lg">
                كتالوج {c.name}{' '}
                <span dir="ltr" className="inline-block text-sm font-normal text-gray-500">
                  {c.latin}
                </span>
              </h3>
              <p className="text-sm leading-relaxed text-gray-600">{c.text}</p>
              {c.claims && (
                <p className="flex flex-wrap gap-1.5">
                  {c.claims.map((claim) => (
                    <span key={claim} className="rounded-full bg-[#D7E3DC] px-2.5 py-1 text-xs font-semibold text-[#2F4236]">
                      {claim}
                    </span>
                  ))}
                </p>
              )}
              <p className="text-xs text-gray-500">
                {pagesLabel(c.pages)}، {c.megabytes} ميجا
              </p>
              <div className="mt-auto grid grid-cols-2 gap-2 pt-1">
                <button type="button" onClick={() => setOpen(c)} className="flex items-center justify-center gap-1.5 rounded-lg bg-primary px-2 py-2.5 text-sm font-semibold text-white hover:bg-[#4d6852]">
                  <FaBookOpen className="hidden h-4 w-4 sm:block" />
                  تصفّح
                </button>
                <a href={catalogPdf(c)} download aria-label={`تحميل كتالوج ${c.name} بصيغة PDF`} className="flex items-center justify-center gap-1.5 rounded-lg border border-primary px-2 py-2.5 text-sm font-semibold text-primary hover:bg-[#FCF9F3]">
                  <FaDownload className="hidden h-3.5 w-3.5 sm:block" />
                  تحميل
                </a>
              </div>
            </div>
          </li>
        ))}
      </ul>
      {open && <CatalogViewer catalog={open} onClose={() => setOpen(null)} />}
    </>
  );
}
