import { useState, type ReactNode } from 'react';
import { Check, ChevronLeft, MapPin, Phone, Share2 } from 'lucide-react';

/* ==========================================================================
   إعدادات الصفحة والروابط — عدّل القيم هنا بسهولة دون تغيير بقية الكود
   ========================================================================== */
const SITE_CONFIG = {
  // ضع رابط صورة الشعار الرسمي هنا (مثال: "/logo.png")، أو اتركه فارغاً لاستخدام أيقونة الساعة الذهبية
  logoUrl: '',
  brandNameAr: 'الإتحـاد للساعات',
  brandNameEn: 'ALETIHAD WATCHES',
  welcomeText: 'أناقة تليق بوقتك.. أهلاً بكم',
  address: 'صنعاء - باب السلام - جوار سوق جار الله',
  links: {
    whatsapp: 'https://wa.me/967775339010',
    instagram: 'https://www.instagram.com/et_ih_ad?dmpr=czN0MzMzdWw5MDlo',
    facebook: 'https://www.facebook.com/share/1cZzWgbceM/',
    tiktok: 'https://www.tiktok.com/@et_ih__ad?_r=1&_t=ZS-9C9CXLvHJo4',
  },
  phones: [
    { display: '784777400', href: 'tel:+967784777400' },
    { display: '775339010', href: 'tel:+967775339010' },
  ],
};

interface SocialLinkItem {
  id: string;
  title: string;
  subtitle: string;
  href: string;
  icon: ReactNode;
}

function GoldWatchLogo() {
  const ticks = Array.from({ length: 12 }, (_, i) => i * 30);

  return (
    <svg
      viewBox="0 0 120 120"
      className="h-20 w-20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="شعار الإتحاد للساعات"
    >
      <defs>
        <linearGradient id="goldEmblem" x1="20" y1="12" x2="100" y2="108" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F5E6B8" />
          <stop offset="48%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#9A762F" />
        </linearGradient>
      </defs>

      {/* Top & bottom classic lugs */}
      <path
        d="M45 27L48 12.5C48.3 11.1 49.5 10 51 10H69C70.5 10 71.7 11.1 72 12.5L75 27"
        stroke="url(#goldEmblem)"
        strokeWidth="2.4"
        strokeLinejoin="round"
        fill="rgba(184, 150, 82, 0.14)"
      />
      <path
        d="M45 93L48 107.5C48.3 108.9 49.5 110 51 110H69C70.5 110 71.7 108.9 72 107.5L75 93"
        stroke="url(#goldEmblem)"
        strokeWidth="2.4"
        strokeLinejoin="round"
        fill="rgba(184, 150, 82, 0.14)"
      />

      {/* Crown */}
      <rect x="94.5" y="54.5" width="6" height="11" rx="2" fill="url(#goldEmblem)" />

      {/* Watch bezel */}
      <circle cx="60" cy="60" r="35" fill="#461115" stroke="url(#goldEmblem)" strokeWidth="3.2" />
      <circle cx="60" cy="60" r="30" stroke="url(#goldEmblem)" strokeWidth="0.95" strokeOpacity="0.6" />

      {/* 12 hour markers */}
      {ticks.map((angle) => {
        const isCardinal = angle % 90 === 0;
        return (
          <line
            key={angle}
            x1="60"
            y1={isCardinal ? 32.5 : 34.2}
            x2="60"
            y2={isCardinal ? 38.5 : 37.2}
            stroke="url(#goldEmblem)"
            strokeWidth={isCardinal ? 2.2 : 1.2}
            strokeLinecap="round"
            transform={`rotate(${angle} 60 60)`}
          />
        );
      })}

      {/* 10:10 watch hands */}
      <path d="M60 60L47.5 49" stroke="url(#goldEmblem)" strokeWidth="3" strokeLinecap="round" />
      <path d="M60 60L75.5 44.5" stroke="#F5E6B8" strokeWidth="2.1" strokeLinecap="round" />
      <circle cx="60" cy="60" r="3.2" fill="url(#goldEmblem)" />
      <circle cx="60" cy="60" r="1.2" fill="#461115" />
    </svg>
  );
}

function IslamicGeometricCorner({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 360 360"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g stroke="#B89652" strokeLinecap="round" strokeLinejoin="round">
        {/* Concentric geometric rosette / 8-pointed Islamic star motif */}
        <circle cx="180" cy="180" r="165" strokeWidth="1" strokeOpacity="0.55" />
        <circle cx="180" cy="180" r="142" strokeWidth="0.85" strokeDasharray="4 8" strokeOpacity="0.55" />
        <circle cx="180" cy="180" r="112" strokeWidth="1" strokeOpacity="0.5" />
        <circle cx="180" cy="180" r="68" strokeWidth="0.85" strokeOpacity="0.45" />

        {/* 8-pointed star (Rub el Hizb) rotated layers */}
        <rect x="85" y="85" width="190" height="190" strokeWidth="1" strokeOpacity="0.5" />
        <rect
          x="85"
          y="85"
          width="190"
          height="190"
          strokeWidth="1"
          strokeOpacity="0.5"
          transform="rotate(45 180 180)"
        />
        <rect
          x="108"
          y="108"
          width="144"
          height="144"
          strokeWidth="0.9"
          strokeOpacity="0.45"
          transform="rotate(22.5 180 180)"
        />
        <rect
          x="108"
          y="108"
          width="144"
          height="144"
          strokeWidth="0.9"
          strokeOpacity="0.45"
          transform="rotate(67.5 180 180)"
        />

        {/* Petal arcs around center */}
        {Array.from({ length: 8 }, (_, idx) => (
          <path
            key={idx}
            d="M180 42 C202 92, 202 126, 180 180 C158 126, 158 92, 180 42 Z"
            strokeWidth="0.85"
            strokeOpacity="0.4"
            transform={`rotate(${idx * 45} 180 180)`}
          />
        ))}
      </g>
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
      <path d="M12.03 2C6.51 2 2.02 6.48 2.02 12c0 1.77.46 3.49 1.34 5.01L2 22l5.13-1.34A9.96 9.96 0 0 0 12.03 22c5.52 0 10-4.48 10-10S17.55 2 12.03 2Zm0 18.23c-1.53 0-3.03-.41-4.33-1.19l-.31-.18-3.04.8.81-2.96-.2-.32A8.2 8.2 0 0 1 3.79 12c0-4.54 3.7-8.23 8.24-8.23 4.54 0 8.23 3.69 8.23 8.23 0 4.54-3.69 8.23-8.23 8.23Zm4.51-6.17c-.25-.12-1.46-.72-1.69-.8-.22-.08-.39-.12-.55.12-.17.25-.64.8-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.15-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.42h-.47c-.17 0-.43.06-.66.31-.23.25-.86.85-.86 2.06 0 1.22.88 2.39 1.01 2.56.12.16 1.74 2.66 4.22 3.73.59.25 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.46-.6 1.67-1.17.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.29Z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2.75" y="2.75" width="18.5" height="18.5" rx="5.2" />
      <circle cx="12" cy="12" r="4.1" />
      <circle cx="17.35" cy="6.65" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
      <path d="M13.5 21v-8.1h2.72l.41-3.16H13.5V7.72c0-.91.25-1.54 1.56-1.54h1.67V3.36A22.7 22.7 0 0 0 14.3 3c-2.41 0-4.05 1.47-4.05 4.16v2.58H7.53v3.16h2.72V21h3.25Z" />
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
      <path d="M19.32 6.84A4.9 4.9 0 0 1 15.6 2.8V2.5h-3.17v12.83a2.65 2.65 0 1 1-1.88-2.53V9.57a5.83 5.83 0 1 0 5.05 5.78V8.89a8.02 8.02 0 0 0 4.65 1.48V7.23c-.32 0-.63-.13-.93-.39Z" />
    </svg>
  );
}

const SOCIAL_ITEMS: SocialLinkItem[] = [
  {
    id: 'whatsapp',
    title: 'واتس آب',
    subtitle: 'مراسلة الإتحاد للساعات والطلب المباشر',
    href: SITE_CONFIG.links.whatsapp,
    icon: <WhatsAppIcon />,
  },
  {
    id: 'instagram',
    title: 'إنستغرام',
    subtitle: 'أحدث الصور والموديلات',
    href: SITE_CONFIG.links.instagram,
    icon: <InstagramIcon />,
  },
  {
    id: 'facebook',
    title: 'فيسبوك',
    subtitle: 'عروضنا ومنشوراتنا الرسمية',
    href: SITE_CONFIG.links.facebook,
    icon: <FacebookIcon />,
  },
  {
    id: 'tiktok',
    title: 'تيك توك',
    subtitle: 'شاهد الساعات على الطبيعة للفيديو',
    href: SITE_CONFIG.links.tiktok,
    icon: <TikTokIcon />,
  },
];

export default function App() {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const shareUrl = window.location.href;
    const shareData = {
      title: `${SITE_CONFIG.brandNameAr} | ${SITE_CONFIG.brandNameEn}`,
      text: SITE_CONFIG.welcomeText,
      url: shareUrl,
    };

    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share(shareData);
        return;
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          return;
        }
      }
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = shareUrl;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }

    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  return (
    <div className="relative flex min-h-dvh flex-col items-center justify-center overflow-x-clip px-4 py-8 sm:px-6 sm:py-12">
      {/* زخرفة إسلامية/هندسية خفيفة جداً وشفافة في الزاوية العلوية اليمنى */}
      <IslamicGeometricCorner className="pointer-events-none fixed -top-28 -right-28 h-[310px] w-[310px] opacity-[0.14] sm:h-[390px] sm:w-[390px]" />

      {/* زخرفة إسلامية/هندسية خفيفة جداً وشفافة في الزاوية السفلية اليسرى */}
      <IslamicGeometricCorner className="pointer-events-none fixed -bottom-28 -left-28 h-[310px] w-[310px] opacity-[0.14] sm:h-[390px] sm:w-[390px]" />

      {/* البطاقة المتمركزة في المنتصف */}
      <main className="relative z-10 w-full max-w-[440px]">
        {/* زر مشاركة البطاقة في أعلى الصفحة */}
        <div className="animate-rise mb-2 flex justify-end">
          <button
            type="button"
            onClick={handleShare}
            aria-label="مشاركة البطاقة أو نسخ الرابط"
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border border-[#C5A565] bg-[#FBF8F1] px-3.5 py-2 text-[0.84rem] font-bold text-[#5C191E] shadow-[0_4px_12px_-6px_rgba(92,25,30,0.18)] transition-all duration-150 hover:-translate-y-0.5 hover:border-[#B89652] hover:bg-[#FFFDF8] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C191E]"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 shrink-0 text-[#5C191E]" aria-hidden="true" />
                <span className="whitespace-nowrap">تم نسخ الرابط</span>
              </>
            ) : (
              <>
                <Share2 className="h-4 w-4 shrink-0 text-[#B89652]" aria-hidden="true" />
                <span className="whitespace-nowrap">مشاركة</span>
              </>
            )}
          </button>
        </div>

        {/* الشعار والهوية */}
        <header className="animate-rise flex flex-col items-center text-center">
          <div className="mb-5 flex h-28 w-28 items-center justify-center rounded-full border-[3px] border-[#B89652] bg-[#5C191E] p-1.5 shadow-[0_12px_28px_-10px_rgba(92,25,30,0.45)] sm:h-32 sm:w-32">
            <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-full border border-[#B89652]/45">
              {SITE_CONFIG.logoUrl ? (
                <img
                  src={SITE_CONFIG.logoUrl}
                  alt={SITE_CONFIG.brandNameAr}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              ) : (
                <GoldWatchLogo />
              )}
            </div>
          </div>

          <h1 className="font-display text-[2.05rem] font-bold leading-snug text-[#5C191E] sm:text-[2.35rem]">
            {SITE_CONFIG.brandNameAr}
          </h1>

          <p className="mt-1 text-[0.78rem] font-bold uppercase tracking-[0.26em] text-[#9A762F] sm:text-[0.82rem]">
            {SITE_CONFIG.brandNameEn}
          </p>

          <p className="mt-2.5 text-[1.02rem] font-semibold text-[#5C191E]/85 sm:text-[1.08rem]">
            {SITE_CONFIG.welcomeText}
          </p>
        </header>

        {/* أزرار التواصل التفاعلية */}
        <nav aria-label="روابط التواصل الرسمية" className="mt-7 flex flex-col gap-3.5">
          {SOCIAL_ITEMS.map((item, idx) => (
            <a
              key={item.id}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`animate-rise delay-${idx + 1} bio-card-item group flex min-h-[72px] w-full items-center gap-3.5 rounded-2xl px-4 py-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C191E]`}
            >
              {/* أيقونة دائرية عنابية على اليمين */}
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#5C191E] text-[#F6F2EA] shadow-sm transition-transform duration-200 group-hover:scale-105">
                {item.icon}
              </span>

              {/* النص في المنتصف */}
              <span className="min-w-0 flex-1 text-center">
                <span className="block text-[1.02rem] font-bold leading-snug text-[#5C191E]">
                  {item.title}
                </span>
                <span className="mt-0.5 block text-[0.8rem] font-medium leading-snug text-[#6E5649]">
                  {item.subtitle}
                </span>
              </span>

              {/* سهم (<) على اليسار */}
              <ChevronLeft
                className="h-5 w-5 shrink-0 text-[#B89652] transition-transform duration-200 group-hover:-translate-x-1 group-hover:text-[#5C191E]"
                aria-hidden="true"
              />
            </a>
          ))}
        </nav>

        {/* بطاقة العنوان وأرقام الاتصال في الأسفل */}
        <footer className="animate-rise delay-5 mt-6">
          <div className="rounded-2xl border border-[#C5A565] bg-[#FBF8F1] px-4 py-4 shadow-[0_6px_18px_-8px_rgba(92,25,30,0.1)]">
            {/* السطر الأول: أيقونة موقع عنابية ونص العنوان */}
            <div className="flex items-center justify-center gap-2 text-center">
              <MapPin className="h-[18px] w-[18px] shrink-0 text-[#5C191E]" aria-hidden="true" />
              <p className="text-[0.88rem] font-bold leading-relaxed text-[#5C191E] sm:text-[0.92rem]">
                {SITE_CONFIG.address}
              </p>
            </div>

            {/* السطر الثاني: زرين صغيرين بلون عنابي داكن ونص أبيض للاتصال المباشر */}
            <div className="mt-3.5 flex flex-wrap items-center justify-center gap-3">
              {SITE_CONFIG.phones.map((phone) => (
                <a
                  key={phone.display}
                  href={phone.href}
                  className="call-pill-btn inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-4 py-2 text-[0.92rem] font-bold tracking-wide focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B89652]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-white" aria-hidden="true" />
                  <span dir="ltr" className="tabular-nums">
                    {phone.display}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
