'use client';

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { FaBookOpen, FaWhatsapp, FaPhone, FaChevronLeft, FaChevronRight, FaMapMarkerAlt, FaPlay } from 'react-icons/fa';
import { ProductDetails } from "@/types";
import SEOContent from "@/components/seo/SEOContent";
import FAQ from "@/components/seo/FAQ";
import VideoCard from "@/components/ui/VideoCard";
import GalleryVideo from "@/components/ui/GalleryVideo";
import CatalogShelf from "@/components/catalogs/CatalogShelf";
import { catalogsFor } from "@/data/catalogs";
import { BUSINESS } from "@/constants/business";
import { reportContact } from "@/constants/conversions";
import { withAdSource } from "@/constants/adSource";

type Slide = { kind: 'image'; src: string } | { kind: 'video'; file: string; title: string };

interface ProductViewProps {
  product: ProductDetails;
}

export default function ProductView({ product }: ProductViewProps) {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomPosition, setZoomPosition] = useState({ x: 0, y: 0 });
  const hasImages = product.images.length > 0;
  const catalogs = catalogsFor(product.id);
  const galleryVideos = product.videos?.filter((v) => v.gallery) ?? [];
  const sectionVideos = product.videos?.filter((v) => !v.gallery) ?? [];
  // Gallery videos go right after the main photo, so the page still opens on a photo.
  const slides: Slide[] = product.images.map((src) => ({ kind: 'image', src }));
  slides.splice(Math.min(1, slides.length), 0, ...galleryVideos.map((v): Slide => ({ kind: 'video', file: v.file, title: v.title })));
  const current = slides[selectedImageIndex] ?? slides[0];

  const handleImageHover = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomPosition({ x, y });
  };

  const nextImage = () => {
    setSelectedImageIndex((prev) => 
      prev === slides.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setSelectedImageIndex((prev) => 
      prev === 0 ? slides.length - 1 : prev - 1
    );
  };

  const handleWhatsApp = () => {
    reportContact('whatsapp');
    // The product name only: titles carry an SEO tail after " | ".
    const name = product.title.split('|')[0].trim();
    const message = encodeURIComponent(withAdSource(`مرحباً، أريد الاستفسار عن ${name}`));
    window.open(`https://wa.me/${BUSINESS.phone.primary.replace('+', '')}?text=${message}`, '_blank');
  };

  const handleCall = () => {
    reportContact('call');
    window.open(BUSINESS.phone.telLink, '_self');
  };

  return (
    // No top padding here: the page wrapper already clears the fixed navbar,
    // and a second pt-20 left a blank band across the first phone screen.
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 pt-2 pb-10 lg:py-8">
        {/* Three blocks placed explicitly. On phones they stack in source
            order — summary first — so a visitor from an ad sees the headline,
            the ad's promises and both contact buttons on the first screen
            instead of after the photo and a wall of thumbnails. On desktop
            the gallery keeps its column and the text sits beside it. */}
        <div className={`grid grid-cols-1 gap-6 lg:gap-8 lg:items-start ${hasImages ? 'lg:grid-cols-2' : 'max-w-3xl mx-auto'}`}>
          {/* Summary */}
          <div className={`space-y-4 ${hasImages ? 'lg:col-start-2 lg:row-start-1' : ''}`}>
            <div>
              <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2 lg:mb-4">
                {product.title}
              </h1>
              <p className="text-base lg:text-lg text-gray-600 leading-relaxed">
                {product.answer ?? product.description}
              </p>
              {product.price !== undefined && (
                <p className="mt-3 text-gray-900">
                  <span className="text-sm text-gray-600">يبدأ من </span>
                  <span className="text-xl font-semibold">{product.price}</span>
                  <span className="text-sm text-gray-600"> ريال للمتر المربع</span>
                </p>
              )}
              {/* The same delivery the Offer carries (BUSINESS.delivery). */}
              {product.price !== undefined && (
                <p className="mt-1 text-sm text-gray-600">
                  {BUSINESS.delivery.text} {BUSINESS.returns.text}
                </p>
              )}
            </div>

            <div className="flex flex-wrap gap-x-4 gap-y-1.5 rounded-xl border border-green-200 bg-green-50 px-4 py-3">
              {(product.highlights ?? ['معاينة وقياس مجانًا', 'تسليم داخل الرياض خلال 1 إلى 3 أيام', 'عرض سعر على الواتساب']).map((item) => (
                <span key={item} className="flex items-center gap-1.5 text-sm text-gray-800">
                  <span className="text-green-600">✓</span>
                  {item}
                </span>
              ))}
            </div>

            {/* Action Buttons — no entrance animation: they used to fade in
                a full second after load, right when ad visitors decide. */}
            {/* Call first: the owner reports that calls close orders while
                WhatsApp chats mostly take a price and go quiet. */}
            <div className="space-y-3">
              <button
                onClick={handleCall}
                className="w-full bg-blue-600 text-white py-4 px-6 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-300 flex items-center justify-center gap-2 shadow-lg"
              >
                <FaPhone className="w-5 h-5" />
                اتصال الآن
              </button>

              <button
                onClick={handleWhatsApp}
                className="w-full bg-green-600 text-white py-4 px-6 rounded-lg font-semibold hover:bg-green-700 transition-colors duration-300 flex items-center justify-center gap-2 shadow-lg"
              >
                <FaWhatsapp className="w-5 h-5" />
                اطلب عرض سعر على الواتساب
              </button>

              {product.answer && (
                <p className="text-center text-sm text-gray-700">
                  أرسل صورة المكان على الواتساب، ونرد عليك بعرض السعر.
                </p>
              )}

              {/* Where the shop is: an ad visitor sees a real showroom
                  before deciding to call. */}
              <a
                href={BUSINESS.geo.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 text-sm text-gray-600 hover:text-primary"
              >
                <FaMapMarkerAlt className="w-4 h-4 shrink-0 text-red-600" />
                المعرض: {BUSINESS.address.streetAddress}، {BUSINESS.address.addressLocality} · يومياً 9 ص – 10 م
              </a>
            </div>
          </div>

          {/* Images Section — skipped for products that have no photos of
              their own yet (the rubber pages). */}
          {hasImages && (
          <div className="space-y-3 lg:col-start-1 lg:row-start-1 lg:row-span-2">
            {/* Main slide: a photo with zoom, or a video */}
            <div className="relative aspect-square bg-white rounded-lg overflow-hidden shadow-md group">
              {current.kind === 'video' ? (
                <GalleryVideo key={current.file} file={current.file} title={current.title} />
              ) : (
                <div
                  className="relative w-full h-full cursor-zoom-in"
                  onMouseEnter={() => setIsZoomed(true)}
                  onMouseLeave={() => setIsZoomed(false)}
                  onMouseMove={handleImageHover}
                >
                  <Image
                    src={current.src}
                    alt={product.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className={`object-cover transition-transform duration-300 ${
                      isZoomed ? 'scale-150' : 'scale-100'
                    }`}
                    style={{
                      transformOrigin: isZoomed ? `${zoomPosition.x}% ${zoomPosition.y}%` : 'center'
                    }}
                    priority
                  />
                </div>
              )}

              {/* Navigation Arrows */}
              {slides.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    aria-label="السابق"
                    className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-black/50 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-black/70"
                  >
                    <FaChevronRight className="w-4 h-4" />
                  </button>
                  <button
                    onClick={nextImage}
                    aria-label="التالي"
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black/50 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-black/70"
                  >
                    <FaChevronLeft className="w-4 h-4" />
                  </button>
                </>
              )}

              {/* Counter: at the top on a video, clear of its controls */}
              <div className={`absolute right-2 bg-black/70 text-white px-2 py-1 rounded text-sm ${current.kind === 'video' ? 'top-2' : 'bottom-2'}`}>
                {selectedImageIndex + 1} / {slides.length}
              </div>
            </div>

            {/* Thumbnails: one horizontal strip. The old 4-per-row grid
                stacked up to four rows (13 photos on the carpet page) above
                everything else on a phone. */}
            {slides.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-1">
                {slides.map((slide, index) => (
                  <button
                    type="button"
                    key={index}
                    aria-label={slide.kind === 'video' ? `عرض الفيديو: ${slide.title}` : `عرض الصورة ${index + 1}`}
                    className={`relative w-16 h-16 lg:w-20 lg:h-20 shrink-0 bg-white rounded-lg overflow-hidden shadow-sm ${
                      selectedImageIndex === index ? 'ring-2 ring-blue-500' : ''
                    }`}
                    onClick={() => setSelectedImageIndex(index)}
                  >
                    <Image
                      src={slide.kind === 'video' ? `/furniture/${slide.file}.jpg` : slide.src}
                      alt={slide.kind === 'video' ? slide.title : `${product.title} - صورة ${index + 1}`}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                    {slide.kind === 'video' && (
                      <span className="absolute inset-0 flex items-center justify-center bg-black/25">
                        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-gray-900">
                          <FaPlay className="h-3 w-3 translate-x-px" />
                        </span>
                      </span>
                    )}
                  </button>
                ))}
              </div>
            )}

            {catalogs.length > 0 && (
              <a
                href="#catalogs"
                className="flex items-center justify-center gap-2 rounded-lg border border-primary bg-white px-4 py-3 font-semibold text-primary hover:bg-[#FCF9F3]"
              >
                <FaBookOpen className="h-4 w-4" />
                {catalogs.length > 1 ? `تصفّح كتالوجات الألوان (${catalogs.length})` : 'تصفّح كتالوج الألوان'}
              </a>
            )}
          </div>
          )}

          {/* Details */}
          <div className={`space-y-6 ${hasImages ? 'lg:col-start-2 lg:row-start-2' : ''}`}>
            {/* Features */}
            {product.features && (
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  المواصفات والمميزات
                </h3>
                <ul className="space-y-2">
                  {product.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-2 animate-slide-in" style={{ animationDelay: `${index * 0.1}s` }}>
                      <span className="text-green-600 mt-1">✓</span>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Detailed Description for SEO */}
            <SEOContent content={product.detailedDescription} title="الوصف التفصيلي" />
          </div>
        </div>

        {product.videos && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                '@context': 'https://schema.org',
                '@graph': product.videos.map((v) => ({
                  '@type': 'VideoObject',
                  name: v.title,
                  description: `${v.title} من العمودي للمفروشات بالرياض.`,
                  thumbnailUrl: `${BUSINESS.url}/furniture/${v.file}.jpg`,
                  contentUrl: `${BUSINESS.url}/furniture/${v.file}.mp4`,
                  uploadDate: `${v.uploaded ?? '2026-11-09'}T12:00:00+03:00`,
                  duration: `PT${v.seconds}S`,
                  publisher: { '@id': BUSINESS.id },
                })),
              }),
            }}
          />
        )}

        {catalogs.length > 0 && (
          <section id="catalogs" className="mt-10 scroll-mt-24">
            <div className="mb-6 flex items-end justify-between gap-4">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
                {catalogs.length > 1 ? 'كتالوجات الألوان والمواصفات' : 'كتالوج الألوان والمواصفات'}
              </h2>
              <Link href="/catalogs" className="shrink-0 font-semibold text-primary hover:underline">
                كل الكتالوجات
              </Link>
            </div>
            <CatalogShelf items={catalogs} layout="row" />
          </section>
        )}

        {sectionVideos.length > 0 && (
          <section className="mt-10">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">شاهد الموديلات بالفيديو</h2>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {sectionVideos.map((v) => (
                <VideoCard key={v.file} file={v.file} title={v.title} />
              ))}
            </div>
          </section>
        )}

        {product.rooms && (
          <section className="mt-10">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">حسب الغرفة والاستخدام</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {product.rooms.map((room) => (
                <div key={room.name} className="rounded-lg border border-gray-100 bg-white p-5 shadow-sm">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{room.name}</h3>
                  <p className="text-gray-700 leading-relaxed">{room.text}</p>
                  {room.link && (
                    <Link href={room.link.href} className="mt-2 inline-block font-semibold text-primary hover:underline">
                      {room.link.label}
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {product.faq && (
          <div className="mt-10">
            <FAQ items={product.faq} />
          </div>
        )}
      </div>

      {/* Add Custom CSS for animations */}
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes slideIn {
          from { opacity: 0; transform: translateX(-20px); }
          to { opacity: 1; transform: translateX(0); }
        }
        
        .animate-fade-in {
          animation: fadeIn 0.6s ease-out;
        }
        
        .animate-fade-in-delay {
          animation: fadeIn 0.6s ease-out 0.2s both;
        }
        
        .animate-fade-in-delay-2 {
          animation: fadeIn 0.6s ease-out 0.4s both;
        }
        
        .animate-fade-in-delay-3 {
          animation: fadeIn 0.6s ease-out 0.6s both;
        }
        
        .animate-fade-in-delay-4 {
          animation: fadeIn 0.6s ease-out 0.8s both;
        }
        
        .animate-fade-in-delay-5 {
          animation: fadeIn 0.6s ease-out 1s both;
        }
        
        .animate-fade-in-delay-6 {
          animation: fadeIn 0.6s ease-out 1.2s both;
        }
        
        .animate-slide-in {
          animation: slideIn 0.5s ease-out both;
        }
      `}</style>
    </div>
  );
}
