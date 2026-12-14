import { useEffect, useRef, useState } from 'react'
import './RobotMascot.css'

const idleActions = ['blink', 'wave', 'blink', 'jump']
const duration = { hello: 1300, wave: 950, blink: 230, jump: 720, fallen: 1900 }

export default function RobotMascot() {
  const button = useRef(null)
  const [action, setAction] = useState('hello')

  useEffect(() => {
    if (document.hidden || action === 'rest') return
    const delay = duration[action] ?? 5500 + Math.random() * 4500
    const timer = window.setTimeout(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setAction('rest')
      else if (action === 'idle') setAction(idleActions[Math.floor(Math.random() * idleActions.length)])
      else setAction('idle')
    }, delay)
    return () => window.clearTimeout(timer)
  }, [action])

  useEffect(() => {
    const node = button.current
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    let x = 0
    let y = 0
    function updateLook() {
      frame = 0
      const rect = node.getBoundingClientRect()
      const dx = Math.tanh((x - rect.left - rect.width / 2) / 220)
      const dy = Math.tanh((y - rect.top - rect.height / 3) / 170)
      node.style.setProperty('--turn', dx * 7 + 'deg')
      node.style.setProperty('--tilt', -dy * 8 + 'deg')
      node.style.setProperty('--look-x', dx * 4 + 'px')
      node.style.setProperty('--look-y', dy * 2.8 + 'px')
    }
    function track(event) {
      if (event.pointerType === 'touch') return
      x = event.clientX
      y = event.clientY
      if (!frame) frame = requestAnimationFrame(updateLook)
    }
    function sync() {
      window.removeEventListener('pointermove', track)
      cancelAnimationFrame(frame)
      frame = 0
      if (!document.hidden && !motion.matches) window.addEventListener('pointermove', track, { passive: true })
      setAction(document.hidden || motion.matches ? 'rest' : 'idle')
    }
    if (!document.hidden && !motion.matches) window.addEventListener('pointermove', track, { passive: true })
    else setAction('rest')
    motion.addEventListener('change', sync)
    document.addEventListener('visibilitychange', sync)
    return () => {
      window.removeEventListener('pointermove', track)
      motion.removeEventListener('change', sync)
      document.removeEventListener('visibilitychange', sync)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <button className="robot-mascot" type="button" ref={button} data-action={action}
      aria-label="Play with the robot" onClick={() => setAction('fallen')}
      onPointerEnter={event => {
        if (event.pointerType !== 'touch' && action !== 'fallen') setAction('wave')
      }}>
      <span className="robot-figure" aria-hidden="true">
        <span className="robot-foot left" /><span className="robot-foot right" />
        <span className="robot-torso" />
        <span className="robot-arm left" /><span className="robot-arm right" />
        <span className="robot-head"><span className="robot-visor">
          <span className="robot-gaze"><i /><i /></span>
        </span></span>
      </span>
    </button>
  )
}
