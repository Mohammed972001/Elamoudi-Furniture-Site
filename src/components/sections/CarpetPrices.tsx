import Link from "next/link";
import { productsDetails } from "@/data/products";

/**
 * The home page's carpet block: each type, its starting price and its page. Prices come from the
 * product data, so they always match the product pages. The full guide lives on /carpets.
 */

const TYPES = [
  { id: "mokite", name: "موكيت المنازل", text: "لغرف النوم والصالات والمجالس، بألوان متعددة." },
  { id: "turky-mshager", name: "موكيت تركي مشجر", text: "بنقوش وألوان للمجالس وغرف الضيوف." },
  { id: "mosque-carpets", name: "موكيت المساجد", text: "للمساجد والمصليات، مع البيع بالجملة." },
  { id: "office-flooring", name: "بلاط موكيت المكاتب", text: "مربعات موكيت للمكاتب والشركات." },
];

const priceOf = (id: string) => productsDetails.find((p) => p.id === id)?.price;

export default function CarpetPrices() {
  return (
    <section className="py-12 px-4">
      <div className="mx-auto max-w-4xl">
        <h2 className="mb-4 text-center text-2xl font-bold text-primary md:text-3xl">
          موكيت وسجاد في الرياض: الأنواع والأسعار
        </h2>
        <p className="mx-auto mb-8 max-w-2xl text-center leading-relaxed text-gray-700">
          نورّد الموكيت ونركّبه في الرياض من محلنا في حراج بن قاسم. المعاينة والقياس مجانًا داخل
          الرياض، والتركيب يُحسب بالمتر، والتسليم خلال 1 إلى 3 أيام.
        </p>
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {TYPES.map(({ id, name, text }) => {
            const price = priceOf(id);
            return (
              <li key={id}>
                <Link
                  href={`/products/${id}`}
                  className="flex h-full items-center justify-between gap-4 rounded-xl bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
                >
                  <span>
                    <span className="block text-lg font-bold text-gray-900">{name}</span>
                    <span className="mt-1 block text-gray-600">{text}</span>
                  </span>
                  <span className="shrink-0 text-center font-semibold text-primary">
                    {price ? (
                      <>
                        <span className="block text-sm font-normal text-gray-600">يبدأ من</span>
                        {price} ريال/م²
                      </>
                    ) : (
                      "حسب النقشة"
                    )}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
        <p className="mt-6 text-center leading-loose text-gray-700">
          <Link href="/carpets" className="font-semibold text-primary hover:underline">
            كل أنواع الموكيت وأسعار المتر
          </Link>
          <span aria-hidden="true"> · </span>
          <Link href="/articles/تركيب-الموكيت-في-الرياض" className="font-semibold text-primary hover:underline">
            خطوات تركيب الموكيت ومدته
          </Link>
        </p>
      </div>
    </section>
  );
}
