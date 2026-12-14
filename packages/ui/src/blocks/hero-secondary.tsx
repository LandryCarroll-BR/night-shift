"use client"

import { Button } from "@workspace/ui/components/button"
import { Text } from "@workspace/ui/components/text"
import { cn } from "@workspace/ui/lib/utils"
import * as React from "react"

interface HeroSecondaryProps extends Omit<
  React.HtmlHTMLAttributes<HTMLDivElement>,
  "title"
> {
  title: React.ReactNode
}

function HeroSecondary({
  children,
  title,
  className,
  ...props
}: HeroSecondaryProps) {
  return (
    <section className={cn("container mx-auto", className)} {...props}>
      <div
        className={cn(
          "grid min-h-svh w-full place-items-center overflow-hidden"
        )}
      >
        <div className="grid w-full grid-cols-3 gap-layout-md">
          <div className="col-span-3">{title}</div>
          <div className="col-span-2 h-[calc(50vh)] bg-card" />
          <div className="col-span-1 h-[calc(50vh)] bg-card" />
          <div className="col-span-1">
            <Text className="text-4xl">
              Based in Louisiana and available worldwide. Have Party, will
              travel!
            </Text>
          </div>
          <div className="col-span-1">
            <Text className="text-4xl">@tooflyband</Text>
          </div>
          <div className="col-span-1 grid grid-cols-2 gap-layout-xs">
            <Button size={"lg"}>Book Now</Button>
            <Button size={"lg"} variant={"secondary"}>
              View Reel
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

export type { HeroSecondaryProps }

export { HeroSecondary }
