import { ContainerSection } from "@/types";

// Card pictures are one AI-made studio set (public/images/cards), by the user's order (2026-12-26).
// The real photos stay in each product page's gallery.
export const containerSections: ContainerSection[] = [
  {
    id: "categorys-main",
    title: "فئات الموكيت والمفروشات",
    items: [
      {
        id: "Mosque carpets",
        name: "موكيت مساجد",
        image: "/images/cards/mosque-carpet.webp",
        href: "/products/mosque-carpets",
      },
      {
        id: "office-flooring",
        name: "ارضيات مكتبية",
        image: "/images/cards/office-carpet-tiles.webp",
        href: "/products/office-flooring",
      },
      {
        id: "water-resistant-carpet",
        name: "باركيه ضد الماء",
        image: "/images/cards/spc-planks.webp",
        href: "/products/water-resistant-carpet",
      },
      {
        id: "artificial-grass",
        name: "العشب الصناعي",
        image: "/images/cards/artificial-grass.webp",
        href: "/products/artificial-grass",
      },
      {
        id: "vinyl-roll",
        name: "ارضيات فينيل رول",
        image: "/images/cards/vinyl-roll.webp",
        href: "/products/vinyl-roll",
      },
      {
        id: "parket",
        name: "ارضيات باركيه",
        image: "/images/cards/parquet-planks.webp",
        href: "/products/parket",
      },
      {
        id: "mokite",
        name: "موكيت",
        image: "/images/cards/home-carpet.webp",
        href: "/products/mokite",
      },
      {
        id: "turky-mshager",
        name: "تركي مشجر",
        image: "/images/cards/patterned-carpet.webp",
        href: "/products/turky-mshager",
      },
      {
        id: "hospital-flooring",
        name: "ارضيات مستشفيات",
        image: "/images/cards/hospital-vinyl.webp",
        href: "/products/hospital-flooring",
      },
    ]
    
  },
  {
    id: "garden-services",
    title: "حوّل حديقتك إلى واحة جميلة",
    items: [
      {
        id: "shlal",
        name: "شلالات ونوافير تنبض بالحياة",
        image: "/images/cards/waterfall.webp",
        href: "/products/shlal",
      },
      {
        id: "planets",
        name: "زرع منسق وجاهز للتزيين",
        image: "/images/cards/plants.webp",
        href: "/products/planets",
      },

    ]
  },
  {
    id: "rubber-flooring",
    title: "أرضيات مطاطية (ربل)",
    items: [
      {
        id: "gym-rubber",
        name: "ربل جيم وصالات رياضية",
        image: "/images/cards/gym-rubber.webp",
        href: "/products/gym-rubber",
      },
      {
        id: "horse-rubber",
        name: "ربل خيل وإسطبلات",
        image: "/images/cards/horse-rubber.webp",
        href: "/products/horse-rubber",
      },
      {
        id: "bathroom-rubber",
        name: "ربل حمامات مانع للانزلاق",
        image: "/images/cards/bathroom-rubber.webp",
        href: "/products/bathroom-rubber",
      },
    ]
  },
  {
    id: "wall-cladding",
    title: "تكسيات الجدران والواجهات",
    items: [
      {
        id: "wpc-cladding",
        name: "خشب بلاستيك WPC وديكنج",
        image: "/images/cards/wpc-panels.webp",
        href: "/products/wpc-cladding",
      },
      {
        id: "soft-stone",
        name: "حجر مرن (سوفت ستون)",
        image: "/images/cards/soft-stone.webp",
        href: "/products/soft-stone",
      },
    ]
  },
  {
    id: "curtains-collection",
    title: "ستائر أنيقة لجميع المساحات",
    items: [
      {
        // One card for the whole range: the shop has no photo per curtain type yet.
        id: "curtains",
        name: "ستائر للبيوت والمكاتب",
        image: "/images/cards/curtains.webp",
        href: "/products/curtains",
        description: "تواصل معنا لمعرفة أنواع الستائر وألوانها المتاحة، وأرسل مقاسات النوافذ على الواتساب."
      }
    ]
  }
,
  {
    id: "home-furniture",
    title: "كنب ومجالس وستائر",
    items: [
      {
        // Bedrooms get a card once their photos arrive; the real photos and videos are on the product pages.
        id: "modern-sofas",
        name: "كنب مودرن وزاوية",
        image: "/images/cards/modern-sofa.webp",
        href: "/products/modern-sofas",
        description: "أطقم كنب مودرن وكنب زاوية للصالات والمجالس."
      },
      {
        id: "classic-majlis",
        name: "مجالس كلاسيك",
        image: "/images/cards/classic-majlis.webp",
        href: "/products/classic-majlis",
        description: "كنب وكراسي بإطارات خشب، ومجالس بيج."
      },
      {
        id: "curtains-home",
        name: "ستائر",
        image: "/images/cards/curtains.webp",
        href: "/products/curtains",
        description: "ستائر للمجالس وغرف النوم، والقياس مجانًا داخل الرياض."
      }
    ]
  }
];

export const getContainerById = (id: string): ContainerSection | undefined => {
  return containerSections.find(container => container.id === id);
};

export const getItemById = (itemId: string): ContainerSection['items'][0] | undefined => {
  for (const container of containerSections) {
    const item = container.items.find(item => item.id === itemId);
    if (item) return item;
  }
  return undefined;
}; 