import type { Metadata } from "next";
import "@fontsource-variable/bodoni-moda";
import "@fontsource-variable/figtree";
import "./globals.css";
import { SITE } from "./site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "Lica Designer's",
    title: "Lica Designer's — Ateliê de Costura em Moema",
    description: "Feito à mão, ponto a ponto. Peças sob encomenda em Moema, São Paulo.",
    url: "/",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Rosa vermelha aberta em fundo vinho" }],
  },
  twitter: { card: "summary_large_image" },
  title: "Lica Designer's — Ateliê de Costura em Moema",
  description: "Tricô, crochê, estilo indiano, roupas artesanais, reformas e costura sob encomenda em Moema, São Paulo.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
