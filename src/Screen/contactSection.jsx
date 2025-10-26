import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, HelpCircle, MapPin, Phone, Send, Loader, Check } from 'lucide-react';
import useForm from '../hooks/useHook.jsx'; 

const contactOptions = [
    {
        icon: <MessageSquare size={24}/>,
        title: "Chat to sales",
        description: "Speak to our friendly team.",
        actionText: "Chat to sales",
        href: "#" 
    },
    {
        icon: <HelpCircle size={24}/>,
        title: "Chat to support",
        description: "We're here to help.",
        actionText: "Chat to support",
        href: "#"
    },
    {
        icon: <MapPin size={24}/>,
        title: "Visit us",
        description: "Visit our office HQ.",
        actionText: "Get directions",
        href: "#"
    },
    {
        icon: <Phone size={24}/>,
        title: "Call us",
        description: "Mon-Fri from 8am to 5pm.",
        actionText: "Call our team",
        href: "tel:+1-555-000-0000" 
    },
];

const Contact = () => {
    const { values, status, handleChange, handleSubmit } = useForm({
        firstName: '',
        lastName: '',
        email: '',
        message: ''
    });

    const inputClasses = "w-full bg-white/50 backdrop-blur-md border border-slate-200/70 rounded-xl py-3 px-4 text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition-all duration-300 shadow-sm hover:border-slate-300"; 

    return (
        <section id="contact" className="relative w-full py-28 lg:py-40 bg-white overflow-hidden">
            <div className="absolute inset-0 z-0 pointer-events-none">
                 <div className="absolute -bottom-1/2 -left-1/4 w-[800px] h-[800px] bg-indigo-50 rounded-full blur-[180px] opacity-50" />
                 <div className="absolute -top-1/3 -right-1/3 w-[600px] h-[600px] bg-purple-50 rounded-full blur-[150px] opacity-40" />
             </div>

            <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">
                <motion.div
                    className="text-center mb-16 lg:mb-20"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.7, ease: 'easeOut' }}
                >
                    <h2 className="font-serif text-5xl md:text-6xl font-bold text-slate-900">
                        Get in touch
                    </h2>
                    <p className="mt-5 text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
                        Ready to help your company scale faster? Let's chat about how we can help.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
                    {contactOptions.map((option, index) => (
                         <motion.div
                            key={index}
                            className="p-6 bg-white/60 backdrop-blur-lg rounded-3xl border border-white/30 shadow-lg flex flex-col items-center text-center group hover:shadow-xl transition-all duration-300 h-full"
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.5 }}
                            transition={{ duration: 0.6, delay: index * 0.1, ease: 'easeOut' }}
                            whileHover={{ y: -5, transition: { type:'spring', stiffness: 200, damping: 15 } }} 
                        >
                             <motion.div
                                className="w-14 h-14 flex items-center justify-center bg-indigo-100 text-indigo-600 rounded-2xl mb-5 border-2 border-indigo-50 group-hover:bg-gradient-to-br group-hover:from-indigo-500 group-hover:to-purple-500 group-hover:text-white transition-all duration-300 flex-shrink-0" // Added flex-shrink-0
                                whileHover={{ scale: 1.1 }}
                             >
                                 {option.icon}
                             </motion.div>
                             <h3 className="font-bold text-xl text-slate-800 mb-2">{option.title}</h3> 
                             <p className="text-slate-600 my-2 text-sm flex-grow">{option.description}</p>
                             <a href={option.href} className="mt-4 font-semibold text-indigo-600 hover:text-indigo-800 transition-colors">
                                {option.actionText}
                             </a>
                         </motion.div>
                    ))}
                </div>

                 <div className="max-w-3xl mx-auto">
                     <motion.div
                        className="text-center mb-12"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{ duration: 0.7, ease: 'easeOut' }}
                    >
                        <h2 className="font-serif text-4xl md:text-5xl font-bold text-slate-900">
                            Message us
                        </h2>
                        <p className="mt-4 text-lg text-slate-600 max-w-xl mx-auto">
                            We'll get back to you within 24 hours.
                        </p>
                    </motion.div>
                    <motion.form
                        onSubmit={handleSubmit}
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }} 
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                        className="space-y-6"
                    >
                        <div className="grid sm:grid-cols-2 gap-6">
                            <div>
                                <label htmlFor="firstName" className="block text-sm font-medium text-slate-700 mb-1.5">First Name</label> 
                                <input id="firstName" type="text" name="firstName" placeholder="Your First Name" required className={inputClasses} value={values.firstName} onChange={handleChange} />
                            </div>
                             <div>
                                <label htmlFor="lastName" className="block text-sm font-medium text-slate-700 mb-1.5">Last Name</label> 
                                <input id="lastName" type="text" name="lastName" placeholder="Your Last Name" required className={inputClasses} value={values.lastName} onChange={handleChange} />
                            </div>
                        </div>
                        <div>
                             <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1.5">Email</label> 
                            <input id="email" type="email" name="email" placeholder="you@company.com" required className={inputClasses} value={values.email} onChange={handleChange} />
                        </div>
                        <div>
                             <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-1.5">Message</label> 
                            <textarea id="message" name="message" rows="5" placeholder="Tell us about your project..." required className={inputClasses} value={values.message} onChange={handleChange}></textarea>
                        </div>

                        <motion.button
                            type="submit"
                            disabled={status === 'sending' || status === 'success'}
                            whileHover={{ scale: status === 'idle' ? 1.03 : 1, boxShadow: status === 'idle' ? "0px 12px 35px rgba(99, 102, 241, 0.35)" : "0px 8px 15px rgba(99, 102, 241, 0.2)" }}
                            whileTap={{ scale: status === 'idle' ? 0.97 : 1 }}
                            className={`w-full flex items-center justify-center gap-3 px-8 py-4 rounded-xl font-semibold text-lg shadow-lg transition-all duration-300 ${
                                status === 'success' ? 'bg-green-500 text-white cursor-default' :
                                status === 'sending' ? 'bg-indigo-400 text-white cursor-wait' :
                                'bg-indigo-600 text-white hover:bg-indigo-700'
                            }`}
                        >
                            {status === 'sending' && <Loader size={20} className="animate-spin" />}
                            {status === 'success' && <Check size={20} />}
                            {status !== 'sending' && status !== 'success' && <Send size={20} />}
                            <span>
                                {status === 'sending' ? 'Sending...' : status === 'success' ? 'Message Sent!' : 'Send Message'}
                            </span>
                        </motion.button>
                        {status === 'success' && <p className="text-green-600 text-center mt-2">Thanks! We'll be in touch soon.</p>}
                        {status === 'error' && <p className="text-red-600 text-center mt-2">Something went wrong. Please try again.</p>}
                    </motion.form>
                 </div>
            </div>
        </section>
    );
};

export default Contact;

