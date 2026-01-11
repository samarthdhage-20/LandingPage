"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"

const stats = [
  { value: "78%", label: "of users only see one perspective" },
  { value: "5+", label: "contradicting narratives on every major issue" },
  { value: "Zero", label: "tools to compare them side-by-side" },
]

export function ProblemSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section ref={ref} className="py-20 md:py-32 bg-background relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        {/* Section title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            The Web of Info: India&apos;s Polarized Media Landscape
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            See how divided information ecosystems trap users in filter bubbles
          </p>
        </motion.div>

        {/* Split screen visualization */}
        <div className="relative h-[300px] md:h-[400px] mb-16 rounded-2xl overflow-hidden">
          {/* Left side - Echo Chamber A */}
          <motion.div
            initial={{ x: "-100%" }}
            animate={isInView ? { x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="absolute left-0 top-0 w-1/2 h-full bg-gradient-to-r from-red-500/20 to-red-500/5 flex items-center justify-center"
          >
            <div className="text-center p-8">
              <div className="flex flex-wrap justify-center gap-3 mb-4">
                {[1, 2, 3, 4, 5].map((i) => (
                  <motion.div
                    key={i}
                    initial={{ scale: 0 }}
                    animate={isInView ? { scale: 1 } : {}}
                    transition={{ delay: 0.5 + i * 0.1 }}
                    className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-red-400/30 border-2 border-red-400/50 flex items-center justify-center"
                  >
                    <div className="w-6 h-6 md:w-8 md:h-8 rounded-full bg-red-400/60" />
                  </motion.div>
                ))}
              </div>
              <p className="text-red-600 dark:text-red-400 font-semibold text-lg">Echo Chamber A</p>
              <p className="text-sm text-muted-foreground mt-1">Same opinions reinforced</p>
            </div>
          </motion.div>

          {/* Right side - Echo Chamber B */}
          <motion.div
            initial={{ x: "100%" }}
            animate={isInView ? { x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="absolute right-0 top-0 w-1/2 h-full bg-gradient-to-l from-blue-500/20 to-blue-500/5 flex items-center justify-center"
          >
            <div className="text-center p-8">
              <div className="flex flex-wrap justify-center gap-3 mb-4">
                {[1, 2, 3, 4, 5].map((i) => (
                  <motion.div
                    key={i}
                    initial={{ scale: 0 }}
                    animate={isInView ? { scale: 1 } : {}}
                    transition={{ delay: 0.5 + i * 0.1 }}
                    className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-blue-400/30 border-2 border-blue-400/50 flex items-center justify-center"
                  >
                    <div className="w-6 h-6 md:w-8 md:h-8 rounded-full bg-blue-400/60" />
                  </motion.div>
                ))}
              </div>
              <p className="text-blue-600 dark:text-blue-400 font-semibold text-lg">Echo Chamber B</p>
              <p className="text-sm text-muted-foreground mt-1">Opposing views isolated</p>
            </div>
          </motion.div>

          {/* Center divider - fractured effect */}
          <motion.div
            initial={{ scaleY: 0 }}
            animate={isInView ? { scaleY: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="absolute left-1/2 top-0 -translate-x-1/2 w-1 h-full bg-gradient-to-b from-transparent via-foreground/30 to-transparent"
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 flex items-center justify-center">
              <div
                className="w-12 h-12 rounded-full border-4 border-foreground/30 border-dashed animate-spin"
                style={{ animationDuration: "10s" }}
              />
            </div>
          </motion.div>
        </div>

        {/* Stats cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 1 + index * 0.15 }}
              className="text-center p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-colors"
            >
              <p className="text-4xl md:text-5xl font-bold text-primary mb-2">{stat.value}</p>
              <p className="text-muted-foreground">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
