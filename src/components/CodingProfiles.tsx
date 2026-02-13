"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { Code2, Terminal, Cpu } from "lucide-react"; // Using generic icons as placeholders if specific ones aren't available in lucide
import Link from 'next/link';

export default function CodingProfiles() {
    return (
        <section id="coding-profiles" className="py-20 bg-black">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-3xl font-bold text-center mb-16 text-primary"
                >
                    CODING PROFILES
                </motion.h2>

                <div className="flex flex-wrap justify-center gap-8 md:gap-16">
                    {portfolioData.codingProfiles.map((profile, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Link
                                href={profile.url}
                                target="_blank"
                                className="flex items-center gap-3 text-lg font-medium text-gray-300 hover:text-primary transition-colors group"
                            >
                                {/* Specific Icon Mapping - Simplified for now using generic shapes if icons not imported. 
                    Ideally we'd use 'simple-icons' or SVG paths for these specific brands. 
                    For now, I'll use Lucide icons as placeholders that look "techy". */}
                                <div className="p-3 bg-gray-900 rounded-lg group-hover:bg-gray-800 transition-colors border border-gray-800 group-hover:border-primary/50">
                                    {profile.name === 'LeetCode' && <Code2 className="w-6 h-6 text-yellow-500" />}
                                    {profile.name === 'GeeksforGeeks' && <Terminal className="w-6 h-6 text-green-500" />}
                                    {profile.name === 'Coding Ninjas' && <Cpu className="w-6 h-6 text-orange-500" />}
                                </div>
                                <span>{profile.name}</span>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
