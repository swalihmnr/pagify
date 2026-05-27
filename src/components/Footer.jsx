import React from 'react';
import { Link } from 'react-scroll';
import { FiTwitter, FiLinkedin, FiGithub, FiInstagram } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="bg-slate-900 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
          {/* Brand Col */}
          <div className="md:col-span-2">
            <span className="text-2xl font-bold text-white tracking-tight mb-4 block">
              Pagify
            </span>
            <p className="text-slate-400 max-w-sm mb-6">
              Turning ideas into high-converting, modern web pages. We build digital experiences that elevate your brand and drive results.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-slate-500 hover:text-white transition-colors"><FiTwitter size={20} /></a>
              <a href="#" className="text-slate-500 hover:text-white transition-colors"><FiLinkedin size={20} /></a>
              <a href="#" className="text-slate-500 hover:text-white transition-colors"><FiGithub size={20} /></a>
              <a href="#" className="text-slate-500 hover:text-white transition-colors"><FiInstagram size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4 uppercase text-sm tracking-wider">Quick Links</h3>
            <ul className="space-y-3">
              <li><Link to="home" smooth={true} className="text-slate-400 hover:text-primary-400 cursor-pointer transition-colors">Home</Link></li>
              <li><Link to="services" smooth={true} className="text-slate-400 hover:text-primary-400 cursor-pointer transition-colors">Services</Link></li>
              <li><Link to="work" smooth={true} className="text-slate-400 hover:text-primary-400 cursor-pointer transition-colors">Our Work</Link></li>
              <li><Link to="process" smooth={true} className="text-slate-400 hover:text-primary-400 cursor-pointer transition-colors">Process</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4 uppercase text-sm tracking-wider">Contact</h3>
            <ul className="space-y-3">
              <li className="text-slate-400">hello@pagify.studio</li>
              <li className="text-slate-400">+1 (555) 123-4567</li>
              <li className="text-slate-400 mt-4 pt-4 border-t border-slate-800">
                123 Innovation Drive<br/>
                Tech District, CA 94103
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
          <p>&copy; {new Date().getFullYear()} Pagify. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
