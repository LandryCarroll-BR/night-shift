import { Suspense } from "react"
import * as prismic from "@prismicio/client"
import { PrismicLink, SliceZone } from "@prismicio/react"
import { cacheTagPrismicPages, getPreviewRef } from "@prismicio/next"
import { cacheLife, cacheTag } from "next/cache"
import { RiInstagramLine } from "@remixicon/react"
import { SiteHeader, SiteFooter } from "@workspace/ui/blocks/landing"
import { createClient } from "@/lib/prismicio"
import { components } from "@/slices"
import LandingFallback from "@/components/landing-fallback"
import { SiteLogo } from "@/components/site-logo"

export default function Page() {
  return (
    <Suspense fallback={null}>
      <Home />
    </Suspense>
  )
}

async function Home() {
  const { page, settings } = await getContent(await getPreviewRef())
  if (!page) return <LandingFallback year={await getYear()} />
  const brand = <SiteLogo />
  const navigation = (
    items:
      prismic.Content.SiteSettingsDocument["data"]["navigation"] | undefined
  ) =>
    items?.map(
      (item, i) =>
        prismic.isFilled.link(item.link) && (
          <PrismicLink key={i} field={item.link} />
        )
    )
  return (
    <div id="top" className="min-h-svh bg-landing">
      <SiteHeader
        brand={brand}
        navigation={navigation(settings?.data.navigation)}
      />
      <main>
        <SliceZone slices={page.data.slices} components={components} />
      </main>
      <SiteFooter
        brand={brand}
        navigation={navigation(settings?.data.footer_navigation)}
        social={
          settings && prismic.isFilled.link(settings.data.social) ? (
            <PrismicLink
              field={settings.data.social}
              aria-label={settings.data.social.text || "Instagram"}
            >
              <RiInstagramLine aria-hidden="true" />
            </PrismicLink>
          ) : null
        }
      >
        © {await getYear()} {settings?.data.footer_text}
      </SiteFooter>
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
