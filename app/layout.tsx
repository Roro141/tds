import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "The Dialogue Society | UT Dallas",
  description:
    "Fostering civil discourse and intellectual curiosity at the University of Texas at Dallas",
  keywords: [
    "dialogue",
    "civil discourse",
    "UT Dallas",
    "student organization",
    "debate",
    "discussion",
  ],
  authors: [{ name: "The Dialogue Society" }],
  openGraph: {
    title: "The Dialogue Society | UT Dallas",
    description:
      "Fostering civil discourse and intellectual curiosity at the University of Texas at Dallas",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=Source+Sans+3:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-cream text-ink antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
