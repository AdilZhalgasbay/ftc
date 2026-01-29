"use client";

import { motion } from "framer-motion";
import { Download, FileText } from "lucide-react";

const resources = [
    {
        title: "Game Manual Part 1",
        description: "Season Rules & Regulations",
        size: "2.4 MB",
    },
    {
        title: "Game Manual Part 2",
        description: "Robot Build Rules",
        size: "1.8 MB",
    },
    {
        title: "Robot CAD Model",
        description: "Complete Assembly (STEP)",
        size: "45 MB",
    },
    {
        title: "Autonomous Code",
        description: "GitHub Repository Archive",
        size: "12 KB",
    },
];

export default function Resources() {
    return (
        <section id="resources" className="py-32 bg-black relative">
            <div className="container-width max-w-5xl relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-24"
                >
                    <h2 className="text-4xl md:text-6xl font-bold mb-6">RESOURCES</h2>
                    <p className="text-gray-400 text-lg">Downloadable assets for the community.</p>
                </motion.div>

                <div className="grid gap-4">
                    {resources.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.05 }}
                            className="group glass p-6 rounded-xl flex flex-col md:flex-row items-center justify-between hover:bg-white/5 transition-all cursor-pointer"
                        >
                            <div className="flex items-center gap-6 w-full md:w-auto">
                                <div className="p-4 bg-white/5 rounded-full text-primary group-hover:text-white group-hover:bg-primary transition-all duration-300">
                                    <FileText size={24} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-white mb-1">
                                        {item.title}
                                    </h3>
                                    <p className="text-gray-500 text-sm">
                                        {item.description}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-6 mt-6 md:mt-0 w-full md:w-auto justify-between md:justify-end">
                                <span className="text-sm font-mono text-gray-500">
                                    {item.size}
                                </span>
                                <div className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/5 border border-white/10 text-sm font-semibold text-white group-hover:bg-primary group-hover:border-primary transition-all shadow-lg hover:shadow-primary/25">
                                    Download <Download size={16} />
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
