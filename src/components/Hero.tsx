import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Github, Linkedin, Mail } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

const Hero: React.FC = () => {
    const { personal } = portfolioData;

    return (
        <section className="min-h-[90vh] flex flex-col justify-center items-start pt-16">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <h2 className="text-primary font-medium mb-4 text-lg">Hi, my name is</h2>
                <h1 className="text-5xl md:text-7xl font-bold mb-4 text-text">
                    {personal.name}.
                </h1>
                <h2 className="text-4xl md:text-6xl font-bold mb-8 text-muted">
                    {personal.title}.
                </h2>
                <p className="max-w-xl text-lg text-secondary mb-12 leading-relaxed">
                    {personal.bio}
                </p>

                <div className="flex gap-6 items-center">
                    <a
                        href="#projects"
                        className="group flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-lg hover:bg-blue-600 transition-colors"
                    >
                        Check out my work
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </a>
                    <div className="flex gap-4">
                        <a href={personal.social.github} className="text-muted hover:text-primary transition-colors">
                            <Github className="w-6 h-6" />
                        </a>
                        <a href={personal.social.linkedin} className="text-muted hover:text-primary transition-colors">
                            <Linkedin className="w-6 h-6" />
                        </a>
                        <a href={`mailto:${personal.email}`} className="text-muted hover:text-primary transition-colors">
                            <Mail className="w-6 h-6" />
                        </a>
                    </div>
                </div>
            </motion.div>
        </section>
    );
};

export default Hero;
