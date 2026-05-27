import React from 'react';
import SectionHeading from '../components/SectionHeading';
import { motion } from 'framer-motion';

const Process = () => {
  const steps = [
    {
      num: "01",
      title: "Requirement Discussion",
      description: "We start by understanding your goals, target audience, and functional requirements."
    },
    {
      num: "02",
      title: "Design & Planning",
      description: "Creating wireframes, choosing the perfect SaaS aesthetic, and planning the architecture."
    },
    {
      num: "03",
      title: "Development",
      description: "Building the application using React, Vite, and Tailwind with clean, reusable components."
    },
    {
      num: "04",
      title: "Delivery",
      description: "Final testing, performance optimization, and launching your brand new platform."
    }
  ];

  return (
    <section id="process" className="py-20 md:py-32 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading 
          subtitle="How We Work" 
          title="Our Streamlined Process" 
        />
        
        <div className="relative mt-16 max-w-5xl mx-auto">
          {/* Connecting line for desktop */}
          <div className="hidden md:block absolute top-12 left-0 w-full h-[2px] bg-primary-100 z-0"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-6 relative z-10">
            {steps.map((step, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="flex flex-col items-center text-center group"
              >
                <div className="w-24 h-24 rounded-full bg-white border-4 border-primary-50 text-3xl font-bold text-primary-600 flex items-center justify-center mb-8 shadow-sm group-hover:border-primary-100 group-hover:shadow-md transition-all">
                  {step.num}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{step.title}</h3>
                <p className="text-slate-600 leading-relaxed text-sm">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
