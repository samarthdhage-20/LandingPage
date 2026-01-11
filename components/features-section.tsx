"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { CircleSlash2, SearchCheck, Map, RefreshCw, Scale, MapPin } from "lucide-react"

const features = [
  {
    icon: CircleSlash2,
    title: "Break Echo Chambers",
    description: "Expose yourself to perspectives you'd never see in your feed",
  },
  {
    icon: SearchCheck,
    title: "Evidence-Based",
    description: "Every claim is linked to source material with credibility scores",
  },
  {
    icon: Map,
    title: "Visual Clarity",
    description: "Complex debates simplified into intuitive argument maps",
  },
  {
    icon: RefreshCw,
    title: "Real-Time Updates",
    description: "Live tracking of evolving narratives as news breaks",
  },
  {
    icon: Scale,
    title: "Bias-Free AI",
    description: "Our AI doesn't take sides—it just maps the battlefield",
  },
  {
    icon: MapPin,
    title: "Indian Media Focus",
    description: "Built specifically for India's unique media ecosystem",
  },
]

export function FeaturesSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="features" ref={ref} className="py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4 md:px-6">
        {/* Section title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Why Argument Cartographer?
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Built with the tools and insights you need to navigate information warfare
          </p>
        </motion.div>

        {/* Features grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.02, y: -4 }}
              className="group p-6 rounded-2xl bg-gradient-to-br from-card to-secondary/10 border border-border hover:border-primary/50 hover:shadow-lg transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
