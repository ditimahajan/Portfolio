"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { Download, Mail } from "lucide-react";
import Link from 'next/link';
import Image from 'next/image';

export default function Hero() {
    return (
        <section id="home" className="min-h-screen flex items-center pt-20 relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl -z-10" />
            <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-pink-500/10 rounded-full blur-3xl -z-10" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                    {/* Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="text-xl md:text-2xl font-medium text-gray-300 mb-4">
                            Hi There! <span className="animate-wave inline-block">👋</span>
                        </h2>
                        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
                            I'm <span className="text-primary">{portfolioData.personalInfo.name}</span>
                        </h1>
                        <h3 className="text-2xl md:text-3xl font-semibold text-gray-400 mb-8">
                            <span className="text-gradient">{portfolioData.personalInfo.role}</span>
                        </h3>

                        <div className="flex flex-wrap gap-4">
                            <Link
                                href="/resume.pdf"
                                target="_blank"
                                className="px-8 py-3 rounded-full border-2 border-primary text-primary hover:bg-primary hover:text-white transition-all font-medium flex items-center gap-2"
                            >
                                <Download className="w-5 h-5" />
                                Download Resume
                            </Link>
                            <Link
                                href="#contact"
                                className="px-8 py-3 rounded-full bg-primary text-white hover:bg-primary/80 transition-all font-medium flex items-center gap-2 shadow-lg shadow-primary/25"
                            >
                                <Mail className="w-5 h-5" />
                                Contact Me
                            </Link>
                        </div>
                    </motion.div>

                    {/* Image/Visual */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        className="flex justify-center"
                    >
                        <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96">
                            <div className="absolute inset-0 rounded-full border-4 border-primary/50 animate-pulse" />
                            <div className="absolute inset-4 rounded-full bg-gray-900 border-2 border-primary overflow-hidden shadow-2xl shadow-primary/40">
                                <img
                                    src="/Profile.jpg"
                                    alt={portfolioData.personalInfo.name}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
