"use client"

import { useEffect, useRef, useState, useCallback } from "react"

interface Node {
  id: number
  x: number
  y: number
  vx: number
  vy: number
  label: string
  color: string
  size: number
}

const labels = [
  "Pro-Gov Media",
  "Opposition Media",
  "Independent",
  "Social Media",
  "Fact Checkers",
  "Local News",
  "International",
]

export function NetworkGraph() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const nodesRef = useRef<Node[]>([])
  const animationRef = useRef<number | null>(null)
  const labelRefs = useRef<(HTMLDivElement | null)[]>([])
  const dimensionsRef = useRef({ width: 400, height: 400 })
  const [isInitialized, setIsInitialized] = useState(false)

  const initializeNodes = useCallback((width: number, height: number) => {
    const initialNodes: Node[] = labels.map((label, i) => ({
      id: i,
      x: width / 2 + Math.cos((i * 2 * Math.PI) / labels.length) * (width * 0.3),
      y: height / 2 + Math.sin((i * 2 * Math.PI) / labels.length) * (height * 0.3),
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      label,
      color: i % 2 === 0 ? "#8FBC8F" : "#2D5016",
      size: 8 + Math.random() * 8,
    }))
    nodesRef.current = initialNodes
  }, [])

  useEffect(() => {
    const container = containerRef.current
    const canvas = canvasRef.current
    if (!container || !canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set initial dimensions
    const updateDimensions = () => {
      const width = container.clientWidth || 400
      const height = container.clientHeight || 400
      dimensionsRef.current = { width, height }
      canvas.width = width
      canvas.height = height

      // Only initialize nodes once
      if (nodesRef.current.length === 0) {
        initializeNodes(width, height)
        setIsInitialized(true)
      }
    }

    updateDimensions()
    window.addEventListener("resize", updateDimensions)

    const animate = () => {
      const { width, height } = dimensionsRef.current
      ctx.clearRect(0, 0, width, height)

      const nodes = nodesRef.current
      if (nodes.length === 0) {
        animationRef.current = requestAnimationFrame(animate)
        return
      }

      // Update node positions directly in ref (no state updates)
      nodes.forEach((node) => {
        node.x += node.vx
        node.y += node.vy

        // Bounce off walls
        if (node.x < 50 || node.x > width - 50) node.vx *= -1
        if (node.y < 50 || node.y > height - 50) node.vy *= -1

        // Add some randomness
        node.vx += (Math.random() - 0.5) * 0.1
        node.vy += (Math.random() - 0.5) * 0.1

        // Damping
        node.vx *= 0.99
        node.vy *= 0.99

        node.x = Math.max(50, Math.min(width - 50, node.x))
        node.y = Math.max(50, Math.min(height - 50, node.y))
      })

      // Draw connections
      nodes.forEach((node, i) => {
        nodes.slice(i + 1).forEach((otherNode) => {
          const dx = otherNode.x - node.x
          const dy = otherNode.y - node.y
          const dist = Math.sqrt(dx * dx + dy * dy)

          if (dist < 200) {
            ctx.beginPath()
            ctx.moveTo(node.x, node.y)
            ctx.lineTo(otherNode.x, otherNode.y)
            ctx.strokeStyle = `rgba(143, 188, 143, ${1 - dist / 200})`
            ctx.lineWidth = 1.5
            ctx.stroke()
          }
        })
      })

      // Draw nodes
      nodes.forEach((node) => {
        // Glow effect
        const gradient = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, node.size * 2)
        gradient.addColorStop(0, node.color)
        gradient.addColorStop(1, "transparent")

        ctx.beginPath()
        ctx.arc(node.x, node.y, node.size * 2, 0, Math.PI * 2)
        ctx.fillStyle = gradient
        ctx.fill()

        // Core node
        ctx.beginPath()
        ctx.arc(node.x, node.y, node.size, 0, Math.PI * 2)
        ctx.fillStyle = node.color
        ctx.fill()
      })

      const { width: w, height: h } = dimensionsRef.current
      nodes.slice(0, 3).forEach((node, i) => {
        const labelEl = labelRefs.current[i]
        if (labelEl) {
          labelEl.style.left = `${(node.x / w) * 100}%`
          labelEl.style.top = `${(node.y / h) * 100}%`
        }
      })

      animationRef.current = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener("resize", updateDimensions)
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [initializeNodes])

  return (
    <div ref={containerRef} className="relative w-full h-full min-h-[400px]">
      <canvas ref={canvasRef} className="w-full h-full" />
      {isInitialized &&
        labels.slice(0, 3).map((label, i) => (
          <div
            key={i}
            ref={(el) => {
              labelRefs.current[i] = el
            }}
            className="absolute text-xs font-medium px-2 py-1 rounded-full bg-card/80 backdrop-blur-sm text-card-foreground border border-border shadow-sm transition-all duration-100 animate-pulse"
            style={{
              transform: "translate(-50%, -150%)",
              left: "50%",
              top: "50%",
            }}
          >
            {label}
          </div>
        ))}
    </div>
  )
}
