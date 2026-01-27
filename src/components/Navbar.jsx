import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', href: '#home' },
        { name: 'Projects', href: '#projects' },
        { name: 'Skills', href: '#skills' },
        { name: 'Accolades', href: '#accolades' },
        { name: 'My Narrative', href: '#mynarrative' },
        { name: 'Contact', href: '#contact' },
    ];

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500`}
        >
            <div className={`max-w-7xl mx-auto px-8 rounded-2xl transition-all duration-500 ${scrolled ? 'bg-black/80 backdrop-blur-md border border-white/5 py-4' : 'bg-transparent py-6'
                }`}>
                <div className="flex justify-between items-center">
                    <div className="text-2xl font-bold tracking-wider text-white">
                        PORTFOLIO<span className="text-blue-500">.</span>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex gap-12 items-center">
                        {navLinks.map((item) => (
                            <a
                                key={item.name}
                                href={item.href}
                                className="text-xs font-bold text-gray-400 hover:text-white transition-colors uppercase tracking-[0.2em] relative group"
                            >
                                {item.name}
                                <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-blue-500 transition-all duration-300 group-hover:w-full" />
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </motion.nav>
    );
};

export default Navbar;
