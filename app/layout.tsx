import type { Metadata, Viewport } from "next";
import { Inter_Tight, JetBrains_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/SmoothScroll";
import { FilmGrain } from "@/components/FilmGrain";
import { Cursor } from "@/components/cursor";
import { Preloader } from "@/components/Preloader";
import { ScrollProgress } from "@/components/ScrollProgress";

const interTight = Inter_Tight({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: "Yash Sandeep Shinde | Software Engineer",
  description:
    "B.Tech Computer Science and Engineering student at D. Y. Patil School of Engineering and Management, Kolhapur. Java and C++ developer, hackathon winner and open-source contributor.",
  metadataBase: new URL("https://yash-shinde.vercel.app"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Yash Sandeep Shinde | Software Engineer",
    description:
      "B.Tech Computer Science and Engineering student at D. Y. Patil School of Engineering and Management, Kolhapur. Java and C++ developer, hackathon winner and open-source contributor.",
    url: "https://yash-shinde.vercel.app",
    siteName: "Yash Sandeep Shinde Portfolio",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Yash Sandeep Shinde | Software Engineer",
    description:
      "B.Tech Computer Science and Engineering student at D. Y. Patil School of Engineering and Management, Kolhapur. Java and C++ developer, hackathon winner and open-source contributor.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Yash Sandeep Shinde",
  url: "https://yash-shinde.vercel.app",
  image: "https://yash-shinde.vercel.app/yash.png",
  jobTitle: "Software Engineer",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Kolhapur",
    addressRegion: "Maharashtra",
    addressCountry: "IN",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "D. Y. Patil School of Engineering and Management",
  },
  knowsAbout: [
    "Java",
    "C++",
    "Data Structures and Algorithms",
    "Open Source",
  ],
  sameAs: [
    "https://github.com/yashshinde2",
    "https://linkedin.com/in/yashshinde2",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${interTight.variable} ${jetbrainsMono.variable} ${instrumentSerif.variable} bg-black text-white dark`}
    >
      <body className="bg-black text-white antialiased font-sans selection:bg-white selection:text-black min-h-screen">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <ScrollProgress />
        <Preloader />
        <Cursor />
        <FilmGrain />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
