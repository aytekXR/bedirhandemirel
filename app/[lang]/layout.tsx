import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Inter, Space_Grotesk, Roboto_Mono, Instrument_Serif } from "next/font/google";
import { site } from "@/lib/site";
import { LANGS, isLang, localePath, otherLang, type Lang } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionaries";
import { MotionProvider } from "@/components/motion/primitives";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import "../globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk", display: "swap" });
const robotoMono = Roboto_Mono({ subsets: ["latin"], variable: "--font-roboto-mono", display: "swap" });
const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

interface LayoutProps {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}

/** Both languages are pre-rendered at build time; nothing else is routable. */
export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: LayoutProps): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const t = getDictionary(lang);
  const other = otherLang(lang);

  return {
    metadataBase: new URL(site.url),
    title: {
      default: `${site.name} · ${t.meta.role}`,
      template: `%s · ${site.name}`,
    },
    description: t.meta.tagline,
    keywords: [...t.meta.keywords, site.name],
    // Each language has exactly one address, and each points at the other.
    alternates: {
      canonical: localePath(lang, "/"),
      languages: {
        [lang]: localePath(lang, "/"),
        [other]: localePath(other, "/"),
      },
    },
    openGraph: {
      title: `${site.name} · ${t.meta.role}`,
      description: t.meta.tagline,
      url: localePath(lang, "/"),
      siteName: site.name,
      images: [{ url: "/og.png", width: 1600, height: 840, alt: `${site.name} · ${t.meta.ogAlt}` }],
      locale: lang === "tr" ? "tr_TR" : "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${site.name} · ${t.meta.role}`,
      description: t.meta.tagline,
      images: ["/og.png"],
    },
    robots: { index: true, follow: true },
  };
}

/** Browser-chrome colors — must stay in sync with --background in app/globals.css. */
const THEME_COLOR = { dark: "#0a0a0b", light: "#f4f3ef" } as const;

/*
 * A single default theme-color: the real theme is class-based (localStorage),
 * so prefers-color-scheme media queries would lie for anyone whose OS scheme
 * differs from their stored choice. themeInit rewrites this meta to match the
 * theme it actually applies.
 */
export const viewport: Viewport = {
  themeColor: THEME_COLOR.dark,
};

/**
 * Applies the stored theme before first paint — no flash of wrong theme.
 * Must be rendered as a raw inline <script> (not next/script): in the App Router
 * `strategy="beforeInteractive"` only queues the code for the framework chunk,
 * which lands well after first paint. It also syncs <meta name="theme-color">,
 * which is why it runs at the top of <body> — the head has been parsed by then.
 */
const themeInit = `(function(){var t="dark";try{t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"}document.documentElement.classList.remove("dark","light");document.documentElement.classList.add(t)}catch(e){t="dark";document.documentElement.classList.add("dark")}try{var m=document.querySelector('meta[name="theme-color"]');if(!m){m=document.createElement("meta");m.setAttribute("name","theme-color");document.head.appendChild(m)}m.setAttribute("content",t==="light"?"${THEME_COLOR.light}":"${THEME_COLOR.dark}")}catch(e){}})()`;

function personJsonLd(lang: Lang) {
  const t = getDictionary(lang);
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: t.meta.role,
    url: site.url,
    email: site.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: site.city,
      addressCountry: "TR",
    },
    sameAs: site.socials.map((s) => s.href),
  };
}

export default async function RootLayout({ children, params }: LayoutProps) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = getDictionary(lang);

  return (
    // default to dark; the inline script corrects before paint (class swap is expected)
    <html
      lang={lang}
      className={`dark ${inter.variable} ${spaceGrotesk.variable} ${robotoMono.variable} ${instrumentSerif.variable}`}
      suppressHydrationWarning
    >
      <body className="grain font-sans">
        {/* first thing in <body>: parser-blocking, so it runs before any content paints */}
        <script id="theme-init" dangerouslySetInnerHTML={{ __html: themeInit }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd(lang)) }}
        />
        <MotionProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-contrast"
          >
            {t.a11y.skip}
          </a>
          <Header lang={lang} t={t} />
          <main id="main">{children}</main>
          <Footer t={t} />
        </MotionProvider>
      </body>
    </html>
  );
}
