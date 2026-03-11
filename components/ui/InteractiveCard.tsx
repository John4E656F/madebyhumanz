'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

interface InteractiveCardProps {
  children: React.ReactNode
  className?: string
  intensity?: number
  rotateX?: number
  rotateY?: number
  scale?: number
}

export default function InteractiveCard({
  children,
  className = '',
  intensity = 15,
  rotateX = 5,
  rotateY = 5,
  scale = 1.05,
}: InteractiveCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [isHovered, setIsHovered] = useState(false)
  
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  
  const rotateXSpring = useSpring(useTransform(mouseX, [-100, 100], [-rotateX, rotateX]), {
    stiffness: 300,
    damping: 30,
  })
  
  const rotateYSpring = useSpring(useTransform(mouseY, [-100, 100], [rotateY, -rotateY]), {
    stiffness: 300,
    damping: 30,
  })
  
  const scaleSpring = useSpring(isHovered ? scale : 1, {
    stiffness: 300,
    damping: 20,
  })
  
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return
    
    const rect = cardRef.current.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2
    
    mouseX.set((e.clientX - centerX) / (rect.width / 2) * intensity)
    mouseY.set((e.clientY - centerY) / (rect.height / 2) * intensity)
  }
  
  const handleMouseLeave = () => {
    setIsHovered(false)
    mouseX.set(0)
    mouseY.set(0)
  }
  
  return (
    <motion.div
      ref={cardRef}
      className={`relative ${className}`}
      style={{
        rotateX: rotateXSpring,
        rotateY: rotateYSpring,
        scale: scaleSpring,
        transformStyle: 'preserve-3d',
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      whileHover={{ zIndex: 50 }}
    >
      {children}
      
      {/* Glow effect */}
      <motion.div
        className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(59, 130, 246, 0.1), transparent 50%)',
        }}
        animate={{
          '--mouse-x': `${mouseX.get() + 50}%`,
          '--mouse-y': `${mouseY.get() + 50}%`,
        } as any}
      />
    </motion.div>
  )
}