import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Testimonials } from './components/Testimonials';
import { Footer } from './components/Footer';
import { Modal } from './components/Modal';
import { ContactForm } from './components/ContactForm';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

const App: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#071426] overflow-x-hidden selection:bg-brand-2/30">
      <Navbar onCtaClick={openModal} />
      
      <main>
        <Hero onCtaClick={openModal} />
        <Services />
        <Testimonials />
        
        {/* Comparison Section */}
        <section className="py-20 container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Why Minex vs typical vendors</h2>
              <p className="text-gray-600 dark:text-gray-400 mb-8">Direct, apples-to-apples comparisons to help you decide who handles your critical infrastructure.</p>
              
              <div className="space-y-6">
                {[
                  { title: 'Security-first architecture', desc: 'Compliance and audit readiness from day one.' },
                  { title: 'Transparent pricing', desc: 'Clear milestones & invoices. No surprise costs.' },
                  { title: 'Senior Engineering Team', desc: 'Direct access to lead engineers, not just PMs.' }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-brand-2/20 flex items-center justify-center text-brand-2 mt-1">
                      <CheckCircle2 size={14} />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 dark:text-white">{item.title}</h4>
                      <p className="text-sm text-gray-500 dark:text-gray-400">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white dark:bg-white/5 p-8 rounded-3xl border border-gray-100 dark:border-white/5 shadow-xl">
               <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">The Minex Guarantee</h3>
               <div className="space-y-4">
                 <div className="p-4 bg-gray-50 dark:bg-black/20 rounded-xl border border-gray-100 dark:border-white/5">
                   <div className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide font-semibold mb-1">Response Time</div>
                   <div className="font-semibold text-gray-900 dark:text-white">Under 2 hours for critical tickets</div>
                 </div>
                 <div className="p-4 bg-gray-50 dark:bg-black/20 rounded-xl border border-gray-100 dark:border-white/5">
                   <div className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide font-semibold mb-1">Uptime SLA</div>
                   <div className="font-semibold text-gray-900 dark:text-white">99.9% financially backed</div>
                 </div>
                 <div className="p-4 bg-gray-50 dark:bg-black/20 rounded-xl border border-gray-100 dark:border-white/5">
                   <div className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide font-semibold mb-1">Code Quality</div>
                   <div className="font-semibold text-gray-900 dark:text-white">Full IP ownership & clean docs</div>
                 </div>
               </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-white dark:bg-[#020617] relative overflow-hidden">
          <div className="absolute inset-0 opacity-30 dark:opacity-20 bg-[radial-gradient(#2092e9_1px,transparent_1px)] [background-size:16px_16px]"></div>
          <div className="container mx-auto px-6 relative z-10 text-center">
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-6">Ready to scale securely?</h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 mb-10 max-w-2xl mx-auto">
              Book a discovery call or request a tailored proposal and we’ll get back to you within 48 hours.
            </p>
            <button 
              onClick={openModal}
              className="inline-flex items-center gap-2 px-8 py-4 bg-brand-2 hover:bg-brand-2/90 text-white rounded-full font-bold text-lg shadow-lg shadow-brand-2/30 hover:-translate-y-1 transition-all"
            >
              Start Your Project <ArrowRight />
            </button>
          </div>
        </section>
      </main>

      <Footer />

      <Modal isOpen={isModalOpen} onClose={closeModal} title="Request a Proposal">
        <ContactForm onCancel={closeModal} />
      </Modal>
    </div>
  );
};

export default App;