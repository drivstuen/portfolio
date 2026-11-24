import "@/styles/globals.css";
import { Metadata, Viewport } from "next";
import clsx from "clsx";
import { siteConfig, fontSans } from "@config";
import { Footer, Navbar } from "@components";

import { Providers } from "./providers";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.webName,
    template: `${siteConfig.name} | %s`,
  },
  description: siteConfig.description,
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: siteConfig.webName,
    description: siteConfig.description,
    url: "/",
    siteName: siteConfig.webName,
    images: [
      {
        url: "/og-image.jpeg", // Resolves to https://your-domain.com/og-image.png
        width: 1280,
        height: 1280,
        alt: siteConfig.webName,
      },
    ],
    type: "website",
  },
  // twitter: {
  //   card: "summary_large_image",
  //   title: "Your Name | Portfolio",
  //   description: "Your portfolio description",
  //   images: ["/og-image.png"],
  // },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "white" },
    { media: "(prefers-color-scheme: dark)", color: "black" },
  ],
};

interface Props {
  children: React.ReactNode;
}

export default async function RootLayout({ children }: Props) {
  return (
    <html suppressHydrationWarning lang="en">
      <head />

      <body
        className={clsx(
          "min-h-dvh text-foreground bg-background font-sans antialiased",
          fontSans.variable,
        )}
      >
        <Providers themeProps={{ attribute: "class", enableSystem: true }}>
          <div className="relative flex flex-col min-h-dvh">
            <Navbar />

            <main className="container mx-auto max-w-7xl pt-16 pb-16 px-6 grow flex flex-col">
              {children}
            </main>

            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}
