"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    question: "Why is VoiceFlare better for communities than other solutions?",
    answer: "VoiceFlare is specifically designed for community decision-making with features like secure voting, proposal tracking, and transparent results. Unlike general platforms, we focus on governance needs for schools, colleges, panchayats and other community organizations."
  },
  {
    question: "Can I really get started myself as a community leader (with no technical experience)?",
    answer: "Absolutely! VoiceFlare is designed with simplicity in mind. Our intuitive interface requires no technical knowledge, and you can set up your first community and voting system in under 5 minutes."
  },
  {
    question: "What's the difference between traditional voting and digital voting with VoiceFlare?",
    answer: "Traditional voting requires manual counting, physical presence, and often takes days to organize and tally. VoiceFlare provides instant results, allows remote participation, ensures accuracy, and dramatically reduces the time and resources needed."
  },
  {
    question: "How does VoiceFlare protect voting data and ensure fair elections?",
    answer: "VoiceFlare uses advanced encryption to protect all voting data. Our system prevents duplicate voting, maintains voter anonymity when needed, and provides transparent audit trails for verification without revealing individual votes."
  },
  {
    question: "Can VoiceFlare be customized for different types of communities?",
    answer: "Yes! VoiceFlare offers customization options for different community types including schools, colleges, panchayats, housing societies, and more. Each comes with templates and features specific to that community's governance needs."
  },
];

export default function FAQSection() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="py-20 px-6 md:px-20 bg-[#0e0b1f] text-white">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-center max-w-3xl mx-auto mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-6">FAQs</h2>
        <div className="flex justify-center gap-4 mb-12">
          <button className="bg-indigo-500/20 text-indigo-300 px-6 py-2 rounded-full font-medium hover:bg-indigo-500/30 transition-all duration-300 border border-indigo-500/30">
            Community Leaders
          </button>
          <button className="bg-white/5 text-gray-300 px-6 py-2 rounded-full font-medium hover:bg-white/10 transition-all duration-300">
            Members
          </button>
        </div>
      </motion.div>

      <div className="max-w-3xl mx-auto">
        {faqs.map((faq, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="mb-4"
          >
            <button
              onClick={() => toggleFAQ(index)}
              className={`w-full text-left p-5 rounded-xl flex justify-between items-center transition-all duration-300 ${activeIndex === index ? 'bg-gradient-to-r from-indigo-900/40 to-purple-900/40 border border-indigo-500/30' : 'bg-white/5 hover:bg-white/10 border border-white/10'}`}
            >
              <span className="font-semibold text-lg">{faq.question}</span>
              <span className={`transform transition-transform duration-300 ${activeIndex === index ? 'rotate-180' : ''}`}>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </span>
            </button>
            
            <AnimatePresence>
              {activeIndex === index && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="p-5 bg-white/5 rounded-b-xl border-t-0 border border-white/10 text-gray-300">
                    {faq.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </section>
  );
}