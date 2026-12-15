import { Cormorant_Garamond, Poppins } from "next/font/google"

import "@workspace/ui/globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@workspace/ui/lib/utils"
import { PrismicPreview } from "@prismicio/next"
import { repositoryName } from "@/lib/prismicio"
import type { Metadata } from "next"
import { GoogleAnalytics } from "@next/third-parties/google"

export const metadata: Metadata = {
  metadataBase: new URL("https://tooflypartyband.com"),
  icons: { icon: "/tf-circle-logo.svg" },
}

const instrumentSerifHeading = Poppins({
  subsets: ["latin"],
  weight: ["400", "900"],
  variable: "--font-heading",
})

const instrumentSans = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["700"],
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        "dark",
        "font-sans",
        instrumentSans.variable,
        instrumentSerifHeading.variable
      )}
    >
      <body>
        <ThemeProvider>{children}</ThemeProvider>
        <div className="blink mix-blend-multiply" />
      </body>
      <PrismicPreview repositoryName={repositoryName} />
      {process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID && (
        <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID} />
      )}
    </html>
  )
}
