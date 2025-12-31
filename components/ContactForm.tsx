import React, { useState } from 'react';
import { Button } from './Button';
import { CheckCircle2, Loader2 } from 'lucide-react';

interface ContactFormProps {
  onCancel: () => void;
}

export const ContactForm: React.FC<ContactFormProps> = ({ onCancel }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setTimeout(() => {
        onCancel();
        setIsSuccess(false);
      }, 2000);
    }, 1500);
  };

  if (isSuccess) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mb-4 text-green-600 dark:text-green-400">
          <CheckCircle2 size={32} />
        </div>
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Request Received!</h3>
        <p className="text-gray-500 dark:text-gray-400">We will be in touch within 48 hours.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="space-y-1">
        <label className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">Name</label>
        <input 
          required 
          className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-gray-900 dark:text-white focus:ring-2 focus:ring-brand focus:border-transparent outline-none transition-all"
          placeholder="John Doe"
        />
      </div>
      <div className="space-y-1">
        <label className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">Company</label>
        <input 
          className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-gray-900 dark:text-white focus:ring-2 focus:ring-brand focus:border-transparent outline-none transition-all"
          placeholder="Acme Inc"
        />
      </div>
      <div className="space-y-1">
        <label className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">Email</label>
        <input 
          type="email" 
          required 
          className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-gray-900 dark:text-white focus:ring-2 focus:ring-brand focus:border-transparent outline-none transition-all"
          placeholder="john@example.com"
        />
      </div>
      <div className="space-y-1">
        <label className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">Phone</label>
        <input 
          type="tel" 
          className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-gray-900 dark:text-white focus:ring-2 focus:ring-brand focus:border-transparent outline-none transition-all"
          placeholder="+234..."
        />
      </div>
      <div className="col-span-1 md:col-span-2 space-y-1">
        <label className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">Project Brief</label>
        <textarea 
          required 
          className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-gray-900 dark:text-white focus:ring-2 focus:ring-brand focus:border-transparent outline-none transition-all min-h-[120px] resize-none"
          placeholder="Describe your project goals, timeline, and requirements..."
        ></textarea>
      </div>
      <div className="col-span-1 md:col-span-2 flex justify-end gap-3 mt-4">
        <Button type="button" variant="ghost" onClick={onCancel}>Cancel</Button>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? (
            <span className="flex items-center gap-2">
              <Loader2 className="animate-spin" size={18} /> Sending...
            </span>
          ) : 'Send Request'}
        </Button>
      </div>
    </form>
  );
};