'use client'

import {useEffect} from 'react'

export function AmbientPointer() {
  useEffect(() => {
    const atmospheres = Array.from(document.querySelectorAll<HTMLElement>('.hero-atmosphere'))
    if (!atmospheres.length) return
    let pointerX = window.innerWidth / 2
    let pointerY = window.innerHeight / 2
    let raf = 0

    const move = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return
      pointerX = event.clientX
      pointerY = event.clientY + window.scrollY
      if (raf) return
      raf = window.requestAnimationFrame(() => {
        raf = 0
        for (const atmosphere of atmospheres) {
          const bounds = atmosphere.getBoundingClientRect()
          const pageTop = bounds.top + window.scrollY
          const inside = pointerY >= pageTop && pointerY <= pageTop + bounds.height
          atmosphere.toggleAttribute('data-pointer-active', inside)
          atmosphere.style.setProperty('--pointer-x', `${pointerX}px`)
          atmosphere.style.setProperty('--pointer-y', `${pointerY}px`)
        }
      })
    }

    window.addEventListener('pointermove', move, {passive: true})
    return () => { window.removeEventListener('pointermove', move); if (raf) window.cancelAnimationFrame(raf) }
  }, [])

  return null
}
