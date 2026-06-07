"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import AnimatedBlob from "./AnimatedBlob";
import Image from "next/image";
import Link from "next/link";

export default function HeroSection() {
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);
  const [showImage, setShowImage] = useState(false);

  const visionPhrases = [
    "Vision",
    "Community",
    "Future",
    "Ideas",
    "Democracy"
  ];

  useEffect(() => {
    const handleTyping = () => {
      const i = loopNum % visionPhrases.length;
      const fullText = visionPhrases[i];

      setText(isDeleting 
        ? fullText.substring(0, text.length - 1) 
        : fullText.substring(0, text.length + 1)
      );

      // Set typing speed based on current action
      if (isDeleting) {
        setTypingSpeed(200); // Faster when deleting
      } else {
        setTypingSpeed(200); // Normal speed when typing
      }

      // If completed typing the word
      if (!isDeleting && text === fullText) {
        // Pause at the end of typing a complete word
        setTimeout(() => setIsDeleting(true), 2000);
      } 
      // If deleted the word completely
      else if (isDeleting && text === '') {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, typingSpeed, visionPhrases]);

  // Add effect to show image after 5 seconds
  useEffect(() => {
    const imageTimer = setTimeout(() => {
      setShowImage(true);
    }, 5000);
    
    return () => clearTimeout(imageTimer);
  }, []);

  return (
    <section className="relative min-h-[97vh] w-full flex items-center justify-center overflow-hidden py-20">
      {/* Card-like container similar to the image */}
      <div className="relative w-[95%] max-w-7xl mx-auto rounded-3xl overflow-hidden bg-gradient-to-br from-indigo-950/80 via-purple-900/80 to-indigo-950/90 backdrop-blur-sm border border-white/5 shadow-2xl z-10 px-8 py-12">
        <div className="container mx-auto z-10 flex flex-col items-center justify-center">
          <div className="w-full flex flex-col md:flex-row items-center justify-between gap-8">
            {/* Text Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ 
                opacity: 1, 
                y: 0,
                x: showImage ? "-5%" : 0 
              }}
              transition={{ 
                duration: 0.8,
                x: { duration: 0.8, delay: 0.1 }
              }}
              className={`z-10 w-full ${showImage ? "md:w-1/2 text-left" : "text-center"} transition-all duration-500`}
            >
              <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight text-white">
                Voice Your{" "}
                <span className="text-indigo-400 relative">
                  {text}
                  <span className="absolute top-0 right-[-4px] h-full w-[4px] bg-indigo-400 animate-blink"></span>
                </span>
                <span className="sr-only">Vision</span>
              </h1>

              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className={`text-gray-300 text-lg mb-8 max-w-xl ${!showImage ? "mx-auto" : ""}`}
              >
                Propose. Vote. Decide. A civic platform built for every community.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.6 }}
                className={`flex flex-col sm:flex-row gap-4 ${showImage ? "justify-start" : "justify-center"}`}
              >
                <Link href="/login" passHref>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.98 }}
                    className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-8 py-3 rounded-full font-semibold text-lg shadow-lg hover:shadow-indigo-500/20 transition-all duration-300"
                  >
                    Get Started
                  </motion.button>
                </Link>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-8 py-3 rounded-full font-semibold text-lg hover:bg-white/20 transition-all duration-300"
                >
                  Learn More
                </motion.button>
              </motion.div>
            </motion.div>

            {/* Hero Image */}
            {showImage && (
              <motion.div 
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="relative z-10 w-full md:w-1/2 max-w-md mx-auto"
              >
                <div className="relative w-full h-[350px] rounded-2xl overflow-hidden border border-white/10 shadow-xl shadow-indigo-500/10">
                  <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/20 to-purple-600/20 backdrop-blur-sm z-10"></div>
                  
                  {/* Community visualization */}
                  <div className="absolute inset-0 z-20 flex items-center justify-center">
                    <div className="relative w-[250px] h-[250px] flex items-center justify-center">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-[150px] h-[150px] rounded-full border border-white/20 flex items-center justify-center text-white text-xl font-bold">
                          <div className="text-center">
                            <div className="text-3xl font-bold">20k+</div>
                            <div className="text-sm opacity-80">Communities</div>
                          </div>
                        </div>
                      </div>
                      
                      {/* Orbiting profile pictures */}
                      <motion.div 
                        className="absolute w-10 h-10 rounded-full bg-white/90 shadow-lg overflow-hidden border-2 border-indigo-300"
                        style={{ top: '10%', left: '75%' }}
                        animate={{ rotate: 360 }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                      />
                      <motion.div 
                        className="absolute w-8 h-8 rounded-full bg-white/90 shadow-lg overflow-hidden border-2 border-purple-300"
                        style={{ top: '75%', left: '20%' }}
                        animate={{ rotate: 360 }}
                        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                      />
                      <motion.div 
                        className="absolute w-12 h-12 rounded-full bg-white/90 shadow-lg overflow-hidden border-2 border-indigo-300"
                        style={{ top: '30%', left: '10%' }}
                        animate={{ rotate: 360 }}
                        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                      />
                      <motion.div 
                        className="absolute w-9 h-9 rounded-full bg-white/90 shadow-lg overflow-hidden border-2 border-purple-300"
                        style={{ top: '65%', left: '80%' }}
                        animate={{ rotate: 360 }}
                        transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>
        
        {/* Bottom logos/partners section like in the image */}
        <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-8 opacity-50 mt-12">
          <div className="text-xs text-white/50">Trusted by communities worldwide</div>
        </div>
      </div>
    </section>
  );
}
