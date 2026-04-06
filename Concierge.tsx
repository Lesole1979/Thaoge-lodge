import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, X, ChevronDown, ChevronUp } from 'lucide-react';
import { Link } from 'react-router-dom';

const faqs = [
  {
    q: "What is the best time to visit?",
    a: "The dry season (May to October) is generally considered the best time for wildlife viewing, as animals congregate around water sources."
  },
  {
    q: "Are children allowed on safari?",
    a: "Yes, we welcome families. However, some activities like walking safaris or mokoro excursions may have age restrictions for safety."
  },
  {
    q: "What should I pack?",
    a: "Pack light, breathable clothing in neutral colors. Don't forget a warm jacket for early morning and evening game drives, a hat, sunscreen, and binoculars."
  },
  {
    q: "Is there Wi-Fi at the camps?",
    a: "To encourage a true connection with nature, our camps have limited Wi-Fi, usually restricted to the main lodge area."
  }
];

export default function Concierge() {
  const [isOpen, setIsOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <>
      <div className="fixed bottom-6 right-6 z-50">
        <button 
          onClick={() => setIsOpen(true)}
          className="bg-sunset-red text-sand-beige p-4 rounded-full shadow-lg hover:bg-earth-brown transition-colors flex items-center justify-center"
          aria-label="Open Concierge"
        >
          <MessageCircle size={28} />
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-24 right-6 w-80 sm:w-96 bg-sand-beige rounded-lg shadow-2xl z-50 overflow-hidden border border-earth-brown/10"
          >
            <div className="bg-earth-brown text-sand-beige p-4 flex justify-between items-center">
              <h3 className="font-serif text-xl text-golden-candlelight">Thaoge Concierge</h3>
              <button onClick={() => setIsOpen(false)} className="text-sand-beige/70 hover:text-sand-beige transition-colors">
                <X size={20} />
              </button>
            </div>
            
            <div className="p-4 max-h-[60vh] overflow-y-auto">
              <p className="text-earth-brown/80 text-sm mb-6">
                Welcome! How can we assist you with your safari planning? Here are some frequently asked questions.
              </p>
              
              <div className="space-y-3">
                {faqs.map((faq, index) => (
                  <div key={index} className="border border-earth-brown/20 rounded-md overflow-hidden">
                    <button 
                      className="w-full text-left p-3 bg-white/50 hover:bg-white transition-colors flex justify-between items-center"
                      onClick={() => setOpenFaq(openFaq === index ? null : index)}
                    >
                      <span className="font-medium text-earth-brown text-sm">{faq.q}</span>
                      {openFaq === index ? <ChevronUp size={16} className="text-earth-brown/60" /> : <ChevronDown size={16} className="text-earth-brown/60" />}
                    </button>
                    <AnimatePresence>
                      {openFaq === index && (
                        <motion.div 
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="px-3 pb-3 bg-white/50"
                        >
                          <p className="text-sm text-earth-brown/80 pt-2 border-t border-earth-brown/10">{faq.a}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
              
              <div className="mt-6 text-center">
                <p className="text-xs text-earth-brown/60 mb-2">Still need help?</p>
                <Link to="/contact" className="inline-block bg-earth-brown text-sand-beige px-4 py-2 text-sm tracking-widest uppercase hover:bg-sunset-red transition-colors rounded-sm" onClick={() => setIsOpen(false)}>
                  Contact Us
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
