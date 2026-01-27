import { motion } from 'framer-motion';

const DSJourney = () => {
    const blocks = ["C++", "Math Problems", "Patterns", "Arrays"];

    return (
        <section className="py-24 bg-black border-y border-white/5 relative overflow-hidden">

            <div className="max-w-6xl mx-auto px-6 text-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Data Structures Journey</h2>
                    <p className="text-xl md:text-2xl text-blue-400 font-light italic font-serif mb-16">"Data Structure and Algorithmic Thinker"</p>
                </motion.div>

                {/* Tech Blocks */}
                <div className="flex flex-wrap justify-center gap-6 mb-20">
                    {blocks.map((item, index) => (
                        <motion.div
                            key={item}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-zinc-900/50 border border-white/10 px-8 py-4 rounded-lg backdrop-blur-sm hover:border-blue-500/50 hover:bg-blue-500/5 transition-all duration-300"
                        >
                            <span className="text-lg text-gray-200 font-mono tracking-wide">{item}</span>
                        </motion.div>
                    ))}
                </div>

                {/* Contribution Graph Image */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1 }}
                    className="max-w-4xl mx-auto p-4 bg-zinc-950/50 rounded-xl border border-white/10"
                >
                    <img
                        src="/contribution-graph.png"
                        alt="Data Structures Contribution Graph"
                        className="w-full h-auto rounded-lg opacity-90 hover:opacity-100 transition-opacity"
                    />
                </motion.div>

            </div>
        </section>
    );
};

export default DSJourney;
