"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { Github, ExternalLink, Folder } from "lucide-react";
import Link from 'next/link';

export default function Projects() {
    return (
        <section id="projects" className="py-20 bg-gray-900/30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-3xl font-bold text-center mb-16"
                >
                    MY <span className="text-primary">PROJECTS</span>
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {portfolioData.projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/10 group flex flex-col h-full"
                        >
                            <div className="flex justify-between items-start mb-4">
                                <Folder className="w-10 h-10 text-primary" />
                                <div className="flex gap-4">
                                    <Link href={project.link} className="text-gray-400 hover:text-primary transition-colors">
                                        <Github className="w-5 h-5" />
                                    </Link>
                                    <Link href={project.link} className="text-gray-400 hover:text-primary transition-colors">
                                        <ExternalLink className="w-5 h-5" />
                                    </Link>
                                </div>
                            </div>

                            <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                                {project.title}
                            </h3>

                            <p className="text-gray-400 text-sm mb-4 flex-grow">
                                {project.description}
                            </p>

                            <div className="mt-auto">
                                <div className="flex flex-wrap gap-2">
                                    {project.tech.map((tech, i) => (
                                        <span key={i} className="text-xs font-mono text-primary bg-primary/10 px-2 py-1 rounded">
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
