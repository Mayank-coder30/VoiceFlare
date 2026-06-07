"use client";
import { motion } from "framer-motion";

const userTypes = [
  {
    title: "School Elections",
    description: "Digital voting for fair student elections and club decisions.",
    icon: "🎓",
    color: "indigo",
    delay: 0,
  },
  {
    title: "College Governance",
    description: "Streamline student council proposals and campus-wide voting.",
    icon: "🏛️",
    color: "purple",
    delay: 0.2,
  },
  {
    title: "Panchayat Decisions",
    description: "Digitize rural governance with transparent voting systems.",
    icon: "🏘️",
    color: "blue",
    delay: 0.4,
  },
  {
    title: "Community Polls",
    description: "Create secure polls for neighborhood and community decisions.",
    icon: "🌐",
    color: "teal",
    delay: 0.6,
  },
];

export default function UserTypeSection() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-20 text-white relative overflow-hidden">
      {/* Remove the local blobs since we have the global background */}
      
      <div className="relative w-[95%] max-w-7xl mx-auto rounded-3xl overflow-hidden bg-gradient-to-br from-indigo-950/80 via-purple-900/80 to-indigo-950/90 backdrop-blur-sm border border-white/5 shadow-2xl z-10 px-8 py-12">
        <div className="max-w-6xl w-full">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Choose Your Community Type
            </h2>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              VoiceSpark provides specialized tools for different community needs,
              making governance accessible to all.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {userTypes.map((type, index) => (
              <motion.div
                key={index}
                className="bg-gradient-to-br from-[#1b1735] to-[#251c4a] p-8 rounded-2xl border border-[#29244d] shadow-xl text-center flex flex-col items-center transition-all animate-float hover:scale-105 hover:shadow-2xl duration-300"
                whileHover={{
                  duration: 1.2,
                  scale: 1.08,
                  y: -10,
                  transition: { type: "spring", stiffness: 200 },
                }}
              >
                <div
                  className={`text-5xl mb-6 w-16 h-16 rounded-xl flex items-center justify-center bg-${type.color}-500/20 text-${type.color}-300`}
                >
                  {type.icon}
                </div>

                <h3 className="text-xl font-bold mb-3">{type.title}</h3>
                <p className="text-gray-300">{type.description}</p>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  className={`mt-6 bg-${type.color}-600/20 text-${type.color}-300 border border-${type.color}-500/30 px-6 py-2 rounded-full font-medium hover:bg-${type.color}-600/30 transition-all duration-200`}
                >
                  Explore features
                </motion.button>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
