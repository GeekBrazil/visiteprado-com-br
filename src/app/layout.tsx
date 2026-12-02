import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import Script from "next/script";
import { GoogleAnalytics } from "@next/third-parties/google";

/* Serifada editorial no display + sans neutra no corpo.
   Combinação escolhida para afastar a página da estética de template. */
const display = Fraunces({
  subsets: ["latin"],
  display: "swap",
  variable: "--fonte-display",
});

const corpo = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--fonte-corpo",
});

const SITE = "https://visiteprado.com.br";
const TITULO = "Visite Prado — praias, falésias e baleias no sul da Bahia";
const DESCRICAO =
  "Guia independente de Prado, na Costa das Baleias: falésias coloridas, Praia do Tororão, Corumbau, Cumuruxatiba e temporada de baleias-jubarte na Bahia.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  verification: {
    google: "YU0ujbo_elyRU96K6136GQ0MsdJkAaUg6GAJVFTUiWs",
  },
  title: {
    default: TITULO,
    template: "%s · Visite Prado",
  },
  description: DESCRICAO,
  keywords: [
    "Prado BA",
    "Cumuruxatiba",
    "Corumbau",
    "falésias de Prado",
    "Costa das Baleias",
    "baleia jubarte Bahia",
    "Praia do Tororão",
    "turismo sul da Bahia",
  ],
  authors: [{ name: "Allan Candido" }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: SITE,
    siteName: "Visite Prado",
    title: TITULO,
    description: DESCRICAO,
    images: [
      {
        url: "https://visiteprado.com.br/og-visiteprado.jpg?v=20261126",
        secureUrl: "https://visiteprado.com.br/og-visiteprado.jpg?v=20261126",
        type: "image/jpeg",
        width: 1200,
        height: 630,
        alt: "Falésias do Prado — Costa das Baleias, Bahia",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITULO,
    description: DESCRICAO,
    images: ["https://visiteprado.com.br/og-visiteprado.jpg?v=20261126"],
  },
  robots: {
    index: true,
    follow: true,
  },
  // tela cheia quando adicionado à tela de início (manifest em src/app/manifest.ts)
  manifest: "/manifest.json",
  icons: {
    icon: "/icon-192.png",
    apple: "/icon-192.png",
  },
  appleWebApp: { capable: true, title: "Visite Prado", statusBarStyle: "default" },
};

export const viewport: Viewport = {
  themeColor: "#fbf6ec",
  colorScheme: "light",
};

/* Dados estruturados: ajuda o Google a entender que isto é um
   guia de destino turístico, não uma página institucional genérica. */
const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "TouristDestination",
  name: "Prado",
  description: DESCRICAO,
  url: SITE,
  touristType: [
    "Ecoturismo",
    "Turismo de praia",
    "Observação de baleias",
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Prado",
    addressRegion: "BA",
    addressCountry: "BR",
  },
  includesAttraction: [
    { "@type": "TouristAttraction", name: "Falésias do Prado" },
    { "@type": "TouristAttraction", name: "Praia do Tororão" },
    { "@type": "TouristAttraction", name: "Cumuruxatiba" },
    { "@type": "TouristAttraction", name: "Ponta do Corumbau" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="pt-BR"
      className={`${display.variable} ${corpo.variable} h-full`}
    >
      <body className="min-h-full">
        <div aria-hidden="true" className="progresso-leitura" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-[4px] focus:bg-tinta focus:px-5 focus:py-3 focus:text-areia"
        >
          Ir para o conteúdo
        </a>
        {children}
        <Script src="/pwa.js" strategy="afterInteractive" />
        {/* rastreio próprio + passo de 1 toque antes do WhatsApp — arquivo único servido pelo allancandido.com */}
        <Script src="https://allancandido.com/r.js" data-site="visiteprado" strategy="afterInteractive" />
        {/* chat de atendimento — widget único servido pelo allancandido.com (substitui o Dify) */}
        <Script src="https://allancandido.com/chat/widget.js" data-site="visiteprado" strategy="lazyOnload" />
        <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID || "G-Y22K40W6RB"} />
      </body>
    </html>
  );
}
