"use client"

import { useEffect } from "react"
import { sendGAEvent } from "@next/third-parties/google"

export function LandingAnalytics() {
  useEffect(() => {
    if (!process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID) return

    function onClick(event: MouseEvent) {
      if (!(event.target instanceof Element)) return
      const link = event.target.closest<HTMLAnchorElement>("a[href]")
      const region = link?.closest<HTMLElement>("[data-analytics-location]")
      if (!link || !region) return

      const location = region.dataset.analyticsLocation
      const url = new URL(link.href, window.location.href)
      const external = url.origin !== window.location.origin
      const destination = external
        ? ["facebook.com", "youtube.com", "instagram.com", "tiktok.com"].some(
            (domain) =>
              url.hostname === domain || url.hostname.endsWith(`.${domain}`)
          )
          ? "social"
          : "outbound"
        : url.hash === "#contact"
          ? "contact"
          : url.hash
            ? "section"
            : "internal"
      const links = Array.from(region.querySelectorAll("a[href]"))

      sendGAEvent("event", "landing_link_click", {
        link_location: location,
        link_position: links.indexOf(link) + 1,
        destination_category: destination,
      })
    }

    document.addEventListener("click", onClick)
    return () => document.removeEventListener("click", onClick)
  }, [])

  return null
}
