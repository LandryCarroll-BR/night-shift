import * as prismic from "@prismicio/client"

export type SocialPlatform = "Facebook" | "YouTube" | "Instagram" | "TikTok"
export type SocialLink = {
  platform: SocialPlatform
  href: string
  target?: string
}

export const defaultSocialLinks: SocialLink[] = [
  { platform: "Facebook", href: "https://www.facebook.com/@tooflypartyband" },
  { platform: "YouTube", href: "https://www.youtube.com/@tooflypartyband" },
  { platform: "Instagram", href: "https://www.instagram.com/tooflypartyband/" },
  { platform: "TikTok", href: "https://www.tiktok.com/@tooflypartyband" },
]

export function getSocialLinks(
  settings: prismic.Content.SiteSettingsDocument | null
): SocialLink[] {
  const links =
    settings?.data.social_links?.flatMap(({ platform, link }) => {
      const href = prismic.asLink(link)
      return platform && href
        ? [
            {
              platform,
              href,
              target: "target" in link ? link.target : undefined,
            },
          ]
        : []
    }) ?? []
  if (links.length) return links
  const legacy = settings?.data.social
  const href = legacy && prismic.asLink(legacy)
  return href
    ? [
        {
          platform: "Instagram",
          href,
          target: "target" in legacy ? legacy.target : undefined,
        },
      ]
    : []
}
