import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CheckCircle, FileText, Shield, Stethoscope, 
  Download, FileEdit, Clock, CreditCard, AlertTriangle, 
  Printer, ChevronDown, Check, Star, MessageCircle, FileDown, ChevronUp
} from 'lucide-react';
import { FormsAccordion } from './components/FormsAccordion';
import { CountdownTimer } from './components/CountdownTimer';
import { FEATURES, FAQS, WHY_NEED_LIST } from './data';

const getIcon = (name: string) => {
  switch (name) {
    case 'file-edit': return <FileEdit className="w-6 h-6" />;
    case 'shield-check': return <Shield className="w-6 h-6" />;
    case 'credit-card': return <CreditCard className="w-6 h-6" />;
    case 'alert-triangle': return <AlertTriangle className="w-6 h-6" />;
    case 'files': return <FileText className="w-6 h-6" />;
    case 'printer': return <Printer className="w-6 h-6" />;
    case 'stethoscope': return <Stethoscope className="w-6 h-6" />;
    case 'clock': return <Clock className="w-6 h-6" />;
    default: return <CheckCircle className="w-6 h-6" />;
  }
};

let globalDownloads = 1284;
const downloadListeners = new Set<Function>();
setInterval(() => {
  globalDownloads += Math.floor(Math.random() * 3);
  downloadListeners.forEach(l => l(globalDownloads));
}, 8000);

export function useGlobalDownloads() {
  const [downloads, setDownloads] = useState(globalDownloads);
  useEffect(() => {
    downloadListeners.add(setDownloads);
    return () => { downloadListeners.delete(setDownloads) };
  }, []);
  return downloads;
}

const DownloadCounter = ({ className = "" }: { className?: string }) => {
    const downloads = useGlobalDownloads();
    return <span className={className}>{downloads.toLocaleString()}</span>;
};

const DownloadCounterFooter = () => {
    const downloads = useGlobalDownloads();
    return <span className="text-emerald-400">{downloads.toLocaleString()} Downloads</span>;
};

const StickyCTA = () => {
  const [showStickyCTA, setShowStickyCTA] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowStickyCTA(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleBuy = () => {
    window.location.href = "https://rzp.io/rzp/CLOCp6w";
  };

  return (
    <AnimatePresence>
      {showStickyCTA && (
        <motion.div 
          initial={{ y: 150, opacity: 0, x: "-50%" }}
          animate={{ y: 0, opacity: 1, x: "-50%" }}
          exit={{ y: 150, opacity: 0, x: "-50%" }}
          className="fixed bottom-6 left-1/2 w-[92%] max-w-sm p-3 glass rounded-3xl border border-white/60 shadow-[0_12px_40px_rgba(2,132,199,0.25)] z-50 md:hidden flex justify-between items-center"
        >
          <div className="pl-3">
            <p className="text-[10px] text-slate-500 font-bold uppercase mb-0.5 tracking-wider">All 85 Forms</p>
            <p className="text-xl font-black text-slate-900 leading-none">₹499 <span className="text-xs font-normal text-slate-400 line-through ml-1">₹4,999</span></p>
          </div>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleBuy} 
            className="px-6 py-3 bg-sky-600 hover:bg-sky-700 text-white font-bold rounded-2xl shadow-lg shadow-sky-200 transition-colors flex items-center gap-2"
          >
            <span>Buy Now</span>
            <FileDown className="w-4 h-4" />
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

function App() {
  const handleBuy = () => {
    window.location.href = "https://rzp.io/rzp/CLOCp6w";
  };

  return (
    <div className="min-h-screen gradient-bg text-slate-900 font-sans selection:bg-sky-200">
      
      {/* 
        =================
        HERO SECTION 
        =================
      */}
      <section className="relative pt-16 pb-20 md:pt-32 md:pb-32 overflow-hidden">
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 badge mb-6 mt-4 md:mt-0">
              Created by Dr. Prashant Kumar Vats
            </div>
            
            <h1 className="text-3xl sm:text-4xl md:text-6xl font-extrabold hero-text text-slate-900 mb-6 max-w-5xl mx-auto px-2">
              Protect Your Dental Practice with <br className="hidden md:block"/>
              <span className="text-sky-600">
                Professionally Written Consent Forms
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-slate-600 mb-8 max-w-3xl mx-auto leading-relaxed">
              Download 85 Ready-to-Use Dental Consent Forms for Clinics, Implants, RCT, Extractions, Braces, Full Mouth Rehabilitation, Pediatric Dentistry, and More.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleBuy}
                className="w-full sm:w-auto px-8 py-4 bg-sky-600 hover:bg-sky-700 text-white font-bold rounded-2xl shadow-lg shadow-sky-200 transition-all text-lg flex items-center justify-center gap-2 group cursor-pointer"
              >
                <span>Instant Download</span>
                <FileDown className="w-5 h-5 group-hover:animate-bounce" />
              </motion.button>
              <div className="flex flex-col items-center sm:items-start text-sm text-slate-500 font-medium ml-0 sm:ml-4">
                <div className="flex -space-x-2 mb-1">
                  {[1,2,3,4].map(i => (
                    <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-gray-200 flex items-center justify-center text-xs overflow-hidden">
                       <img src={`https://api.dicebear.com/7.x/notionists/svg?seed=${i}&backgroundColor=e2e8f0`} alt="avatar" loading="lazy" decoding="async" />
                    </div>
                  ))}
                  <div className="w-8 h-8 rounded-full border-2 border-white bg-blue-50 flex items-center justify-center text-xs font-bold text-blue-700 z-10">
                    +1k
                  </div>
                </div>
                <p>Trusted by <DownloadCounter className="text-slate-900 font-bold" /> dental clinics</p>
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-4 text-sm md:text-base text-slate-700 font-medium max-w-4xl mx-auto">
              {['Word format (.docx)', 'Easy copy-paste templates', 'Editable', 'Professional legal wording'].map((item, i) => (
                <div key={i} className="flex items-center gap-1.5 glass px-3 py-1.5 rounded-md">
                  <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
            
            <CountdownTimer />
            
          </motion.div>
        </div>
      </section>

      {/* 
        =================
        TRUST ELEMENTS 
        =================
      */}
      <section className="py-10 glass border-y border-white/50 text-slate-700 text-sm md:text-base relative z-10 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap justify-center gap-x-8 gap-y-4 md:gap-x-12 font-medium">
              <span className="flex items-center gap-2"><Shield className="w-5 h-5 text-sky-600" /> Legally safer structure</span>
              <span className="flex items-center gap-2"><FileEdit className="w-5 h-5 text-sky-600" /> Easy customization</span>
              <span className="flex items-center gap-2"><AlertTriangle className="w-5 h-5 text-sky-600" /> Covers risks & complications</span>
              <span className="flex items-center gap-2"><CreditCard className="w-5 h-5 text-sky-600" /> Refund policy included</span>
            </div>
        </div>
      </section>

      {/* 
        =================
        FEATURES SECTION 
        =================
      */}
      <section className="py-20 md:py-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-extrabold hero-text text-slate-900 mb-4">Why Our Forms Are The Best Choice</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">Designed specifically for modern dental clinics to ensure compliance, safety, and clear communication.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURES.map((feature, idx) => (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              key={idx}
              whileHover={{ y: -5, scale: 1.02 }}
              className="glass p-6 rounded-2xl transition-all group cursor-pointer shadow-sm hover:shadow-xl hover:border-sky-300"
            >
              <div className="text-sky-600 mb-4 group-hover:scale-110 transition-transform duration-300">
                {getIcon(feature.icon)}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">{feature.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleBuy}
            className="px-8 py-4 bg-sky-600 hover:bg-sky-700 text-white font-bold rounded-2xl shadow-lg shadow-sky-200 transition-all text-lg flex items-center justify-center gap-2 group cursor-pointer inline-flex"
          >
            <span>Get the Bundle Now — ₹499</span>
            <FileDown className="w-5 h-5 group-hover:animate-bounce" />
          </motion.button>
        </motion.div>
      </section>

      {/* 
        =================
        WHY DENTISTS NEED THIS 
        =================
      */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6 }}
              className="lg:w-1/2"
            >
              <div className="relative group cursor-pointer">
                <div className="absolute inset-0 bg-sky-100 rounded-3xl transform rotate-3 scale-105 glass transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110" />
                <img 
                  src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                  alt="Dentist discussing with patient" 
                  loading="lazy"
                  decoding="async"
                  className="relative rounded-3xl shadow-xl border border-white/50 object-cover aspect-video lg:aspect-square transition-transform duration-500 group-hover:-translate-y-2"
                />
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6 }}
              className="lg:w-1/2"
            >
              <h2 className="text-3xl md:text-4xl font-extrabold hero-text text-slate-900 mb-6">Why Dentists Need This Bundle?</h2>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                A single misunderstanding can cost your clinic its reputation. Proper documentation is your first line of defense.
              </p>
              
              <div className="space-y-4">
                {WHY_NEED_LIST.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-3 glass rounded-lg border border-white/50">
                    <CheckCircle className="w-6 h-6 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-800 font-medium">{item}</span>
                  </div>
                ))}
              </div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mt-8"
              >
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleBuy}
                  className="w-full sm:w-auto px-8 py-4 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-2xl shadow-lg shadow-emerald-200 transition-all text-lg flex items-center justify-center gap-2 group cursor-pointer inline-flex"
                >
                  <span>Secure Your Practice Today</span>
                  <Shield className="w-5 h-5 group-hover:scale-110 transition-transform" />
                </motion.button>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>


      {/* 
        =================
        FORMS LIST ACCORDION 
        =================
      */}
      <section className="py-20 md:py-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          className="text-center mb-10"
        >
          <h2 className="text-3xl md:text-4xl font-extrabold hero-text text-slate-900 mb-4">What's Included in the Bundle</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">You get all 85 professionally drafted consent forms immediately after purchase.</p>
        </motion.div>
        
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ delay: 0.2 }}
        >
          <FormsAccordion />
        </motion.div>
      </section>

      {/* 
        =================
        PRICING SECTION
        =================
      */}
      <section className="py-20 md:py-32 relative overflow-hidden">
        
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
             initial={{ opacity: 0, scale: 0.95 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
             transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-5xl font-extrabold hero-text text-slate-900 mb-6">Start Using Professional Dental Consent Forms Today</h2>
            <p className="text-xl text-slate-600 mb-12">Secure your practice, save time, and maintain the highest professional standards.</p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2, type: "spring" }}
            className="pricing-card rounded-3xl p-8 md:p-12 relative max-w-2xl mx-auto shadow-[0_8px_32px_rgba(2,132,199,0.15)] hover:shadow-[0_16px_48px_rgba(2,132,199,0.25)] transition-shadow duration-500"
          >
            <div className="absolute top-0 right-0 bg-orange-500 text-white text-[10px] font-bold px-4 py-1 rounded-bl-xl uppercase tracking-widest animate-pulse">
              Limited Offer
            </div>
            
            <h4 className="text-slate-500 font-semibold text-sm uppercase mb-1">Get Instant Access</h4>
            <div className="flex items-baseline justify-center gap-2 mb-6 cursor-default">
              <motion.span whileHover={{ scale: 1.1 }} className="text-6xl font-black text-slate-900 inline-block">₹499</motion.span>
              <span className="text-2xl text-slate-400 line-through">₹4,999</span>
            </div>
            <p className="text-emerald-600 text-sm font-bold mt-1 mb-8">Save 90% today!</p>
            
            <div className="space-y-4 mb-8">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleBuy} 
                className="w-full bg-sky-600 text-white py-4 rounded-2xl font-bold text-lg hover:bg-sky-700 shadow-lg shadow-sky-200 mb-2 cursor-pointer flex justify-center items-center gap-2 group"
              >
                <span>Buy Now & Download</span>
                <CheckCircle className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity -ml-4 group-hover:ml-0" />
              </motion.button>
            </div>
            
            <div className="text-[10px] text-slate-400 font-medium">
              <p className="mb-2 uppercase tracking-widest">Secure Payment &bull; Instant Delivery</p>
              <p className="badge font-bold">Non-refundable Digital Product</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 
        =================
        TESTIMONIALS SECTION (OPTIONAL)
        =================
      */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-extrabold hero-text text-slate-900 mb-4">Trusted by Dentists Across the Country</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Dr. Sharma", role: "Orthodontist", text: "Brilliant templates. Saved me days of work and the language is legally very sound." },
              { name: "Dr. Anjali M.", role: "Clinic Owner", text: "I love that they are in Word format. Added my clinic logo in seconds and started printing right away." },
              { name: "Dr. Vikram S.", role: "Implantologist", text: "The implant and full mouth rehab consent forms cover every possible complication. Highly recommended for complete peace of mind." }
            ].map((review, idx) => (
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                key={idx} 
                whileHover={{ y: -5, scale: 1.02 }}
                className="glass p-6 rounded-2xl relative cursor-default hover:shadow-lg transition-all"
              >
                <div className="flex text-yellow-400 mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
                </div>
                <p className="text-gray-700 italic mb-6">"{review.text}"</p>
                <div className="font-bold text-gray-900">{review.name}</div>
                <div className="text-sm text-gray-500">{review.role}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 
        =================
        FAQ SECTION
        =================
      */}
      <section className="py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-extrabold hero-text text-center text-slate-900 mb-12">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {FAQS.map((faq, idx) => (
              <FAQItem key={idx} question={faq.question} answer={faq.answer} />
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 text-center"
          >
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleBuy}
              className="px-8 py-4 bg-sky-600 hover:bg-sky-700 text-white font-bold rounded-2xl shadow-lg shadow-sky-200 transition-all text-lg flex items-center justify-center gap-2 group cursor-pointer inline-flex"
            >
              <span>Get Instant Access Now</span>
              <FileDown className="w-5 h-5 group-hover:animate-bounce" />
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* 
        =================
        FOOTER
        =================
      */}
      <footer className="bg-slate-900 text-white/50 p-6 md:h-12 md:px-8 flex flex-col md:flex-row items-center justify-between text-[10px] uppercase tracking-widest gap-4 z-10 relative">
        <div>&copy; {new Date().getFullYear()} DentaLegal Pro | Dr. Prashant Kumar Vats</div>
        <div className="flex gap-6 items-center flex-wrap justify-center">
          <DownloadCounterFooter />
          <span>Non-Refundable Digital Product</span>
        </div>
      </footer>

      {/* 
        =================
        FLOATING WIDGETS
        =================
      */}

      {/* Floating Mobile CTA */}
      <StickyCTA />
    </div>
  );
}

const FAQItem = ({ question, answer }: { question: string, answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <div className="glass rounded-xl overflow-hidden transition-all duration-200 hover:border-sky-300">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-5 flex justify-between items-center text-left focus:outline-none hover:bg-white/50 transition-colors cursor-pointer"
      >
        <span className="font-semibold text-slate-800 pr-8 text-lg">{question}</span>
        <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-200 ${isOpen ? 'bg-sky-100 text-sky-600' : 'bg-slate-100 text-slate-500'}`}>
          {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
        </div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="px-6 pb-5 text-slate-600 border-t border-slate-200/50 pt-5 leading-relaxed bg-white/40">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
