import {
  SliceSimulator,
  SliceSimulatorParams,
  getSlices,
} from "@prismicio/next"
import { SliceZone } from "@prismicio/react"

import { components } from "../../slices"
import type { Metadata } from "next"

export const metadata: Metadata = {
  robots: { index: false, follow: false },
}

export default async function SliceSimulatorPage({
  searchParams,
}: SliceSimulatorParams) {
  const { state } = await searchParams
  const slices = getSlices(state)

  return (
    <SliceSimulator>
      <div className="bg-landing">
        <SliceZone slices={slices} components={components} />
      </div>
    </SliceSimulator>
  )
}
