"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Play, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { NetworkGraph } from "@/components/network-graph"

export function HeroSection() {
  const scrollToNext = () => {
    const tickerSection = document.querySelector("#ticker")
    if (tickerSection) {
      tickerSection.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-16 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-secondary/20 dark:to-primary/5" />

      {/* Parallax floating elements */}
      <motion.div
        animate={{ y: [-20, 20, -20] }}
        transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY }}
        className="absolute top-1/4 left-10 w-32 h-32 rounded-full bg-secondary/20 blur-3xl"
      />
      <motion.div
        animate={{ y: [20, -20, 20] }}
        transition={{ duration: 10, repeat: Number.POSITIVE_INFINITY }}
        className="absolute bottom-1/4 right-10 w-48 h-48 rounded-full bg-primary/10 blur-3xl"
      />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12 items-center">
          {/* Left content - 60% */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-3 space-y-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/20 text-secondary-foreground text-sm font-medium"
            >
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              AI-Powered Media Analysis
            </motion.div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-balance">
              <span className="text-primary">The Iron Dome</span>
              <br />
              <span className="text-foreground">for Your Mind</span>
            </h1>

            <p className="text-xl md:text-2xl text-muted-foreground font-medium text-pretty">
              Navigate the Information Battlefield. See Every Side. Decide for Yourself.
            </p>

            <p className="text-base text-muted-foreground max-w-xl leading-relaxed">
              Stop being manipulated by echo chambers. Argument Cartographer maps polarized narratives from across the
              Indian media ecosystem, showing you claims, counter-claims, and evidence—all in one visual map.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <Button
                size="lg"
                asChild
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 h-12 text-base"
              >
                <Link href="/login">Start Mapping</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-border hover:bg-muted px-8 h-12 text-base gap-2 bg-transparent"
              >
                <Play className="w-4 h-4" />
                Watch Demo
              </Button>
            </div>
          </motion.div>

          {/* Right content - 40% Network Graph */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="lg:col-span-2 h-[400px] lg:h-[500px] relative"
          >
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-card/50 to-card/30 backdrop-blur-sm border border-border/50 overflow-hidden">
              <NetworkGraph />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={scrollToNext}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
      >
        <span className="text-sm">Scroll to explore</span>
        <ChevronDown className="w-6 h-6 bounce-arrow" />
      </motion.button>
    </section>
  )
}
