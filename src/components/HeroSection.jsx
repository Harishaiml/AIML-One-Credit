import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const roles = ['AI Developer', 'Machine Learning Enthusiast', 'Software Developer', 'Problem Solver']

export default function HeroSection() {
    const [currentRole, setCurrentRole] = useState(0)
    const [displayedText, setDisplayedText] = useState('')
    const [isDeleting, setIsDeleting] = useState(false)
    const [charIndex, setCharIndex] = useState(0)

    useEffect(() => {
        const text = roles[currentRole]
        let timeout

        if (!isDeleting && charIndex < text.length) {
            timeout = setTimeout(() => {
                setDisplayedText(text.slice(0, charIndex + 1))
                setCharIndex(c => c + 1)
            }, 80)
        } else if (!isDeleting && charIndex === text.length) {
            timeout = setTimeout(() => setIsDeleting(true), 2000)
        } else if (isDeleting && charIndex > 0) {
            timeout = setTimeout(() => {
                setDisplayedText(text.slice(0, charIndex - 1))
                setCharIndex(c => c - 1)
            }, 40)
        } else if (isDeleting && charIndex === 0) {
            setIsDeleting(false)
            setCurrentRole(r => (r + 1) % roles.length)
        }

        return () => clearTimeout(timeout)
    }, [charIndex, isDeleting, currentRole])

    const handleScrollTo = (id) => {
        document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
    }

    return (
        <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden px-6">
            {/* Decorative rings */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-[700px] h-[700px] rounded-full border border-[#00FFB2]/5 absolute animate-spin" style={{ animationDuration: '20s' }} />
                <div className="w-[500px] h-[500px] rounded-full border border-[#00C3FF]/5 absolute animate-spin" style={{ animationDuration: '15s', animationDirection: 'reverse' }} />
            </div>

            <div className="max-w-7xl mx-auto w-full flex flex-col lg:flex-row items-center gap-12 lg:gap-20 pt-24">
                {/* Left Content */}
                <motion.div
                    initial={{ opacity: 0, x: -60 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                    className="flex-1 text-center lg:text-left"
                >
                    {/* Status badge */}
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="inline-flex items-center gap-2 bg-[#00FFB2]/10 border border-[#00FFB2]/30 rounded-full px-4 py-2 mb-6"
                    >
                        <span className="w-2 h-2 rounded-full bg-[#00FFB2] animate-pulse" />
                        <span className="text-[#00FFB2] text-sm font-medium font-mono">Available for Opportunities</span>
                    </motion.div>

                    {/* Name */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                    >
                        <p className="text-gray-400 text-lg mb-2 font-mono">Hello World, I'm</p>
                        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black mb-4 leading-tight">
                            <span className="neon-text">Harish</span>
                            <span className="text-white"> V</span>
                        </h1>
                    </motion.div>

                    {/* Typing role */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="flex items-center gap-2 justify-center lg:justify-start mb-6"
                    >
                        <span className="text-xl sm:text-2xl text-gray-300 font-medium">
                            {displayedText}
                            <span className="typing-cursor" />
                        </span>
                    </motion.div>

                    {/* Tagline */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                        className="text-gray-400 text-lg max-w-xl mx-auto lg:mx-0 mb-10 leading-relaxed"
                    >
                        Building intelligent systems and innovative AI applications that solve real-world problems through the power of machine learning.
                    </motion.p>

                    {/* Buttons */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.7 }}
                        className="flex flex-wrap gap-4 justify-center lg:justify-start"
                    >
                        <button
                            onClick={() => handleScrollTo('#projects')}
                            className="glow-btn text-sm font-bold"
                        >
                            🚀 View Projects
                        </button>
                        <a
                            href="/Harish_CV_new.pdf"
                            download
                            className="glow-btn-outline text-sm font-bold"
                        >
                            📄 Download Resume
                        </a>
                        <button
                            onClick={() => handleScrollTo('#contact')}
                            className="glow-btn-outline text-sm font-bold border-[#7C3AED] text-[#A78BFA] hover:bg-[#7C3AED]/10 hover:border-[#A78BFA]"
                        >
                            ✉️ Contact Me
                        </button>
                    </motion.div>

                    {/* Stats row */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.9 }}
                        className="mt-12 flex flex-wrap gap-8 justify-center lg:justify-start"
                    >
                        {[
                            { num: '4+', label: 'Projects Built' },
                            { num: '2', label: 'Internships' },
                            { num: '4+', label: 'Certifications' },
                        ].map((stat) => (
                            <div key={stat.label} className="text-center">
                                <div className="text-3xl font-black neon-text">{stat.num}</div>
                                <div className="text-gray-500 text-sm mt-1">{stat.label}</div>
                            </div>
                        ))}
                    </motion.div>
                </motion.div>

                {/* Right - Profile Photo */}
                <motion.div
                    initial={{ opacity: 0, x: 60 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
                    className="flex-shrink-0 relative"
                >
                    {/* Outer glow ring */}
                    <div className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96">
                        {/* Rotating border */}
                        <div
                            className="absolute inset-0 rounded-full"
                            style={{
                                background: 'conic-gradient(from 0deg, #00FFB2, #00C3FF, #7C3AED, #00FFB2)',
                                animation: 'spin 4s linear infinite',
                                padding: '3px',
                                borderRadius: '50%',
                            }}
                        >
                            <div className="w-full h-full rounded-full bg-[#0B0F14]" />
                        </div>

                        {/* Profile image container */}
                        <div className="absolute inset-1 rounded-full overflow-hidden border-2 border-[#00FFB2]/30"
                            style={{ boxShadow: '0 0 40px rgba(0,255,178,0.3), inset 0 0 40px rgba(0,0,0,0.5)' }}
                        >
                            <img
                                src="/profile.jpeg"
                                alt="Harish V"
                                className="w-full h-full object-cover"
                                onError={(e) => {
                                    e.target.onerror = null
                                    e.target.style.display = 'none'
                                    e.target.parentElement.innerHTML = `
                    <div style="width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;background:linear-gradient(135deg,#111827,#1f2937);font-size:5rem;">
                      <span>🤖</span>
                    </div>
                  `
                                }}
                            />
                        </div>

                        {/* Floating tech badges around photo */}
                        {[
                            { label: 'Python', icon: '🐍', pos: 'top-0 -left-6' },
                            { label: 'AI/ML', icon: '🧠', pos: 'top-1/4 -right-8' },
                            { label: 'TensorFlow', icon: '🔷', pos: 'bottom-8 -left-8' },
                            { label: 'Data', icon: '📊', pos: 'bottom-0 right-0' },
                        ].map((badge) => (
                            <motion.div
                                key={badge.label}
                                animate={{ y: [0, -8, 0] }}
                                transition={{ duration: 3, repeat: Infinity, delay: Math.random() * 2, ease: 'easeInOut' }}
                                className={`absolute ${badge.pos} glass-card px-3 py-1.5 text-xs font-mono text-[#00FFB2] flex items-center gap-1.5 z-10 border border-[#00FFB2]/30`}
                                style={{ borderRadius: '20px' }}
                            >
                                <span>{badge.icon}</span>
                                <span>{badge.label}</span>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500"
            >
                <span className="text-xs font-mono">scroll down</span>
                <div className="w-0.5 h-8 bg-gradient-to-b from-[#00FFB2] to-transparent" />
            </motion.div>
        </section>
    )
}
