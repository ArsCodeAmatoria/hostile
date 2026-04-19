import type { Metadata } from "next"
import { Geist_Mono } from "next/font/google"
import { headers } from "next/headers"

import { ThemeProvider } from "@/components/theme-provider"
import {
  defaultLocale,
  isLocale,
  LOCALE_REQUEST_HEADER,
} from "@/i18n/config"

import "./globals.css"

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "Hostile Occupancy",
  description:
    "Independent film production company. Producer, director, and writer Leigh Akin.",
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const h = await headers()
  const raw = h.get(LOCALE_REQUEST_HEADER)
  const lang = isLocale(raw) ? raw : defaultLocale

  return (
    <html
      lang={lang}
      className={`${geistMono.variable} scroll-smooth`}
      suppressHydrationWarning
    >
      <body className="flex min-h-screen flex-col bg-background text-foreground antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          enableColorScheme={false}
          storageKey="hostile-occupancy-theme"
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
