import React from "react";

export default function ThankYou() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 p-4">
      <div 
        className="w-full max-w-lg p-10 bg-white rounded-3xl shadow-2xl border border-green-100 text-center transition duration-500 transform hover:scale-[1.02]"
      >
        
        {/* Animated Icon/Header */}
        <div className="text-8xl mb-6 animate-pulse-slow">
            🎉
        </div>
        
        <h1 className="text-4xl md:text-5xl font-extrabold text-green-600 tracking-tight mb-4">
          Thank You!
        </h1>
        
        <p className="text-xl text-slate-700 font-medium mb-2">
          Your exam has been submitted successfully.
        </p>
        
        <p className="text-lg text-slate-500 mt-6 border-t pt-4">
          You may now **safely close this window or tab**.
        </p>

        <button 
            onClick={() => window.close()} 
            className="mt-8 px-8 py-3 bg-slate-800 text-white font-semibold rounded-xl shadow-lg hover:bg-slate-900 transition duration-200 transform active:scale-[0.98] focus:outline-none focus:ring-4 focus:ring-slate-300"
        >
            Close Window
        </button>

      </div>
    </div>
  );
}