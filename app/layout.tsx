import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-england",
});

export const metadata: Metadata = {
  title: "Three Lions | Seleção da Inglaterra",
  description: "Experiência cinematográfica 3D imersiva celebrando a tradição, paixão e legado da seleção inglesa de futebol.",
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${outfit.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
