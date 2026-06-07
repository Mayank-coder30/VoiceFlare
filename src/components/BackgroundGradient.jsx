"use client";

export default function BackgroundGradient() {
  return (
    <>
      {/* Main background gradient - more darkened top-left area */}
      <div className="fixed inset-0 -z-20 bg-gradient-to-br from-indigo-900/80 via-purple-900/40 to-indigo-950/90 overflow-hidden">
        {/* Animated blobs for additional depth - increased opacity for darkness */}
        <div className="fixed top-[-100px] left-[-100px] w-[600px] h-[600px] bg-pink-900 opacity-40 rounded-full mix-blend-multiply filter blur-3xl animate-pulse-slow"></div>
        <div className="fixed bottom-[-100px] right-[-100px] w-[500px] h-[500px] bg-indigo-900 opacity-30 rounded-full mix-blend-multiply filter blur-3xl animate-pulse-slow"></div>
        <div className="fixed top-[30%] right-[20%] w-[300px] h-[300px] bg-purple-900 opacity-20 rounded-full mix-blend-multiply filter blur-2xl animate-float"></div>
        <div className="fixed bottom-[20%] left-[15%] w-[250px] h-[250px] bg-indigo-900 opacity-20 rounded-full mix-blend-multiply filter blur-xl animate-float"></div>
      </div>
      
      {/* Mesh gradient overlay - more darkened */}
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-purple-950/30 to-indigo-950/80 opacity-80"></div>
    </>
  );
}