import React from 'react';
import { motion } from 'framer-motion';
import { Layers, Phone, Mail, Linkedin, Twitter, Instagram, Facebook } from 'lucide-react'; 
import { Link as ScrollLink } from 'react-scroll'; 

const Footer = () => {
    const footerLinks = {
        Navigate: [
            { label: "Services", to: "services" },
            { label: "Portfolio", to: "portfolio" },
            { label: "Process", to: "process" },
            { label: "Testimonials", to: "testimonials" },
        ],
        Company: [
            { label: "About", to: "about" },
            { label: "Contact", to: "contact" },
        ],
    };

    const socialLinks = [
        { icon: <Twitter size={20} />, href: "https://twitter.com", label: "Twitter" },
        { icon: <Linkedin size={20} />, href: "https://linkedin.com", label: "LinkedIn" },
        { icon: <Instagram size={20} />, href: "https://instagram.com", label: "Instagram" },
        { icon: <Facebook size={20} />, href: "https://facebook.com", label: "Facebook" },
    ];

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
    };

    return (
        <footer className="relative w-full bg-white pt-20 lg:pt-28 border-t border-slate-200/80 overflow-hidden">
            <div className="absolute inset-0 z-0 pointer-events-none">
                <div className="absolute bottom-0 left-0 w-1/2 h-48 bg-gradient-to-t from-indigo-50/50 to-transparent blur-3xl" />
                <div className="absolute bottom-0 right-0 w-1/2 h-48 bg-gradient-to-t from-purple-50/50 to-transparent blur-3xl" />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 pb-16">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-12">

                    <motion.div
                        className="md:col-span-4 lg:col-span-3"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.3 }}
                        variants={itemVariants}
                    >
                        <ScrollLink
                            to="hero"
                            smooth={true}
                            duration={800}
                            offset={-100}
                            className="flex items-center gap-2 text-2xl font-semibold text-slate-900 mb-4 cursor-pointer w-fit" // Added w-fit
                        >
                            <Layers className="text-indigo-600" size={28}/>
                            <span className="tracking-tight">SkyWave<span className="text-indigo-600">.</span></span>
                        </ScrollLink>
                        <p className="text-slate-600 leading-relaxed mb-6">
                            Crafting elegant digital experiences where creativity meets technology.
                        </p>
                         <div className="space-y-3 text-slate-700">
                            <a href="mailto:hello@skywave.com" className="flex items-center gap-3 hover:text-indigo-600 transition-colors">
                                <Mail size={18} /> hello@skywave.com
                            </a>
                            <a href="tel:+1-602-774-4735" className="flex items-center gap-3 hover:text-indigo-600 transition-colors">
                                <Phone size={18} /> (602) 774-4735
                            </a>
                        </div>
                    </motion.div>

                    <div className="hidden lg:block lg:col-span-1"></div>

                    {Object.keys(footerLinks).map((category, index) => (
                         <motion.div
                            key={category}
                            className="md:col-span-2 lg:col-span-2"
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.3 }}
                            variants={itemVariants}
                            transition={{ delay: 0.1 * (index + 1) }}
                         >
                             <h3 className="font-semibold text-slate-900 mb-4 text-lg">{category}</h3>
                             <ul className="space-y-3">
                                 {footerLinks[category].map(link => (
                                     <li key={link.label}>
                                         <ScrollLink 
                                            to={link.to}
                                            smooth={true}
                                            duration={800}
                                            offset={-80} 
                                            className="text-slate-600 hover:text-indigo-600 transition-colors cursor-pointer"
                                         >
                                            {link.label}
                                         </ScrollLink>
                                     </li>
                                 ))}
                             </ul>
                         </motion.div>
                    ))}

                     <motion.div
                         className="md:col-span-4 lg:col-span-2" 
                         initial="hidden"
                         whileInView="visible"
                         viewport={{ once: true, amount: 0.3 }}
                         variants={itemVariants}
                         transition={{ delay: 0.1 * (Object.keys(footerLinks).length + 1) }}
                     >
                         <h3 className="font-semibold text-slate-900 mb-4 text-lg">Follow Us</h3>
                         <div className="flex gap-4">
                             {socialLinks.map(social => (
                                 <motion.a
                                     key={social.label}
                                     href={social.href}
                                     target="_blank"
                                     rel="noopener noreferrer"
                                     aria-label={social.label}
                                     className="w-10 h-10 rounded-lg bg-slate-100 hover:bg-indigo-100 text-slate-600 hover:text-indigo-600 flex items-center justify-center transition-all duration-300"
                                     whileHover={{ scale: 1.1, y: -2 }}
                                     whileTap={{ scale: 0.95 }}
                                 >
                                     {social.icon}
                                 </motion.a>
                             ))}
                         </div>
                     </motion.div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 py-8 border-t border-slate-200/80">
                <div className="flex flex-col sm:flex-row justify-between items-center text-sm text-slate-500">
                    <p>&copy; {new Date().getFullYear()} SkyWave Studio. All rights reserved.</p>
                    <div className="flex gap-6 mt-4 sm:mt-0">
                        <a href="#" className="hover:text-indigo-600 transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-indigo-600 transition-colors">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

