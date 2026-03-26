import { useEffect, useRef } from 'react'

export default function ParticleBackground() {
    const canvasRef = useRef(null)

    useEffect(() => {
        const canvas = canvasRef.current
        const ctx = canvas.getContext('2d')
        let animFrame
        let particles = []
        let mouse = { x: null, y: null }

        const resize = () => {
            canvas.width = window.innerWidth
            canvas.height = window.innerHeight
        }
        resize()
        window.addEventListener('resize', resize)
        window.addEventListener('mousemove', (e) => {
            mouse.x = e.clientX
            mouse.y = e.clientY
        })

        class Particle {
            constructor() {
                this.reset()
            }
            reset() {
                this.x = Math.random() * canvas.width
                this.y = Math.random() * canvas.height
                this.size = Math.random() * 2 + 0.5
                this.speedX = (Math.random() - 0.5) * 0.4
                this.speedY = (Math.random() - 0.5) * 0.4
                this.opacity = Math.random() * 0.6 + 0.1
                const rand = Math.random()
                if (rand < 0.5) {
                    this.color = `rgba(0, 255, 178, ${this.opacity})`
                } else if (rand < 0.8) {
                    this.color = `rgba(0, 195, 255, ${this.opacity})`
                } else {
                    this.color = `rgba(124, 58, 237, ${this.opacity})`
                }
            }
            update() {
                this.x += this.speedX
                this.y += this.speedY
                // Mouse repulsion
                if (mouse.x && mouse.y) {
                    const dx = this.x - mouse.x
                    const dy = this.y - mouse.y
                    const dist = Math.sqrt(dx * dx + dy * dy)
                    if (dist < 100) {
                        this.x += (dx / dist) * 1.5
                        this.y += (dy / dist) * 1.5
                    }
                }
                if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) {
                    this.reset()
                }
            }
            draw() {
                ctx.beginPath()
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
                ctx.fillStyle = this.color
                ctx.fill()
            }
        }

        // Create particles
        for (let i = 0; i < 120; i++) {
            particles.push(new Particle())
        }

        // Connect nearby particles
        function connectParticles() {
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x
                    const dy = particles[i].y - particles[j].y
                    const dist = Math.sqrt(dx * dx + dy * dy)
                    if (dist < 120) {
                        const alpha = (1 - dist / 120) * 0.15
                        ctx.beginPath()
                        ctx.moveTo(particles[i].x, particles[i].y)
                        ctx.lineTo(particles[j].x, particles[j].y)
                        ctx.strokeStyle = `rgba(0, 255, 178, ${alpha})`
                        ctx.lineWidth = 0.5
                        ctx.stroke()
                    }
                }
            }
        }

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height)
            particles.forEach(p => { p.update(); p.draw() })
            connectParticles()
            animFrame = requestAnimationFrame(animate)
        }
        animate()

        return () => {
            cancelAnimationFrame(animFrame)
            window.removeEventListener('resize', resize)
        }
    }, [])

    return <canvas ref={canvasRef} id="particle-canvas" />
}
