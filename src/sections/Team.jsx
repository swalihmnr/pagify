import React from 'react';
import SectionHeading from '../components/SectionHeading';
import Card from '../components/Card';
import { team } from '../data/team';

const Team = () => {
  return (
    <section id="team" className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading 
          subtitle="Who We Are" 
          title="Meet The Team" 
        />
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 max-w-5xl mx-auto">
          {team.map((member, index) => (
             <Card key={member.id} delay={index * 0.1} className="text-center group p-8">
                <div className="relative w-40 h-40 mx-auto mb-6">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary-400 to-secondary-400 group-hover:rotate-180 transition-transform duration-700 ease-in-out p-1">
                    <img 
                      src={member.image} 
                      alt={member.name}
                      className="rounded-full w-full h-full object-cover border-4 border-white"
                    />
                  </div>
                </div>
                
                <h3 className="text-2xl font-bold text-slate-900 mb-2">{member.name}</h3>
                <p className="text-primary-600 font-medium mb-4 uppercase tracking-wider text-sm">{member.role}</p>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {member.description}
                </p>
             </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
