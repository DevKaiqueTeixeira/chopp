import type { Metadata } from "next";
import { Bebas_Neue, Sora } from "next/font/google";
import { Navbar } from "@/components/layout/navbar";
import "./globals.css";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
});

const bebas = Bebas_Neue({
  variable: "--font-bebas",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Chopperia - Pedidos",
  description: "Cadastro de pedidos e produtos para chopperia.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${sora.variable} ${bebas.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Navbar />
        <main className="mx-auto flex w-full max-w-md flex-1 flex-col px-4 pb-8 pt-32 sm:max-w-lg md:pt-24">
          {children}
        </main>
      </body>
    </html>
  );
}
