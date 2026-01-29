"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";

export default function Hero() {
    const { scrollY } = useScroll();
    const y = useTransform(scrollY, [0, 500], [0, 200]);

    return (
        <section className="relative min-h-screen flex flex-col justify-center items-center overflow-x-hidden">
            {/* Dynamic Background */}
            <motion.div
                style={{ y }}
                className="absolute inset-0 z-0 bg-black"
            >
                <div className="absolute inset-0 bg-violet-900/10 rounded-full blur-[150px] animate-pulse" />
            </motion.div>

            <div className="container-width relative z-10 w-full flex flex-col justify-center h-full pt-32 pb-12">

                {/* Top Text / Slogan */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                    className="max-w-4xl mb-12"
                >
                    <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter leading-[0.9] text-white">
                        GAMBIT <br />
                        <span className="text-gray-500 font-medium tracking-tight italic">ROBOTICS</span>
                    </h1>
                </motion.div>

                {/* Featured Team Photo */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                    className="relative w-full max-w-5xl mx-auto rounded-2xl mb-12 overflow-hidden aspect-video border border-white/10 shadow-2xl"
                >
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent z-10 pointer-events-none" />
                    <Image
                        src="/photos/all.jpg"
                        alt="Gambit Team"
                        fill
                        className="object-cover"
                        priority
                    />
                </motion.div>

                {/* Bottom Details */}
                <div className="flex flex-col md:flex-row items-end justify-between gap-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="max-w-md"
                    >
                        <p className="text-lg md:text-xl text-gray-400 font-light leading-snug">
                            We are the architects of the next autonomous generation.
                            Pushing boundaries in FIRST Tech Challenge.
                        </p>
                    </motion.div>
                </div>

            </div>
        </section>
    );
}
