import { personalInfo } from '@/data/content';
import { Github, Linkedin, Twitter } from 'lucide-react';

export function Footer() {
    return (
        <footer className="bg-muted/30 border-t border-border py-12">
            <div className="container flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="text-center md:text-left">
                    <h3 className="font-bold text-lg">{personalInfo.name}</h3>
                    <p className="text-muted-foreground text-sm mt-1">
                        {personalInfo.tagline}
                    </p>
                </div>

                <div className="flex items-center gap-4">
                    <a href="#" className="p-2 rounded-full bg-background border border-border hover:border-primary transition-colors text-muted-foreground hover:text-primary">
                        <Github className="h-5 w-5" />
                    </a>
                    <a href="#" className="p-2 rounded-full bg-background border border-border hover:border-primary transition-colors text-muted-foreground hover:text-primary">
                        <Linkedin className="h-5 w-5" />
                    </a>
                    <a href="#" className="p-2 rounded-full bg-background border border-border hover:border-primary transition-colors text-muted-foreground hover:text-primary">
                        <Twitter className="h-5 w-5" />
                    </a>
                </div>

                <div className="text-xs text-muted-foreground">
                    © {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
