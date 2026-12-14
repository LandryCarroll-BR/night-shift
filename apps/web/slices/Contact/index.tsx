import * as prismic from "@prismicio/client"
import { PrismicRichText, type SliceComponentProps } from "@prismicio/react"
import { ContentSection } from "@workspace/ui/blocks/landing"
import { ContactForm } from "@/components/contact-form"

export default function Contact({ slice }: SliceComponentProps<prismic.Content.ContactSlice>) {
  const p = slice.primary
  return (
    <ContentSection id="contact" data-slice-type={slice.slice_type} title={<PrismicRichText field={p.title} />} className="pt-24">
      <div className="mx-auto max-w-4xl">
        <div className="text-center text-xl sm:text-2xl [&_p+p]:mt-3"><PrismicRichText field={p.description} /></div>
        <ContactForm />
      </div>
    </ContentSection>
  )
}
