import type { Content } from "@prismicio/client"
import { PrismicImage, PrismicRichText, type SliceComponentProps } from "@prismicio/react"
import { RiHeart3Line, RiMusic2Line, RiSparklingLine, RiFlightTakeoffLine } from "@remixicon/react"
import { ContentSection, EventGrid, EventCard, FeatureGrid, Feature } from "@workspace/ui/blocks/landing"

const icons = { Heart: RiHeart3Line, Music: RiMusic2Line, Sparkles: RiSparklingLine, Flight: RiFlightTakeoffLine }
export default function EventsAndFeatures({ slice }: SliceComponentProps<Content.EventsAndFeaturesSlice>) {
  return <ContentSection data-slice-type={slice.slice_type} title={<PrismicRichText field={slice.primary.title} />}>
    <EventGrid>{slice.primary.events.map((event, i) => <EventCard key={i} title={<h3>{event.title}</h3>} media={<PrismicImage field={event.image} loading="lazy" />} />)}</EventGrid>
    <FeatureGrid>{slice.primary.features.map((feature, i) => { const Icon = feature.icon ? icons[feature.icon] : undefined; return <Feature key={i} icon={Icon && <Icon />}><p>{feature.text}</p></Feature> })}</FeatureGrid>
  </ContentSection>
}
