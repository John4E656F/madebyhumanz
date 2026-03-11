'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface TypewriterTextProps {
  text: string
  speed?: number
  delay?: number
  className?: string
  cursor?: boolean
  loop?: boolean
}

export default function TypewriterText({
  text,
  speed = 50,
  delay = 0,
  className = '',
  cursor = true,
  loop = false,
}: TypewriterTextProps) {
  const [displayText, setDisplayText] = useState('')
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)
  const [isComplete, setIsComplete] = useState(false)

  useEffect(() => {
    if (delay > 0 && currentIndex === 0 && !isDeleting) {
      const timeout = setTimeout(() => {
        setCurrentIndex(1)
      }, delay)
      return () => clearTimeout(timeout)
    }

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (currentIndex <= text.length) {
          setDisplayText(text.slice(0, currentIndex))
          setCurrentIndex(currentIndex + 1)
        } else {
          if (loop) {
            setTimeout(() => setIsDeleting(true), 2000)
          } else {
            setIsComplete(true)
          }
        }
      } else {
        if (currentIndex > 0) {
          setCurrentIndex(currentIndex - 1)
          setDisplayText(text.slice(0, currentIndex - 1))
        } else {
          setIsDeleting(false)
          setIsComplete(false)
        }
      }
    }, isDeleting ? speed / 2 : speed)

    return () => clearTimeout(timeout)
  }, [currentIndex, isDeleting, text, speed, delay, loop])

  return (
    <div className={`inline-flex items-center ${className}`}>
      <span className="relative">
        {displayText}
        <AnimatePresence>
          {cursor && !isComplete && (
            <motion.span
              className="inline-block w-[2px] h-[1.2em] bg-primary-500 ml-[2px]"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0] }}
              exit={{ opacity: 0 }}
              transition={{
                duration: 0.8,
                repeat: Infinity,
                repeatType: 'reverse',
              }}
            />
          )}
        </AnimatePresence>
      </span>
      <span className="invisible">{text}</span>
    </div>
  )
}