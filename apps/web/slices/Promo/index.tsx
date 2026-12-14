import * as prismic from "@prismicio/client"
import {
  PrismicLink,
  PrismicRichText,
  type SliceComponentProps,
} from "@prismicio/react"
import { PromoSection } from "@workspace/ui/blocks/landing"
import { buttonVariants } from "@workspace/ui/components/button"
import { LogoArtwork } from "@/components/site-logo"

export default function Promo({
  slice,
}: SliceComponentProps<prismic.Content.PromoSlice>) {
  const p = slice.primary
  return (
    <div data-analytics-location="promo">
      <PromoSection
        id="about"
        data-slice-type={slice.slice_type}
        title={<PrismicRichText field={p.title} />}
        description={<PrismicRichText field={p.description} />}
        actions={
          prismic.isFilled.link(p.action) ? (
            <PrismicLink
              field={p.action}
              className={buttonVariants({
                size: "lg",
                variant: "secondary",
              })}
            />
          ) : null
        }
        artwork={<LogoArtwork />}
      />
    </div>
  )
}
