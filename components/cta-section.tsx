"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export function CTASection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section ref={ref} className="py-20 md:py-32 relative overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-secondary/40 via-primary/20 to-secondary/30" />

      {/* Floating elements */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          animate={{
            y: [-20, 20, -20],
            x: [-10, 10, -10],
          }}
          transition={{
            duration: 4 + i,
            repeat: Number.POSITIVE_INFINITY,
            delay: i * 0.5,
          }}
          className="absolute w-2 h-2 rounded-full bg-primary/20"
          style={{
            left: `${10 + i * 12}%`,
            top: `${20 + (i % 3) * 25}%`,
          }}
        />
      ))}

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 text-balance">
            Ready to See the Full Picture?
          </h2>
          <p className="text-xl text-muted-foreground mb-8">Join thousands mapping the information battlefield</p>

          <Button
            asChild
            size="lg"
            className="bg-primary-foreground hover:bg-primary-foreground/90 text-primary px-10 h-14 text-lg font-semibold"
          >
            <Link href="/login">Start Your First Analysis</Link>
          </Button>

          <p className="text-sm text-muted-foreground mt-4">Free account • No credit card required</p>
        </motion.div>
      </div>
    </section>
  )
}
