import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Cut Mulya Tarisa, S.Kom. — Data Science, Administration & Web Developer",
  description:
    "Portofolio Cut Mulya Tarisa, S.Kom. di Lhokseumawe, Aceh. Fokus pada pengolahan data, administrasi operasional, dan pengembangan web.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={plusJakarta.variable}>
      <body className="min-h-screen bg-[#FAFAFA] text-[#1E293B] selection:bg-[#FFF1F2] selection:text-[#BE185D]">
        {children}
      </body>
    </html>
  );
}