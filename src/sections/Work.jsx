import React from 'react';
import SectionHeading from '../components/SectionHeading';
import Card from '../components/Card';
import { projects } from '../data/projects';
import { FiExternalLink } from 'react-icons/fi';

const Work = () => {
  return (
    <section id="work" className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading 
          subtitle="Our Portfolio" 
          title="Featured Projects" 
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {projects.map((project, index) => (
            <Card key={project.id} delay={index * 0.1} className="group overflow-hidden">
              <div className="relative h-64 sm:h-80 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <a 
                    href={project.link} 
                    className="w-14 h-14 rounded-full bg-white text-primary-600 flex items-center justify-center transform translate-y-8 group-hover:translate-y-0 transition-all duration-300 shadow-xl"
                  >
                    <FiExternalLink size={24} />
                  </a>
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-primary-600 transition-colors">{project.title}</h3>
                <p className="text-slate-600 text-lg mb-6">{project.description}</p>
                <div className="flex items-center text-primary-600 font-semibold cursor-pointer hover:text-primary-700">
                  <span className="mr-2">View Project</span>
                  <FiExternalLink size={18} />
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Work;
