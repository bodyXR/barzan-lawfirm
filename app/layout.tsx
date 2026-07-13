import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "برزان للمحاماة والاستشارات القانونية والتحكيم",
    template: "%s - برزان للمحاماة والاستشارات القانونية والتحكيم",
  },
  description:
    "مكتب برزان للمحاماة والاستشارات القانونية والتحكيم — خدمات قانونية متخصصة للبنوك والمؤسسات المالية والشركات الكبرى في دولة قطر.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Almarai:wght@300;400;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
