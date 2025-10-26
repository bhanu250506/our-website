import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, FileText, Code, Rocket, CheckCircle } from 'lucide-react';

const processSteps = [
    {
        icon: <MessageSquare size={28} />,
        title: "01. Discovery & Consultation",
        description: "We start by understanding your vision, objectives, and users. Every great project begins with deep clarity and alignment.",
        details: ["Goal Mapping", "Technical Strategy", "Creative Roadmap"],
    },
    {
        icon: <FileText size={28} />,
        title: "02. UI/UX Design & Prototyping",
        description: "Your ideas take shape through beautiful wireframes and prototypes that bring the experience to life visually and functionally.",
        details: ["Wireframes & User Flows", "Visual Mockups", "Interactive Figma Prototype"],
    },
    {
        icon: <Code size={28} />,
        title: "03. Development & Integration",
        description: "Pixel-perfect, high-performance code transforms the design into a fast, scalable, and responsive digital product.",
        details: ["Modern Frontend Stack", "Scalable Backend", "Clean & Tested Code"],
    },
    {
        icon: <Rocket size={28} />,
        title: "04. Testing, Launch & Support",
        description: "After rigorous QA and optimization, your project is launched with documentation and long-term support.",
        details: ["Comprehensive QA", "Seamless Deployment", "Project Handover"],
    },
];

const ProcessCard = ({ step, index }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 60, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{
                duration: 0.7,
                delay: index * 0.1, 
                ease: [0.25, 1, 0.5, 1],
            }}
            whileHover={{ y: -8, transition: { type: 'spring', stiffness: 200, damping: 15 } }}
            className="relative p-8 lg:p-10 rounded-3xl bg-white/70 backdrop-blur-xl border border-white/40 shadow-lg transition-all duration-500 hover:shadow-2xl hover:border-indigo-200/70 group overflow-hidden h-full flex flex-col"
        >
            <motion.div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                    background:
                        `radial-gradient(circle at ${index % 2 === 0 ? '20%' : '80%'} ${index < 2 ? '20%' : '80%'}, rgba(139, 92, 246, 0.15) 0%, transparent 50%)`, // Varied glow position
                }}
            />
             <motion.div
                className="absolute inset-0 rounded-3xl pointer-events-none border-2 border-transparent"
                animate={{
                    backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                }}
                transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                style={{
                    backgroundImage:
                        "linear-gradient(rgba(255,255,255,0.7), rgba(255,255,255,0.7)), linear-gradient(120deg, rgba(99, 102, 241, 0.8), rgba(168, 85, 247, 0.8), rgba(236, 72, 153, 0.8))", // White layer for glassmorphism
                    backgroundOrigin: "border-box",
                    backgroundClip: "padding-box, border-box",
                }}
                initial={{ opacity: 0 }}
                variants={{ hover: { opacity: 1, transition: { duration: 0.4 } } }} 
             />

            <div className="relative z-10 flex flex-col h-full">
                <div className="flex items-center gap-4 mb-5">
                    <motion.div
                        className="w-14 h-14 rounded-xl flex items-center justify-center text-white bg-gradient-to-br from-indigo-500 to-purple-600 shadow-md transition-transform duration-300 group-hover:scale-110 group-hover:rotate-[-6deg]" // Opposite rotate
                    >
                        {step.icon}
                    </motion.div>
                    <h3 className="text-xl lg:text-2xl font-semibold text-slate-900 font-serif leading-snug">
                        {step.title}
                    </h3>
                </div>

                <p className="text-slate-600 leading-relaxed mb-6 flex-grow text-base md:text-lg"> 
                    {step.description}
                </p>

                <div className="mt-auto border-t border-slate-200/70 pt-5"> 
                    <h4 className="text-xs font-semibold text-slate-500 mb-4 uppercase tracking-wider"> 
                        Key Deliverables
                    </h4>
                    <ul className="space-y-3">
                        {step.details.map((item, i) => (
                            <li key={i} className="flex items-center gap-3 text-slate-600 text-sm"> 
                                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                                <span>{item}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </motion.div>
    );
};

const Process = () => {
    return (
        <section
            id="process"
            className="relative w-full py-28 lg:py-40 bg-gradient-to-b from-white via-slate-50 to-white overflow-hidden"
        >
            <div className="absolute inset-0 z-0 pointer-events-none">
                <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-indigo-100 rounded-full blur-[120px] opacity-60" />
                <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] bg-purple-100 rounded-full blur-[120px] opacity-60" />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">
                <motion.div
                    className="text-center mb-16 lg:mb-24"
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <h2 className="font-serif text-5xl md:text-6xl font-bold text-slate-900 relative inline-block">
                        My Proven Process
                        <motion.span
                            className="absolute left-1/2 -bottom-2 w-24 h-[3px] rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"
                            initial={{ opacity: 0, x: "-50%", scaleX: 0 }}
                            whileInView={{ opacity: 1, scaleX: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                        />
                    </h2>
                    <p className="mt-6 text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
                        A transparent and structured roadmap that transforms your ideas
                        into polished, production-ready results — every single time.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 auto-rows-fr"> 
                    {processSteps.map((step, index) => (
                        <ProcessCard key={index} step={step} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Process;

