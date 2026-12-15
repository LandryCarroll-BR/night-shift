import Image from "next/image"

export function SiteLogo() {
  return (
    <a href="#top" aria-label="Too Fly, home" className="inline-block">
      <Image src="/tf-circle-logo.svg" alt="" width={72} height={72} priority />
    </a>
  )
}

export function LogoArtwork() {
  return (
    <Image
      src="/tf-circle-logo.svg"
      alt=""
      width={600}
      height={600}
      className="h-auto max-h-full w-full shrink-0 object-contain sm:h-full sm:w-auto sm:max-w-none"
    />
  )
}
