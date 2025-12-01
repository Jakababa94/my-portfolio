import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolio';

const Contact: React.FC = () => {
    return (
        <section id="contact" className="py-20 mb-20 text-center">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="max-w-2xl mx-auto"
            >
                <p className="text-primary font-mono mb-4">04. What's Next?</p>
                <h2 className="text-4xl md:text-5xl font-bold mb-6 text-slate-100">Get In Touch</h2>
                <p className="text-secondary text-lg mb-12 leading-relaxed">
                    Although I'm not currently looking for any new opportunities, my inbox is always open. Whether you have a question or just want to say hi, I'll try my best to get back to you!
                </p>

                <a
                    href={`mailto:${portfolioData.personal.email}`}
                    className="inline-block px-8 py-4 border border-primary text-primary rounded hover:bg-primary/10 transition-colors font-mono"
                >
                    Say Hello
                </a>
            </motion.div>
        </section>
    );
};

export default Contact;
