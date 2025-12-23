'use client';

import { motion } from 'framer-motion';
import { tools } from '@/data/content';
import { LucideIcon } from 'lucide-react';

export function Tools() {
    return (
        <section id="tools" className="py-24 bg-background relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-secondary/10 blur-[100px] rounded-full z-0 pointer-events-none" />

            <div className="container relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-primary via-white to-secondary">
                        Powering Custom Experiences
                    </h2>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                        My preferred stack for building complex, scalable WordPress applications.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {tools.map((tool, index) => (
                        <ToolCard key={index} tool={tool} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
}

function ToolCard({ tool, index }: { tool: typeof tools[0], index: number }) {
    const Icon = tool.icon as LucideIcon;
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            whileHover={{ y: -5 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className="bg-card/50 backdrop-blur-sm border border-white/5 p-8 rounded-2xl hover:border-primary/50 transition-all hover:shadow-[0_0_30px_rgba(222,26,88,0.15)] group relative overflow-hidden"
        >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            <div className="h-14 w-14 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 relative z-10">
                <Icon className="h-7 w-7 text-white" />
            </div>

            <h3 className="text-xl font-bold mb-3 relative z-10">{tool.name}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed relative z-10">
                {tool.description}
            </p>
        </motion.div>
    );
}
