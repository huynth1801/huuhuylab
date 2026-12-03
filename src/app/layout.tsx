import type { Metadata } from "next";
import { Be_Vietnam_Pro, Newsreader } from "next/font/google";
import "./globals.css";

const beVietnam = Be_Vietnam_Pro({
  variable: "--font-body",
  subsets: ["vietnamese", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const newsreader = Newsreader({
  variable: "--font-display",
  subsets: ["vietnamese", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL
  ? new URL(process.env.NEXT_PUBLIC_SITE_URL).toString().replace(/\/$/, "")
  : undefined;

export const metadata: Metadata = {
  ...(SITE_URL
    ? {
        metadataBase: new URL(SITE_URL),
        alternates: { canonical: SITE_URL },
      }
    : {}),
  title: "Thiết kế website Vĩnh Long | Huu Huy Lab",
  description:
    "Thiết kế website & phần mềm tại Vĩnh Long cho doanh nghiệp địa phương. Làm website bán nông sản, quản lý bán hàng và app; báo giá rõ, trả theo mốc.",
  keywords: [
    "thiết kế website Vĩnh Long",
    "làm app Vĩnh Long",
    "phần mềm quản lý bán hàng",
    "website bán nông sản",
    "thuê lập trình Vĩnh Long",
    "outsource phần mềm",
    "thiết kế website Bến Tre",
    "thiết kế website Trà Vinh",
    "website doanh nghiệp ĐBSCL",
  ],
  openGraph: {
    title: "Thiết kế website Vĩnh Long | Huu Huy Lab",
    description:
      "Làm website, phần mềm quản lý và app theo phạm vi rõ ràng. Trao đổi trực tiếp với đội ngũ địa phương tại Vĩnh Long.",
    ...(SITE_URL ? { url: SITE_URL } : {}),
    siteName: "Huu Huy Lab",
    locale: "vi_VN",
    type: "website",
    ...(SITE_URL
      ? {
          images: [
            {
              url: `${SITE_URL}/showcase/logistics.png`,
              width: 2400,
              height: 1440,
              alt: "Minh họa giao diện phần mềm quản lý đơn hàng",
            },
          ],
        }
      : {}),
  },
  twitter: {
    card: "summary_large_image",
    title: "Thiết kế website Vĩnh Long | Huu Huy Lab",
    description:
      "Website, phần mềm quản lý và app cho doanh nghiệp Vĩnh Long. Phạm vi rõ, thanh toán từng mốc.",
    ...(SITE_URL ? { images: [`${SITE_URL}/showcase/logistics.png`] } : {}),
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="vi"
      className={`${beVietnam.variable} ${newsreader.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link
          rel="icon"
          type="image/svg+xml"
          href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='%23B5532F'/%3E%3Ctext x='16' y='21' text-anchor='middle' font-family='Georgia,serif' font-size='13' font-weight='700' fill='%23FFF9EF'%3EHH%3C/text%3E%3C/svg%3E"
        />
        <script
          dangerouslySetInnerHTML={{
            __html:
              "if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) document.documentElement.classList.add('js-motion');",
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
