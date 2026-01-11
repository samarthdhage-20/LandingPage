import type React from "react"
import type { Metadata, Viewport } from "next"
import { Inter, Poppins } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"

// Font configurations
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-poppins',
})

// Metadata
export const metadata: Metadata = {
  title: "Argument Cartographer | The Iron Dome for Your Mind",
  description:
    "Navigate the Information Battlefield. See Every Side. Decide for Yourself. AI-powered tool that maps polarized news narratives and breaks echo chambers.",
  keywords: [
    "media bias", 
    "echo chamber", 
    "news analysis", 
    "AI", 
    "argument mapping", 
    "India media",
    "5GW defense",
    "information warfare",
    "narrative analysis"
  ],
  authors: [{ name: "Argument Cartographer Team" }],
  openGraph: {
    title: "Argument Cartographer | The Iron Dome for Your Mind",
    description: "Navigate the Information Battlefield. See Every Side. Decide for Yourself.",
    type: "website",
    siteName: "Argument Cartographer",
  },
  twitter: {
    card: "summary_large_image",
    title: "Argument Cartographer | The Iron Dome for Your Mind",
    description: "Navigate the Information Battlefield. See Every Side. Decide for Yourself.",
  },
  generator: 'Next.js',
}

// Viewport configuration
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFF8E7" },
    { media: "(prefers-color-scheme: dark)", color: "#0F1419" },
  ],
  width: 'device-width',
  initialScale: 1,
}

// Root Layout
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${poppins.variable}`}>
      <body className="font-sans antialiased">
        <ThemeProvider 
          attribute="class" 
          defaultTheme="light" 
          enableSystem 
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}