"use client"

import { useState, useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Network, CheckCircle, AlertCircle } from "lucide-react"
import Link from "next/link"

const proGovClaims = [
  "Mining operations follow all environmental regulations",
  "Jobs created for 5000+ local workers",
  "Revenue funds local infrastructure development",
  "Third-party audits confirm compliance",
]

const oppositionClaims = [
  "Irreversible damage to biodiversity",
  "Local water sources contaminated",
  "Indigenous communities displaced",
  "Environmental clearances obtained illegally",
]

export function LiveDemo() {
  const [showMap, setShowMap] = useState(false)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section ref={ref} className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        {/* Section title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            See It In Action: The Aravali Mining Controversy
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Watch how we map conflicting narratives into a clear argument structure
          </p>
        </motion.div>

        {/* Demo container */}
        <div className="relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className={`grid transition-all duration-500 ${showMap ? "md:grid-cols-3" : "md:grid-cols-2"} gap-6`}
          >
            {/* Pro-Government Panel */}
            <motion.div
              animate={showMap ? { x: 0 } : {}}
              className="p-6 rounded-2xl bg-card border-2 border-green-500/30 hover:border-green-500/50 transition-colors"
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <h3 className="font-bold text-lg text-foreground">Pro-Government Narrative</h3>
              </div>
              <ul className="space-y-3">
                {proGovClaims.map((claim, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.4 + i * 0.1 }}
                    className="flex items-start gap-2 text-sm text-muted-foreground"
                  >
                    <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
                    {claim}
                  </motion.li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2 mt-4">
                <Badge variant="secondary" className="text-xs">
                  Times Now
                </Badge>
                <Badge variant="secondary" className="text-xs">
                  Republic TV
                </Badge>
              </div>
            </motion.div>

            {/* Center Map (visible when toggled) */}
            {showMap && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="p-6 rounded-2xl bg-card border border-primary/30 flex flex-col items-center justify-center min-h-[300px]"
              >
                <div className="relative w-full h-full flex items-center justify-center">
                  {/* Simplified argument map visualization */}
                  <svg className="w-full h-48" viewBox="0 0 200 120">
                    {/* Central node */}
                    <circle cx="100" cy="60" r="20" fill="currentColor" className="text-primary/20" />
                    <text x="100" y="65" textAnchor="middle" className="text-[8px] fill-foreground">
                      Issue
                    </text>

                    {/* Left nodes (Pro) */}
                    <circle cx="40" cy="30" r="12" fill="currentColor" className="text-green-500/30" />
                    <circle cx="40" cy="90" r="12" fill="currentColor" className="text-green-500/30" />

                    {/* Right nodes (Opposition) */}
                    <circle cx="160" cy="30" r="12" fill="currentColor" className="text-orange-500/30" />
                    <circle cx="160" cy="90" r="12" fill="currentColor" className="text-orange-500/30" />

                    {/* Connection lines */}
                    <line
                      x1="52"
                      y1="30"
                      x2="80"
                      y2="50"
                      stroke="currentColor"
                      strokeWidth="1"
                      className="text-green-500/50"
                    />
                    <line
                      x1="52"
                      y1="90"
                      x2="80"
                      y2="70"
                      stroke="currentColor"
                      strokeWidth="1"
                      className="text-green-500/50"
                    />
                    <line
                      x1="148"
                      y1="30"
                      x2="120"
                      y2="50"
                      stroke="currentColor"
                      strokeWidth="1"
                      className="text-orange-500/50"
                    />
                    <line
                      x1="148"
                      y1="90"
                      x2="120"
                      y2="70"
                      stroke="currentColor"
                      strokeWidth="1"
                      className="text-orange-500/50"
                    />
                  </svg>

                  <div className="absolute bottom-0 flex gap-4 text-xs">
                    <div className="flex items-center gap-1">
                      <div className="w-3 h-3 rounded-full bg-green-500/50" />
                      <span className="text-muted-foreground">Verified</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="w-3 h-3 rounded-full bg-orange-500/50" />
                      <span className="text-muted-foreground">Disputed</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Opposition Panel */}
            <motion.div
              animate={showMap ? { x: 0 } : {}}
              className="p-6 rounded-2xl bg-card border-2 border-orange-500/30 hover:border-orange-500/50 transition-colors"
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-orange-500" />
                <h3 className="font-bold text-lg text-foreground">Opposition Narrative</h3>
              </div>
              <ul className="space-y-3">
                {oppositionClaims.map((claim, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.4 + i * 0.1 }}
                    className="flex items-start gap-2 text-sm text-muted-foreground"
                  >
                    <AlertCircle className="w-4 h-4 text-orange-500 mt-0.5 shrink-0" />
                    {claim}
                  </motion.li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2 mt-4">
                <Badge variant="secondary" className="text-xs">
                  NDTV
                </Badge>
                <Badge variant="secondary" className="text-xs">
                  The Wire
                </Badge>
              </div>
            </motion.div>
          </motion.div>

          {/* Toggle Map Button */}
          <div className="flex flex-col items-center gap-4 mt-8">
            <Button onClick={() => setShowMap(!showMap)} variant="outline" size="lg" className="gap-2">
              <Network className="w-5 h-5" />
              {showMap ? "Hide Argument Map" : "Show Argument Map"}
            </Button>
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              <Link href="/login">Try Your Own Topic</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
