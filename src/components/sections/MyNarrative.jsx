import { motion } from 'framer-motion';

const MyNarrative = () => {
    return (
        <section id="mynarrative" className="min-h-screen bg-black py-20 px-6 relative overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-6xl font-bold text-white mb-24 tracking-tighter"
                >
                    MY <span className="text-blue-500">NARRATIVE</span>
                </motion.h2>

                <div className="grid md:grid-cols-2 gap-16 items-center">
                    {/* Image Container */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="relative"
                    >
                        <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-zinc-900 border border-white/10 group">
                            <img
                                src="/images/SiddhantImage.jpeg"
                                alt="Siddhant Karnawat"
                                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500 scale-100 group-hover:scale-105 transition-transform"
                            />

                            {/* Overlay/Decoration */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
                        </div>

                        {/* Decorative elements */}
                        <div className="absolute -z-10 -top-4 -left-4 w-full h-full border border-blue-500/20 rounded-2xl" />
                        <div className="absolute -z-20 -bottom-4 -right-4 w-full h-full border border-white/5 rounded-2xl" />
                    </motion.div>

                    {/* Details Content */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="space-y-8"
                    >
                        <div className="space-y-4">
                            <h3 className="text-3xl md:text-4xl font-bold text-white">Siddhant Karnawat</h3>
                            <p className="text-blue-500 font-mono text-lg tracking-widest">FULL STACK DEVELOPER</p>
                        </div>

                        <div className="space-y-6 text-lg text-gray-400">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div className="p-4 bg-zinc-900/30 border border-white/5 rounded-xl hover:border-blue-500/30 transition-colors">
                                    <span className="block text-sm text-gray-500 mb-1 uppercase tracking-wider">Age</span>
                                    <span className="text-white font-medium">20 Years</span>
                                    {/* Assuming approx age based on graduation year 2027 */}
                                </div>
                                <div className="p-4 bg-zinc-900/30 border border-white/5 rounded-xl hover:border-blue-500/30 transition-colors">
                                    <span className="block text-sm text-gray-500 mb-1 uppercase tracking-wider">Gender</span>
                                    <span className="text-white font-medium">Male</span>
                                </div>
                                <div className="p-4 bg-zinc-900/30 border border-white/5 rounded-xl hover:border-blue-500/30 transition-colors">
                                    <span className="block text-sm text-gray-500 mb-1 uppercase tracking-wider">Date of Birth</span>
                                    <span className="text-white font-medium">2005</span>
                                    {/* Placeholder, assuming birth year based on college start */}
                                </div>
                                <div className="p-4 bg-zinc-900/30 border border-white/5 rounded-xl hover:border-blue-500/30 transition-colors">
                                    <span className="block text-sm text-gray-500 mb-1 uppercase tracking-wider">Hobbies</span>
                                    <span className="text-white font-medium">Coding, Reading, Gaming</span>
                                    {/* Placeholder hobbies */}
                                </div>
                            </div>

                            <p className="leading-relaxed border-l-2 border-blue-500/50 pl-6 mt-8 italic">
                                "Passionate about building scalable applications and solving complex problems through code. Always learning, always evolving."
                            </p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default MyNarrative;
