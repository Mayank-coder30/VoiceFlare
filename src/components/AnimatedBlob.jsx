"use client";

export default function AnimatedBlob() {
  return (
    <>
      {/* Main background gradient */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-indigo-100/30 via-purple-500/20 to-indigo-900/80 overflow-hidden">
        {/* Animated blobs for additional depth */}
        <div className="absolute top-[-100px] left-[-100px] w-[600px] h-[600px] bg-pink-300 opacity-20 rounded-full mix-blend-multiply filter blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-[-100px] right-[-100px] w-[500px] h-[500px] bg-indigo-600 opacity-20 rounded-full mix-blend-multiply filter blur-3xl animate-pulse-slow"></div>
        <div className="absolute top-[30%] right-[20%] w-[300px] h-[300px] bg-purple-400 opacity-10 rounded-full mix-blend-multiply filter blur-2xl animate-float"></div>
        <div className="absolute bottom-[20%] left-[15%] w-[250px] h-[250px] bg-indigo-300 opacity-10 rounded-full mix-blend-multiply filter blur-xl animate-float"></div>
      </div>
      
      {/* Optional mesh gradient overlay */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-purple-900/5 to-indigo-950/30 opacity-70"></div>
    </>
  );
}
