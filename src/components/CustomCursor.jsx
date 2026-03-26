import { useEffect, useRef } from 'react'

export default function CustomCursor() {
    const dotRef = useRef(null)
    const ringRef = useRef(null)

    useEffect(() => {
        const dot = dotRef.current
        const ring = ringRef.current
        let mouseX = 0, mouseY = 0
        let ringX = 0, ringY = 0

        const handleMouseMove = (e) => {
            mouseX = e.clientX
            mouseY = e.clientY
            dot.style.left = mouseX + 'px'
            dot.style.top = mouseY + 'px'
        }

        const handleMouseEnter = () => { ring.classList.add('hover') }
        const handleMouseLeave = () => { ring.classList.remove('hover') }

        const animateRing = () => {
            ringX += (mouseX - ringX) * 0.12
            ringY += (mouseY - ringY) * 0.12
            ring.style.left = ringX + 'px'
            ring.style.top = ringY + 'px'
            requestAnimationFrame(animateRing)
        }
        animateRing()

        window.addEventListener('mousemove', handleMouseMove)

        const hoverElements = document.querySelectorAll('a, button, .glass-card, .skill-badge, .social-icon')
        hoverElements.forEach(el => {
            el.addEventListener('mouseenter', handleMouseEnter)
            el.addEventListener('mouseleave', handleMouseLeave)
        })

        return () => {
            window.removeEventListener('mousemove', handleMouseMove)
        }
    }, [])

    return (
        <>
            <div className="cursor-dot" ref={dotRef} />
            <div className="cursor-ring" ref={ringRef} />
        </>
    )
}
