"use client";

import { motion } from "framer-motion";

const roadmapItems = [
    {
        year: "2024 Q1",
        title: "Inception",
        description: "Team formation and core recruitment.",
    },
    {
        year: "2024 Q2",
        title: "First Prototype",
        description: "Chassis design and initial fabrication.",
    },
    {
        year: "2024 Q3",
        title: "Software Core",
        description: "ROS 2 implementation and simulation.",
    },
    {
        year: "2024 Q4",
        title: "Competition",
        description: "Regionals qualification and testing.",
    },
    {
        year: "2025 Q1",
        title: "Expansion",
        description: "World Championship preparation.",
    },
];

export default function Roadmap() {
    return (
        <section id="roadmap" className="py-32 bg-[#080808] border-t border-white/5 relative overflow-hidden">
            {/* Background Element */}
            <div className="absolute right-0 top-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[100px] pointer-events-none" />

            <div className="container-width relative z-10">
                <div className="flex flex-col md:flex-row gap-16 md:gap-32">
                    {/* Section Header */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="md:w-1/3 flex-shrink-0"
                    >
                        <span className="text-sm font-medium tracking-widest text-primary uppercase block mb-4">
                            Our Journey
                        </span>
                        <h2 className="text-5xl md:text-6xl font-bold tracking-tight text-white mb-6">
                            HISTORY & <br /> <span className="text-gray-600">FUTURE</span>
                        </h2>
                        <p className="text-gray-400 leading-relaxed">
                            From our humble beginnings to world-class competition, every step defines our legacy.
                        </p>
                    </motion.div>

                    {/* Timeline List */}
                    <div className="flex-1 space-y-12 border-l border-white/10 pl-8 md:pl-16 py-4 relative">
                        {roadmapItems.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="relative"
                            >
                                {/* Dot */}
                                <div className="absolute -left-[41px] md:-left-[73px] top-2 w-3 h-3 rounded-full bg-primary box-content border-4 border-[#080808] ring-1 ring-white/20 shadow-[0_0_15px_rgba(139,92,246,0.5)]" />

                                <span className="text-primary font-mono text-sm tracking-wider mb-2 block font-semibold">
                                    {item.year}
                                </span>
                                <h3 className="text-3xl font-bold text-white mb-3">{item.title}</h3>
                                <p className="text-gray-400 text-lg leading-relaxed max-w-lg">
                                    {item.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
