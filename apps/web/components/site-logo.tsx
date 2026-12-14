import Image from "next/image"

export function SiteLogo() {
  return (
    <a href="#top" aria-label="Too Fly, home" className="inline-block">
      <Image src="/too-fly-logo-sharp.svg" alt="" width={100} height={58} priority />
    </a>
  )
}

export function LogoArtwork() {
  return (
    <Image
      src="/too-fly-logo.svg"
      alt=""
      width={600}
      height={346}
      className="w-full max-w-[600px]"
    />
  )
}
