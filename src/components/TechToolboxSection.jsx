import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const skillCategories = [
    {
        title: 'Programming Languages',
        icon: '💻',
        color: '#00FFB2',
        skills: [
            { name: 'Python', icon: '🐍', level: 90 },
            { name: 'JavaScript', icon: '🟨', level: 75 },
            { name: 'Java', icon: '☕', level: 70 },
            { name: 'HTML/CSS', icon: '🌐', level: 85 },
            { name: 'C', icon: '⚙️', level: 65 },
        ]
    },
    {
        title: 'AI / ML Tools',
        icon: '🧠',
        color: '#00C3FF',
        skills: [
            { name: 'TensorFlow', icon: '🔷', level: 80 },
            { name: 'LLMs', icon: '🤖', level: 75 },
            { name: 'Power BI', icon: '📊', level: 70 },
            { name: 'Tkinter', icon: '🖼️', level: 85 },
        ]
    },
    {
        title: 'Other Skills',
        icon: '⚡',
        color: '#7C3AED',
        skills: [
            { name: 'Prompt Engineering', icon: '✨', level: 88 },
            { name: 'Problem Solving', icon: '🔍', level: 90 },
            { name: 'Communication', icon: '💬', level: 85 },
            { name: 'Data Analysis', icon: '📈', level: 75 },
        ]
    }
]

function SkillBar({ skill, color, index, inView }) {
    return (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.1 * index }}
            className="mb-4"
        >
            <div className="flex justify-between items-center mb-2">
                <div className="flex items-center gap-2">
                    <span className="text-lg">{skill.icon}</span>
                    <span className="text-gray-300 text-sm font-medium">{skill.name}</span>
                </div>
                <span className="text-xs font-mono" style={{ color }}>{skill.level}%</span>
            </div>
            <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
                <motion.div
                    initial={{ width: 0 }}
                    animate={inView ? { width: `${skill.level}%` } : {}}
                    transition={{ duration: 1, delay: 0.2 + 0.1 * index, ease: 'easeOut' }}
                    className="h-full rounded-full"
                    style={{ background: `linear-gradient(90deg, ${color}, ${color}80)` }}
                />
            </div>
        </motion.div>
    )
}

export default function TechToolboxSection() {
    const ref = useRef(null)
    const inView = useInView(ref, { once: true, margin: '-100px' })

    return (
        <section id="skills" className="relative py-28 px-6 section-container" ref={ref}>
            {/* Background accent */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full"
                    style={{ background: 'radial-gradient(circle, rgba(0,195,255,0.04) 0%, transparent 70%)' }}
                />
            </div>

            <div className="max-w-6xl mx-auto">
                {/* Title */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.7 }}
                    className="text-center mb-16"
                >
                    <p className="text-[#00C3FF] font-mono text-sm mb-3 tracking-widest uppercase">What I Know</p>
                    <h2 className="section-title text-white">
                        My Tech <span className="neon-text">Toolbox</span>
                    </h2>
                    <div className="glow-line max-w-xs mx-auto mt-4" />
                </motion.div>

                <div className="grid md:grid-cols-3 gap-8">
                    {skillCategories.map((cat, ci) => (
                        <motion.div
                            key={cat.title}
                            initial={{ opacity: 0, y: 50 }}
                            animate={inView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6, delay: 0.2 * ci }}
                            whileHover={{ y: -8 }}
                            className="glass-card p-6"
                            style={{ borderColor: `${cat.color}25` }}
                        >
                            {/* Card header */}
                            <div className="flex items-center gap-3 mb-6 pb-4" style={{ borderBottom: `1px solid ${cat.color}20` }}>
                                <div
                                    className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
                                    style={{ background: `${cat.color}15`, border: `1px solid ${cat.color}30` }}
                                >
                                    {cat.icon}
                                </div>
                                <h3 className="font-bold text-white">{cat.title}</h3>
                            </div>

                            {/* Skill bars */}
                            {cat.skills.map((skill, si) => (
                                <SkillBar key={skill.name} skill={skill} color={cat.color} index={si} inView={inView} />
                            ))}
                        </motion.div>
                    ))}
                </div>

                {/* Tech badges row */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.8 }}
                    className="mt-12 flex flex-wrap justify-center gap-3"
                >
                    {['Python', 'TensorFlow', 'Power BI', 'JavaScript', 'HTML5', 'CSS3', 'Java', 'C', 'LLMs', 'Tkinter', 'Prompt Engineering', 'Data Analysis'].map((tech) => (
                        <motion.span
                            key={tech}
                            whileHover={{ scale: 1.1, y: -3 }}
                            className="skill-badge"
                        >
                            {tech}
                        </motion.span>
                    ))}
                </motion.div>
            </div>
        </section>
    )
}
