import { motion } from 'framer-motion'

const socialLinks = [
    { icon: '🐙', href: 'https://github.com/Harishaiml', label: 'GitHub' },
    { icon: '💼', href: 'https://www.linkedin.com/in/harish-v-4564312a4/', label: 'LinkedIn' },
    { icon: '✉️', href: 'mailto:harishharish89460@gmail.com', label: 'Email' }
]

export default function Footer() {
    const year = new Date().getFullYear()

    return (
        <footer className="relative py-12 px-6 border-t border-[#00FFB2]/10 section-container">
            <div className="max-w-5xl mx-auto">
                <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                    {/* Logo */}
                    <motion.div
                        whileHover={{ scale: 1.05 }}
                        className="flex items-center gap-3"
                    >
                        <span className="font-mono text-2xl font-black neon-text">HV</span>
                        <div>
                            <p className="text-white font-bold">Harish V</p>
                            <p className="text-gray-500 text-xs font-mono">AI & ML Developer</p>
                        </div>
                    </motion.div>

                    {/* Nav links */}
                    <div className="flex flex-wrap gap-6 justify-center">
                        {['About', 'Skills', 'Projects', 'Experience', 'Contact'].map((link) => (
                            <a
                                key={link}
                                href={`#${link.toLowerCase()}`}
                                onClick={(e) => {
                                    e.preventDefault()
                                    document.querySelector(`#${link.toLowerCase()}`)?.scrollIntoView({ behavior: 'smooth' })
                                }}
                                className="text-gray-400 hover:text-[#00FFB2] transition-colors duration-300 text-sm"
                            >
                                {link}
                            </a>
                        ))}
                    </div>

                    {/* Social links */}
                    <div className="flex items-center gap-3">
                        {socialLinks.map((social) => (
                            <motion.a
                                key={social.label}
                                href={social.href}
                                target={social.href.startsWith('http') ? '_blank' : undefined}
                                rel="noopener noreferrer"
                                whileHover={{ y: -4, scale: 1.15 }}
                                title={social.label}
                                className="social-icon text-xl"
                                style={{ cursor: 'none' }}
                            >
                                {social.icon}
                            </motion.a>
                        ))}
                    </div>
                </div>

                <div className="glow-line my-8" />

                <div className="text-center text-gray-500 text-sm">
                    <p className="mt-2 text-xs text-gray-600 font-mono">
                        Built with React · Framer Motion · Tailwind CSS · Canvas API
                    </p>
                </div>
            </div>
        </footer>
    )
}
