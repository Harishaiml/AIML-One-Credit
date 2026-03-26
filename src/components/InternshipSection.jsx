import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const experiences = [
    {
        role: 'AI & ML Intern',
        company: 'Hrzworkz Private Limited',
        period: '2024',
        type: 'Internship',
        description: 'Worked on real-world AI model development and optimization. Contributed to building and fine-tuning machine learning models for production use cases.',
        skills: ['Python', 'TensorFlow', 'Model Optimization', 'AI Development'],
        icon: '🏢',
        color: '#00FFB2'
    },
    {
        role: 'AI-ML Virtual Internship',
        company: 'AICTE EduSkills & Google for Developers',
        period: '2024 — 10 Weeks',
        type: 'Virtual Program',
        description: 'Completed a comprehensive 10-week program focused on AI/ML concepts and projects. Gained hands-on experience with industry-standard tools and practices.',
        skills: ['Machine Learning', 'Google AI', 'Deep Learning', 'Project Development'],
        icon: '🌐',
        color: '#00C3FF'
    }
]

export default function InternshipSection() {
    const ref = useRef(null)
    const inView = useInView(ref, { once: true, margin: '-100px' })

    return (
        <section id="experience" className="relative py-28 px-6 section-container" ref={ref}>
            {/* Background */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-0 right-0 w-0.5 h-full opacity-10"
                    style={{ background: 'linear-gradient(to bottom, transparent, #00FFB2, transparent)' }}
                />
            </div>

            <div className="max-w-4xl mx-auto">
                {/* Title */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.7 }}
                    className="text-center mb-16"
                >
                    <p className="text-[#00FFB2] font-mono text-sm mb-3 tracking-widest uppercase">My Journey</p>
                    <h2 className="section-title text-white">
                        Work <span className="neon-text">Experience</span>
                    </h2>
                    <div className="glow-line max-w-xs mx-auto mt-4" />
                </motion.div>

                {/* Timeline */}
                <div className="relative pl-8">
                    {/* Timeline line */}
                    <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#00FFB2] via-[#00C3FF] to-transparent" />

                    {experiences.map((exp, i) => (
                        <motion.div
                            key={exp.role}
                            initial={{ opacity: 0, x: -40 }}
                            animate={inView ? { opacity: 1, x: 0 } : {}}
                            transition={{ duration: 0.7, delay: 0.2 * i }}
                            className={`relative mb-10 ${i < experiences.length - 1 ? 'pb-10' : ''}`}
                        >
                            {/* Timeline dot */}
                            <div
                                className="absolute -left-8 top-6 w-4 h-4 rounded-full border-2 border-[#0B0F14]"
                                style={{
                                    background: exp.color,
                                    boxShadow: `0 0 15px ${exp.color}80`,
                                    transform: 'translateX(-50%)',
                                    left: '-1px'
                                }}
                            />

                            {/* Card */}
                            <motion.div
                                whileHover={{ x: 8 }}
                                className="glass-card p-6"
                                style={{ borderColor: `${exp.color}25` }}
                            >
                                <div className="flex items-start gap-4">
                                    <div
                                        className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
                                        style={{ background: `${exp.color}15`, border: `1px solid ${exp.color}30` }}
                                    >
                                        {exp.icon}
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                                            <h3 className="text-white font-bold text-lg">{exp.role}</h3>
                                            <span
                                                className="text-xs font-mono px-3 py-1 rounded-full"
                                                style={{ background: `${exp.color}15`, color: exp.color, border: `1px solid ${exp.color}30` }}
                                            >
                                                {exp.type}
                                            </span>
                                        </div>
                                        <p style={{ color: exp.color }} className="font-semibold mb-1">{exp.company}</p>
                                        <p className="text-gray-500 text-sm mb-3 font-mono">📅 {exp.period}</p>
                                        <p className="text-gray-400 leading-relaxed mb-4">{exp.description}</p>
                                        <div className="flex flex-wrap gap-2">
                                            {exp.skills.map((skill) => (
                                                <span
                                                    key={skill}
                                                    className="text-xs px-2 py-1 rounded-md font-mono"
                                                    style={{ background: `${exp.color}10`, color: exp.color, border: `1px solid ${exp.color}20` }}
                                                >
                                                    {skill}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
