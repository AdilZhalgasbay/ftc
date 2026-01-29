"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const teamMembers = [
    {
        name: "Team Member 1",
        role: "Role",
        image: "/photos/member1.jpg",
    },
    {
        name: "Team Member 2",
        role: "Role",
        image: "/photos/member2.jpg",
    },
    {
        name: "Team Member 3",
        role: "Role",
        image: "/photos/member3.jpg",
    },
    {
        name: "Team Member 4",
        role: "Role",
        image: "/photos/member4.jpg",
    },
    {
        name: "Team Member 5",
        role: "Role",
        image: "/photos/member5.jpg",
    },
    {
        name: "Team Member 6",
        role: "Role",
        image: "/photos/member6.jpg",
    },
    {
        name: "Team Member 7",
        role: "Role",
        image: "/photos/member7.jpg",
    },
];

export default function Team() {
    return (
        <section id="about" className="py-32 bg-black relative">
            <div className="container-width">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-24"
                >
                    <span className="text-sm font-medium tracking-widest text-gray-500 uppercase block mb-4">
                        Who We Are
                    </span>
                    <h2 className="text-5xl md:text-7xl font-bold tracking-tight text-white max-w-3xl">
                        MEET THE <span className="text-gray-600">INNOVATORS</span>
                    </h2>
                </motion.div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-16">
                    {teamMembers.map((member, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className="group cursor-pointer"
                        >
                            <div className="relative aspect-[3/4] mb-6 overflow-hidden bg-white/5">
                                {/* Grayscale to Color hover effect */}
                                <div className="absolute inset-0 bg-gray-900/20 group-hover:bg-transparent transition-colors z-10" />
                                <Image
                                    src={member.image}
                                    alt={member.name}
                                    fill
                                    sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
                                    className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700 ease-out transform group-hover:scale-105"
                                />
                            </div>

                            <div className="flex flex-col">
                                <h3 className="text-xl md:text-2xl font-medium text-white mb-1 group-hover:text-primary transition-colors">
                                    {member.name}
                                </h3>
                                <p className="text-sm md:text-base text-gray-500 uppercase tracking-wider">
                                    {member.role}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
