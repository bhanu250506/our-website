import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react'; 
const testimonials = [
    {
        quote:
            "Absolutely love the design approach! Smooth collaboration and top-notch results every time.",
        name: " Shreya Soni", 
        company: "Shreya Foundation",
        avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    },
    {
        quote:
            "Their attention to detail and quality blew me away. One of the best teams I’ve ever worked with.",
        name: "Chandan Gupta", 
        company: "Website Creative",
        avatar: "https://randomuser.me/api/portraits/men/36.jpg",
    },
    {
        quote:
            "They truly understand how to turn ideas into products. Every step felt smooth and professional.",
        name: "Niki Ranga", 
        company: "Product Manager, CreativeLabs",
        avatar: "https://randomuser.me/api/portraits/women/56.jpg",
    },
    {
        quote:
            "The interaction and flow are stunning. Fast, reliable, and creative — just what I needed!",
        name: "Bhanu Pratap", 
        company: "Startup Founder",
        avatar: "https://randomuser.me/api/portraits/men/25.jpg",
    },
    {
        quote:
            "Top-tier experience. They built everything pixel-perfect and handled all revisions seamlessly.",
        name: "Ashok Chauchan", 
        company: "Marketing Strategist",
        avatar: "https://randomuser.me/api/portraits/men/46.jpg", 
    },
    {
        quote:
            "I couldn’t be happier with the collaboration. Everything feels elegant, fast, and refined.",
        name: "Lokendra Khadus", 
        company: "Freelance Developer",
        avatar: "https://randomuser.me/api/portraits/men/11.jpg",
    },
];

const TestimonialCard = ({ testimonial, index }) => {
    return (
        <motion.div
            className="relative p-8 rounded-3xl bg-white/60 backdrop-blur-xl border border-white/30 shadow-xl overflow-hidden h-full flex flex-col group"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: index * 0.1, ease: 'easeOut' }} 
            whileHover={{ y: -5, scale: 1.02, boxShadow: "0px 20px 40px rgba(129, 140, 248, 0.2)" }}
        >
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/50 via-purple-50/30 to-transparent opacity-50 rounded-3xl pointer-events-none group-hover:opacity-80 transition-opacity duration-300"/>

            <div className="relative z-10 flex flex-col h-full"> 
                 <Quote className="absolute top-6 left-6 text-indigo-100/80" size={32}/> 
                <div className="flex gap-1 mb-4 mt-8"> {/* Adjusted margin top */}
                    {[...Array(5)].map((_, i) => (
                        <Star key={i} size={18} className="text-yellow-400 fill-yellow-400" />
                    ))}
                </div>
                <p className="text-slate-600 italic leading-relaxed mb-6 flex-grow text-[17px]"> 
                    {testimonial.quote}
                </p>
                <div className="flex items-center gap-4 mt-auto border-t border-slate-200/60 pt-5"> 
                    <img
                        src={testimonial.avatar}
                        alt={testimonial.name}
                        className="w-12 h-12 rounded-full border-2 border-white shadow"
                        onError={(e) => { e.target.onerror = null; e.target.src="https://placehold.co/48x48/DBEAFE/1E3A8A?text=??"; }} 
                    />
                    <div>
                        <p className="font-semibold text-slate-900">{testimonial.name}</p>
                        <p className="text-sm text-slate-500">{testimonial.company}</p>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

const Testimonials = () => {
    return (
        <section id="testimonials" className="relative w-full py-28 lg:py-40 bg-white overflow-hidden">
            <div className="absolute inset-0 z-0 pointer-events-none">
                <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-indigo-50 rounded-full blur-3xl opacity-60" />
                <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] bg-purple-50 rounded-full blur-3xl opacity-60" />
                 <div className="absolute top-1/3 -right-1/4 w-[400px] h-[400px] bg-pink-50 rounded-full blur-3xl opacity-40" />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">
                <motion.div
                    className="text-center mb-16 lg:mb-20"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.7, ease: 'easeOut' }}
                >
                    <p className="text-slate-600 font-medium">
                        Trusted by innovators and creators worldwide
                    </p>
                    <h2 className="font-serif text-5xl md:text-6xl font-bold text-slate-900 mt-4">
                        What Our Clients Say
                    </h2>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 auto-rows-fr">
                    {testimonials.map((testimonial, index) => (
                        <TestimonialCard key={index} testimonial={testimonial} index={index}/>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;

