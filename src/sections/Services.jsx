import React from 'react';
import SectionHeading from '../components/SectionHeading';
import Card from '../components/Card';
import { FiMonitor, FiServer, FiShoppingCart, FiLifeBuoy } from 'react-icons/fi';

const Services = () => {
  const services = [
    {
      icon: <FiMonitor className="w-8 h-8 text-primary-600" />,
      title: "Web Development",
      description: "Custom, responsive single-page applications built with React and modern UI/UX principles."
    },
    {
      icon: <FiServer className="w-8 h-8 text-secondary-600" />,
      title: "Backend API Development",
      description: "Scalable and secure RESTful APIs to power your digital products and integrations."
    },
    {
      icon: <FiShoppingCart className="w-8 h-8 text-primary-500" />,
      title: "E-commerce Solutions",
      description: "High-performance online stores optimized for conversions and seamless checkout flows."
    },
    {
      icon: <FiLifeBuoy className="w-8 h-8 text-secondary-500" />,
      title: "Website Maintenance",
      description: "Ongoing support, performance optimization, and security updates for your platform."
    }
  ];

  return (
    <section id="services" className="py-20 md:py-32 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading 
          subtitle="What We Do" 
          title="Extensive Domain Expertise" 
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <Card key={index} delay={index * 0.1} className="p-8 h-full bg-white group hover:border-primary-100">
              <div className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center mb-6 group-hover:bg-primary-50 transition-colors">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">{service.title}</h3>
              <p className="text-slate-600 leading-relaxed">
                {service.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
