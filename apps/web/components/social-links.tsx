import {
  RiFacebookLine,
  RiInstagramLine,
  RiTiktokLine,
  RiYoutubeLine,
} from "@remixicon/react"
import type { SocialLink } from "@/lib/social-links"

const icons = {
  Facebook: RiFacebookLine,
  YouTube: RiYoutubeLine,
  Instagram: RiInstagramLine,
  TikTok: RiTiktokLine,
}

export function SocialLinks({ links }: { links: SocialLink[] }) {
  if (!links.length) return null
  return (
    <nav
      aria-label="Social media"
      className="flex flex-wrap items-center gap-4"
    >
      {links.map(({ platform, href, target }, index) => {
        const Icon = icons[platform]
        return (
          <a
            key={`${platform}-${index}`}
            href={href}
            target={target}
            rel={target === "_blank" ? "noopener noreferrer" : undefined}
            aria-label={`Too Fly on ${platform}`}
            className="landing-text-link inline-flex"
          >
            <Icon aria-hidden="true" />
          </a>
        )
      })}
    </nav>
  )
}
