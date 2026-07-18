import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

// Clean, lightweight sans-serif for luxury/hospitality text & UI
const sansLuxury = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans-luxury",
  display: "swap",
  weight: ["200", "300", "400", "500", "600"],
});

// Editorial luxury serif for accents & headers
const serifLuxury = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-serif-luxury",
  display: "swap",
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Eshaaan | Immersive Real Estate Experience",
  description:
    "Ethereal, light luxury property viewing platform. Explore unit layouts, view live pricing, and connect instantly via WhatsApp.",
  keywords: ["real estate", "360 panorama", "luxury apartments", "Eshaaan"],
  openGraph: {
    title: "Eshaaan | Luxury Real Estate Experience",
    description: "High-end 360° panorama property exploration with real-time pricing and EMI tools.",
    type: "website",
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
      className={`${sansLuxury.variable} ${serifLuxury.variable}`}
    >
      <body className="h-screen w-screen overflow-hidden antialiased bg-[#0A1128] text-white">
        {children}
      </body>
    </html>
  );
}
