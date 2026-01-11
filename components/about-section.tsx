"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Users, Shield, Eye } from "lucide-react"

export function AboutSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="about" ref={ref} className="py-20 md:py-32 bg-background relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Text content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground text-balance">
              Our Mission: Empowering Citizens in the Age of 5GW
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              In 5th Generation Warfare, information is weaponized to manipulate public opinion. We believe citizens
              deserve to see the full picture before forming opinions. Argument Cartographer is our contribution to a
              more informed democracy.
            </p>
            <div className="grid sm:grid-cols-3 gap-4 pt-4">
              <div className="flex flex-col items-center p-4 rounded-xl bg-card border border-border">
                <Users className="w-8 h-8 text-primary mb-2" />
                <p className="text-sm text-muted-foreground text-center">Community Driven</p>
              </div>
              <div className="flex flex-col items-center p-4 rounded-xl bg-card border border-border">
                <Shield className="w-8 h-8 text-primary mb-2" />
                <p className="text-sm text-muted-foreground text-center">Bias Protected</p>
              </div>
              <div className="flex flex-col items-center p-4 rounded-xl bg-card border border-border">
                <Eye className="w-8 h-8 text-primary mb-2" />
                <p className="text-sm text-muted-foreground text-center">Full Transparency</p>
              </div>
            </div>
          </motion.div>

          {/* Right - Illustration */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-square max-w-md mx-auto relative">
              {/* Abstract people connecting illustration */}
              <svg viewBox="0 0 400 400" className="w-full h-full">
                {/* Central connection hub */}
                <motion.circle
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  cx="200"
                  cy="200"
                  r="40"
                  fill="currentColor"
                  className="text-primary/20"
                />

                {/* People nodes */}
                {[0, 60, 120, 180, 240, 300].map((angle, i) => {
                  const x = 200 + Math.cos((angle * Math.PI) / 180) * 120
                  const y = 200 + Math.sin((angle * Math.PI) / 180) * 120
                  return (
                    <g key={i}>
                      <motion.line
                        initial={{ pathLength: 0 }}
                        animate={isInView ? { pathLength: 1 } : {}}
                        transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
                        x1="200"
                        y1="200"
                        x2={x}
                        y2={y}
                        stroke="currentColor"
                        strokeWidth="2"
                        className="text-secondary"
                      />
                      <motion.circle
                        initial={{ scale: 0 }}
                        animate={isInView ? { scale: 1 } : {}}
                        transition={{ duration: 0.3, delay: 0.6 + i * 0.1 }}
                        cx={x}
                        cy={y}
                        r="20"
                        fill="currentColor"
                        className="text-secondary/30"
                      />
                      <motion.circle
                        initial={{ scale: 0 }}
                        animate={isInView ? { scale: 1 } : {}}
                        transition={{ duration: 0.3, delay: 0.7 + i * 0.1 }}
                        cx={x}
                        cy={y}
                        r="10"
                        fill="currentColor"
                        className="text-primary"
                      />
                    </g>
                  )
                })}

                {/* Central icon */}
                <motion.g
                  initial={{ scale: 0, rotate: -180 }}
                  animate={isInView ? { scale: 1, rotate: 0 } : {}}
                  transition={{ duration: 0.5, delay: 1.2 }}
                >
                  <circle cx="200" cy="200" r="25" fill="currentColor" className="text-primary" />
                  <text
                    x="200"
                    y="206"
                    textAnchor="middle"
                    fill="currentColor"
                    className="text-primary-foreground text-xl font-bold"
                  >
                    AC
                  </text>
                </motion.g>
              </svg>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
