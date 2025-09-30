"use client"

import { motion } from "framer-motion"

export function AnimatedBackground() {
  const shapes = [
    { id: 1, size: 300, x: 10, y: 20, duration: 20, delay: 0, color: "from-cyan-500/20 to-blue-500/20" },
    { id: 2, size: 250, x: 70, y: 60, duration: 25, delay: 2, color: "from-blue-500/20 to-purple-500/20" },
    { id: 3, size: 200, x: 40, y: 70, duration: 22, delay: 4, color: "from-cyan-400/20 to-cyan-600/20" },
    { id: 4, size: 280, x: 80, y: 30, duration: 23, delay: 1, color: "from-blue-400/20 to-blue-600/20" },
  ]

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden opacity-40">
      {shapes.map((shape) => (
        <motion.div
          key={shape.id}
          className={`absolute rounded-full bg-gradient-to-br ${shape.color} blur-3xl`}
          style={{
            width: shape.size,
            height: shape.size,
            left: `${shape.x}%`,
            top: `${shape.y}%`,
          }}
          animate={{
            x: [0, 50, -50, 0],
            y: [0, -50, 50, 0],
            scale: [1, 1.2, 0.8, 1],
            rotate: [0, 90, 180, 270, 360],
          }}
          transition={{
            duration: shape.duration,
            repeat: Number.POSITIVE_INFINITY,
            delay: shape.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  )
}
