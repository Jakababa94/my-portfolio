import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolio';

const Skills: React.FC = () => {
    return (
        <section id="skills" className="py-20">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
            >
                <h2 className="text-3xl font-bold mb-12 flex items-center gap-4">
                    <span className="text-primary">02.</span> Skills
                    <span className="h-px bg-slate-700 flex-grow max-w-xs"></span>
                </h2>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                    {portfolioData.skills.map((skill, index) => (
                        <motion.div
                            key={skill.name}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.3, delay: index * 0.1 }}
                            className="bg-surface p-6 rounded-lg border border-slate-800 hover:border-primary/50 transition-colors group"
                        >
                            <skill.icon className="w-10 h-10 mb-4 text-primary group-hover:scale-110 transition-transform" />
                            <h3 className="font-medium text-lg text-slate-200">{skill.name}</h3>
                            <div className="w-full bg-slate-800 h-1.5 mt-4 rounded-full overflow-hidden">
                                <div
                                    className="bg-primary h-full rounded-full"
                                    style={{ width: `${skill.level}%` }}
                                />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
};

export default Skills;
