import * as prismic from "@prismicio/client"
import { PrismicRichText, type SliceComponentProps } from "@prismicio/react"
import { ReviewSection, ReviewCard } from "@workspace/ui/blocks/landing"
import { ReviewMarquee } from "@workspace/ui/blocks/review-marquee"

export default function Reviews({ slice }: SliceComponentProps<prismic.Content.ReviewsSlice>) {
  const reviews = slice.primary.review_items.flatMap(({ review }) => prismic.isFilled.contentRelationship(review) && review.data?.quote ? [review.data] : [])
  return <ReviewSection id="reviews" data-slice-type={slice.slice_type} title={<PrismicRichText field={slice.primary.title} />} description={<PrismicRichText field={slice.primary.description} />}>
    {reviews.length > 0 && <ReviewMarquee>{reviews.map((review, i) => <ReviewCard key={i} quote={<p>“{review.quote}”</p>} attribution={review.attribution} />)}</ReviewMarquee>}
  </ReviewSection>
}
