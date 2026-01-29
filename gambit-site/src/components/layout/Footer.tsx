import Link from "next/link";
import { Github, Instagram, Twitter, Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
    return (
        <footer className="border-t border-white/10 bg-black pt-16 pb-8">
            <div className="container-width px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    <div className="col-span-1 md:col-span-2">
                        <Link href="/" className="text-2xl font-bold tracking-tighter text-white mb-4 block">
                            GAMBIT <span className="text-primary">ROBOTICS</span>
                        </Link>
                        <p className="text-gray-400 max-w-sm">
                            We are a team of passionate engineers, designers, and innovators building the future of robotics.
                            Join us on our journey to conquer the unknown.
                        </p>
                    </div>

                    <div>
                        <h3 className="text-white font-semibold mb-6">Quick Links</h3>
                        <ul className="space-y-4">
                            <li><Link href="#about" className="text-gray-400 hover:text-primary transition-colors">About Us</Link></li>
                            <li><Link href="#roadmap" className="text-gray-400 hover:text-primary transition-colors">Roadmap</Link></li>
                            <li><Link href="#portfolio" className="text-gray-400 hover:text-primary transition-colors">Portfolio</Link></li>
                            <li><Link href="#resources" className="text-gray-400 hover:text-primary transition-colors">Resources</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-white font-semibold mb-6">Contact</h3>
                        <ul className="space-y-4 text-gray-400">
                            <li className="flex items-center gap-2">
                                <Mail size={18} className="text-primary" />
                                <span>contact@gambitrobotics.com</span>
                            </li>
                            <li className="flex items-center gap-2">
                                <Phone size={18} className="text-primary" />
                                <span>+1 (555) 123-4567</span>
                            </li>
                            <li className="flex items-center gap-2">
                                <MapPin size={18} className="text-primary" />
                                <span>Astana, Kazakhstan</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-500 text-sm">
                        © {new Date().getFullYear()} Gambit Robotics Team. All rights reserved.
                    </p>
                    <div className="flex gap-4">
                        <Link href="#" className="p-2 bg-white/5 rounded-full hover:bg-primary hover:text-white transition-all">
                            <Instagram size={20} />
                        </Link>
                        <Link href="#" className="p-2 bg-white/5 rounded-full hover:bg-primary hover:text-white transition-all">
                            <Twitter size={20} />
                        </Link>
                        <Link href="#" className="p-2 bg-white/5 rounded-full hover:bg-primary hover:text-white transition-all">
                            <Github size={20} />
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
