"use client"

import { useEffect, useRef } from "react"

export function LandingSpotlight() {
  const spotlight = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const moveSpotlight = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return
      spotlight.current?.style.setProperty("--spotlight-x", `${event.clientX}px`)
      spotlight.current?.style.setProperty("--spotlight-y", `${event.clientY}px`)
    }

    window.addEventListener("pointermove", moveSpotlight, { passive: true })
    return () => window.removeEventListener("pointermove", moveSpotlight)
  }, [])

  return <div ref={spotlight} className="landing-spotlight" aria-hidden="true" />
}
