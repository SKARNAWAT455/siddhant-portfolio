import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const projects = [
    {
        title: "Cryptaris",
        date: "DEC 2025 — JULY 2026",
        description: "An adaptive AI-driven cryptographic system for intelligent data security.",
        stack: ["Python", "AI", "Cryptography", "Data Analysis", "Security Systems"],
        images: [
            "images/cryptaris/6.png",
            "images/cryptaris/7.png",
            "images/cryptaris/8.png",
            "images/cryptaris/9.png",
            "images/cryptaris/10.png",
            "images/cryptaris/11.png"
        ]
    },
    {
        title: "Vault",
        date: "FEB 2025 — JUL 2025",
        description: "A premium digital e-auction and intelligent asset trading platform.",
        stack: ["MERN", "System Design", "E-Auction", "Digital Marketplace"],
        images: [
            "images/vault/1.png",
            "images/vault/2.png",
            "images/vault/8.png",
            "images/vault/9.png",
            "images/vault/10.png",
            "images/vault/3.png",
            "images/vault/4.png",
            "images/vault/5.png"

        ]
    },
    {
        title: "Campus-Resolver",
        date: "JUL 2026 - PRESENT",
        description: "A system that aims to resolve all the campus problems in minutes",
        stack: ["MERN", "System Design", "Management System", "Database"],
        images: [
            "images/CampusResolver/9.png",
            "images/CampusResolver/2.png",
            "images/CampusResolver/3.png",
            "images/CampusResolver/4.png",
            "images/CampusResolver/5.png",
            "images/CampusResolver/6.png",
            "images/CampusResolver/7.png",
            "images/CampusResolver/8.png",
            "images/CampusResolver/1.png"
        ]
    }
];

const Carousel = ({ images }) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const next = () => setCurrentIndex((prev) => (prev + 1) % images.length);
    const prev = () => setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);

    return (
        <div className="relative aspect-video rounded-xl overflow-hidden group">
            <AnimatePresence mode='wait'>
                <motion.img
                    key={currentIndex}
                    src={images[currentIndex]}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="w-full h-full object-cover"
                />
            </AnimatePresence>

            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex justify-between items-center px-4">
                <button onClick={prev} className="p-2 bg-black/50 rounded-full hover:bg-white text-white hover:text-black transition-all">
                    <ChevronLeft size={20} />
                </button>
                <button onClick={next} className="p-2 bg-black/50 rounded-full hover:bg-white text-white hover:text-black transition-all">
                    <ChevronRight size={20} />
                </button>
            </div>

            {/* Dots */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                {images.map((_, idx) => (
                    <div key={idx} className={`w-2 h-2 rounded-full transition-all ${idx === currentIndex ? 'bg-white w-4' : 'bg-white/50'}`} />
                ))}
            </div>
        </div>
    );
}

const Projects = () => {
    return (
        <section id="projects" className="min-h-screen bg-black py-20 px-6 relative">
            <div className="max-w-7xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-6xl font-bold text-white mb-24 tracking-tighter"
                >
                    SELECTED <span className="text-gray-800">WORKS</span>
                </motion.h2>

                <div className="space-y-32">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.8 }}
                            className={`grid lg:grid-cols-2 gap-16 items-center ${index % 2 === 1 ? 'lg:grid-flow-dense' : ''}`}
                        >
                            {/* Info Side (Target: Order 1 if nice, 2 if even? Actually just using cols order is easier) */}
                            <div className={`space-y-6 ${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                                <div className="flex items-center gap-4">
                                    <h3 className="text-3xl md:text-5xl font-bold text-white">{project.title}</h3>
                                    <div className="w-full h-px bg-white/10" />
                                </div>
                                <p className="text-blue-500 font-mono text-sm tracking-widest uppercase">{project.date}</p>

                                <p className="text-gray-400 text-lg leading-relaxed">{project.description}</p>

                                <div className="flex flex-wrap gap-3 pt-4">
                                    {project.stack.map(tech => (
                                        <span key={tech} className="px-3 py-1 text-xs border border-white/10 rounded text-gray-400 font-mono">
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Carousel Side */}
                            <div className={`${index % 2 === 1 ? 'lg:col-start-1' : ''}`}>
                                <Carousel images={project.images} />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
