import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const icons = [
    { icon: '🧠', label: 'AI', color: '#00FFB2' },
    { icon: '📈', label: 'ML', color: '#00C3FF' },
    { icon: '📊', label: 'Data', color: '#7C3AED' },
    { icon: '🤖', label: 'Robotics', color: '#00FFB2' },
    { icon: '⚡', label: 'Automation', color: '#F59E0B' },
]

export default function AboutSection() {
    const ref = useRef(null)
    const inView = useInView(ref, { once: true, margin: '-100px' })

    return (
        <section id="about" className="relative py-28 px-6 section-container" ref={ref}>
            <div className="max-w-6xl mx-auto">
                {/* Title */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.7 }}
                    className="text-center mb-16"
                >
                    <p className="text-[#00FFB2] font-mono text-sm mb-3 tracking-widest uppercase">Who am I</p>
                    <h2 className="section-title text-white">
                        Everything <span className="neon-text">About</span> Myself
                    </h2>
                    <div className="glow-line max-w-xs mx-auto mt-4" />
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.7, delay: 0.2 }}
                    >
                        <div className="glass-card p-8">
                            <p className="text-gray-300 text-lg leading-relaxed mb-6">
                                I am an <span className="text-[#00FFB2] font-semibold">Artificial Intelligence and Machine Learning</span> student passionate about building intelligent systems, AI chatbots, data-driven dashboards, and automation tools.
                            </p>
                            <p className="text-gray-400 leading-relaxed mb-6">
                                I enjoy solving real-world problems using AI technologies and creating impactful software solutions. My journey spans from developing recommendation chatbots to crafting complete employee management systems.
                            </p>
                            <p className="text-gray-400 leading-relaxed">
                                With a strong foundation in Python, TensorFlow, and modern AI frameworks, I'm constantly pushing the boundaries of what's possible in the field of artificial intelligence.
                            </p>

                            <div className="mt-8 flex flex-wrap gap-3">
                                {['Python', 'TensorFlow', 'Machine Learning', 'Deep Learning', 'NLP', 'Power BI'].map((tag) => (
                                    <span key={tag} className="skill-badge">{tag}</span>
                                ))}
                            </div>
                        </div>
                    </motion.div>

                    {/* Floating icon grid */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.7, delay: 0.4 }}
                        className="grid grid-cols-3 gap-4"
                    >
                        {/* Large center card */}
                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            className="col-span-3 glass-card p-6 text-center"
                            style={{ boxShadow: '0 0 30px rgba(0,255,178,0.1)' }}
                        >
                            <span className="text-5xl mb-3 block">🤖</span>
                            <h3 className="text-[#00FFB2] font-bold text-lg">AI / ML Student</h3>
                            <p className="text-gray-400 text-sm mt-2">Passionate about building intelligent systems</p>
                        </motion.div>

                        {icons.map((item, i) => (
                            <motion.div
                                key={item.label}
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={inView ? { opacity: 1, scale: 1 } : {}}
                                transition={{ delay: 0.5 + i * 0.1 }}
                                whileHover={{ scale: 1.1, y: -5 }}
                                className="glass-card p-4 text-center cursor-default"
                                style={{ border: `1px solid ${item.color}30` }}
                            >
                                <span className="text-3xl block mb-2">{item.icon}</span>
                                <span className="text-xs font-medium" style={{ color: item.color }}>{item.label}</span>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
