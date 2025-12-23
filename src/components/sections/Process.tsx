'use client';

import { motion } from 'framer-motion';

// Temporary workflow steps
const workflow = [
  {
    step: 1,
    title: 'Requirement Analysis',
    description:
      'Understanding client goals, target audience, and project scope to define a clear roadmap.',
  },
  {
    step: 2,
    title: 'Design & Prototype',
    description:
      'Creating wireframes, mockups, and prototypes to visualize the layout and user experience.',
  },
  {
    step: 3,
    title: 'Development & Integration',
    description:
      'Building custom WordPress solutions using Elementor, PHP, and optimized architecture.',
  },
  {
    step: 4,
    title: 'Testing & Launch',
    description:
      'Thorough QA testing, performance optimization, and deploying the project live.',
  },
];

export function Process() {
  return (
    <section id="process" className="py-24 bg-secondary/10">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">My Workflow</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A structured approach to delivering high-quality WordPress solutions.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {workflow.map((step, index) => (
            <div key={index} className="relative">
              <div className="bg-card border border-border p-8 rounded-2xl h-full relative z-10">
                <span className="text-5xl font-bold text-primary/10 absolute top-4 right-4">
                  {step.step}
                </span>
                <h3 className="text-xl font-bold mb-4 mt-2">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
              {/* Connector Line (Desktop) */}
              {index < workflow.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-8 w-16 h-0.5 bg-border -z-0"></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
