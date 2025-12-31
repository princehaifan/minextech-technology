import React from 'react';
import { Github, Linkedin, Twitter } from 'lucide-react';
import { Logo } from './Logo';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white dark:bg-[#020617] border-t border-gray-200 dark:border-white/5 py-12">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
          <div>
            <div className="mb-4">
              <Logo />
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">No. 16 Umaru Dikko Street, Jabi, FCT Abuja</p>
          </div>
          
          <div className="flex gap-6">
            <a href="#" className="text-gray-400 hover:text-brand-2 transition-colors"><Github size={20} /></a>
            <a href="#" className="text-gray-400 hover:text-brand-2 transition-colors"><Linkedin size={20} /></a>
            <a href="#" className="text-gray-400 hover:text-brand-2 transition-colors"><Twitter size={20} /></a>
          </div>
        </div>
        
        <div className="pt-8 border-t border-gray-100 dark:border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500 dark:text-gray-500">
          <div>&copy; {new Date().getFullYear()} Minex Technology Solution Ltd. All rights reserved.</div>
          <div className="font-medium text-brand-dark dark:text-gray-400">
            Built by <span className="text-brand-2">Aminu Musa Ambursa</span> – Software and AI Developer
          </div>
        </div>
      </div>
    </footer>
  );
};