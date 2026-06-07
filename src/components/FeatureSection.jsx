"use client";
import { motion } from "framer-motion";

const features = [
  {
    title: "College Elections",
    desc: "Digital voting for fair student elections.",
    icon: "🎓",
  },
  {
    title: "Society Management",
    desc: "Manage proposals and votes in societies.",
    icon: "🏘️",
  },
  {
    title: "Panchayat Proposals",
    desc: "Track and decide rural proposals effectively.",
    icon: "🏛️",
  },
  {
    title: "Public Polls",
    desc: "Run online opinion polls securely.",
    icon: "🌐",
  },
];

export default function FeaturesSection() {
  return (
    <section className="pb-20 px-6 md:px-20 bg-[#0e0b1f] text-white">
      <h2 className="text-4xl font-bold text-center mb-12">Empower Every Community</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {features.map((f, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.08 }}
            className="bg-[#1b1735] p-6 rounded-xl border border-[#29244d] transition-all duration-10"
          >
            <div className="text-4xl mb-4">{f.icon}</div>
            <h3 className="text-xl font-semibold mb-2">{f.title}</h3>
            <p className="text-sm text-gray-300">{f.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
