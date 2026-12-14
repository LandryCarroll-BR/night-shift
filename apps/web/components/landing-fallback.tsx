import { ContactForm } from "@/components/contact-form"
import { LandingSpotlight } from "@/components/landing-spotlight"
import {
  RiInstagramLine,
  RiMusic2Line,
  RiSparklingLine,
  RiHeart3Line,
  RiFlightTakeoffLine,
} from "@remixicon/react"
import { buttonVariants } from "@workspace/ui/components/button"
import {
  LandingHero,
  SiteHeader,
  PromoSection,
  ContentSection,
  EventGrid,
  EventCard,
  FeatureGrid,
  Feature,
  ReviewSection,
  ReviewCard,
  SiteFooter,
} from "@workspace/ui/blocks/landing"
import { HeroVideo } from "@workspace/ui/blocks/hero-video"
import { ReviewMarquee } from "@workspace/ui/blocks/review-marquee"
import { LogoArtwork, SiteLogo } from "@/components/site-logo"

const image =
  "https://images.pexels.com/photos/167636/pexels-photo-167636.jpeg?auto=compress&cs=tinysrgb&w=1400"
const images = [
  "https://images.pexels.com/photos/169198/pexels-photo-169198.jpeg?auto=compress&cs=tinysrgb&w=900",
  "https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg?auto=compress&cs=tinysrgb&w=900",
  "https://images.pexels.com/photos/1540406/pexels-photo-1540406.jpeg?auto=compress&cs=tinysrgb&w=900",
]
const linkStyle = "landing-text-link"
const brand = <SiteLogo />

export default function Page({ year }: { year: number }) {
  return (
    <div id="top" className="bg-landing min-h-svh">
      <LandingSpotlight />
      <div data-analytics-location="header">
        <SiteHeader
          brand={brand}
          navigation={
            <>
              <a className={linkStyle} href="#about">
                About
              </a>
              <a className={linkStyle} href="#reviews">
                Reviews
              </a>
              <a className={linkStyle} href="#contact">
                Contact
              </a>
            </>
          }
        />
      </div>
      <main>
        <div data-analytics-location="hero">
          <LandingHero
            title={<h1>Now Boarding</h1>}
            media={
              <HeroVideo
                aria-label="Sample performance video"
                src="https://stream.mux.com/DS00Spx1CV902MCtPj5WknGlR102V5HFkDe/high.mp4"
                poster={image}
              />
            }
            asideMedia={
              <img
                src={image}
                alt="Musicians performing live on stage"
                className="grayscale"
              />
            }
            description={
              <p>
                Too Fly is a high party band that delivers a fresh spin on all
                of your favorite music. Our non-stop live experience is built on
                seamless medleys to keep your dance floor packed all night long.
              </p>
            }
            tagline={
              <p>
                Based in Louisiana and available worldwide. Have party, will
                travel!
              </p>
            }
            social={
              <a
                href="https://www.instagram.com/tooflyband/"
                className="landing-text-link inline-flex items-center gap-2 underline underline-offset-4"
              >
                <RiInstagramLine aria-hidden="true" /> @tooflyband
              </a>
            }
            actions={
              <>
                <a className={buttonVariants({ size: "lg" })} href="#contact">
                  Book now
                </a>
                <a
                  className={buttonVariants({
                    size: "lg",
                    variant: "secondary",
                  })}
                  href="#top"
                >
                  View reel
                </a>
              </>
            }
          />
        </div>
        <div data-analytics-location="promo">
          <PromoSection
            id="about"
            title={<h2>Clear for take off</h2>}
            description={
              <p>
                From the first song to the last dance, we bring the energy, the
                music, and the moments that make a celebration unforgettable.
              </p>
            }
            actions={
              <a
                href="#contact"
                className={buttonVariants({
                  size: "lg",
                  className: "min-w-64 bg-black text-white hover:bg-black/80",
                })}
              >
                Book us
              </a>
            }
            artwork={<LogoArtwork />}
          />
        </div>
        <ContentSection title={<h2>Arrivals</h2>}>
          <EventGrid>
            {["Weddings", "Corporate Events", "Festivals"].map((title, i) => (
              <EventCard
                key={title}
                title={<h3>{title}</h3>}
                media={<img src={images[i]} alt="" loading="lazy" />}
              />
            ))}
          </EventGrid>
          <FeatureGrid>
            <Feature icon={<RiHeart3Line />}>
              <p>
                A night of high-energy fun for you and every guest on your list.
              </p>
            </Feature>
            <Feature icon={<RiMusic2Line />}>
              <p>
                A non-stop flow of favorite music keeps the dance floor moving.
              </p>
            </Feature>
            <Feature icon={<RiSparklingLine />}>
              <p>
                A friendly, reliable team makes it easy to enjoy every last
                minute.
              </p>
            </Feature>
            <Feature icon={<RiFlightTakeoffLine />}>
              <p>
                Clean, modern sound and lighting that travels wherever the party
                takes us.
              </p>
            </Feature>
          </FeatureGrid>
        </ContentSection>
        <ReviewSection
          id="reviews"
          title={<h2>Reviews</h2>}
          description={
            <p>
              Great celebrations deserve a soundtrack to match. Here’s a preview
              of what our review cards can look like.
            </p>
          }
        >
          <ReviewMarquee>
            {[
              "A packed dance floor from the first song to the last.",
              "The kind of energy that brings everyone together.",
              "A celebration we’ll be talking about for years.",
              "Every song kept the party moving.",
            ].map((quote) => (
              <ReviewCard
                key={quote}
                quote={<p>“{quote}”</p>}
                attribution="Sample review"
              />
            ))}
          </ReviewMarquee>
        </ReviewSection>
        <ContentSection
          id="contact"
          title={<h2>Contact us</h2>}
          className="pt-24"
        >
          <div className="mx-auto max-w-4xl">
            <p className="text-center text-xl sm:text-2xl">
              Start the party off right — Drop us a line!
            </p>
            <ContactForm />
          </div>
        </ContentSection>
      </main>
      <div data-analytics-location="footer">
        <SiteFooter
          brand={brand}
          navigation={
            <>
              <a className={linkStyle} href="#about">
                About
              </a>
              <a className={linkStyle} href="#reviews">
                Reviews
              </a>
              <a className={linkStyle} href="#contact">
                Contact
              </a>
            </>
          }
          social={
            <a
              href="https://www.instagram.com/tooflyband/"
              aria-label="Too Fly on Instagram"
            >
              <RiInstagramLine />
            </a>
          }
        >
          © {year} Too Fly. All rights reserved.
        </SiteFooter>
      </div>
    </div>
  )
}
