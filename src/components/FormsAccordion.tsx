import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { FORMS_LIST } from '../data';

export const FormsAccordion = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [displayedForms, setDisplayedForms] = useState<string[]>([]);
  
  // Show first 10 when closed, all when opened
  useEffect(() => {
    if (isOpen) {
      setDisplayedForms(FORMS_LIST);
    } else {
      setDisplayedForms(FORMS_LIST.slice(0, 8));
    }
  }, [isOpen]);

  return (
    <div className="w-full max-w-4xl mx-auto mt-12 glass rounded-2xl overflow-hidden shadow-[0_8px_32px_rgba(2,132,199,0.05)] border border-white/50">
      <div className="p-6 md:p-8 gradient-bg border-b border-slate-200/50">
        <h3 className="text-2xl md:text-3xl font-extrabold hero-text text-slate-900 mb-2">Complete List of 85 Forms</h3>
        <p className="text-slate-600">Everything you need, clearly organized and ready to use.</p>
      </div>
      
      <div className="p-6 md:p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3">
          {displayedForms.map((form, index) => (
             <div 
               key={index} 
               className="flex items-start gap-3 py-2 border-b border-slate-100/50 last:border-0"
             >
                <div className="mt-1 w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
                  <span className="text-emerald-700 text-[10px] font-bold">✓</span>
                </div>
                <span className="text-slate-700 font-medium text-sm leading-tight">{form}</span>
             </div>
          ))}
        </div>
        
        <div className="mt-8 flex justify-center">
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center gap-2 px-6 py-3 bg-white/60 hover:bg-white/90 focus:bg-white text-slate-800 font-semibold rounded-full transition-colors border border-slate-200 shadow-sm cursor-pointer"
          >
            {isOpen ? (
              <>Show Less <ChevronUp className="w-4 h-4" /></>
            ) : (
              <>View All 85 Forms <ChevronDown className="w-4 h-4" /></>
            )}
          </motion.button>
        </div>
      </div>
    </div>
  );
};
