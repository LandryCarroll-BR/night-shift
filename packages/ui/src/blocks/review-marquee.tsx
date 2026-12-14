"use client"

import * as React from "react"
import { Marquee, MarqueeContent } from "@workspace/ui/kibo-ui/marquee"
import { cn } from "@workspace/ui/lib/utils"

/** Children should be non-interactive review cards: the marquee repeats them visually. */
function ReviewMarquee({
  children,
  className,
  speed = 35,
  direction = "left",
  ...props
}: React.ComponentPropsWithoutRef<"div"> & {
  speed?: number
  direction?: "left" | "right"
}) {
  const [reducedMotion, setReducedMotion] = React.useState(true)
  React.useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => setReducedMotion(query.matches)
    update()
    query.addEventListener("change", update)
    return () => query.removeEventListener("change", update)
  }, [])
  return (
    <div className={cn("w-full", className)} {...props}>
      {reducedMotion ? (
        <div className="flex gap-5 overflow-x-auto px-6 pb-2">{children}</div>
      ) : (
        <>
          <div className="sr-only">{children}</div>
          <Marquee aria-hidden="true">
            <MarqueeContent
              speed={speed}
              direction={direction}
              pauseOnHover
              autoFill
            >
              <div className="flex gap-5 pr-5">{children}</div>
            </MarqueeContent>
          </Marquee>
        </>
      )}
    </div>
  )
}
export { ReviewMarquee }
