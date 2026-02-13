"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { Mail, Phone, MapPin, Linkedin, Github } from "lucide-react";
import Link from 'next/link';

export default function Contact() {
    return (
        <section id="contact" className="py-20 bg-gray-900/30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-3xl p-8 md:p-16 text-center shadow-2xl shadow-primary/10 overflow-hidden relative"
                >
                    <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -z-10 transform translate-x-1/2 -translate-y-1/2" />

                    <h2 className="text-3xl md:text-4xl font-bold mb-8">
                        GET IN <span className="text-primary">TOUCH</span>
                    </h2>

                    <p className="text-gray-400 mb-12 max-w-2xl mx-auto">
                        I am always open to discussing new projects, creative ideas or opportunities to be part of your visions.
                    </p>

                    <div className="flex flex-col md:flex-row justify-center gap-8 md:gap-16 items-center mb-12">
                        <a href={`mailto:${portfolioData.personalInfo.email}`} className="flex items-center gap-3 text-xl font-medium hover:text-primary transition-colors">
                            <div className="w-12 h-12 rounded-full bg-gray-800 flex items-center justify-center text-primary">
                                <Mail className="w-6 h-6" />
                            </div>
                            {portfolioData.personalInfo.email}
                        </a>

                        <a href={`tel:${portfolioData.personalInfo.phone}`} className="flex items-center gap-3 text-xl font-medium hover:text-primary transition-colors">
                            <div className="w-12 h-12 rounded-full bg-gray-800 flex items-center justify-center text-primary">
                                <Phone className="w-6 h-6" />
                            </div>
                            {portfolioData.personalInfo.phone}
                        </a>
                    </div>

                    <div className="flex justify-center gap-6">
                        <Link
                            href={portfolioData.personalInfo.github}
                            target="_blank"
                            className="p-4 rounded-full bg-gray-800 text-white hover:bg-primary hover:scale-110 transition-all"
                        >
                            <Github className="w-6 h-6" />
                        </Link>
                        <Link
                            href={portfolioData.personalInfo.linkedin}
                            target="_blank"
                            className="p-4 rounded-full bg-gray-800 text-white hover:bg-primary hover:scale-110 transition-all"
                        >
                            <Linkedin className="w-6 h-6" />
                        </Link>
                    </div>

                </motion.div>
            </div>
        </section>
    );
}
