import React from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

const Projects: React.FC = () => {
    return (
        <section id="projects" className="py-20">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
            >
                <h2 className="text-3xl font-bold mb-12 flex items-center gap-4">
                    <span className="text-primary">03.</span> Some Things I've Built
                    <span className="h-px bg-slate-700 flex-grow max-w-xs"></span>
                </h2>

                <div className="space-y-24">
                    {portfolioData.projects.map((project, index) => (
                        <motion.div
                            key={project.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                            className={`relative grid md:grid-cols-12 gap-8 items-center ${index % 2 === 1 ? 'md:text-right' : ''
                                }`}
                        >
                            {/* Project Image */}
                            <div className={`md:col-span-7 relative group ${index % 2 === 1 ? 'md:col-start-6 md:row-start-1' : 'md:col-start-1'
                                }`}>
                                <div className="relative rounded-lg overflow-hidden border border-slate-800 bg-slate-800">
                                    <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors z-10"></div>
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-300"
                                    />
                                </div>
                            </div>

                            {/* Project Content */}
                            <div className={`md:col-span-5 relative z-20 ${index % 2 === 1 ? 'md:col-start-1 md:row-start-1' : 'md:col-start-8'
                                }`}>
                                <p className="text-primary font-mono text-sm mb-2">Featured Project</p>
                                <h3 className="text-2xl font-bold mb-4 text-slate-100 hover:text-primary transition-colors">
                                    {project.title}
                                </h3>

                                <div className="bg-surface p-6 rounded-lg shadow-xl mb-6 text-secondary text-sm leading-relaxed border border-slate-800">
                                    {project.description}
                                </div>

                                <ul className={`flex flex-wrap gap-4 text-xs font-mono text-muted mb-8 ${index % 2 === 1 ? 'md:justify-end' : 'justify-start'
                                    }`}>
                                    {project.tech.map(tech => (
                                        <li key={tech}>{tech}</li>
                                    ))}
                                </ul>

                                <div className={`flex gap-4 ${index % 2 === 1 ? 'md:justify-end' : 'justify-start'
                                    }`}>
                                    <a href={project.github} className="text-slate-300 hover:text-primary transition-colors">
                                        <Github className="w-5 h-5" />
                                    </a>
                                    <a href={project.demo} className="text-slate-300 hover:text-primary transition-colors">
                                        <ExternalLink className="w-5 h-5" />
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
};

export default Projects;
