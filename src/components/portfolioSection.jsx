import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, X } from 'lucide-react';

const containerVariants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1, 
            delayChildren: 0.1,
        },
    },
};

const itemVariants = {
    hidden: { y: 20, opacity: 0, scale: 0.98 },
    show: { y: 0, opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 100, damping: 12 } },
};


const portfolioData = [
    {
        id: 1,
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop",
        category: "Full-Stack Development",
        title: "Enterprise Analytics Dashboard",
        description: "Comprehensive platform for real-time data visualization and reporting.",
        challenge: "The client needed a way to consolidate disparate data sources into a single, intuitive dashboard to enable better decision-making for their executive team.",
        solution: "I designed and developed a custom solution using Next.js for the frontend and a Node.js backend with a PostgreSQL database. Real-time charts were implemented using D3.js, providing a dynamic and interactive user experience.",
        tags: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "D3.js", "Auth0"],
        liveLink: "#",
        repoLink: "#",
        gridSpan: "lg:row-span-2 lg:col-span-1",
    },
    {
        id: 2,
        image: "https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=1964&auto=format&fit=crop",
        category: "UI/UX Design",
        title: "Mobile Banking App Concept",
        description: "Sleek, intuitive UI/UX concept focused on user-centric design.",
        challenge: "Traditional banking apps often feel cluttered and complex. The goal was to design a clean, simple, and secure mobile experience that empowers users to manage their finances with confidence.",
        solution: "Through extensive user research and wireframing, I designed a complete high-fidelity prototype in Figma. The design prioritizes a clean interface, quick access to key features, and robust security protocols, resulting in a modern and trustworthy feel.",
        tags: ["Figma", "UI/UX Research", "Prototyping", "Design Systems"],
        liveLink: "#",
        repoLink: "#",
        gridSpan: "lg:col-span-1 lg:row-span-1",
    },
    {
        id: 3,
        image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=1955&auto=format&fit=crop",
        category: "Web Application",
        title: "SaaS Project Management Tool",
        description: "Responsive landing page increasing conversions by 35%.",
        challenge: "The startup needed to make a strong first impression and clearly communicate the value of their new SaaS product to drive early sign-ups.",
        solution: "I developed a visually engaging landing page using React and Framer Motion for animations. The design focuses on a clear narrative, highlighting key features and benefits, which led to a measurable increase in user engagement and conversions.",
        tags: ["React", "Tailwind CSS", "Framer Motion", "SEO"],
        liveLink: "#",
        repoLink: "#",
        gridSpan: "lg:col-span-1 lg:row-span-1",
    },
    {
        id: 4,
        image: "https://images.unsplash.com/photo-1516321497487-e288fb19713f?q=80&w=2070&auto=format&fit=crop",
        category: "Collaboration Platform",
        title: "Real-Time Team Collaboration Suite",
        description: "Web-based tools for real-time team collaboration.",
        challenge: "Teams needed a unified platform for communication and document sharing.",
        solution: "Built a suite using Vue.js and Firebase Realtime Database, incorporating features like shared whiteboards and basic video chat.",
        tags: ["Vue.js", "Firebase", "WebRTC"],
        liveLink: "#",
        repoLink: "#",
        gridSpan: "lg:col-span-2 lg:row-span-1",
    },
];

const ProjectModal = ({ project, onClose }) => (
    <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4 }} 
        className="fixed inset-0 z-50 bg-black/70 backdrop-blur-lg flex items-center justify-center p-4"
        onClick={onClose}
    >
        <motion.div
            initial={{ y: 50, opacity: 0, scale: 0.95 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 50, opacity: 0, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 180, damping: 22 }} 
            className="relative w-full max-w-4xl max-h-[95vh] bg-white rounded-3xl shadow-2xl ring-1 ring-slate-100 overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
        >
            <div className="sticky top-0 right-0 p-4 flex justify-end bg-white/80 backdrop-blur-md z-10 border-b border-slate-100">
                <button 
                    onClick={onClose} 
                    className="p-2 rounded-full bg-slate-100 hover:bg-indigo-500 transition-all group shadow-md"
                    aria-label="Close Project Details"
                >
                    <X size={24} className="text-slate-600 group-hover:text-white transition-colors" />
                </button>
            </div>
            <div className="p-8 pt-0">
                <h2 className="text-4xl font-bold font-serif text-slate-900 pt-6">{project.title}</h2>
                <p className="text-indigo-600 font-semibold mt-1">{project.category}</p>
                <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-80 object-cover rounded-xl my-8 shadow-lg ring-1 ring-slate-200" 
                />

                <div className="grid md:grid-cols-3 gap-8">
                    <div className="md:col-span-2">
                        <div className="mb-6">
                            <h3 className="text-xl font-bold text-slate-800 mb-2 border-b-2 border-indigo-100 inline-block pb-1">About the Project</h3>
                            <p className="text-slate-700 leading-relaxed">{project.description}</p>
                        </div>
                        
                        <div className="mb-6 bg-indigo-50 p-4 rounded-xl border-l-4 border-indigo-400">
                            <h3 className="text-xl font-bold text-indigo-700 mb-2">The Challenge</h3>
                            <p className="text-slate-700 leading-relaxed">{project.challenge}</p>
                        </div>
                        
                        <div className="mb-6 bg-purple-50 p-4 rounded-xl border-l-4 border-purple-400">
                            <h3 className="text-xl font-bold text-purple-700 mt-4 mb-2">The Solution</h3>
                            <p className="text-slate-700 leading-relaxed">{project.solution}</p>
                        </div>
                    </div>
                    
                    <div>
                        <h3 className="text-xl font-bold text-slate-800 mb-3 border-b-2 border-indigo-100 inline-block pb-1">Technologies Used</h3>
                        <div className="flex flex-wrap gap-2 mb-8">
                            {project.tags.map(tag => (
                                <span key={tag} className="bg-indigo-100 text-indigo-800 text-sm font-medium px-4 py-1.5 rounded-full shadow-sm">{tag}</span>
                            ))}
                        </div>
                        
                        <h3 className="text-xl font-bold text-slate-800 mb-3 border-b-2 border-indigo-100 inline-block pb-1">Project Links</h3>
                         <div className="flex flex-col space-y-4">
                            <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className="text-white bg-indigo-600 hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2 font-semibold px-4 py-2.5 rounded-lg shadow-md shadow-indigo-300">
                                <ExternalLink size={20} /> Live Demo
                            </a>
                            <a href={project.repoLink} target="_blank" rel="noopener noreferrer" className="text-slate-700 border border-slate-300 hover:border-indigo-500 hover:text-indigo-600 transition-colors flex items-center justify-center gap-2 font-semibold px-4 py-2.5 rounded-lg bg-white shadow-sm">
                                <Github size={20} /> View Code
                            </a>
                         </div>
                    </div>
                </div>
            </div>
        </motion.div>
    </motion.div>
);

const ProjectCard = ({ project, onClick, className = "" }) => (
    <motion.div
        layoutId={`card-container-${project.id}`}
        onClick={onClick}
        className={`relative rounded-3xl overflow-hidden shadow-xl cursor-pointer group bg-gradient-to-br from-purple-50 via-indigo-50 to-blue-50 ring-1 ring-slate-100 ${className}`} 
        whileHover={{ 
            scale: 1.05, 
            boxShadow: "0px 30px 60px rgba(79, 70, 229, 0.15)", 
        }}
        transition={{ type: 'spring', stiffness: 200, damping: 18 }} 
        variants={itemVariants}
    >
        <img 
            src={project.image} 
            alt={project.title} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.2] absolute inset-0" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-95 group-hover:opacity-100 transition-opacity duration-300" />
        
        <div className="absolute bottom-0 left-0 p-6 w-full z-10"> 
             <div className="relative">
                <h3 className="text-3xl font-bold text-white mb-1">{project.title}</h3>
                <p className="text-indigo-300 font-semibold">{project.category}</p>
                
                {(project.gridSpan?.includes('row-span-2') || project.gridSpan?.includes('col-span-2')) && (
                    <motion.div
                        initial={{ opacity: 0, y: 5 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1, duration: 0.3 }}
                        className="hidden lg:block"
                    >
                        <p className="text-slate-200 text-sm mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500">{project.description}</p>
                    </motion.div>
                )}

                <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 0, y: 10 }}
                    whileHover={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                    className="mt-4 flex items-center text-indigo-300 font-medium"
                >
                    <ExternalLink size={18} className="mr-2"/> View Details
                </motion.div>
             </div>
        </div>
    </motion.div>
);

const Portfolio = () => {
    const [selectedProject, setSelectedProject] = useState(null);

    return (
        <section id="portfolio" className="relative w-full py-28 lg:py-40 bg-slate-50 overflow-hidden">
            
            <div className="absolute inset-0 z-0 opacity-80">
                <motion.div
                    className="absolute -top-60 -right-60 w-[700px] h-[700px] bg-purple-200 rounded-full blur-[150px] opacity-50"
                    animate={{ rotate: 360, x: [0, 50, 0] }}
                    transition={{ duration: 80, repeat: Infinity, ease: 'linear'}}
                />
                 <motion.div
                    className="absolute -bottom-60 -left-60 w-[700px] h-[700px] bg-indigo-200 rounded-full blur-[150px] opacity-50"
                    animate={{ rotate: -360, x: [0, -50, 0] }}
                    transition={{ duration: 90, repeat: Infinity, ease: 'linear'}}
                />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">
                <motion.div
                    className="text-center mb-16 lg:mb-24"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.8, type: 'spring', stiffness: 100 }} // Smoother intro header
                >
                    <h2 className="font-serif text-5xl md:text-6xl font-bold text-slate-900">
                        Featured Work
                    </h2>
                    <p className="mt-5 text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
                        A curated selection demonstrating creative design and robust technical implementation.
                    </p>
                </motion.div>

                <motion.div 
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 auto-rows-[300px] lg:auto-rows-[250px]"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.1 }}
                >
                    {portfolioData.map((project) => (
                        <ProjectCard
                            key={project.id}
                            project={project}
                            onClick={() => setSelectedProject(project)}
                            className={`${project.gridSpan || 'lg:col-span-1 lg:row-span-1'}`}
                        />
                    ))}
                </motion.div>
            </div>

            <AnimatePresence>
                {selectedProject && (
                    <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
                )}
            </AnimatePresence>
        </section>
    );
};

export default Portfolio;