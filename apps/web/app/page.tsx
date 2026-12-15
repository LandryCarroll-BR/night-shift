import { Suspense } from "react"
import * as prismic from "@prismicio/client"
import { PrismicLink, SliceZone } from "@prismicio/react"
import { cacheTagPrismicPages, getPreviewRef } from "@prismicio/next"
import { cacheLife, cacheTag } from "next/cache"
import { SiteHeader, SiteFooter } from "@workspace/ui/blocks/landing"
import { createClient } from "@/lib/prismicio"
import { components } from "@/slices"
import LandingFallback from "@/components/landing-fallback"
import { SiteLogo } from "@/components/site-logo"
import { LandingSpotlight } from "@/components/landing-spotlight"
import type { Metadata } from "next"
import { LandingAnalytics } from "@/components/landing-analytics"
import { SocialLinks } from "@/components/social-links"
import { defaultSocialLinks, getSocialLinks } from "@/lib/social-links"

const siteUrl = "https://tooflypartyband.com"
const defaultTitle = "Too Fly | Louisiana Party Band"
const defaultDescription =
  "Too Fly is a Louisiana party band bringing nonstop live music to weddings, corporate events, and celebrations worldwide."

export async function generateMetadata(): Promise<Metadata> {
  const { page } = await getContent(await getPreviewRef())
  const title = page?.data.meta_title?.trim() || defaultTitle
  const description = page?.data.meta_description?.trim() || defaultDescription
  const image = page?.data.meta_image
  const images =
    image && prismic.isFilled.image(image)
      ? [
          {
            url: image.url,
            width: image.dimensions.width,
            height: image.dimensions.height,
            alt: image.alt || "Too Fly party band",
          },
        ]
      : undefined

  return {
    title,
    description,
    alternates: { canonical: "/" },
    openGraph: {
      type: "website",
      url: siteUrl,
      siteName: "Too Fly",
      title,
      description,
      images,
    },
    twitter: {
      card: images ? "summary_large_image" : "summary",
      title,
      description,
      images,
    },
  }
}

export default function Page() {
  return (
    <>
      <LandingAnalytics />
      <Suspense fallback={null}>
        <Home />
      </Suspense>
    </>
  )
}

async function Home() {
  const { page, settings } = await getContent(await getPreviewRef())
  const socialLinks = page ? getSocialLinks(settings) : defaultSocialLinks
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MusicGroup",
    name: "Too Fly",
    url: siteUrl,
    sameAs: socialLinks.map(({ href }) => href),
  }
  const structuredData = (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
      }}
    />
  )
  if (!page)
    return (
      <>
        {structuredData}
        <LandingFallback year={await getYear()} />
      </>
    )
  const brand = <SiteLogo />
  const navigation = (
    items:
      prismic.Content.SiteSettingsDocument["data"]["navigation"] | undefined
  ) =>
    items?.map(
      (item, i) =>
        prismic.isFilled.link(item.link) && (
          <PrismicLink
            key={i}
            field={item.link}
            className="landing-text-link"
          />
        )
    )
  return (
    <div id="top" className="bg-landing min-h-svh">
      {structuredData}
      <LandingSpotlight />
      <div data-analytics-location="header">
        <SiteHeader
          brand={brand}
          navigation={navigation(settings?.data.navigation)}
        />
      </div>
      <main>
        <SliceZone
          slices={page.data.slices}
          components={components}
          context={{ socialLinks }}
        />
      </main>
      <div data-analytics-location="footer">
        <SiteFooter
          brand={brand}
          navigation={navigation(settings?.data.footer_navigation)}
          social={<SocialLinks links={socialLinks} />}
        >
          © {await getYear()} {settings?.data.footer_text}
        </SiteFooter>
      </div>
    </div>
  )
}

async function getContent(ref?: string) {
  "use cache"
  cacheLife("hours")
  cacheTag("prismic")
  const client = createClient()
  const optional = async <T,>(promise: Promise<T>) =>
    promise.catch((error: unknown) => {
      if (error instanceof prismic.NotFoundError) return null
      throw error
    })
  const [page, settings] = await Promise.all([
    optional(
      client.getSingle("home_page", {
        ref,
        fetchLinks: ["review.quote", "review.attribution"],
      })
    ),
    optional(client.getSingle("site_settings", { ref })),
  ])
  cacheTagPrismicPages([page, settings].filter((doc) => doc !== null))
  return { page, settings }
}

async function getYear() {
  "use cache"
  cacheLife("hours")
  return new Date().getFullYear()
}
