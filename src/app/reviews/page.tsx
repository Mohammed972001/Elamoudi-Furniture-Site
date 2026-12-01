import type { Metadata } from 'next';
import Link from 'next/link';
import { pageOpenGraph } from '@/constants/openGraph';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import ReviewForm from '@/components/sections/ReviewForm';
import { listReviews, aggregate, formatReviewDate } from '@/lib/reviews';
import { BUSINESS } from '@/constants/business';

export const dynamic = 'force-dynamic';


// The sister site mafrushat-alsurye used the same title and form, so dupcheck read this page as
// a 70% copy (2026-11-29). The title, the intro and the section links below are this shop's own.
const TITLE = 'تقييمات العملاء: موكيت وأرضيات وكنب من حراج بن قاسم';
const DESCRIPTION =
  'تقييمات عملاء العمودي للمفروشات في حراج بن قاسم بالرياض للموكيت والباركيه والفينيل والعشب الصناعي والكنب. اكتب تجربتك مع القياس والتسليم والتركيب.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/reviews' },
  openGraph: pageOpenGraph('/reviews', TITLE, DESCRIPTION),
};

const SECTIONS = [
  { name: 'الموكيت والسجاد', href: '/carpets' },
  { name: 'الكنب والمجالس', href: '/furniture' },
  { name: 'الباركيه', href: '/products/parket' },
  { name: 'الفينيل', href: '/products/vinyl-roll' },
  { name: 'العشب الصناعي', href: '/products/artificial-grass' },
  { name: 'مقالات', href: '/articles' },
  { name: 'تواصل معنا', href: '/contact' },
];

const stars = (n: number) => '★'.repeat(n) + '☆'.repeat(5 - n);

export default async function ReviewsPage() {
  const reviews = await listReviews(50);
  const agg = aggregate(reviews);

  /**
   * Review markup only from reviews submitted through this site's own form and
   * shown on this page. Nothing is emitted until at least one real review exists.
   */
  const jsonLd = agg
    ? {
        '@context': 'https://schema.org',
        '@type': 'HomeAndConstructionBusiness',
        '@id': BUSINESS.id,
        name: BUSINESS.name,
        url: BUSINESS.url,
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: agg.ratingValue,
          reviewCount: agg.reviewCount,
          bestRating: 5,
          worstRating: 1,
        },
        review: reviews.slice(0, 20).map((r) => ({
          '@type': 'Review',
          author: { '@type': 'Person', name: r.name },
          datePublished: r.createdAt.slice(0, 10),
          reviewBody: r.body,
          reviewRating: {
            '@type': 'Rating',
            ratingValue: r.rating,
            bestRating: 5,
            worstRating: 1,
          },
        })),
      }
    : null;

  return (
    <>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}

      {/* The navbar is fixed only from md up, as on the product pages. */}
      <div className="min-h-screen bg-custom-background pt-2 md:pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-4">
          <Breadcrumbs items={[{ name: 'الرئيسية', href: '/' }, { name: 'تقييمات العملاء' }]} />

          <header className="text-center mb-10 mt-4">
            <h1 className="text-3xl md:text-4xl font-bold text-primary mb-3">تقييمات عملاء العمودي للمفروشات</h1>
            <span className="block h-0.5 w-16 bg-carpet-gold mx-auto mb-4" />
            <p className="mx-auto mb-4 max-w-2xl text-gray-700 leading-relaxed">
              اشتريت من معرضنا في حراج بن قاسم، أو ركّبنا لك موكيتًا أو باركيه أو فينيلًا أو عشبًا صناعيًا أو طقم كنب؟
              اكتب تقييمك هنا: ماذا اشتريت، وفي أي حي، وكيف كان القياس والتسليم والتركيب. تقييمك يساعد غيرك على الاختيار.
            </p>
            {agg ? (
              <p className="text-gray-600 text-lg">
                <span className="text-carpet-gold text-xl align-middle">{stars(Math.round(agg.ratingValue))}</span>{' '}
                <span className="font-bold text-gray-900">{agg.ratingValue}</span> من 5 — بناءً على{' '}
                {agg.reviewCount} تقييم
              </p>
            ) : (
              <p className="text-gray-600 text-lg">لم يُنشر أي تقييم بعد، فيكون تقييمك الأول.</p>
            )}
          </header>

          {reviews.length > 0 && (
            <div className="grid gap-5 sm:grid-cols-2 mb-14">
              {reviews.map((r) => (
                <figure key={r.id} className="bg-white border border-gray-200 rounded-2xl p-6 flex flex-col">
                  <span className="text-carpet-gold text-lg mb-3" aria-label={`${r.rating} من 5`}>
                    {stars(r.rating)}
                  </span>
                  <blockquote className="text-gray-700 leading-relaxed flex-1 mb-4">{r.body}</blockquote>
                  <figcaption className="pt-3 border-t border-gray-200">
                    <span className="block font-bold text-gray-900">
                      {r.name}
                      {r.verified && (
                        <span className="mr-2 align-middle text-xs font-semibold text-primary">✓ عميل موثّق</span>
                      )}
                    </span>
                    <span className="block text-sm text-gray-500 mt-0.5">
                      {r.location} · {r.service} · <time dateTime={r.createdAt}>{formatReviewDate(r.createdAt)}</time>
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          )}

          <section>
            <h2 className="text-2xl font-bold text-primary mb-4 text-center">اكتب تقييمك</h2>
            <ReviewForm />
          </section>

          <nav aria-label="أقسام المحل" className="mt-12 text-center">
            <h2 className="text-xl font-bold text-gray-900 mb-4">تصفّح منتجاتنا</h2>
            <ul className="flex flex-wrap justify-center gap-3">
              {SECTIONS.map((s) => (
                <li key={s.href}>
                  <Link
                    href={s.href}
                    className="inline-block rounded-lg border border-primary bg-white px-4 py-2 text-primary hover:bg-gray-50"
                  >
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </>
  );
}
