'use client'

import {useEffect, useRef} from 'react'

const STREAMS = Array.from({length: 12}, (_, index) => ({
  side: index % 2 === 0 ? 1 : -1,
  lane: Math.floor(index / 2) - 2.5,
  phase: index * 2.399,
}))

export function CallWaveScene({locale}: {locale: string}) {
  const sceneRef = useRef<HTMLElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const scene = sceneRef.current
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d', {alpha: true})
    if (!scene || !canvas || !context) return

    let width = 0
    let height = 0
    let visible = false
    let frame = 0
    let elapsed = 0
    let previousFrame = 0
    let lastPaint = 0
    let pointerX = 0
    let pointerY = 0
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

    const resize = new ResizeObserver(([entry]) => {
      width = entry.contentRect.width
      height = entry.contentRect.height
      const ratio = Math.min(window.devicePixelRatio || 1, 1.25)
      canvas.width = Math.round(width * ratio)
      canvas.height = Math.round(height * ratio)
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
      if (reducedMotion.matches || !visible) draw()
    })

    const draw = () => {
      if (!width || !height) return
      const cx = width / 2
      const cy = height / 2
      const radius = Math.min(37, height * .22)
      context.clearRect(0, 0, width, height)
      context.lineCap = 'round'
      for (const [index, stream] of STREAMS.entries()) {
        context.beginPath()
        for (let sample = 0; sample <= 88; sample++) {
          const progress = sample / 88
          const remaining = 1 - progress
          const phase = progress * 12 - elapsed * 1.3 + stream.phase
          const x = cx + stream.side * (cx + 45) * remaining ** 1.45
          const y = cy + stream.lane * height * .085 * remaining
            + Math.sin(phase) * height * .19 * remaining
            + Math.cos(phase * .43) * height * .08 * remaining
          if (sample === 0) context.moveTo(x, y)
          else context.lineTo(x, y)
        }
        context.strokeStyle = index % 3 === 0 ? 'rgba(255,154,97,.48)' : 'rgba(231,223,213,.27)'
        context.lineWidth = index % 3 === 0 ? 1.1 : .75
        context.stroke()
      }

      context.fillStyle = '#fff'
      context.strokeStyle = 'rgba(255,255,255,.82)'
      context.lineWidth = 1
      context.beginPath()
      context.arc(cx, cy, radius, 0, Math.PI * 2)
      context.fill()
      context.stroke()

      const gazeX = Math.max(-radius * .28, Math.min(radius * .28, (pointerX - cx) * .17))
      const gazeY = Math.max(-radius * .25, Math.min(radius * .25, (pointerY - cy) * .16))
      const pupil = radius * .62
      const blink = Math.max(0, 1 - Math.abs((elapsed % 6.4) - 4.7) / .11)
      context.fillStyle = '#11121a'
      context.beginPath()
      context.roundRect(cx + gazeX - pupil / 2, cy + gazeY - pupil / 2, pupil, pupil, pupil * .22)
      context.fill()
      if (blink > 0) {
        context.fillStyle = '#fff'
        context.fillRect(cx - radius, cy - radius * blink, radius * 2, radius * 2 * blink)
      }
    }

    const stop = () => {
      if (frame) window.cancelAnimationFrame(frame)
      frame = 0
      previousFrame = 0
      lastPaint = 0
    }

    const tick = (now: number) => {
      if (previousFrame) elapsed += Math.min(45, now - previousFrame) / 1000
      previousFrame = now
      if (!lastPaint || now - lastPaint > 1000 / 36) {
        draw()
        lastPaint = now
      }
      frame = window.requestAnimationFrame(tick)
    }

    const sync = () => {
      stop()
      if (visible && !reducedMotion.matches && !document.hidden) {
        frame = window.requestAnimationFrame(tick)
      } else {
        draw()
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    }, {threshold: .05})
    const move = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return
      const bounds = canvas.getBoundingClientRect()
      pointerX = event.clientX - bounds.left
      pointerY = event.clientY - bounds.top
      if (visible && reducedMotion.matches) draw()
    }
    const motionChange = () => sync()
    const visibilityChange = () => sync()

    resize.observe(canvas)
    observer.observe(scene)
    scene.addEventListener('pointermove', move, {passive: true})
    reducedMotion.addEventListener('change', motionChange)
    document.addEventListener('visibilitychange', visibilityChange)

    return () => {
      stop()
      resize.disconnect()
      observer.disconnect()
      scene.removeEventListener('pointermove', move)
      reducedMotion.removeEventListener('change', motionChange)
      document.removeEventListener('visibilitychange', visibilityChange)
    }
  }, [])

  return (
    <section className="call-wave-scene" ref={sceneRef} aria-label={locale === 'fa' ? 'صحنه موج صدای کالسا' : 'Callsa call wave scene'}>
      <canvas className="call-wave-canvas" ref={canvasRef} aria-hidden="true"/>
      <div className="call-wave-copy" dir={locale === 'fa' ? 'rtl' : 'ltr'}>
        <h4>{locale === 'fa' ? <>تماس ها را بشنوید.<br/><span>فرصت ها را پیدا کنید.</span></> : <>Listen to conversations.<br/><span>Find opportunities.</span></>}</h4>
      </div>
    </section>
  )
}
