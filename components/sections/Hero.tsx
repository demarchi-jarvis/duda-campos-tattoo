'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Calendar, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/Button'

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.3,
    },
  },
}

const item = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: [0.25, 0.46, 0.45, 0.94] },
  },
}

export function Hero() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  return (
    <section
      id="inicio"
      ref={ref}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Subtle gradient background */}
      <div className="absolute inset-0 bg-background" />
      <div className="absolute inset-0 bg-gradient-radial from-muted/30 via-background to-background" />

      {/* Noise texture overlay for tactile feel */}
      <div
        className="absolute inset-0 opacity-[0.025] pointer-events-none bg-noise"
        aria-hidden="true"
      />

      {/* Thin horizontal accent lines */}
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: 1, opacity: 1 }}
        transition={{ duration: 1.2, delay: 1.1, ease: [0.25, 0.46, 0.45, 0.94] }}
        style={{ transformOrigin: 'left' }}
        className="absolute top-[38%] left-0 right-0 h-px bg-border/40"
      />
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: 1, opacity: 1 }}
        transition={{ duration: 1.2, delay: 1.3, ease: [0.25, 0.46, 0.45, 0.94] }}
        style={{ transformOrigin: 'right' }}
        className="absolute top-[62%] left-0 right-0 h-px bg-border/40"
      />

      {/* Content with parallax */}
      <motion.div
        style={{ y, opacity }}
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 text-center px-5 md:px-10 max-w-[95vw] mx-auto select-none"
      >
        {/* Eyebrow label */}
        <motion.div variants={item} className="mb-8 flex items-center justify-center gap-3">
          <div className="h-px w-10 bg-muted-foreground/40" />
          <span className="text-[11px] tracking-[0.35em] uppercase text-muted-foreground font-medium">
            São Paulo · Brasil
          </span>
          <div className="h-px w-10 bg-muted-foreground/40" />
        </motion.div>

        {/* Hero headline — responsive fluid type */}
        <motion.h1
          variants={item}
          className="font-display font-black uppercase leading-[0.82] tracking-tight text-foreground"
          style={{ fontSize: 'clamp(3.5rem, 14vw, 11rem)' }}
        >
          DUDA
          <br />
          CAMPOS
        </motion.h1>

        {/* Divider with title */}
        <motion.div
          variants={item}
          className="mt-8 mb-10 flex items-center justify-center gap-5"
        >
          <div className="h-px w-16 md:w-28 bg-border" />
          <span className="text-xs md:text-sm tracking-[0.22em] uppercase text-muted-foreground font-medium whitespace-nowrap">
            Tattoo Artist
          </span>
          <div className="h-px w-16 md:w-28 bg-border" />
        </motion.div>

        {/* CTA group */}
        <motion.div
          variants={item}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button href="#agendamento" size="lg">
            <Calendar className="w-4 h-4" />
            Agendar Sessão
          </Button>
          <Button href="#portfolio" variant="outline" size="lg">
            Ver Portfólio
            <ChevronDown className="w-4 h-4" />
          </Button>
        </motion.div>

        {/* Stats row */}
        <motion.div
          variants={item}
          className="mt-16 grid grid-cols-3 gap-6 max-w-xs mx-auto"
        >
          {[
            { value: '500+', label: 'Tatuagens' },
            { value: '7+', label: 'Anos' },
            { value: '100%', label: 'Exclusivas' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-display font-black text-xl text-foreground">{stat.value}</p>
              <p className="text-[10px] tracking-widest uppercase text-muted-foreground mt-0.5">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] tracking-[0.25em] uppercase text-muted-foreground/50">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="w-4 h-4 text-muted-foreground/50" />
        </motion.div>
      </motion.div>
    </section>
  )
}
