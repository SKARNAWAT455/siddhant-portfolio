import { motion } from 'framer-motion';
import StarGeneric from './sections/StarGeneric';

const Hero = () => {
    return (
        <section id="home" className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-black text-white pt-20">
            {/* Background Elements */}
            <div className="absolute inset-0 bg-gradient-to-b from-black via-zinc-900/10 to-black z-10 pointer-events-none" />
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900 via-gray-900 to-black animate-pulse-slow z-0" />

            {/* Star Animation Background */}
            <div className="absolute inset-0 z-0">
                <StarGeneric />
            </div>

            {/* Content */}
            <div className="relative z-30 text-center px-4 max-w-5xl mx-auto mt-20 pointer-events-none">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <h2 className="text-sm md:text-base text-blue-400 tracking-[0.5em] uppercase mb-8 font-medium">
                        Full Stack Developer | SDE
                    </h2>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                >
                    <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter mb-12 bg-clip-text text-transparent bg-gradient-to-br from-white via-gray-300 to-gray-600">
                        SIDDHANT<br />KARNAWAT
                    </h1>
                </motion.div>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6, duration: 1 }}
                    className="text-base md:text-xl text-gray-400 max-w-2xl mx-auto font-light leading-relaxed tracking-wide"
                >
                    Precision in design. Excellence in engineering. <br className="hidden md:block" /> Elegance in execution.
                </motion.p>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 80 }}
                transition={{ delay: 1.2, duration: 1.5 }}
                className="absolute bottom-0 left-1/2 -translate-x-1/2 z-20 w-[1px] bg-gradient-to-t from-transparent via-blue-500/50 to-transparent"
            />
        </section>
    );
};

export default Hero;
