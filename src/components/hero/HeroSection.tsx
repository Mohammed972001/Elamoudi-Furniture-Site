import Image from "next/image";
import Link from "next/link";
import { BUSINESS } from "@/constants/business";

const WHATSAPP_TEXT = "السلام عليكم، أريد عرض سعر";

export default function HeroSection() {
  const whatsapp = `https://wa.me/${BUSINESS.phone.primary.replace("+", "")}?text=${encodeURIComponent(WHATSAPP_TEXT)}`;

  return (
    <section className="relative w-full min-h-[70vh] md:min-h-screen flex items-center">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/home/hero-lamset.webp"
          alt="العمودي للمفروشات - موكيت وسجاد وباركيه وأرضيات فاخرة في الرياض"
          fill
          className="object-cover object-center"
          priority={true}
          quality={75}
          sizes="100vw"
          placeholder="blur"
          blurDataURL="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzVFN0I2MyIvPjwvc3ZnPg=="
        />
        {/* Darker at the text side so the heading reads on the light photo */}
        <div className="absolute inset-0 bg-gradient-to-l from-black/75 via-black/50 to-black/25"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 w-full px-5 py-12 sm:px-6 lg:px-12">
        <div className="max-w-2xl">
          {/* Main Heading */}
          <h1 className="mb-5 text-4xl sm:text-5xl lg:text-7xl font-bold text-white leading-tight drop-shadow-lg">
            <span className="block text-emerald-200">العمودي للمفروشات</span>{" "}
            <span className="block">كل لمسة تبدأ</span>{" "}
            <span className="block text-carpet-gold">من الأرض</span>
          </h1>

          {/* Subtitle */}
          <p className="mb-8 text-lg sm:text-2xl lg:text-3xl text-gray-100 leading-relaxed drop-shadow">
            موكيت، باركيه، فينيل، عشب صناعي، ربل.
            <br />
            تصميمات وخامات تحول بيتك لقطعة فنية.
          </p>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-green-600 px-6 py-3.5 text-lg font-bold text-white shadow-lg transition-colors hover:bg-green-700"
            >
              اطلب عرض سعر على الواتساب
            </a>
            <Link
              href="/products"
              className="inline-flex items-center justify-center rounded-xl border-2 border-white/80 bg-white/10 px-6 py-3.5 text-lg font-bold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
            >
              تصفح المنتجات
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
