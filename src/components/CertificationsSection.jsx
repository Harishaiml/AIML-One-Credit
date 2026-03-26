import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const certs = [
    {
        title: 'NPTEL Elite Certification',
        issuer: 'NPTEL (IIT)',
        subject: 'IoT 4.0',
        icon: '🏆',
        color: '#F59E0B',
        badge: 'Elite',
    },
    {
        title: 'NPTEL Certificate',
        issuer: 'NPTEL (IIT)',
        subject: 'Design Thinking: A Primer',
        icon: '🎓',
        color: '#00FFB2',
        badge: 'Certified',
    },
    {
        title: 'Oracle Foundation Associate',
        issuer: 'Oracle',
        subject: 'Cloud & Technology Fundamentals',
        icon: '☁️',
        color: '#00C3FF',
        badge: 'Oracle',
    },
    {
        title: 'Unstop Competitions',
        issuer: 'Unstop Platform',
        subject: 'Various Technical Competitions',
        icon: '🥇',
        color: '#7C3AED',
        badge: 'Participant',
    }
]

export default function CertificationsSection() {
    const ref = useRef(null)
    const inView = useInView(ref, { once: true, margin: '-100px' })

    return (
        <section id="certifications" className="relative py-28 px-6 section-container" ref={ref}>
            <div className="max-w-5xl mx-auto">
                {/* Title */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.7 }}
                    className="text-center mb-16"
                >
                    <p className="text-[#F59E0B] font-mono text-sm mb-3 tracking-widest uppercase">My Achievements</p>
                    <h2 className="section-title text-white">
                        Certifications & <span className="neon-text">Awards</span>
                    </h2>
                    <div className="glow-line max-w-xs mx-auto mt-4" style={{ background: 'linear-gradient(90deg, transparent, #F59E0B, #00FFB2, transparent)' }} />
                </motion.div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {certs.map((cert, i) => (
                        <motion.div
                            key={cert.title}
                            initial={{ opacity: 0, scale: 0.85 }}
                            animate={inView ? { opacity: 1, scale: 1 } : {}}
                            transition={{ duration: 0.5, delay: 0.15 * i }}
                            whileHover={{ y: -10, scale: 1.02 }}
                            className="glass-card p-6 text-center group cursor-default"
                            style={{ borderColor: `${cert.color}25` }}
                        >
                            {/* Badge label */}
                            <div className="flex justify-center mb-4">
                                <span
                                    className="text-xs font-mono font-bold px-3 py-1 rounded-full"
                                    style={{ background: `${cert.color}20`, color: cert.color, border: `1px solid ${cert.color}40` }}
                                >
                                    {cert.badge}
                                </span>
                            </div>

                            {/* Icon */}
                            <div
                                className="w-16 h-16 mx-auto rounded-2xl flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform duration-300"
                                style={{
                                    background: `${cert.color}15`,
                                    border: `2px solid ${cert.color}30`,
                                    boxShadow: `0 0 20px ${cert.color}20`
                                }}
                            >
                                {cert.icon}
                            </div>

                            {/* Text */}
                            <h3 className="text-white font-bold text-sm mb-1 group-hover:text-[#00FFB2] transition-colors">{cert.title}</h3>
                            <p className="font-semibold text-xs mb-2" style={{ color: cert.color }}>{cert.issuer}</p>
                            <p className="text-gray-500 text-xs leading-relaxed">{cert.subject}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
