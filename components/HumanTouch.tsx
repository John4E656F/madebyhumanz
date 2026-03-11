'use client'

import { useState, useEffect } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { Hand, Heart, Sparkles, Coffee, Users, Target } from 'lucide-react'

export default function HumanTouch() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener('mousemove', handleMouseMove)
    setIsVisible(true)

    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const humanElements = [
    {
      icon: Hand,
      title: 'Hand-Crafted',
      description: 'Every line of code, every design element is thoughtfully created by human hands.',
      delay: 0,
    },
    {
      icon: Heart,
      title: 'Heart-Driven',
      description: 'We care about your business success as much as you do. This is personal.',
      delay: 0.2,
    },
    {
      icon: Coffee,
      title: 'Coffee-Fueled',
      description: 'Real conversations over real coffee. That\'s where the best ideas happen.',
      delay: 0.4,
    },
    {
      icon: Users,
      title: 'Collaborative',
      description: 'You\'re part of the process. Your insights + our expertise = magic.',
      delay: 0.6,
    },
    {
      icon: Target,
      title: 'Goal-Oriented',
      description: 'We measure success by your business metrics, not just pretty designs.',
      delay: 0.8,
    },
    {
      icon: Sparkles,
      title: 'Passion-Powered',
      description: 'We love what we do, and it shows in every project we deliver.',
      delay: 1,
    },
  ]

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Interactive background */}
      <div className="absolute inset-0">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-primary-400 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              x: [0, (Math.random() - 0.5) * 100],
              y: [0, (Math.random() - 0.5) * 100],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              repeatType: 'reverse',
              delay: i * 0.1,
            }}
          />
        ))}
      </div>

      {/* Mouse follower */}
      <motion.div
        className="fixed w-64 h-64 rounded-full bg-gradient-to-r from-primary-500/10 to-primary-600/10 blur-3xl pointer-events-none z-0"
        animate={{
          x: mousePosition.x - 128,
          y: mousePosition.y - 128,
        }}
        transition={{
          type: 'spring',
          stiffness: 150,
          damping: 15,
          mass: 0.1,
        }}
      />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-32">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <span className="inline-flex items-center gap-x-2 rounded-full bg-primary-100 px-4 py-2 text-sm font-semibold text-primary-700 mb-6">
              <Sparkles className="h-4 w-4" />
              The Human Difference
            </span>
            
            <h1 className="text-6xl lg:text-8xl font-bold text-gray-900 mb-8 leading-tight">
              Made By{' '}
              <span className="relative inline-block">
                <span className="text-primary-600">Humans</span>
                <motion.div
                  className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-primary-500 to-primary-700"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.5, duration: 1 }}
                />
              </span>
              ,<br />
              For Humans
            </h1>
            
            <p className="text-2xl lg:text-3xl text-gray-600 max-w-3xl mx-auto">
              In a world of AI-generated sameness, we choose the human touch.
              Because real creativity, real empathy, and real connection still matter.
            </p>
          </motion.div>

          {/* Human elements grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {humanElements.map((element, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: element.delay }}
                whileHover={{ scale: 1.05, rotate: 1 }}
                className="relative"
              >
                <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all border border-white/20">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700 text-white mb-6">
                    <element.icon className="h-8 w-8" />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    {element.title}
                  </h3>
                  
                  <p className="text-gray-600">
                    {element.description}
                  </p>
                  
                  {/* Hand-drawn underline */}
                  <motion.div
                    className="mt-6 h-1 w-16 bg-gradient-to-r from-primary-500 to-primary-700 rounded-full"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    transition={{ delay: 0.2 }}
                    viewport={{ once: true }}
                  />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Interactive quote */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.5 }}
            className="mt-20 text-center"
          >
            <div className="inline-block max-w-2xl">
              <div className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                "Technology should serve{' '}
                <span className="text-primary-600 relative">
                  people
                  <motion.span
                    className="absolute -bottom-1 left-0 right-0 h-2 bg-primary-200/50 rounded-full"
                    animate={{
                      scaleX: [0, 1, 0],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      repeatType: 'reverse',
                    }}
                  />
                </span>
                , not replace them."
              </div>
              <div className="text-gray-600 text-lg">
                — Our design philosophy
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Floating elements */}
      <motion.div
        className="absolute top-1/4 left-10 w-8 h-8 rounded-full bg-primary-500/20"
        animate={{
          y: [0, -20, 0],
          rotate: 360,
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          repeatType: 'reverse',
        }}
      />
      <motion.div
        className="absolute bottom-1/4 right-10 w-12 h-12 rounded-full bg-primary-600/10"
        animate={{
          y: [0, 20, 0],
          rotate: -360,
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          repeatType: 'reverse',
        }}
      />
    </div>
  )
}