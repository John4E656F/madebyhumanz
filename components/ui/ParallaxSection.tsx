'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

interface ParallaxSectionProps {
  children: React.ReactNode
  className?: string
  speed?: number
  direction?: 'up' | 'down' | 'left' | 'right'
  offset?: number
}

export default function ParallaxSection({
  children,
  className = '',
  speed = 0.5,
  direction = 'up',
  offset = 0,
}: ParallaxSectionProps) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const getTransform = () => {
    const baseTransform = useTransform(scrollYProgress, [0, 1], [offset, offset - 100 * speed])
    
    switch (direction) {
      case 'up':
        return { y: baseTransform }
      case 'down':
        return { y: useTransform(scrollYProgress, [0, 1], [offset, offset + 100 * speed]) }
      case 'left':
        return { x: useTransform(scrollYProgress, [0, 1], [offset, offset - 100 * speed]) }
      case 'right':
        return { x: useTransform(scrollYProgress, [0, 1], [offset, offset + 100 * speed]) }
      default:
        return { y: baseTransform }
    }
  }

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div style={getTransform()}>
        {children}
      </motion.div>
    </div>
  )
}