import type { Metadata } from "next";
import "@fontsource-variable/bodoni-moda";
import "@fontsource-variable/figtree";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lica Designer's — Ateliê de Costura em Moema",
  description: "Tricô, crochê, estilo indiano, roupas artesanais, reformas e costura sob encomenda em Moema, São Paulo.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
