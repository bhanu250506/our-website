import React from 'react';
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from 'framer-motion';
import { Link as ScrollLink } from 'react-scroll';
import { Menu, X, Layers } from 'lucide-react';

const navLinks = [
    { to: 'services', label: 'Services' },
    { to: 'portfolio', label: 'Portfolio' },
    { to: 'process', label: 'Process' },
    { to: 'testimonials', label: 'Testimonials' },
];

const Header = () => {
    const [isOpen, setIsOpen] = React.useState(false);
    const [hidden, setHidden] = React.useState(false);
    const [activeLink, setActiveLink] = React.useState('hero');
    const { scrollY } = useScroll();

    useMotionValueEvent(scrollY, "change", (latest) => {
        const previous = scrollY.getPrevious();
        if (latest > previous && latest > 200) {
            setHidden(true);
        } else {
            setHidden(false);
        }
    });

    return (
        <>
            <motion.header
                variants={{
                    visible: { y: 0, scale: 1, opacity: 1 },
                    hidden: { y: -20, scale: 0.95, opacity: 0 },
                }}
                animate={hidden ? "hidden" : "visible"}
                transition={{ duration: 0.35, ease: "easeInOut" }}
                className="fixed top-4 left-1/2 -translate-x-1/2 z-50 hidden md:block"
            >
                <nav className="flex items-center gap-8 px-4 py-3 bg-white/70 backdrop-blur-xl border border-white/30 shadow-lg rounded-full">
                    
                    <ScrollLink
                        to="hero"
                        smooth={true}
                        duration={800}
                        offset={-100}
                        className="flex items-center gap-2 text-xl font-semibold text-slate-900 cursor-pointer"
                    >
                        <motion.div whileHover={{ scale: 1.1, rotate: 10 }}>
                            <Layers className="text-indigo-600" />
                        </motion.div>
                        <span className="tracking-tight">SkyWave<span className="text-indigo-600">.</span></span>
                    </ScrollLink>
                    
           
                    <div className="w-px h-6 bg-slate-300/80" />

               
                    <div className="flex items-center gap-6">
                        {navLinks.map((link) => (
                            <ScrollLink
                                key={link.to}
                                to={link.to}
                                smooth={true}
                                duration={800}
                                spy={true}
                                offset={-80}
                                onSetActive={() => setActiveLink(link.to)}
                                className="relative text-slate-700 font-medium cursor-pointer transition-colors hover:text-indigo-600"
                            >
                                {activeLink === link.to && (
                                    <motion.span
                                        layoutId="active-header-link"
                                        className="absolute -bottom-1 left-0 w-full h-[2px] bg-indigo-600 rounded-full"
                                        transition={{ type: "spring", stiffness: 300, damping: 25 }}
                                    />
                                )}
                                {link.label}
                            </ScrollLink>
                        ))}
                    </div>

               
                    <ScrollLink to="contact" smooth={true} duration={800} offset={-80}>
                        <motion.button
                            whileHover={{ scale: 1.05, boxShadow: "0 8px 20px rgba(99, 102, 241, 0.3)" }}
                            whileTap={{ scale: 0.95 }}
                            className="bg-indigo-600 text-white px-5 py-2 rounded-full font-medium text-sm shadow-sm hover:bg-indigo-700 transition-all"
                        >
                            Get in Touch
                        </motion.button>
                    </ScrollLink>
                </nav>
            </motion.header>

       
            <motion.header
                variants={{ visible: { y: 0 }, hidden: { y: "-100%" } }}
                animate={hidden ? "hidden" : "visible"}
                transition={{ duration: 0.35, ease: "easeInOut" }}
                className="fixed top-0 left-0 w-full z-50 bg-white/70 backdrop-blur-xl border-b border-slate-200/60 shadow-sm md:hidden"
            >
                <nav className="flex items-center justify-between h-20 px-6">
                    <ScrollLink to="hero" smooth={true} duration={800} offset={-100} className="text-2xl font-semibold text-slate-900 cursor-pointer">
                        SkyWave<span className="text-indigo-600">.</span>
                    </ScrollLink>
                    <motion.button whileTap={{ scale: 0.9 }} onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu" className="text-slate-800">
                        {isOpen ? <X size={28} /> : <Menu size={28} />}
                    </motion.button>
                </nav>
            </motion.header>
            
  
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="fixed inset-0 z-40 bg-black/40 backdrop-blur-md md:hidden"
                        onClick={() => setIsOpen(false)}
                    >
                        <motion.div
                            initial={{ x: "100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "100%" }}
                            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                            className="fixed top-0 right-0 h-full w-3/4 max-w-xs bg-white shadow-xl p-8"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="flex justify-end mb-6">
                                <button onClick={() => setIsOpen(false)} className="text-slate-800"><X size={26} /></button>
                            </div>
                            <div className="flex flex-col space-y-6">
                                {navLinks.map((link, index) => (
                                    <motion.div key={link.to} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + index * 0.1 }}>
                                        <ScrollLink to={link.to} smooth={true} duration={800} offset={-80} onClick={() => setIsOpen(false)} className="text-lg font-semibold text-slate-800 hover:text-indigo-600 transition-colors">
                                            {link.label}
                                        </ScrollLink>
                                    </motion.div>
                                ))}
                                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + navLinks.length * 0.1 }}>
                                    <ScrollLink to="contact" smooth={true} duration={800} offset={-80} onClick={() => setIsOpen(false)}>
                                        <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="mt-6 bg-indigo-600 text-white px-6 py-3 rounded-full font-medium shadow-sm hover:bg-indigo-700 transition-all w-full">
                                            Let’s Talk
                                        </motion.button>
                                    </ScrollLink>
                                </motion.div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Header;

