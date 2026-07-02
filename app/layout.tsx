import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/components/providers/Providers";
import CustomCursor from "@/components/ui/CustomCursor";
import ScrollProgress from "@/components/ui/ScrollProgress";

export const metadata: Metadata = {
  title: "Flixora — Unlimited Movies, Anytime, Anywhere",
  description:
    "Watch thousands of blockbuster movies and TV shows in stunning HD and 4K. Stream premium content with Dolby Atmos audio, offline downloads, and AI-powered recommendations.",
  keywords: "movies, streaming, 4K, HD, TV shows, online streaming, watch movies",
  openGraph: {
    title: "Flixora — Unlimited Movies, Anytime, Anywhere",
    description: "Watch thousands of blockbuster movies and TV shows in stunning HD and 4K.",
    type: "website",
    siteName: "Flixora",
  },
  twitter: {
    card: "summary_large_image",
    title: "Flixora — Unlimited Movies, Anytime, Anywhere",
    description: "Watch thousands of blockbuster movies and TV shows in stunning HD and 4K.",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a0a0a",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800;900&family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-onyx-950 font-poppins antialiased">
        <Providers>
          <CustomCursor />
          <ScrollProgress />
          {children}
        </Providers>
      </body>
    </html>
  );
}
