"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";

export default function About() {
    return (
        <section id="about" className="py-20 bg-gray-900/30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="max-w-4xl mx-auto text-center"
                >
                    <h2 className="text-3xl font-bold mb-8">
                        LET ME <span className="text-primary">INTRODUCE</span> MYSELF
                    </h2>

                    <div className="text-lg text-gray-300 leading-relaxed space-y-6">
                        <p>
                            I am a rigorous and ambitious <span className="text-primary font-semibold">Instrumentation and Control Engineering</span> student at <span className="text-primary font-semibold">NIT Jalandhar</span>.
                        </p>
                        <p>
                            My passion lies in <span className="text-primary font-semibold">Data Science</span>, <span className="text-primary font-semibold">Predictive Modelling</span>, and <span className="text-primary font-semibold">Full-Stack Development</span>. I have a strong foundation in <span className="text-primary font-semibold">C++, Python, and JavaScript</span>.
                        </p>
                        <p>
                            I have solved over <span className="text-primary font-semibold">300+ DSA problems</span> across various platforms and love building projects that have real-world impact, like the <span className="text-primary font-semibold">Aarogya Club Website</span> and various ML models.
                        </p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
