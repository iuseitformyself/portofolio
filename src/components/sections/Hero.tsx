'use client';

import { motion } from 'framer-motion';
import { hero } from '@/data/content';
import { Button } from '@/components/ui/button';
import { ArrowRight, Code, Database } from 'lucide-react';
import Link from 'next/link';

export function Hero() {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
            {/* Dynamic Background */}
            <div className="absolute inset-0 bg-background z-0" />
            <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px] mix-blend-screen animate-pulse duration-[5000ms]" />
            <div className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] bg-secondary/20 rounded-full blur-[120px] mix-blend-screen animate-pulse duration-[7000ms]" />

            {/* Decorative Grid */}
            <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))] opacity-20 pointer-events-none" />

            <div className="container relative z-10 px-4 grid lg:grid-cols-2 gap-12 items-center">
                {/* Text Content */}
                <div className="text-left">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <span className="inline-flex items-center gap-2 py-1 px-3 rounded-full bg-secondary/10 border border-secondary/20 text-accent text-sm font-semibold mb-6 tracking-wide">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
                            </span>
                            Available for New Projects
                        </span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="text-5xl md:text-7xl font-bold tracking-tighter mb-6 leading-[1.1]"
                    >
                        {hero.headline.split(' ').map((word, i) => (
                            <span key={i} className={i < 2 ? "text-foreground" : "text-foreground"}>
                                {word}{' '}
                            </span>
                        ))}
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="text-lg md:text-xl text-muted-foreground max-w-xl mb-10 leading-relaxed font-light"
                    >
                        {hero.subheadline}
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="flex flex-col sm:flex-row items-start gap-4"
                    >
                        <Button size="lg" variant="premium" className="group min-w-[160px]" asChild>
                            <Link href="#projects">
                                {hero.ctaPrimary}
                                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                            </Link>
                        </Button>
                        <Button size="lg" variant="outline" className="min-w-[160px] border-primary/20 hover:bg-primary/5" asChild>
                            <Link href="#tools">
                                {hero.ctaSecondary}
                            </Link>
                        </Button>
                    </motion.div>
                </div>

                {/* Abstract Visual / Code Visualization */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                    className="relative hidden lg:block"
                >
                    <div className="relative z-10 bg-card/50 backdrop-blur-xl border border-secondary/20 rounded-2xl p-6 shadow-2xl skew-y-[-2deg] transform hover:skew-y-0 transition-transform duration-500">
                        <div className="flex items-center gap-2 mb-4 border-b border-white/10 pb-4">
                            <div className="w-3 h-3 rounded-full bg-red-500" />
                            <div className="w-3 h-3 rounded-full bg-yellow-500" />
                            <div className="w-3 h-3 rounded-full bg-green-500" />
                            <div className="ml-auto text-xs text-muted-foreground font-mono">My-Component.tsx</div>
                        </div>
                        <div className="space-y-3 font-mono text-sm">
                            <div className="h-4 bg-primary/20 w-3/4 rounded animate-pulse" />
                            <div className="h-4 bg-secondary/20 w-1/2 rounded animate-pulse delay-75" />
                            <div className="h-4 bg-white/5 w-full rounded animate-pulse delay-150" />
                            <div className="h-4 bg-white/5 w-5/6 rounded animate-pulse delay-200" />
                            <div className="flex gap-2 mt-4">
                                <span className="px-2 py-1 bg-blue-500/10 text-blue-400 rounded text-xs border border-blue-500/20">PHP 8.2</span>
                                <span className="px-2 py-1 bg-orange-500/10 text-orange-400 rounded text-xs border border-orange-500/20">WP_Query</span>
                                <span className="px-2 py-1 bg-pink-500/10 text-pink-400 rounded text-xs border border-pink-500/20">ACF Pro</span>
                            </div>
                        </div>
                    </div>

                    {/* Floating Icons */}
                    <motion.div
                        animate={{ y: [0, -20, 0] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute -top-10 -right-10 p-4 bg-background border border-primary/30 rounded-xl shadow-lg z-20"
                    >
                        <Database className="h-8 w-8 text-primary" />
                    </motion.div>

                    <motion.div
                        animate={{ y: [0, 20, 0] }}
                        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                        className="absolute -bottom-10 -left-6 p-4 bg-background border border-secondary/30 rounded-xl shadow-lg z-20"
                    >
                        <Code className="h-8 w-8 text-secondary" />
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
