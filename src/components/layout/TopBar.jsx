import { Phone, Linkedin, Mail, Github } from 'lucide-react';

const TopBar = () => {
    return (
        <div className="fixed top-4 left-0 right-0 z-[60] flex justify-center pointer-events-none">
            <div className="w-[85%] md:w-[70%] bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl rounded-full py-3 px-12 flex justify-between md:justify-center md:gap-16 items-center pointer-events-auto hover:bg-white/10 transition-all duration-300">
                <a href="tel:+919307769415" className="text-gray-400 hover:text-blue-400 hover:scale-110 transition-all">
                    <Phone size={20} />
                </a>
                <a href="https://www.linkedin.com/in/siddhant-karnawat-41883b249" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-blue-400 hover:scale-110 transition-all">
                    <Linkedin size={20} />
                </a>
                <a href="mailto:skarmawat455@gmail.com" className="text-gray-400 hover:text-blue-400 hover:scale-110 transition-all">
                    <Mail size={20} />
                </a>
                <a href="https://github.com/SKARNAWAT455" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-blue-400 hover:scale-110 transition-all">
                    <Github size={20} />
                </a>
            </div>
        </div>
    );
};

export default TopBar;
