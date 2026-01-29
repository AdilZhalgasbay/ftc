"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import Link from "next/link";

const projects = [
    {
        title: "Project ARIES",
        category: "Autonomous Navigation",
        description: "Our 2024 competition robot featuring omnidirectional drive and LiDAR-based obstacle avoidance.",
        tags: ["ROS 2", "Python", "C++", "OpenCV"],
        image: "https://api.dicebear.com/9.x/shapes/svg?seed=Aries",
        link: "#",
        github: "#",
    },
    {
        title: "Vision System V2",
        category: "Computer Vision",
        description: "Real-time object detection system capable of identifying game elements with 99% accuracy.",
        tags: ["YOLOv8", "TensorFlow", "Jetson Nano"],
        image: "https://api.dicebear.com/9.x/shapes/svg?seed=Vision",
        link: "#",
        github: "#",
    },
    {
        title: "Modular Chassis",
        category: "Mechanical Design",
        description: "A lightweight, modular chassis design allowing for rapid component swapping during pit stops.",
        tags: ["SolidWorks", "CNC", "3D Printing"],
        image: "https://api.dicebear.com/9.x/shapes/svg?seed=Chassis",
        link: "#",
        github: "#",
    },
];

import Image from "next/image";

// ... (keep imports)

// ... (keep projects array but ensure image URLs are valid or handled, 
// since we are using next/image on external URLs we might need to configure next.config.mjs or just use <img> if we can't change config. 
// Wait, the user has local images in public/photos. I'll stick to <img> for external 'dicebear' URLs to avoid config issues unless I see next.config.mjs allow it. 
// Actually, for this specific task, I'll stick to improving the *layout code* and *styling* primarily. 
// But wait, the user wants "better design". I should probably switch to local placeholders or just keep the external ones but styled better.
// Let's assume standard <img> for external URLs to avoid "hostname not configured" errors, but wrap them in improved containers.)

// actually, let's look at the file content again. It uses dicebear. 
// I will keep <img> for dicebear to be safe, but add the "glass" classes and layout improvements.

export default function Portfolio() {
    return (
        <section id="portfolio" className="py-24 bg-black relative">
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

            <div className="container-width px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        FEATURED <span className="text-gradient-accent">PROJECTS</span>
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                        Showcasing our technical prowess and engineering solutions.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            // Updated class to use "glass" and better borders
                            className="group glass rounded-2xl overflow-hidden hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(139,92,246,0.15)]"
                        >
                            <div className="aspect-video relative overflow-hidden bg-black/50">
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10" />
                                {/* Keeping img for external URLs to avoid config overhead, but styling remains */}
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                                <div className="absolute bottom-4 left-4 z-20">
                                    <span className="text-xs font-bold text-primary uppercase tracking-wider mb-1 block">
                                        {project.category}
                                    </span>
                                    <h3 className="text-xl font-bold text-white">{project.title}</h3>
                                </div>
                            </div>

                            <div className="p-6">
                                <p className="text-gray-400 text-sm mb-6 line-clamp-3 leading-relaxed">
                                    {project.description}
                                </p>

                                <div className="flex flex-wrap gap-2 mb-6">
                                    {project.tags.map((tag) => (
                                        <span key={tag} className="px-3 py-1 text-xs font-medium text-white/80 bg-white/5 border border-white/10 rounded-full">
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                <div className="flex items-center gap-4 pt-4 border-t border-white/10">
                                    <Link href={project.link} className="flex items-center gap-2 text-sm font-medium text-white hover:text-primary transition-colors">
                                        <ExternalLink size={16} />
                                        View Details
                                    </Link>
                                    <Link href={project.github} className="flex items-center gap-2 text-sm font-medium text-gray-400 hover:text-white transition-colors ml-auto">
                                        <Github size={16} />
                                        Code
                                    </Link>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
