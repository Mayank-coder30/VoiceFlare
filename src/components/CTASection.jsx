"use client";
import { motion } from "framer-motion";
import Link from "next/link";

export default function CTASection() {
  return (
    <section className="py-20 px-6 bg-[#0e0b1f] text-white relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-indigo-900/20 to-purple-900/20 -z-10"></div>
      <div className="absolute top-[-100px] right-[-100px] w-[300px] h-[300px] bg-indigo-500 opacity-10 rounded-full mix-blend-multiply filter blur-3xl animate-pulse-slow"></div>
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="max-w-4xl mx-auto bg-gradient-to-br from-[#1b1735] to-[#251c4a] rounded-2xl border border-[#29244d] shadow-xl p-10 md:p-16 text-center relative"
      >
        <div className="absolute top-[-20px] right-[-20px] w-40 h-40 bg-indigo-500/10 rounded-full mix-blend-multiply filter blur-xl"></div>
        
        <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready To Get Started?</h2>
        <p className="text-gray-300 text-lg mb-10 max-w-2xl mx-auto">Join thousands of communities already using VoiceFlare to make better decisions together.</p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/login" passHref>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-3 rounded-full font-semibold text-lg shadow-lg hover:shadow-indigo-500/20 transition-all duration-300"
            >
              Get started for free
            </motion.button>
          </Link>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-8 py-3 rounded-full font-semibold text-lg hover:bg-white/20 transition-all duration-300"
          >
            See a demo
          </motion.button>
        </div>
      </motion.div>
    </section>
  );
}