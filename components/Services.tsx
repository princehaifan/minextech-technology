import React, { useState } from 'react';
import { SERVICES } from '../constants';
import { ArrowUpRight, ChevronDown } from 'lucide-react';

export const Services: React.FC = () => {
  const [activeService, setActiveService] = useState<number | null>(null);

  const toggleService = (id: number) => {
    setActiveService(activeService === id ? null : id);
  };

  return (
    <section id="services" className="py-24 bg-white dark:bg-[#071426] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gray-200 dark:via-white/10 to-transparent"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-6">Core Services</h2>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Engineer-to-scale solutions. We provide a comprehensive suite of digital services designed for modern enterprises.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service) => (
            <div 
              key={service.id} 
              className={`
                group relative bg-gray-50 dark:bg-white/5 rounded-2xl border border-gray-100 dark:border-white/5 
                hover:border-brand-2/50 dark:hover:border-brand-2/50 transition-all duration-300 cursor-pointer overflow-hidden
                ${activeService === service.id ? 'ring-2 ring-brand-2/20 shadow-2xl dark:shadow-brand-2/10' : 'shadow-sm hover:shadow-lg'}
              `}
              onClick={() => toggleService(service.id)}
            >
              <div className="p-8">
                <div className="flex justify-between items-start mb-6">
                  <div className={`
                    w-14 h-14 rounded-xl flex items-center justify-center text-brand-2 shadow-sm transition-transform duration-300
                    ${activeService === service.id ? 'bg-brand-2 text-white scale-110' : 'bg-white dark:bg-white/10 group-hover:scale-110'}
                  `}>
                    <service.icon size={28} />
                  </div>
                  <div className={`transition-transform duration-300 ${activeService === service.id ? 'rotate-180' : 'rotate-0'}`}>
                    <ChevronDown className="text-gray-400" />
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-brand-2 transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6 text-sm leading-relaxed">
                  {service.description}
                </p>
                
                {/* Expanded Content */}
                <div 
                  className={`
                    grid transition-[grid-template-rows] duration-500 ease-in-out
                    ${activeService === service.id ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}
                  `}
                >
                  <div className="overflow-hidden">
                    <div className="pt-4 border-t border-gray-200 dark:border-white/10">
                      <p className="text-sm text-gray-600 dark:text-gray-300 mb-4 italic">
                        {service.longDescription}
                      </p>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-3">Key Features</h4>
                      <ul className="space-y-2">
                        {service.features.map((feature, idx) => (
                          <li key={idx} className="flex items-start text-sm text-gray-600 dark:text-gray-400">
                            <ArrowUpRight size={14} className="mr-2 mt-0.5 text-brand-2 shrink-0" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                      <button className="mt-6 w-full py-2 bg-brand-2/10 hover:bg-brand-2/20 text-brand-2 font-semibold rounded-lg text-sm transition-colors">
                        Learn More
                      </button>
                    </div>
                  </div>
                </div>

                {/* Collapsed Hint */}
                <div className={`
                  mt-4 flex items-center text-xs font-medium text-brand-2 transition-opacity duration-300
                  ${activeService === service.id ? 'opacity-0 h-0 overflow-hidden' : 'opacity-100'}
                `}>
                  Click to expand details
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};