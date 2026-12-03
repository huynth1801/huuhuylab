import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { LocalBusinessSolutions } from "@/components/LocalBusinessSolutions";
import { ProcessBuildLog } from "@/components/ProcessBuildLog";
import { EngagementContact } from "@/components/EngagementContact";
import { MobileNav } from "@/components/MobileNav";
import {
  FAQ_ITEMS,
  FinalCallToAction,
  FrequentlyAskedQuestions,
  LocalUseCases,
  ProjectProof,
  StarterPackages,
  StudioServices,
} from "@/components/StudioSections";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL
  ? new URL(process.env.NEXT_PUBLIC_SITE_URL).toString().replace(/\/$/, "")
  : undefined;

const businessSchema = {
  "@context": "https://schema.org",
  "@type": ["ProfessionalService", "LocalBusiness"],
  name: "Huu Huy Lab",
  ...(SITE_URL ? { url: SITE_URL, image: `${SITE_URL}/showcase/logistics.png` } : {}),
  description:
    "Thiết kế website, phần mềm quản lý và ứng dụng cho doanh nghiệp địa phương tại Vĩnh Long và ĐBSCL.",
  telephone: "+84782882729",
  email: "huuhuy1801@gmail.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Ấp Hoà Ninh, xã An Bình",
    addressLocality: "An Bình",
    addressRegion: "Vĩnh Long",
    addressCountry: "VN",
  },
  areaServed: [
    { "@type": "City", name: "Vĩnh Long" },
    { "@type": "AdministrativeArea", name: "Bến Tre" },
    { "@type": "AdministrativeArea", name: "Trà Vinh" },
    { "@type": "AdministrativeArea", name: "Đồng bằng sông Cửu Long" },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_ITEMS.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Trang chủ",
      ...(SITE_URL ? { item: SITE_URL } : {}),
    },
  ],
};

const structuredData = [businessSchema, faqSchema, breadcrumbSchema];

function RiverIllustration() {
  return (
    <svg className="river-illustration" viewBox="0 0 640 300" fill="none" aria-hidden="true">
      <path d="M18 248C135 241 150 136 269 140c88 3 109 83 198 65 59-12 90-53 155-87" />
      <path d="M0 278c117-6 164-118 269-115 92 3 117 67 197 51 71-15 109-66 174-92" />
      <path d="M30 216c105-10 133-103 240-102 91 0 117 98 206 75 54-14 90-49 140-72" />
      <path d="M154 267c32-21 51-43 76-68m154 54c20-17 32-35 47-53m-98-82c20-18 37-30 60-40" />
    </svg>
  );
}

export default function HomePage() {
  return (
    <div className="site-shell">
        <a href="#main-content" className="skip-link">Bỏ qua điều hướng</a>

        <header className="site-header">
          <div className="header-inner content-width">
            <a href="#top" className="brand-lockup" aria-label="Huu Huy Lab, về đầu trang">
              <span className="brand-mark" aria-hidden="true">HH</span>
              <span className="brand-name">Huu Huy Lab</span>
            </a>
            <nav className="desktop-nav" aria-label="Điều hướng chính">
              <a href="#vi-sao-can-website">Nỗi đau</a>
              <a href="#dich-vu">Dịch vụ</a>
              <a href="#quy-trinh">Cách làm</a>
              <a href="#bang-gia">Chi phí</a>
              <a href="#du-an">Minh họa</a>
            </nav>
            <a href="#lien-he" className="header-contact">
              Trao đổi <ArrowUpRight aria-hidden="true" />
            </a>
            <MobileNav />
          </div>
        </header>

        <main id="main-content">
          <section id="top" className="hero-section">
            <RiverIllustration />
            <div className="content-width hero-layout">
              <div className="hero-copy">
                <p className="eyebrow">Đội ngũ làm phần mềm tại Vĩnh Long</p>
                <h1>Thiết kế website &amp; phần mềm tại Vĩnh Long</h1>
                <p className="hero-promise">
                  Làm rõ phạm vi, báo giá trước, thanh toán từng mốc. Nói chuyện trực tiếp với
                  người làm, hỗ trợ bằng tiếng Việt.
                </p>
                <div className="hero-actions">
                  <a href="https://zalo.me/0782882729" className="button button-terracotta">
                    Trao đổi qua Zalo
                    <ArrowUpRight aria-hidden="true" />
                  </a>
                  <a href="#du-an" className="button button-outline">
                    Xem minh họa <ArrowDown aria-hidden="true" />
                  </a>
                </div>
                <p className="hero-footnote">
                  Không biết cần làm gì trước? Kể quy trình hiện tại, cùng tìm bước nhỏ nhất.
                </p>
              </div>
              <figure className="hero-visual">
                <div className="hero-image-wrap">
                  <Image
                    src="/mekong-linocut.svg"
                    alt="Minh họa nét khắc miền Tây với dòng sông, hàng dừa, vườn cây và chiếc xuồng"
                    fill
                    preload
                    sizes="(max-width: 800px) 100vw, 55vw"
                    className="hero-image"
                  />
                  <div className="image-stamp">
                    <span>Minh họa</span>
                    <span>01 / 04</span>
                  </div>
                </div>
                <figcaption>
                  Một nơi kể rõ sản phẩm, mùa vụ và cách đặt hàng của cơ sở miền Tây.
                </figcaption>
                <div className="hero-local-note">
                  <span className="local-dot" />
                  <span>Gặp trực tiếp: Ấp Hoà Ninh, xã An Bình, tỉnh Vĩnh Long</span>
                </div>
              </figure>
            </div>
            <a href="#vi-sao-can-website" className="hero-scroll" aria-label="Cuộn đến phần nỗi đau">
              <span>Cuộn để xem</span><ArrowDown aria-hidden="true" />
            </a>
          </section>

          <LocalBusinessSolutions />
          <StudioServices />
          <LocalUseCases />
          <ProcessBuildLog />
          <StarterPackages />
          <ProjectProof />
          <FrequentlyAskedQuestions />
          <FinalCallToAction />
          <EngagementContact />
        </main>

        <footer className="site-footer">
          <div className="content-width footer-main">
            <div className="footer-brand">
              <a href="#top" className="brand-lockup">
                <span className="brand-mark" aria-hidden="true">HH</span>
                <span className="brand-name">Huu Huy Lab</span>
              </a>
              <p>Thiết kế website Vĩnh Long, phần mềm quản lý và outsource phần mềm cho doanh nghiệp ĐBSCL.</p>
            </div>
            <div className="footer-contact">
              <p><strong>Điện thoại:</strong> <a href="tel:+84782882729">0782882729</a></p>
              <p><strong>Email:</strong> <a href="mailto:huuhuy1801@gmail.com">huuhuy1801@gmail.com</a></p>
              <p><strong>Địa chỉ:</strong> Ấp Hoà Ninh, xã An Bình, tỉnh Vĩnh Long</p>
            </div>
            <nav className="footer-regions" aria-label="Khu vực phục vụ">
              <span>Vĩnh Long</span><span>Bến Tre</span><span>Trà Vinh</span><span>ĐBSCL</span>
            </nav>
          </div>
          <div className="content-width footer-bottom">
            <span>Huu Huy Lab · Vĩnh Long, Việt Nam</span>
            <a href="#top">Về đầu trang ↑</a>
          </div>
        </footer>
        {structuredData.map((schema) => (
          <script
            key={String(schema["@type"])}
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
            }}
          />
        ))}
    </div>
  );
}
