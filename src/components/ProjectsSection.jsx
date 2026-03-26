import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

const projects = [
    {
        title: 'Admin Fabric Recommendation Chatbot',
        description: 'AI chatbot that predicts trending fabrics using festival data and sales analysis, helping administrators make data-driven inventory decisions.',
        tech: ['Python', 'NLP', 'TensorFlow', 'Pandas'],
        icon: '🧵',
        color: '#00FFB2',
        github: 'https://github.com/Harishaiml/admin-fabric-chatbot',
        category: 'AI / ML'
    },
    {
        title: 'Employee Management System',
        description: 'Desktop application built using Python and Tkinter to manage employee records, streamlining HR operations with a clean and intuitive interface.',
        tech: ['Python', 'Tkinter', 'SQLite', 'OOP'],
        icon: '👥',
        color: '#00C3FF',
        github: 'https://github.com/Harishaiml/EMS',
        category: 'Desktop App'
    },
    {
        title: 'Sign Language Chatbot',
        description: 'AI-powered chatbot designed to improve communication for individuals using sign language, bridging the gap between hearing and deaf communities.',
        tech: ['Python', 'Computer Vision', 'OpenCV', 'Deep Learning'],
        icon: '🤟',
        color: '#7C3AED',
        github: 'https://github.com/Harishaiml/Internship-Aiml/tree/main/signlanguage_chatbot',
        category: 'AI / ML'
    },
    {
        title: 'Resume Analysis Website',
        description: 'Intelligent system that analyzes resumes and provides feedback to users to improve their chances of landing a job.',
        tech: ['Python', 'NLP', 'ML'],
        icon: '📄',
        color: '#F59E0B',
        github: 'https://github.com/Harishaiml/analysis-website/tree/main',
        category: 'AI / ML'
    }
]

function ProjectCard({ project, index, inView }) {
    const [hovered, setHovered] = useState(false)

    return (
        <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 * index }}
            whileHover={{ y: -10 }}
            onHoverStart={() => setHovered(true)}
            onHoverEnd={() => setHovered(false)}
            className="glass-card p-6 relative overflow-hidden group"
            style={{
                borderColor: hovered ? `${project.color}60` : `${project.color}20`,
                boxShadow: hovered ? `0 0 40px ${project.color}20, 0 20px 60px rgba(0,0,0,0.3)` : 'none'
            }}
        >
            {/* Glow bg on hover */}
            <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ background: `radial-gradient(circle at 50% 0%, ${project.color}10 0%, transparent 60%)` }}
            />

            {/* Category badge */}
            <div className="flex items-center justify-between mb-4">
                <span
                    className="text-xs font-mono px-3 py-1 rounded-full border font-medium"
                    style={{ color: project.color, borderColor: `${project.color}40`, background: `${project.color}10` }}
                >
                    {project.category}
                </span>
                <span className="text-3xl">{project.icon}</span>
            </div>

            {/* Title */}
            <h3 className="text-white font-bold text-lg mb-3 group-hover:text-[#00FFB2] transition-colors duration-300">
                {project.title}
            </h3>

            {/* Description */}
            <p className="text-gray-400 text-sm leading-relaxed mb-5">{project.description}</p>

            {/* Tech stack */}
            <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((t) => (
                    <span
                        key={t}
                        className="text-xs px-2 py-1 rounded-md font-mono"
                        style={{ background: `${project.color}15`, color: project.color, border: `1px solid ${project.color}25` }}
                    >
                        {t}
                    </span>
                ))}
            </div>

            {/* Buttons */}
            <div className="flex gap-3">
                <a
                    href={project.github}
                    className="flex-1 text-center py-2 rounded-lg text-sm font-semibold border transition-all duration-300 hover:scale-105"
                    style={{
                        borderColor: `${project.color}40`,
                        color: project.color,
                        background: `${project.color}10`,
                    }}
                    onMouseEnter={(e) => e.target.style.background = `${project.color}25`}
                    onMouseLeave={(e) => e.target.style.background = `${project.color}10`}
                >
                    📁 GitHub
                </a>
            </div>
        </motion.div>
    )
}

export default function ProjectsSection() {
    const ref = useRef(null)
    const inView = useInView(ref, { once: true, margin: '-100px' })

    return (
        <section id="projects" className="relative py-28 px-6 section-container" ref={ref}>
            <div className="max-w-6xl mx-auto">
                {/* Title */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.7 }}
                    className="text-center mb-16"
                >
                    <p className="text-[#7C3AED] font-mono text-sm mb-3 tracking-widest uppercase">What I've Built</p>
                    <h2 className="section-title text-white">
                        Featured <span className="neon-text-purple">Projects</span>
                    </h2>
                    <div className="glow-line max-w-xs mx-auto mt-4" style={{ background: 'linear-gradient(90deg, transparent, #7C3AED, #00C3FF, transparent)' }} />
                </motion.div>

                <div className="grid md:grid-cols-2 gap-6">
                    {projects.map((project, i) => (
                        <ProjectCard key={project.title} project={project} index={i} inView={inView} />
                    ))}
                </div>
            </div>
        </section>
    )
}
