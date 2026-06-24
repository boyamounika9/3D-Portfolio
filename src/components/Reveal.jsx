import { motion } from 'framer-motion'

export default function Reveal({
  children,
  delay = 0,
  className = '',
  as = 'div',
  y = 26,
  duration = 0.75,
}) {
  const Comp = motion[as] || motion.div
  return (
    <Comp
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px -10% 0px' }}
      transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </Comp>
  )
}
