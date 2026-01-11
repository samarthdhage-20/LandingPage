"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Compass } from "lucide-react"

export function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 2500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-background"
        >
          {/* Radar animation */}
          <div className="relative w-64 h-64 flex items-center justify-center">
            {/* Radar rings */}
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="radar-ring absolute w-32 h-32 rounded-full border-2 border-primary/40" />
            ))}

            {/* Center compass icon */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
              className="relative z-10 p-4 rounded-full bg-primary/10"
            >
              <Compass className="w-12 h-12 text-primary" />
            </motion.div>
          </div>

          {/* Loading text */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-8 text-lg text-muted-foreground font-medium"
          >
            Mapping the Information Landscape...
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
