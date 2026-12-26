import Link from 'next/link';
import Image from 'next/image';
import { FaSnapchat, FaTelegram } from "react-icons/fa6";
import { NavigationSection } from '@/types';
import { BUSINESS } from '@/constants/business';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const navigationLinks: NavigationSection[] = [

    {
      title: "معلومات",
      description: "العمودي للمفروشات هو وجهتك الأولى لحلول الأرضيات والمفروشات الفاخرة، حيث نقدم تشكيلة واسعة من الموكيت والسجاد بأعلى المواصفات العالمية. نحن نحرص على تلبية احتياجات جميع القطاعات بأفضل الأسعار وأعلى جودة، مع تقديم خدمات متميزة لما بعد البيع، وفريق متخصص جاهز لخدمتك وزيارتك أينما كنت",
      links: []
    },
    {
      title: "من نحن",
      links: [
        { name: "من نحن", href: "/about" },
        { name: "اتصل بنا", href: "/contact" },
        { name: "آراء العملاء", href: "/reviews" },
      ]
    },
    {
      title: "الأقسام الشائعة", 
      links: [
        { name: "الموكيت والسجاد", href: "/carpets" },
        { name: "الديكور والإكسسوارات", href: "/decor" },
        { name: "كنب ومجالس وستائر", href: "/furniture" },
        { name: "العشب الصناعي", href: "/products/artificial-grass" },
        { name: "ربل جيم", href: "/products/gym-rubber" },
        { name: "ربل حمامات", href: "/products/bathroom-rubber" },
        { name: "ربل خيل", href: "/products/horse-rubber" },
        { name: "أرضيات فوم", href: "/products/foam-flooring" },
        { name: "خشب بلاستيك WPC", href: "/products/wpc-cladding" },
        { name: "حجر مرن", href: "/products/soft-stone" },
        { name: "الكتالوجات", href: "/catalogs" },
        { name: "جميع المنتجات", href: "/products" },
      ]
    },
  
   
  ];

  const socialLinks = [
    { 
      icon: (
        <Image 
          src="/home/x.svg" 
          alt="X"
          width={40}
          height={20}
        />
      ), 
      href: "https://x.com/Khaled1985357",
      name: "X (Twitter)"
    },
    { 
      icon: (
        <Image 
          src="/home/tiktok.svg" 
          alt="TikTok"
          width={40}
          height={20}
        />
      ), 
      href: "http://tiktok.com/@khaled.el.fannan", 
      name: "TikTok" 
    },
    { 
      icon: (
        <FaSnapchat className="w-10 h-5 text-current" style={{ width: '40px', height: '20px' }} />
      ), 
      href: "https://www.snapchat.com/@bwmhmdkhld27921?share_id=bTtYHG6pb1w&locale=ar-AE", 
      name: "Snapchat" 
    },
    { 
      icon: (
        <FaTelegram className="w-10 h-5 text-current" style={{ width: '40px', height: '20px' }} />
      ), 
      href: `https://t.me/${BUSINESS.phone.primary}`, 
      name: "Telegram" 
    },
  ];

  return (
    <footer className="bg-primary text-white">
      <div className="max-w-7xl mx-auto px-4 py-8 lg:py-12">
        {/* Mobile Layout */}
        <div className="block lg:hidden">
          {/* Logo and Contact */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              <div className="w-12 h-12 flex items-center justify-center ml-3">
                <Image 
                 src="/NavBar/NavbarIcone.svg"
                  alt="العمودي للمفروشات" 
                  width={48} 
                  height={48}
                  className="rounded-full"
                />
              </div>
              <h2 className="text-2xl font-bold">العمودي للمفروشات</h2>
            </div>
            
            <div className="space-y-3">
              <a href={BUSINESS.phone.telLink} className="flex items-center justify-center text-lg" dir="ltr">
                <Image 
                  src="/home/phon.svg" 
                  alt="هاتف"
                  width={20}
                  height={20}
                  className="ml-2"
                />
                   {BUSINESS.phone.displayIntl}
              </a>
            </div>
          </div>

          {/* Navigation Links - Mobile */}
          <div className="grid grid-cols-1 gap-6 mb-8">
            {navigationLinks.map((section, index) => (
              <div key={index} className="text-center">
                <h3 className="font-semibold text-lg mb-3">{section.title}</h3>
                {section.description ? (
                  <p className="text-gray-200 text-sm leading-relaxed max-w-sm mx-auto">
                    {section.description}
                  </p>
                ) : (
                  <ul className="space-y-2">
                    {section.links.map((link, linkIndex) => (
                      <li key={linkIndex}>
                        <Link 
                          href={link.href}
                          className="text-gray-200 hover:text-white transition-colors text-base"
                        >
                          {link.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Desktop Layout */}
        <div className="hidden lg:grid lg:grid-cols-4 lg:gap-8">
          {/* Logo and Contact - Desktop */}
          <div className="text-right">
            <div className="flex items-center mb-6">
            <div className="w-10 h-12 flex items-center justify-center">
                <Image 
                   src="/NavBar/NavbarIcone.svg"
                  alt="العمودي للمفروشات" 
                  width={48} 
                  height={48}
                  className=" "
                />
              </div>
              <h2 className="text-2xl font-bold mr-3">العمودي للمفروشات</h2>
              
            </div>
            
            <div className="space-y-4">
              <a href={BUSINESS.phone.telLink} className="flex items-center justify-start text-lg" dir="ltr">
              <Image 
                  src="/home/phon.svg" 
                  alt="هاتف"
                  width={30}
                  height={20}
                  className="ml-2"
                />
               {BUSINESS.phone.displayIntl}
              </a>
            </div>
          </div>

          {/* Navigation Links - Desktop */}
          {navigationLinks.map((section, index) => (
            <div key={index} className="text-right">
              <h3 className="font-semibold text-lg mb-6">{section.title}</h3>
              {section.description ? (
                <p className="text-gray-200 text-sm leading-relaxed max-w-xs">
                  {section.description}
                </p>
              ) : (
                <ul className="space-y-3">
                  {section.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <Link 
                        href={link.href}
                        className="text-gray-200 hover:text-white transition-colors text-base"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-gray-400 my-8"></div>

        {/* Bottom Section */}
        <div className="flex flex-col lg:flex-row justify-between items-center space-y-4 lg:space-y-0">
       

          {/* Social Media Icons */}
          <div className="flex items-center space-x-8 space-x-reverse">
            {socialLinks.map((social, index) => (
              <a 
                key={index}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-14 h-10  bg-opacity-20 rounded-full flex items-center justify-center hover:bg-opacity-30 transition-all text-white"
                aria-label={social.name}
              >
                {social.icon}
              </a>
            ))}
          </div>
             {/* Copyright */}
             <div className="text-center lg:text-right">
            <p className="text-gray-200 text-sm">
              جميع الحقوق محفوظة ©   العمودي للمفروشات  {currentYear}
            </p>
            {/* Agency credit. data-credit keeps the contact tracker off it: this chat is not a lead. */}
            <a
              href="https://www.digitalizing-tech.com"
              target="_blank"
              rel="nofollow noopener"
              dir="ltr"
              data-credit
              className="mt-1 inline-block text-gray-300 text-sm transition-colors hover:text-white"
            >
              Powered by Digitalizing Tech
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer; 