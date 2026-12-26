/**
 * The shop's own PDF catalogues (2026-12-26). The files sit in public/catalog-files: the PDF, and one picture per page
 * in a folder named after the id, which the on-site viewer shows. A new edition gets a new file name (-v2), because
 * both are cached for a year (public/_headers). Covers are in public/images/catalogs, where Google Images can read them.
 */
export interface Catalog {
  id: string;
  name: string;
  latin: string;
  text: string;
  group: 'tiles' | 'planks';
  /** The product page that shows this catalogue. */
  product: string;
  pages: number;
  megabytes: string;
  /** Resistance claims, confirmed by the user on 2026-12-26 and printed in the makers' files. */
  claims?: string[];
}

export const catalogGroups = [
  { id: 'tiles', title: 'كتالوجات بلاط الموكيت', text: 'بلاطات 50 × 50 سم للمكاتب والشركات. افتح الكتالوج، واختر كود اللون، وأرسله لنا مع مساحة المكان.' },
  { id: 'planks', title: 'كتالوجات الباركيه', text: 'ألواح بشكل الخشب تُركّب بنظام الكليك، مع قطع التشطيب والوزرات بلون الأرضية.' },
] as const;

export const catalogs: Catalog[] = [
  { id: 'velora', name: 'فيلورا', latin: 'Velora', text: '11 لونًا، منها ألوان متدرجة. نايلون بسماكة 7 إلى 8 مم.', group: 'tiles', product: 'office-flooring', pages: 10, megabytes: '3.4', claims: ['مقاوم للحريق', 'مقاوم للبكتيريا'] },
  { id: 'spring', name: 'سبرينج', latin: 'Spring', text: '12 لونًا سادة بسماكة 5 مم، مع أفكار لمزج الألوان.', group: 'tiles', product: 'office-flooring', pages: 16, megabytes: '6.4', claims: ['مقاوم للحريق'] },
  { id: 'lume', name: 'لوم', latin: 'Lume', text: '6 ألوان بخطوط ملوّنة على أرضية رمادية، بسماكة 5 مم.', group: 'tiles', product: 'office-flooring', pages: 14, megabytes: '5.2' },
  { id: 'smooth', name: 'سموث', latin: 'Smooth', text: '9 ألوان سادة هادئة بسماكة 6 مم.', group: 'tiles', product: 'office-flooring', pages: 17, megabytes: '7.9' },
  { id: 'altas-cloudy', name: 'ألتاس وكلاودي', latin: 'Altas + Cloudy', text: '4 ألوان من النايلون بنقشة متدرجة، بسماكة 7 إلى 8 مم.', group: 'tiles', product: 'office-flooring', pages: 11, megabytes: '3.8' },
  { id: 'vienna', name: 'فيينا', latin: 'Vienna', text: '3 ألوان بخطوط متقطعة، بسماكة 7 مم.', group: 'tiles', product: 'office-flooring', pages: 7, megabytes: '1.2' },
  { id: 'spc', name: 'باركيه SPC', latin: 'SPC 5 mm', text: '9 ألوان بشكل الخشب، بسماكة 5 مم وتركيب كليك.', group: 'planks', product: 'water-resistant-carpet', pages: 14, megabytes: '2.3', claims: ['ضد الماء'] },
  { id: 'laminate', name: 'باركيه لامينيت', latin: 'Laminate 8 mm', text: '12 لونًا بقلب HDF، بسماكة 8 مم ودرجة تحمّل AC4.', group: 'planks', product: 'parket', pages: 17, megabytes: '3', claims: ['ضد الماء'] },
];

export const catalogsFor = (productId: string) => catalogs.filter((c) => c.product === productId);
export const catalogPdf = (c: Catalog) => `/catalog-files/elamoudi-${c.id}-v1.pdf`;
export const catalogCover = (c: Catalog) => `/images/catalogs/${c.id}.webp`;
export const catalogPage = (c: Catalog, page: number) => `/catalog-files/${c.id}/${String(page).padStart(2, '0')}.webp`;
/** «10 صفحات», «14 صفحة». */
export const pagesLabel = (n: number) => `${n} ${n >= 3 && n <= 10 ? 'صفحات' : 'صفحة'}`;
