import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

const contactLinks = [
    {
        label: 'Email',
        value: 'harishharish89460@gmail.com',
        icon: '✉️',
        href: 'mailto:harishharish89460@gmail.com',
        color: '#00FFB2',
    },
    {
        label: 'GitHub',
        value: 'github.com/Harishaiml',
        icon: '🐙',
        href: 'https://github.com/Harishaiml',
        color: '#00C3FF',
    },
    {
        label: 'LinkedIn',
        value: 'linkedin.com/in/harish-v-4564312a4',
        icon: '💼',
        href: 'https://www.linkedin.com/in/harish-v-4564312a4/',
        color: '#0A66C2',
    }
]

export default function ContactSection() {
    const ref = useRef(null)
    const inView = useInView(ref, { once: true, margin: '-100px' })
    const [form, setForm] = useState({ name: '', email: '', message: '' })
    const [status, setStatus] = useState('idle')

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

    const handleSubmit = async (e) => {
        e.preventDefault()
        setStatus('submitting')

        const formData = new FormData(e.target)
        formData.append("access_key", "ff566ea2-b80c-4820-8cf9-96ce1adb9462")

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formData
            })

            const data = await response.json()
            if (data.success) {
                setStatus('success')
                setForm({ name: '', email: '', message: '' })
                setTimeout(() => setStatus('idle'), 3000)
            } else {
                setStatus('error')
                setTimeout(() => setStatus('idle'), 3000)
            }
        } catch (error) {
            setStatus('error')
            setTimeout(() => setStatus('idle'), 3000)
        }
    }

    return (
        <section id="contact" className="relative py-28 px-6 section-container" ref={ref}>
            {/* Background glow */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full"
                    style={{ background: 'radial-gradient(circle, rgba(0,255,178,0.06) 0%, transparent 70%)' }}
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
                    <p className="text-[#00FFB2] font-mono text-sm mb-3 tracking-widest uppercase">Get In Touch</p>
                    <h2 className="section-title text-white">
                        Let's <span className="neon-text">Work Together</span>
                    </h2>
                    <p className="text-gray-400 max-w-xl mx-auto mt-4">
                        Have a project in mind? I'd love to collaborate. Reach out and let's build something amazing together.
                    </p>
                    <div className="glow-line max-w-xs mx-auto mt-4" />
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-12">
                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.7, delay: 0.2 }}
                        className="space-y-4"
                    >
                        <h3 className="text-white font-bold text-xl mb-6">Contact Information</h3>
                        {contactLinks.map((link, i) => (
                            <motion.a
                                key={link.label}
                                href={link.href}
                                target={link.href.startsWith('http') ? '_blank' : undefined}
                                rel="noopener noreferrer"
                                initial={{ opacity: 0, x: -20 }}
                                animate={inView ? { opacity: 1, x: 0 } : {}}
                                transition={{ delay: 0.3 + 0.1 * i }}
                                whileHover={{ x: 8, scale: 1.02 }}
                                className="glass-card flex items-center gap-4 p-4 no-underline block"
                                style={{ borderColor: `${link.color}20` }}
                            >
                                <div
                                    className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
                                    style={{ background: `${link.color}15`, border: `1px solid ${link.color}30` }}
                                >
                                    {link.icon}
                                </div>
                                <div>
                                    <p className="text-gray-400 text-xs font-mono mb-0.5">{link.label}</p>
                                    <p style={{ color: link.color }} className="font-semibold text-sm">{link.value}</p>
                                </div>
                            </motion.a>
                        ))}
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.7, delay: 0.3 }}
                    >
                        <div className="glass-card p-8">
                            <h3 className="text-white font-bold text-xl mb-6">Send a Message</h3>
                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div>
                                    <label className="text-gray-400 text-sm font-medium mb-2 block">Your Name</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={form.name}
                                        onChange={handleChange}
                                        required
                                        placeholder="Harish V"
                                        className="w-full bg-[#0B0F14]/60 border border-[#00FFB2]/20 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-[#00FFB2] focus:shadow-[0_0_20px_rgba(0,255,178,0.15)] transition-all duration-300"
                                    />
                                </div>
                                <div>
                                    <label className="text-gray-400 text-sm font-medium mb-2 block">Email Address</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={form.email}
                                        onChange={handleChange}
                                        required
                                        placeholder="harish@example.com"
                                        className="w-full bg-[#0B0F14]/60 border border-[#00FFB2]/20 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-[#00FFB2] focus:shadow-[0_0_20px_rgba(0,255,178,0.15)] transition-all duration-300"
                                    />
                                </div>
                                <div>
                                    <label className="text-gray-400 text-sm font-medium mb-2 block">Message</label>
                                    <textarea
                                        name="message"
                                        value={form.message}
                                        onChange={handleChange}
                                        required
                                        rows={4}
                                        placeholder="Tell me about your project..."
                                        className="w-full bg-[#0B0F14]/60 border border-[#00FFB2]/20 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-[#00FFB2] focus:shadow-[0_0_20px_rgba(0,255,178,0.15)] transition-all duration-300 resize-none"
                                    />
                                </div>
                                <motion.button
                                    type="submit"
                                    disabled={status === 'submitting'}
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    className={`w-full glow-btn text-sm font-bold py-3 ${status === 'submitting' ? 'opacity-50 cursor-not-allowed' : ''}`}
                                >
                                    {status === 'submitting' ? '⏳ Sending...' : status === 'success' ? '✅ Message Sent!' : status === 'error' ? '❌ Error Sending' : '🚀 Send Message'}
                                </motion.button>
                            </form>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
