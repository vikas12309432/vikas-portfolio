import { useEffect, useRef, useState } from 'react'

export function useInView(options = {}) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setInView(true); observer.disconnect() } },
      { threshold: 0.15, ...options }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return [ref, inView]
}

export function useTypewriter(words, speed = 100, pause = 1800) {
  const [displayed, setDisplayed] = useState('')
  const [index, setIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = words[index]
    const delay = deleting ? speed / 2 : speed
    const timer = setTimeout(() => {
      if (!deleting) {
        setDisplayed(current.slice(0, displayed.length + 1))
        if (displayed.length === current.length) setTimeout(() => setDeleting(true), pause)
      } else {
        setDisplayed(current.slice(0, displayed.length - 1))
        if (displayed.length === 0) { setDeleting(false); setIndex((index + 1) % words.length) }
      }
    }, delay)
    return () => clearTimeout(timer)
  }, [displayed, deleting, index, words, speed, pause])

  return displayed
}

export function useCounter(target, duration = 2000, inView = false) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!inView) return
    let start = 0
    const end = parseInt(target)
    if (isNaN(end)) return
    const increment = end / (duration / 16)
    const timer = setInterval(() => {
      start += increment
      if (start >= end) { setCount(end); clearInterval(timer) }
      else setCount(Math.floor(start))
    }, 16)
    return () => clearInterval(timer)
  }, [inView, target, duration])
  return count
}
