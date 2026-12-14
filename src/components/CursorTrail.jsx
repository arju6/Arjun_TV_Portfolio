import { useEffect, useRef } from 'react'

export default function CursorTrail() {
  const trail = useRef(null)

  useEffect(() => {
    const dots = trail.current.children
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let next = 0
    let lastTime = -Infinity
    let lastX = -Infinity
    let lastY = -Infinity

    function move(event) {
      if (event.pointerType !== 'mouse' || event.timeStamp - lastTime < 24) return
      const { clientX: x, clientY: y } = event
      if (Math.hypot(x - lastX, y - lastY) < 5) return
      lastX = x
      lastY = y
      lastTime = event.timeStamp
      const dot = dots[next]
      next = (next + 1) % dots.length
      const position = `translate3d(${x - 2}px, ${y - 2}px, 0)`
      dot.animate([
        { transform: position, opacity: 0.65 },
        { transform: position + ' scale(0.25)', opacity: 0 },
      ], { duration: 160, easing: 'ease-out' })
    }

    function stop() {
      window.removeEventListener('pointermove', move)
      for (const animation of trail.current.getAnimations({ subtree: true })) animation.cancel()
      lastTime = lastX = lastY = -Infinity
    }

    function sync() {
      stop()
      if (!motion.matches && !document.hidden) window.addEventListener('pointermove', move, { passive: true })
    }

    sync()
    motion.addEventListener('change', sync)
    document.addEventListener('visibilitychange', sync)
    return () => {
      window.removeEventListener('pointermove', move)
      motion.removeEventListener('change', sync)
      document.removeEventListener('visibilitychange', sync)
    }
  }, [])

  return (
    <span ref={trail} className="cursor-trail" aria-hidden="true">
      {Array.from({ length: 7 }, (_, index) => <i key={index} />)}
    </span>
  )
}
