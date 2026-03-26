import { useEffect, useRef, useState } from 'react'
import ParticleBackground from './components/ParticleBackground'
import CustomCursor from './components/CustomCursor'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import AboutSection from './components/AboutSection'
import TechToolboxSection from './components/TechToolboxSection'
import ProjectsSection from './components/ProjectsSection'
import InternshipSection from './components/InternshipSection'
import CertificationsSection from './components/CertificationsSection'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'

function App() {
    const mouseLightRef = useRef(null)

    useEffect(() => {
        const handleMouseMove = (e) => {
            if (mouseLightRef.current) {
                mouseLightRef.current.style.left = e.clientX + 'px'
                mouseLightRef.current.style.top = e.clientY + 'px'
            }
        }
        window.addEventListener('mousemove', handleMouseMove)
        return () => window.removeEventListener('mousemove', handleMouseMove)
    }, [])

    return (
        <div className="relative min-h-screen bg-[#0B0F14] grid-bg overflow-x-hidden">
            {/* Animated background */}
            <ParticleBackground />

            {/* Mouse follow light */}
            <div className="mouse-light" ref={mouseLightRef} />

            {/* Floating ambient orbs */}
            <div className="orb w-96 h-96 bg-[#00FFB2] top-20 -left-48" style={{ animationDelay: '0s' }} />
            <div className="orb w-80 h-80 bg-[#7C3AED] top-1/2 -right-40" style={{ animationDelay: '3s' }} />
            <div className="orb w-64 h-64 bg-[#00C3FF] bottom-40 left-1/4" style={{ animationDelay: '6s' }} />

            {/* Custom cursor */}
            <CustomCursor />

            {/* Navigation */}
            <Navbar />

            {/* Main content */}
            <main className="relative z-10">
                <HeroSection />
                <AboutSection />
                <TechToolboxSection />
                <ProjectsSection />
                <InternshipSection />
                <CertificationsSection />
                <ContactSection />
            </main>

            <Footer />
        </div>
    )
}

export default App
