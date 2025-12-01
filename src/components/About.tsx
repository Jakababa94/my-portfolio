import React from 'react';
import { motion } from 'framer-motion';

const About: React.FC = () => {
    return (
        <section id="about" className="py-20">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
            >
                <h2 className="text-3xl font-bold mb-8 flex items-center gap-4">
                    <span className="text-primary">01.</span> About Me
                    <span className="h-px bg-slate-700 flex-grow max-w-xs"></span>
                </h2>

                <div className="grid md:grid-cols-2 gap-12">
                    <div className="space-y-4 text-secondary text-lg leading-relaxed">
                        <p>
                            Hello! My name is Job and I enjoy creating things that live on the internet. My interest in web development started back in 2012 when I decided to try editing custom Tumblr themes — turns out hacking together HTML & CSS taught me a lot about how the web works!
                        </p>
                        <p>
                            Fast-forward to today, and I've had the privilege of working at an advertising agency, a start-up, a huge corporation, and a student-led design studio. My main focus these days is building accessible, inclusive products and digital experiences at Upstatement for a variety of clients.
                        </p>
                        <p>
                            Here are a few technologies I've been working with recently:
                        </p>
                        <ul className="grid grid-cols-2 gap-2 text-sm font-mono mt-4">
                            <li className="flex items-center gap-2">
                                <span className="text-primary">▹</span> JavaScript (ES6+)
                            </li>
                            <li className="flex items-center gap-2">
                                <span className="text-primary">▹</span> TypeScript
                            </li>
                            <li className="flex items-center gap-2">
                                <span className="text-primary">▹</span> React
                            </li>
                            <li className="flex items-center gap-2">
                                <span className="text-primary">▹</span> Node.js
                            </li>
                            <li className="flex items-center gap-2">
                                <span className="text-primary">▹</span> MongoDB
                            </li>
                            <li className="flex items-center gap-2">
                                <span className="text-primary">▹</span> Tailwind CSS
                            </li>
                        </ul>
                    </div>

                    <div className="relative group">
                        <div className="relative z-10 w-full max-w-sm mx-auto">
                            <div className="aspect-square rounded-lg bg-slate-700/50 overflow-hidden">
                                {/* Placeholder for profile image */}
                                <div className="w-full h-full bg-gradient-to-br from-slate-700 to-slate-800 flex items-center justify-center text-slate-500">
                                    Profile Image
                                </div>
                            </div>
                        </div>
                        <div className="absolute top-4 left-4 w-full h-full max-w-sm border-2 border-primary rounded-lg -z-0 translate-x-4 translate-y-4 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform"></div>
                    </div>
                </div>
            </motion.div>
        </section>
    );
};

export default About;
