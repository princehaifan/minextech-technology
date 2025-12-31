import React from 'react';
import { TESTIMONIALS, STATS } from '../constants';

export const Testimonials: React.FC = () => {
  return (
    <section id="work" className="py-20 bg-gray-50 dark:bg-[#0b2032]">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white mb-4">Real results — proven across projects</h2>
          <p className="text-lg text-gray-600 dark:text-gray-400">We deliver measurable impact: faster load times, lower costs, and higher availability.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {STATS.map((stat) => (
            <div key={stat.id} className="bg-white dark:bg-white/5 p-6 rounded-2xl border border-gray-100 dark:border-white/5 text-center hover:transform hover:-translate-y-1 transition-transform duration-300">
              <div className="text-3xl font-extrabold text-brand-2 mb-1">{stat.value}</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className="bg-white dark:bg-white/5 p-8 rounded-2xl border border-gray-100 dark:border-white/5 shadow-sm">
              <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">"{t.content}"</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-brand-2 to-brand-dark flex items-center justify-center text-white font-bold">
                  {t.initials}
                </div>
                <div>
                  <div className="font-bold text-gray-900 dark:text-white">{t.author}</div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">{t.role}, {t.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};