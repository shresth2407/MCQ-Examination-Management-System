import React, { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

// Enhanced animated spinner with gradient effect
const Spinner = () => (
  <div className="relative w-16 h-16 mb-6">
    <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-indigo-500 border-r-purple-500 animate-spin"></div>
    <div className="absolute inset-2 rounded-full border-4 border-transparent border-b-blue-400 border-l-indigo-300 animate-spin-reverse"></div>
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="w-2 h-2 bg-indigo-500 rounded-full animate-ping"></div>
    </div>
  </div>
);

// Progress bar component
const ProgressBar = () => (
  <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden mt-6">
    <div className="h-full bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full animate-progress"></div>
  </div>
);

export default function ExamRedirect() {
  const { examId } = useParams();
  const nav = useNavigate();

  useEffect(() => {
    if (!examId) {
      alert("Invalid exam link");
      return;
    }
    
    localStorage.setItem("currentExamId", examId);
    
    const timer = setTimeout(() => {
      nav("/student/details");
    }, 1800); // Slightly longer delay for better animation visibility

    return () => clearTimeout(timer);
  }, [examId, nav]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex flex-col items-center justify-center p-6 text-center relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-indigo-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      {/* Main content container */}
      <div className="relative z-10 bg-white/80 backdrop-blur-lg p-8 md:p-12 rounded-3xl shadow-2xl border border-white/70 max-w-md w-full transition-all duration-700 ease-out transform hover:scale-[1.02] animate-fade-in-up">
        
        {/* Animated Icon */}
        <div className="flex justify-center">
          <Spinner /> 
        </div>

        <h1 className="text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-indigo-700 to-purple-700 bg-clip-text text-transparent tracking-tight mb-3 animate-pulse">
          Exam Portal
        </h1>

        <p className="text-lg text-slate-600 font-medium mb-2">
          Redirecting to Student Details...
        </p>

        <p className="text-slate-400 mb-6">
          Please wait while we prepare your session.
        </p>

        {/* Progress bar */}
        <ProgressBar />

        {/* Displaying the ID for debugging/context */}
        <div className="mt-6 text-xs text-indigo-400 font-mono bg-indigo-50 py-2 px-3 rounded-lg inline-block">
          Exam ID: {examId || 'Loading...'}
        </div>
      </div>
      
      {/* Footer text */}
      <div className="relative z-10 mt-8 text-sm text-slate-500 animate-fade-in">
        Secure Exam System
      </div>

      {/* Custom animation styles */}
      <style jsx>{`
        @keyframes progress {
          0% { width: 0%; }
          100% { width: 100%; }
        }
        .animate-progress {
          animation: progress 1.8s ease-in-out forwards;
        }
        
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        
        @keyframes fade-in-up {
          0% {
            opacity: 0;
            transform: translateY(20px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.6s ease-out forwards;
        }
        
        @keyframes fade-in {
          0% { opacity: 0; }
          100% { opacity: 1; }
        }
        .animate-fade-in {
          animation: fade-in 1s ease-out 0.5s forwards;
          opacity: 0;
        }
      `}</style>
    </div>
  );
}