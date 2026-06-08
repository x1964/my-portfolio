import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a0a0f",
};

export const metadata: Metadata = {
  title: {
    default: "Kareem Ibrahim — Full Stack Developer",
    template: "%s | Kareem Ibrahim",
  },
  description: "Full Stack Developer specialized in React, Next.js, TypeScript, Node.js and modern web technologies. 2+ years experience, 25+ projects shipped. Available for freelance and full-time opportunities.",
  keywords: [
    "Full Stack Developer",
    "React Developer",
    "Next.js Developer",
    "TypeScript",
    "Node.js",
    "Web Development",
    "Frontend Developer",
    "Backend Developer",
    "JavaScript",
    "Tailwind CSS",
    "Laravel",
    "PHP",
    "MongoDB",
    "MySQL",
    "Freelance Developer",
    "Remote Developer",
    "Kareem Ibrahim",
    "Elkok Studio",
  ],
  authors: [{ name: "Kareem Ibrahim", url: "https://github.com/x1964" }],
  creator: "Kareem Ibrahim",
  publisher: "Kareem Ibrahim",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://kareemibrahim.dev",
    siteName: "Kareem Ibrahim — Full Stack Developer",
    title: "Kareem Ibrahim — Full Stack Developer",
    description: "Full Stack Developer specialized in React, Next.js, TypeScript, Node.js. 2+ years experience, 25+ projects shipped.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Kareem Ibrahim — Full Stack Developer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kareem Ibrahim — Full Stack Developer",
    description: "Full Stack Developer specialized in React, Next.js, TypeScript, Node.js. 2+ years experience, 25+ projects shipped.",
    creator: "@kareem_ibraheem",
    images: ["/og-image.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  manifest: "/manifest.json",
  alternates: {
    canonical: "https://kareemibrahim.dev",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${inter.variable} h-full antialiased scroll-smooth`}
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#0a0a0f] text-white">
        {children}
      </body>
    </html>
  );
}
