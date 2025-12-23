'use client';

import Image from 'next/image';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { projects } from '@/data/content';
import { Button } from '@/components/ui/button';
import { ArrowUpRight, X } from 'lucide-react';

export function ProjectsGrid() {
    const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);

    return (
        <section id="projects" className="py-32 bg-background relative">
            <div className="absolute top-0 inset-x-0 h-40 bg-gradient-to-b from-secondary/5 to-transparent -z-0 pointer-events-none" />

            <div className="container relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-20"
                >
                    <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-tighter">
                        Professional Work & Personal Contributions
                    </h2>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                        Showcasing websites and platforms where I played a key role in design, development, and implementation, with most projects built independently to deliver scalable, maintainable, and high-performance WordPress solutions.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <ProjectCard key={index} project={project} onClick={() => setSelectedProject(project)} />
                    ))}
                </div>

                <div className="mt-16 text-center">
                    <Button variant="outline" size="lg" className="border-primary/20 hover:bg-primary/5">
                        View Full Archive
                    </Button>
                </div>
            </div>

            {/* Modal */}
            {selectedProject && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div className="relative bg-card rounded-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-8 modal-scroll">
                        {/* Close Button */}
                        <button
                            className="absolute top-4 right-4 text-muted-foreground"
                            onClick={() => setSelectedProject(null)}
                        >
                            <X className="w-6 h-6" />
                        </button>

                        {/* Project Image */}
                        <Image
                            src={selectedProject.image}
                            alt={selectedProject.title}
                            width={800}
                            height={500}
                            className="rounded-lg mb-6 object-cover w-full"
                        />

                        <h3 className="text-3xl font-bold mb-4">{selectedProject.title}</h3>
                        <p className="text-muted-foreground mb-6">{selectedProject.description}</p>

                        <div className="flex flex-wrap gap-2 mb-6">
                            {selectedProject.stack.map((tech, i) => (
                                <span
                                    key={i}
                                    className="px-2.5 py-1 bg-secondary/10 border border-secondary/20 rounded-md text-[10px] font-semibold text-secondary-foreground uppercase tracking-wide"
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>

                        {/* Visit Project Button */}
                        {selectedProject.link && (
                            <Button asChild variant="outline">
                                <a
                                    href={selectedProject.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    Visit Project
                                </a>
                            </Button>
                        )}
                    </div>
                </div>
            )}
        </section>
    );
}

function ProjectCard({
    project,
    onClick,
}: {
    project: typeof projects[0];
    onClick: () => void;
}) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="group relative flex flex-col h-full bg-card border border-border/50 rounded-2xl overflow-hidden hover:border-primary/50 transition-colors shadow-lg hover:shadow-primary/10"
        >
            {/* Image Area */}
            <div className="relative aspect-[4/3] bg-muted overflow-hidden">
                <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute top-4 right-4 z-20 opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0 duration-300">
                    <div className="bg-background/80 backdrop-blur p-2 rounded-full border border-white/10 text-primary">
                        <ArrowUpRight className="h-5 w-5" />
                    </div>
                </div>
            </div>

            {/* Content Area */}
            <div className="flex flex-1 flex-col p-8">
                <span className="text-primary font-bold text-xs uppercase tracking-wider mb-4">
                    {project.category}
                </span>
                <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                    {project.title}
                </h3>

                {/* Description truncated to 3 lines */}
                <p className="text-muted-foreground leading-relaxed mb-6 flex-1 line-clamp-3">
                    {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-auto pt-6 border-t border-border/50">
                    {project.stack.map((tech, i) => (
                        <span
                            key={i}
                            className="px-2.5 py-1 bg-secondary/10 border border-secondary/20 rounded-md text-[10px] font-semibold text-secondary-foreground uppercase tracking-wide"
                        >
                            {tech}
                        </span>
                    ))}
                </div>

                {/* View Project Button */}
                <div className="mt-8">
                    <Button variant="outline" size="sm" onClick={onClick}>
                        View Project
                    </Button>
                </div>
            </div>
        </motion.div>
    );
}
