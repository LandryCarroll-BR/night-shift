"use client"

import * as React from "react"
import { motion } from "framer-motion"

/** Reveals content once, while preserving access without JavaScript or motion. */
function Reveal({
  children,
  className,
  delay = 0,
  immediate = false,
}: {
  children: React.ReactNode
  className?: string
  delay?: number
  immediate?: boolean
}) {
  const visible = { opacity: 1, y: 0 }

  return (
    <motion.div
      data-reveal
      className={className}
      initial={{ opacity: 0, y: 16 }}
      animate={immediate ? visible : undefined}
      whileInView={immediate ? undefined : visible}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      <noscript>
        <style>
          {
            "[data-reveal] { opacity: 1 !important; transform: none !important; }"
          }
        </style>
      </noscript>
      {children}
    </motion.div>
  )
}

export { Reveal }
