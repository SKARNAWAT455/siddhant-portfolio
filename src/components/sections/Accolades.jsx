import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

const accolades = [
    {
        category: "Academics",
        items: [
            { title: "Btech in Information Technology(ongoing)", org: "Vishwakarma Institute of Information Technology", year: "2023-2027", link: "/certificates/engineering-result.pdf" },
            { title: "Diploma in Computer Science", org: "Technical Board", year: "2023", link: "/certificates/diploma-result.pdf" }
        ]
    },
    {
        category: "Hackathons",
        items: [
            { title: "Smart India Hackathon", org: "Govt of India", year: "2025", link: "/certificates/sih.pdf" },
            { title: "AISSMS Tenet Hackathon (Finalist)", org: "AISSMS", year: "2025", link: "/certificates/aissms.pdf" }
        ]
    },
    {
        category: "Certifications",
        items: [
            { title: "IBM Full Stack Development Certification", org: "IBM", year: "2025", link: "/certificates/ibm-fullstack.pdf" },
            { title: "CCNA Network Certification", org: "Cisco", year: "2024", link: "/certificates/ccna.pdf" }
        ]
    }
];

const Accolades = () => {
    return (
        <section id="accolades" className="min-h-screen bg-black py-32 px-6">
            <div className="max-w-6xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-6xl font-bold text-white mb-24 tracking-tighter text-center"
                >
                    ACCOLADES
                </motion.h2>

                <div className="grid md:grid-cols-3 gap-8">
                    {accolades.map((section, idx) => (
                        <div key={section.category} className="space-y-6">
                            <motion.h3
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                className="text-2xl font-bold text-blue-500 mb-8 border-l-4 border-blue-500 pl-4 uppercase tracking-widest"
                            >
                                {section.category}
                            </motion.h3>

                            <div className="space-y-4">
                                {section.items.map((item, itemIdx) => (
                                    <motion.a
                                        href={item.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        key={itemIdx}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        transition={{ delay: idx * 0.1 + itemIdx * 0.1 }}
                                        className="block p-6 bg-zinc-900/50 border border-white/5 rounded-xl hover:border-blue-500/50 hover:bg-zinc-900 transition-all group"
                                    >
                                        <div className="flex justify-between items-start mb-2">
                                            <h4 className="font-bold text-white group-hover:text-blue-400 transition-colors">{item.title}</h4>
                                            <ExternalLink size={16} className="text-gray-600 group-hover:text-blue-500 transition-colors" />
                                        </div>
                                        <div className="flex justify-between text-sm text-gray-500">
                                            <span>{item.org}</span>
                                            <span>{item.year}</span>
                                        </div>
                                    </motion.a>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
export default Accolades;
