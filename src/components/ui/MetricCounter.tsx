import { useEffect, useState } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

interface MetricCounterProps {
  value: number
  unit: string
  prefix?: string
  duration?: number
  className?: string
}

export function MetricCounter({
  value,
  unit,
  prefix,
  duration = 1800,
  className = '',
}: MetricCounterProps) {
  const [displayed, setDisplayed] = useState(0)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced) {
      setDisplayed(value)
      return
    }

    let start: number | null = null
    const step = (ts: number) => {
      if (!start) start = ts
      const progress = Math.min((ts - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3) // ease-out-cubic
      setDisplayed(Math.round(eased * value))
      if (progress < 1) requestAnimationFrame(step)
    }

    const raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [value, duration, reduced])

  return (
    <span className={className}>
      {prefix && <span>{prefix}</span>}
      {displayed}
      {unit}
    </span>
  )
}
