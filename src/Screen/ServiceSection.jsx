import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import graphics from '../assets/graphic.jpeg'; 
import ui from '../assets/ui.jpg';
import website from '../assets/website.jpg';
import android from '../assets/android.jpg';
import {
    Code,
    PenTool,
    Smartphone,
    LayoutTemplate,
    MessageCircle,
} from 'lucide-react';

const servicesData = [
    {
        id: "graphic-design",
        icon: <LayoutTemplate size={24} />,
        title: "Graphic Design",
        description:
            "We craft captivating brand identities, logos, and visuals that tell your story and connect emotionally with your audience.",
        image: graphics, 
    },
    {
        id: "ui-ux",
        icon: <PenTool size={24} />,
        title: "UI/UX Design",
        description:
            "Delivering clean, modern, and user-centered designs that elevate digital experiences and convert visitors into customers.",
        image: ui, 
    },
    {
        id: "web-app",
        icon: <Code size={24} />,
        title: "Web Application",
        description:
            "Developing high-performance, responsive, and scalable web apps using modern frameworks that deliver results.",
        image: website, 
    },
    {
        id: "android",
        icon: <Smartphone size={24} />,
        title: "Android Development",
        description:
            "Building seamless, powerful, and elegant Android experiences that users love — optimized for speed and reliability.",
        image: android, 
    },
];

const ServiceImage = ({ src, alt }) => {
    return (
        <motion.div
            className="relative w-full h-80 rounded-3xl overflow-hidden shadow-xl border border-white/20"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ scale: 1.03 }} 
        >
            <img
                src={src}
                alt={alt}
                loading="lazy" 
                className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
        </motion.div>
    );
};

const Services = () => {
    const [activeTab, setActiveTab] = useState(servicesData[0].id);
    const activeService = servicesData.find((s) => s.id === activeTab);

    const contentVariants = {
        initial: { opacity: 0, y: 15 },
        animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeInOut' } },
        exit: { opacity: 0, y: -15, transition: { duration: 0.3, ease: 'easeInOut' } },
    };

    return (
        <section
            id="services"
            className="relative w-full py-28 lg:py-36 bg-gradient-to-b from-slate-50 to-white overflow-hidden"
        >
            <motion.div
                className="absolute top-[-200px] left-[-200px] w-[500px] h-[500px] md:w-[600px] md:h-[600px] bg-purple-100 rounded-full blur-3xl opacity-50 pointer-events-none"
                animate={{ x: [0, 40, 0], y: [0, 60, 0] }}
                transition={{ duration: 25, repeat: Infinity, ease: "easeInOut", repeatType: 'mirror' }}
            />
            <motion.div
                className="absolute bottom-[-200px] right-[-200px] w-[500px] h-[500px] md:w-[600px] md:h-[600px] bg-indigo-100 rounded-full blur-3xl opacity-50 pointer-events-none"
                animate={{ x: [0, -40, 0], y: [0, -60, 0] }}
                transition={{ duration: 30, repeat: Infinity, ease: "easeInOut", repeatType: 'mirror' }}
            />

            <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">
                <motion.div
                    className="p-8 md:p-10 lg:p-14 bg-white/70 backdrop-blur-2xl border border-white/30 rounded-[2rem] shadow-xl"
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        className="text-center mb-12 md:mb-16"
                    >
                        <p className="text-sm font-semibold uppercase tracking-widest text-indigo-600">
                            Our Services
                        </p>
                        <h2 className="text-4xl md:text-5xl font-bold text-slate-900 font-serif mt-3">
                            What We Excel At.
                        </h2>
                        <p className="text-slate-600 max-w-2xl mx-auto mt-4 leading-relaxed">
                            We blend creativity and technology to design immersive digital
                            experiences that leave a lasting impression.
                        </p>
                    </motion.div>

                    <div className="flex flex-wrap justify-center gap-3 md:gap-4 border-b border-slate-200/60 pb-4 mb-10 md:mb-12">
                        {servicesData.map((tab) => (
                            <motion.button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`relative px-4 py-2 md:px-5 md:py-3 text-base md:text-lg font-medium transition-colors rounded-full ${
                                    activeTab === tab.id
                                        ? "text-white" 
                                        : "text-slate-600 hover:text-indigo-600 hover:bg-indigo-50/70"
                                }`}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                {activeTab === tab.id && (
                                    <motion.span
                                        layoutId="service_tab_indicator_new" 
                                        className="absolute inset-0 bg-indigo-600 rounded-full z-0"
                                        transition={{ type: "spring", stiffness: 300, damping: 25 }}
                                    />
                                )}
                                <span className="relative z-10 flex items-center gap-2">{tab.icon}{tab.title}</span>
                            </motion.button>
                        ))}
                    </div>

                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeTab} 
                            variants={contentVariants}
                            initial="initial"
                            animate="animate"
                            exit="exit"
                            className="grid lg:grid-cols-2 gap-10 md:gap-14 items-center"
                        >
                            <div className="order-2 lg:order-1">
                                <div className="flex items-center gap-4 mb-5 md:mb-6">
                                    <div className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center bg-indigo-100 text-indigo-600 rounded-xl flex-shrink-0">
                                        {React.cloneElement(activeService.icon, { size: 20 })} 
                                    </div>
                                    <h3 className="text-2xl md:text-3xl font-bold text-slate-900">
                                        {activeService.title}
                                    </h3>
                                </div>
                                <p className="text-slate-600 leading-relaxed mb-6 md:mb-8 text-base md:text-lg">
                                    {activeService.description}
                                </p>
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="flex items-center gap-2 bg-slate-900 text-white px-5 py-2.5 md:px-6 md:py-3 rounded-full font-semibold shadow-lg hover:bg-slate-800 transition-all text-sm md:text-base"
                                >
                                    <MessageCircle size={18} /> Let's Talk
                                </motion.button>
                            </div>

                            <div className="order-1 lg:order-2">
                                <ServiceImage
                                    src={activeService.image}
                                    alt={activeService.title}
                                />
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </motion.div>
            </div>
        </section>
    );
};

export default Services;

