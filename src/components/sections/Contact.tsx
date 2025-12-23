'use client';

import { Button } from '@/components/ui/button';
import { personalInfo } from '@/data/content';
import { Calendar, Mail } from 'lucide-react';

export function Contact() {
    return (
        <section id="contact" className="py-32">
            <div className="container max-w-5xl bg-gradient-to-br from-secondary/20 to-background border border-border p-12 md:p-20 rounded-[2.5rem] text-center relative overflow-hidden">
                {/* Background Decor */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px] -z-0" />
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/10 rounded-full blur-[80px] -z-0" />

                <h2 className="text-4xl md:text-6xl font-bold mb-8 relative z-10 tracking-tight">
                    Ready to scale your digital infrastructure?
                </h2>
                <p className="text-muted-foreground text-xl mb-12 max-w-2xl mx-auto relative z-10 leading-relaxed">
                    I&apos;m currently opening my schedule for <span className="text-foreground font-semibold">Q3 2025</span>.
                    Looking for complex WordPress architecture or custom PHP integrations.
                </p>
                <div className="flex flex-col sm:flex-row gap-6 justify-center relative z-10">
                    <Button size="lg" variant="premium" className="h-14 px-8 text-lg">
                        <Calendar className="mr-2 h-5 w-5" /> Book Discovery Call
                    </Button>
                    <Button size="lg" variant="outline" className="h-14 px-8 text-lg border-primary/20 hover:bg-primary/5">
                        <Mail className="mr-2 h-5 w-5" /> {personalInfo.email}
                    </Button>
                </div>
            </div>
        </section>
    );
}
