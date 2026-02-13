"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";

export default function Skills() {
    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const item = {
        hidden: { opacity: 0, scale: 0.8 },
        show: { opacity: 1, scale: 1 }
    };

    return (
        <section id="skills" className="py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-3xl font-bold text-center mb-16"
                >
                    TECH <span className="text-primary">STACK</span>
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {Object.entries(portfolioData.skills).map(([category, skills], index) => (
                        <motion.div
                            key={category}
                            initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="bg-gray-900/50 rounded-xl p-6 border border-gray-800 hover:border-primary/30 transition-colors"
                        >
                            <h3 className="text-xl font-semibold mb-6 capitalize text-primary border-b border-gray-800 pb-2">
                                {category.replace(/([A-Z])/g, ' $1').trim()}
                            </h3>

                            <motion.div
                                variants={container}
                                initial="hidden"
                                whileInView="show"
                                viewport={{ once: true }}
                                className="flex flex-wrap gap-3"
                            >
                                {(skills as string[]).map((skill) => (
                                    <motion.span
                                        key={skill}
                                        variants={item}
                                        className="px-4 py-2 bg-gray-800 rounded-lg text-sm font-medium text-gray-200 hover:bg-gray-700 hover:text-white hover:scale-105 transition-all cursor-default border border-transparent hover:border-primary/50"
                                    >
                                        {skill}
                                    </motion.span>
                                ))}
                            </motion.div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
