import { motion } from 'framer-motion';
import { Phone, Linkedin, Mail, Github } from 'lucide-react';

const Contact = () => {
    return (
        <section id="contact" className="py-32 px-6 bg-zinc-950 relative overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-900/5 rounded-full blur-[100px] pointer-events-none" />

            <div className="max-w-4xl mx-auto relative z-10 text-center">
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-6xl font-bold text-white mb-8 tracking-tighter"
                >
                    GET IN <span className="text-blue-500">TOUCH</span>
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-gray-400 mb-16 max-w-xl mx-auto"
                >
                    Interested in working together or just want to say hi? <br />
                    I'd love to hear from you.
                </motion.p>

                <div className="grid md:grid-cols-2 gap-6 text-left">
                    <a href="tel:+919307769415" className="group p-8 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-blue-500/50 hover:bg-blue-500/5 transition-all">
                        <Phone className="text-blue-500 mb-4 h-8 w-8" />
                        <h3 className="text-gray-500 text-xs tracking-widest uppercase mb-2">Phone</h3>
                        <p className="text-xl text-white font-medium group-hover:text-blue-400 decoration-blue-500/30 underline-offset-4 group-hover:underline transition-all">
                            +91 9307769415
                        </p>
                    </a>

                    <a href="mailto:skarnawat455@gmail.com" className="group p-8 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-blue-500/50 hover:bg-blue-500/5 transition-all">
                        <Mail className="text-blue-500 mb-4 h-8 w-8" />
                        <h3 className="text-gray-500 text-xs tracking-widest uppercase mb-2">Email</h3>
                        <p className="text-xl text-white font-medium group-hover:text-blue-400 decoration-blue-500/30 underline-offset-4 group-hover:underline transition-all">
                            skarnawat455@gmail.com
                        </p>
                    </a>

                    <a href="https://www.linkedin.com/in/siddhant-karnawat-41883b249" target="_blank" rel="noreferrer" className="group p-8 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-blue-500/50 hover:bg-blue-500/5 transition-all">
                        <Linkedin className="text-blue-500 mb-4 h-8 w-8" />
                        <h3 className="text-gray-500 text-xs tracking-widest uppercase mb-2">LinkedIn</h3>
                        <p className="text-xl text-white font-medium group-hover:text-blue-400 decoration-blue-500/30 underline-offset-4 group-hover:underline transition-all">
                            Connect on LinkedIn
                        </p>
                    </a>

                    <a href="https://github.com/SKARNAWAT455" target="_blank" rel="noreferrer" className="group p-8 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-blue-500/50 hover:bg-blue-500/5 transition-all">
                        <Github className="text-blue-500 mb-4 h-8 w-8" />
                        <h3 className="text-gray-500 text-xs tracking-widest uppercase mb-2">GitHub</h3>
                        <p className="text-xl text-white font-medium group-hover:text-blue-400 decoration-blue-500/30 underline-offset-4 group-hover:underline transition-all">
                            View Projects
                        </p>
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Contact;
