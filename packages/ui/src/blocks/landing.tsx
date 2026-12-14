import * as React from "react"
import { cn } from "@workspace/ui/lib/utils"
import { Reveal } from "@workspace/ui/components/reveal"

type SectionProps = React.ComponentPropsWithoutRef<"section">
type Slot = React.ReactNode

const container = "mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-12"
const heading =
  "font-heading text-3xl leading-none uppercase sm:text-4xl lg:text-5xl"

function SiteHeader({
  brand,
  navigation,
  className,
  ...props
}: React.ComponentPropsWithoutRef<"header"> & {
  brand: Slot
  navigation?: Slot
}) {
  return (
    <header
      className={cn(
        container,
        "flex flex-wrap items-center justify-between gap-5 py-7",
        className
      )}
      {...props}
    >
      <div className="shrink-0">{brand}</div>
      <nav
        aria-label="Main navigation"
        className="flex flex-wrap items-center gap-x-6 gap-y-2 font-heading text-sm sm:text-base"
      >
        {navigation}
      </nav>
    </header>
  )
}

function LandingHero({
  title,
  media,
  asideMedia,
  description,
  tagline,
  social,
  actions,
  className,
  ...props
}: Omit<SectionProps, "title"> & {
  title: Slot
  media: Slot
  asideMedia?: Slot
  description?: Slot
  tagline?: Slot
  social?: Slot
  actions?: Slot
}) {
  return (
    <section
      className={cn(container, "pt-12 pb-16 lg:pt-20 lg:pb-20", className)}
      {...props}
    >
      <Reveal
        immediate
        className="mb-8 font-heading text-[clamp(3rem,7.5vw,7rem)] leading-[.95] uppercase"
      >
        {title}
      </Reveal>
      <div className="grid gap-8 lg:grid-cols-[minmax(0,2.3fr)_minmax(0,1fr)]">
        <div className="min-w-0">
          <Reveal immediate delay={0.1} className="overflow-hidden bg-black">
            {media}
          </Reveal>
          <div className="mt-5 flex flex-wrap items-start justify-between gap-x-6 gap-y-3 text-2xl leading-tight sm:text-3xl">
            <div className="max-w-lg">{tagline}</div>
            <div>{social}</div>
          </div>
        </div>
        <Reveal immediate delay={0.2} className="flex min-w-0 flex-col gap-6">
          {asideMedia && (
            <div className="aspect-[1.4] overflow-hidden [&_img]:size-full [&_img]:object-cover">
              {asideMedia}
            </div>
          )}
          <div className="max-w-prose text-lg leading-[1.2]">{description}</div>
          {actions && (
            <div className="mt-auto flex flex-wrap gap-3">{actions}</div>
          )}
        </Reveal>
      </div>
    </section>
  )
}

function PromoSection({
  title,
  description,
  actions,
  artwork,
  className,
  ...props
}: Omit<SectionProps, "title"> & {
  title: Slot
  description?: Slot
  actions?: Slot
  artwork?: Slot
}) {
  return (
    <section
      className={cn(
        "relative isolate overflow-hidden bg-primary text-primary-foreground",
        className
      )}
      {...props}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 flex w-1/2 items-center justify-end overflow-hidden opacity-10"
      >
        {artwork}
      </div>
      <div className={cn(container, "relative py-16 lg:py-20")}>
        <Reveal className="max-w-2xl space-y-6">
          <div className={heading}>{title}</div>
          <div className="text-lg leading-tight">{description}</div>
          {actions && <div>{actions}</div>}
        </Reveal>
      </div>
    </section>
  )
}

function ContentSection({
  title,
  children,
  align = "center",
  className,
  ...props
}: Omit<SectionProps, "title"> & { title: Slot; align?: "center" | "left" }) {
  return (
    <section className={cn(container, "py-16 lg:py-20", className)} {...props}>
      <Reveal
        className={cn(heading, "mb-9", align === "center" && "text-center")}
      >
        {title}
      </Reveal>
      {children}
    </section>
  )
}

function EventGrid({
  children,
  className,
  ...props
}: React.ComponentPropsWithoutRef<"div">) {
  return (
    <div className={cn("grid gap-6 md:grid-cols-3", className)} {...props}>
      {children}
    </div>
  )
}
function EventCard({
  media,
  title,
  className,
  ...props
}: Omit<React.ComponentPropsWithoutRef<"article">, "title"> & {
  media: Slot
  title: Slot
}) {
  return (
    <article className={cn("min-w-0 text-center", className)} {...props}>
      <Reveal>
        <div className="aspect-[1.65] overflow-hidden bg-card [&_img]:size-full [&_img]:object-cover">
          {media}
        </div>
        <div className="mt-3 text-3xl leading-tight">{title}</div>
      </Reveal>
    </article>
  )
}
function FeatureGrid({
  children,
  className,
  ...props
}: React.ComponentPropsWithoutRef<"div">) {
  return (
    <div
      className={cn(
        "mx-auto mt-12 grid max-w-4xl gap-x-10 gap-y-6 md:grid-cols-2",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}
function Feature({
  icon,
  children,
  className,
  ...props
}: React.ComponentPropsWithoutRef<"div"> & { icon?: Slot }) {
  return (
    <div
      className={cn("flex items-start gap-5 text-lg leading-tight", className)}
      {...props}
    >
      <Reveal className="flex items-start gap-5">
        <span
          aria-hidden="true"
          className="flex size-12 shrink-0 items-center justify-center bg-primary text-primary-foreground"
        >
          {icon}
        </span>
        <div>{children}</div>
      </Reveal>
    </div>
  )
}
function ReviewSection({
  title,
  description,
  children,
  className,
  ...props
}: Omit<SectionProps, "title"> & { title: Slot; description?: Slot }) {
  return (
    <section className={cn("overflow-hidden", className)} {...props}>
      <div className="bg-primary text-primary-foreground">
        <div className={cn(container, "pt-16 pb-24")}>
          <Reveal>
            <div className={heading}>{title}</div>
            <div className="mt-6 max-w-2xl text-lg leading-tight">
              {description}
            </div>
          </Reveal>
        </div>
      </div>
      <div className="relative -mt-12">{children}</div>
    </section>
  )
}
function ReviewCard({
  quote,
  attribution,
  className,
  ...props
}: React.ComponentPropsWithoutRef<"figure"> & {
  quote: Slot
  attribution?: Slot
}) {
  return (
    <figure
      className={cn(
        "flex h-full min-h-44 w-72 flex-col justify-between gap-5 bg-secondary p-6 text-secondary-foreground sm:w-80",
        className
      )}
      {...props}
    >
      <blockquote className="text-xl leading-tight">{quote}</blockquote>
      {attribution && (
        <figcaption className="font-heading text-xs tracking-wider uppercase">
          {attribution}
        </figcaption>
      )}
    </figure>
  )
}
function SiteFooter({
  brand,
  navigation,
  social,
  children,
  className,
  ...props
}: React.ComponentPropsWithoutRef<"footer"> & {
  brand?: Slot
  navigation?: Slot
  social?: Slot
}) {
  return (
    <footer
      className={cn(
        container,
        "mt-12 border-t border-white/20 py-10",
        className
      )}
      {...props}
    >
      <div className="flex flex-wrap items-start justify-between gap-8">
        <div>{brand}</div>
        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap gap-5 font-heading text-xs uppercase"
        >
          {navigation}
        </nav>
        <div>{social}</div>
      </div>
      {children && <div className="mt-10 text-sm opacity-70">{children}</div>}
    </footer>
  )
}
export {
  SiteHeader,
  LandingHero,
  PromoSection,
  ContentSection,
  EventGrid,
  EventCard,
  FeatureGrid,
  Feature,
  ReviewSection,
  ReviewCard,
  SiteFooter,
}
