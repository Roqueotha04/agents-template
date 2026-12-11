import type { Metadata } from "next";
import { DM_Mono, DM_Sans } from "next/font/google";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { BRAND_NAME } from "@/lib/brand";
import "./globals.css";

const bodyFont = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body-face",
  display: "swap",
});

const monoFont = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono-face",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: `${BRAND_NAME} · Gestión`, template: `%s · ${BRAND_NAME}` },
  description: `Pedidos, clientes y productos de ${BRAND_NAME} en un solo lugar.`,
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${bodyFont.variable} ${monoFont.variable} h-full antialiased`}>
      <body className="min-h-full font-body text-[0.9375rem]">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
