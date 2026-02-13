"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { GraduationCap, Briefcase } from "lucide-react";

export default function Experience() {
    return (
        <section id="experience" className="py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-3xl font-bold text-center mb-16"
                >
                    EXPERIENCE & <span className="text-primary">EDUCATION</span>
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {/* Education Column */}
                    <div>
                        <h3 className="text-2xl font-semibold mb-8 flex items-center gap-2">
                            <GraduationCap className="text-primary" /> Education
                        </h3>
                        <div className="space-y-8 pl-4 border-l-2 border-primary/20">
                            {portfolioData.education.map((edu, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="relative pl-6"
                                >
                                    <div className="absolute -left-[25px] top-0 w-4 h-4 rounded-full bg-primary" />
                                    <h4 className="text-xl font-bold text-white">{edu.institution}</h4>
                                    <p className="text-primary font-medium">{edu.degree}</p>
                                    <p className="text-gray-400 text-sm mb-2">{edu.duration}</p>
                                    <p className="text-gray-300">{edu.grade}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Experience Column */}
                    <div>
                        <h3 className="text-2xl font-semibold mb-8 flex items-center gap-2">
                            <Briefcase className="text-primary" /> Experience
                        </h3>
                        <div className="space-y-8 pl-4 border-l-2 border-primary/20">
                            {portfolioData.experience.map((exp, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, x: 20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="relative pl-6"
                                >
                                    <div className="absolute -left-[25px] top-0 w-4 h-4 rounded-full bg-primary" />
                                    <h4 className="text-xl font-bold text-white">{exp.role}</h4>
                                    <p className="text-primary font-medium">{exp.company}</p>
                                    <p className="text-gray-400 text-sm mb-4">{exp.duration}</p>
                                    <ul className="list-disc list-inside text-gray-300 space-y-2">
                                        {exp.description.map((desc, i) => (
                                            <li key={i}>{desc}</li>
                                        ))}
                                    </ul>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
