import { motion } from 'framer-motion';

const skills = {
    "Frontend": ["HTML", "CSS", "Tailwind CSS", "JavaScript", "Bootstrap", "React"],
    "Backend": ["Node.js", "Express.js", "PostgreSQL", "MongoDB", "Flask"],
    "DevOps": ["Git"],
    "Design": ["Figma", "UI/UX", "HCI", "Adobe XD", "Framer", "Prototyping"]
};

const Skills = () => {
    return (
        <section id="skills" className="min-h-screen bg-zinc-950 py-32 px-6 relative overflow-hidden text-center">
            {/* Background Glow */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-900/10 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-900/10 rounded-full blur-[120px] pointer-events-none" />

            <div className="max-w-7xl mx-auto relative z-10">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-6xl font-bold text-white mb-24 tracking-tighter"
                >
                    TECHNICAL <span className="text-gray-800">ARSENAL</span>
                </motion.h2>

                <div className="grid md:grid-cols-2 gap-8">
                    {Object.entries(skills).map(([category, items], idx) => (
                        <motion.div
                            key={category}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="bg-white/[0.02] backdrop-blur-sm border border-white/[0.05] p-8 rounded-2xl hover:bg-white/[0.05] hover:border-white/10 transition-all group text-left"
                        >
                            <h3 className="text-2xl font-bold text-gray-200 mb-8 border-b border-white/10 pb-4 group-hover:text-blue-400 transition-colors uppercase tracking-wider">{category}</h3>
                            <div className="flex flex-wrap gap-4">
                                {items.map((skill) => (
                                    <span key={skill} className="px-4 py-2 bg-white/5 rounded-full text-sm text-gray-300 border border-white/5 hover:border-blue-500/30 hover:text-white transition-all">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
export default Skills;
