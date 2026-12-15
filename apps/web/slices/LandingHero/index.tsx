import * as prismic from "@prismicio/client"
import {
  PrismicImage,
  PrismicLink,
  PrismicRichText,
  type SliceComponentProps,
} from "@prismicio/react"
import { RiInstagramLine } from "@remixicon/react"
import { LandingHero as Hero } from "@workspace/ui/blocks/landing"
import { HeroVideo } from "@workspace/ui/blocks/hero-video"
import { SocialLinks } from "@/components/social-links"
import type { SocialLink } from "@/lib/social-links"
import { buttonVariants } from "@workspace/ui/components/button"

export default function LandingHero({
  slice,
  context,
}: SliceComponentProps<
  prismic.Content.LandingHeroSlice,
  { socialLinks?: SocialLink[] } | undefined
>) {
  const p = slice.primary
  const video = prismic.asLink(p.video)
  return (
    <div data-analytics-location="hero">
      <Hero
        data-slice-type={slice.slice_type}
        title={<PrismicRichText field={p.title} />}
        media={
          video ? (
            <HeroVideo
              src={video}
              poster={p.poster.url ?? undefined}
              aria-label="Performance video"
            />
          ) : prismic.isFilled.image(p.poster) ? (
            <PrismicImage field={p.poster} />
          ) : null
        }
        asideMedia={
          prismic.isFilled.image(p.aside_image) ? (
            <PrismicImage field={p.aside_image} className="grayscale" />
          ) : undefined
        }
        description={<PrismicRichText field={p.description} />}
        tagline={<PrismicRichText field={p.tagline} />}
        social={
          context?.socialLinks?.length ? (
            <SocialLinks links={context.socialLinks} />
          ) : prismic.isFilled.link(p.social) ? (
            <PrismicLink
              field={p.social}
              className="landing-text-link inline-flex items-center gap-2"
            >
              <RiInstagramLine aria-hidden="true" />
              {p.social.text}
            </PrismicLink>
          ) : null
        }
        actions={
          <>
            {prismic.isFilled.link(p.primary_action) && (
              <PrismicLink
                field={p.primary_action}
                className={buttonVariants({ size: "lg" })}
              />
            )}
            {prismic.isFilled.link(p.secondary_action) && (
              <PrismicLink
                field={p.secondary_action}
                className={buttonVariants({ size: "lg", variant: "secondary" })}
              />
            )}
          </>
        }
      />
    </div>
  )
}
