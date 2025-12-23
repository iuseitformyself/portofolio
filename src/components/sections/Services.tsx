'use client';

import { motion } from 'framer-motion';
import { services } from '@/data/content';
import { LucideIcon } from 'lucide-react';

export function Services() {
    return (
        <section id="expertise" className="py-24 bg-secondary/5 relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))] opacity-5 pointer-events-none" />

            <div className="container relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">Technical Expertise</h2>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                        Deep architectural knowledge across the WordPress ecosystem and modern JS stack.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {services.map((service, index) => (
                        <ServiceCard key={index} service={service} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
}

function ServiceCard({ service, index }: { service: typeof services[0], index: number }) {
    const Icon = service.icon as LucideIcon;
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="bg-card/50 backdrop-blur-sm border border-white/5 p-6 rounded-xl hover:border-primary/50 transition-colors group hover:shadow-lg hover:shadow-primary/5"
        >
            <div className="h-12 w-12 bg-secondary/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <Icon className="h-6 w-6 text-foreground group-hover:text-primary transition-colors" />
            </div>
            <h3 className="text-xl font-bold mb-2">{service.title}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
                {service.description}
            </p>
        </motion.div>
    );
}
