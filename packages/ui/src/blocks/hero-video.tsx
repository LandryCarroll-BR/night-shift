"use client"

import {
  VideoPlayer,
  VideoPlayerContent,
  VideoPlayerControlBar,
  VideoPlayerPlayButton,
  VideoPlayerTimeRange,
  VideoPlayerTimeDisplay,
  VideoPlayerMuteButton,
  VideoPlayerVolumeRange,
} from "@workspace/ui/kibo-ui/video-player"
import { cn } from "@workspace/ui/lib/utils"
import * as React from "react"

function HeroVideo({
  className,
  ...props
}: React.ComponentPropsWithoutRef<"video">) {
  return (
    <VideoPlayer
      className={cn("block aspect-video w-full overflow-hidden", className)}
    >
      <VideoPlayerContent
        {...props}
        slot="media"
        className="size-full object-cover"
        preload={props.preload ?? "metadata"}
      />
      <VideoPlayerControlBar>
        <VideoPlayerPlayButton />
        <VideoPlayerTimeRange className="min-w-0 flex-1" />
        <VideoPlayerTimeDisplay showDuration />
        <VideoPlayerMuteButton />
        <VideoPlayerVolumeRange className="hidden sm:block" />
      </VideoPlayerControlBar>
    </VideoPlayer>
  )
}
export { HeroVideo }
