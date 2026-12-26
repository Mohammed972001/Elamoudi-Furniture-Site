import { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import CatalogShelf from '@/components/catalogs/CatalogShelf';
import { BUSINESS } from '@/constants/business';
import { catalogGroups, catalogs } from '@/data/catalogs';

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.elamoudifurniture.com';
const title = 'كتالوجات بلاط الموكيت والباركيه PDF | تصفّح وتحميل';
const description = 'كتالوجات العمودي للمفروشات بصيغة PDF: بلاط موكيت المكاتب بألوانه وأكواده، وباركيه SPC ولامينيت ضد الماء. تصفّحها في الموقع أو حمّلها، ثم أرسل كود اللون لعرض السعر.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/catalogs' },
  openGraph: {
    title: `${title} | العمودي للمفروشات`,
    description,
    type: 'website',
    url: `${baseUrl}/catalogs`,
    locale: 'ar_SA',
    siteName: 'العمودي للمفروشات',
    images: [{ url: '/images/catalogs/velora.webp', width: 720, height: 1018, alt: 'غلاف كتالوج فيلورا من العمودي للمفروشات' }],
  },
};

const PRODUCT = { tiles: [{ href: '/products/office-flooring', label: 'موكيت المكاتب وأسعاره' }], planks: [{ href: '/products/water-resistant-carpet', label: 'باركيه ضد الماء' }, { href: '/products/parket', label: 'أرضيات الباركيه' }] };

export default function CatalogsPage() {
  const message = encodeURIComponent('السلام عليكم، شاهدت الكتالوجات في الموقع وأريد عرض سعر');

  return (
    <div className="mx-auto max-w-7xl px-4 pt-2 pb-12 md:pt-20">
      <Breadcrumbs items={[{ name: 'الرئيسية', href: '/' }, { name: 'الكتالوجات' }]} />

      <header className="mt-6 mb-10 text-center">
        <h1 className="mb-3 text-3xl font-bold text-gray-900 md:text-4xl">كتالوجات العمودي للمفروشات</h1>
        <p className="mx-auto max-w-2xl text-lg leading-relaxed text-gray-600">
          ألوان وأكواد ومواصفات بلاط الموكيت والباركيه. تصفّح الكتالوج هنا أو حمّله على جهازك، ثم أرسل لنا كود اللون ومساحة المكان ليصلك عرض السعر.
        </p>
      </header>

      {catalogGroups.map((group) => (
        <section key={group.id} aria-labelledby={`catalogs-${group.id}`} className="mb-12">
          <h2 id={`catalogs-${group.id}`} className="mb-2 text-2xl font-bold text-primary md:text-3xl">
            {group.title}
          </h2>
          <p className="mb-6 max-w-3xl leading-relaxed text-gray-700">{group.text}</p>
          <CatalogShelf items={catalogs.filter((c) => c.group === group.id)} />
          <p className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
            {PRODUCT[group.id].map((link) => (
              <Link key={link.href} href={link.href} className="font-semibold text-primary hover:underline">
                {link.label}
              </Link>
            ))}
          </p>
        </section>
      ))}

      <section className="rounded-xl rounded-tr-[4rem] bg-[#2F4236] px-6 py-10 text-center text-white">
        <h2 className="mb-2 text-2xl font-bold">اخترت اللون؟</h2>
        <p className="mb-6 text-white/90">المعاينة والقياس مجانًا داخل الرياض، والتركيب يُحسب بالمتر.</p>
        <div className="mx-auto flex max-w-xl flex-col gap-3 sm:flex-row">
          <a href={BUSINESS.phone.telLink} className="flex-1 rounded-lg bg-white px-6 py-3 font-semibold text-[#2F4236] hover:bg-gray-100">
            اتصال الآن
          </a>
          <a
            href={`https://wa.me/${BUSINESS.phone.primary.replace('+', '')}?text=${message}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 rounded-lg bg-green-600 px-6 py-3 font-semibold text-white hover:bg-green-700"
          >
            أرسل كود اللون على الواتساب
          </a>
        </div>
      </section>
    </div>
  );
}
