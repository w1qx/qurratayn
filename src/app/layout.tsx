import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "جمعية قرة عين للناشئين",
  description: "جمعية قرة عين للناشئين - جمعية متخصصة في تعليم الأطفال وتوفير برامج ترفيهية وتعليمية هادفة",
  keywords: ["جمعية", "أطفال", "تعليم", "ترفيه", "قرة عين", "ناشئين"],
  openGraph: {
    title: "جمعية قرة عين للناشئين",
    description: "نرعى أطفالكم بالتعليم والترفيه الهادف",
    type: "website",
    locale: "ar_SA",
  },
  icons: {
    icon: '/images/logo.png',
    apple: '/images/logo.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
