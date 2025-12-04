import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function StudentDetails() {
  const [form, setForm] = useState({ name: "", contact: "", college: "" });
  const [focusedField, setFocusedField] = useState(null);
  const nav = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.name.trim() || !form.contact.trim() || !form.college.trim()) return alert("Please fill all fields");
    
    localStorage.setItem("studentInfo", JSON.stringify(form));
    nav("/instructions");
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900 p-4 perspective-1000 overflow-hidden">
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgdmlld0JveD0iMCAwIDYwIDYwIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIiBkPSJNMzYgMzRjMC0yLjIwOTEzOSAxLjc5MDg2MS00IDQtNCBoMTZjMi4yMDkxMzkgMCA0IDEuNzkwODYxIDQgNHYxNmMwIDIuMjA5MTM5LTEuNzkwODYxIDQtNCA0SDQwYy0yLjIwOTEzOSAwLTQtMS43OTA4NjEtNC00VjM0eiIvPjwvZz48L3N2Zz4=')]"></div>
      </div>

      {/* Floating Orbs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float"></div>
        <div className="absolute top-3/4 left-1/3 w-72 h-72 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float animation-delay-2000"></div>
        <div className="absolute top-1/3 right-1/4 w-56 h-56 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float animation-delay-4000"></div>
        
        {/* Additional decorative elements */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-blue-400/10 to-purple-400/10 rounded-full animate-pulse"></div>
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-black/10 to-transparent"></div>
      </div>

      {/* 3D Card Container */}
      <div className="relative w-full max-w-md transform-style-3d transition-all duration-700 hover:rotate-y-6 hover:rotate-x-3 animate-fade-in-up">
        <div className="relative bg-white/95 backdrop-blur-lg p-8 md:p-12 rounded-3xl shadow-2xl border border-white/30 transform transition-all duration-500 hover:shadow-3xl hover:shadow-blue-500/30">
          
          {/* Glass Effect Overlay */}
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-white/10 to-transparent pointer-events-none"></div>
          
          {/* 3D Effect Elements */}
          <div className="absolute -top-8 -left-8 w-32 h-32 bg-gradient-to-r from-blue-400 to-indigo-400 rounded-full mix-blend-multiply filter blur-2xl opacity-50 animate-pulse"></div>
          <div className="absolute -bottom-8 -right-8 w-40 h-40 bg-gradient-to-r from-indigo-400 to-purple-400 rounded-full mix-blend-multiply filter blur-2xl opacity-50 animate-pulse animation-delay-2000"></div>
          
          {/* Header with Icon */}
          <div className="text-center mb-12 relative z-10">
            <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-full mb-6 shadow-2xl transform transition-transform duration-300 hover:scale-110 animate-bounce-slow">
              <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-700 bg-clip-text text-transparent mb-3 leading-tight">
              Student Information
            </h2>
            <p className="text-lg text-slate-600 font-medium">Enter your details to proceed to the exam</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
            {/* Full Name Input with Floating Label */}
            <div className="relative group">
              <div className={`absolute inset-0 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-2xl blur opacity-0 transition duration-500 ${focusedField === 'name' ? 'opacity-30' : 'group-hover:opacity-30'}`}></div>
              <div className="relative">
                <label className={`absolute left-4 -top-3 text-sm font-semibold transition-all duration-300 bg-white/90 px-2 z-20 ${focusedField === 'name' ? 'text-blue-600 scale-110' : 'text-blue-600'}`}>
                  Full Name
                </label>
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none z-10">
                  <svg className={`h-6 w-6 transition-colors duration-300 ${focusedField === 'name' ? 'text-blue-600 scale-110' : 'text-blue-500'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <input
                  className="w-full pl-12 pr-4 pt-6 pb-3 border-2 border-gray-300 rounded-2xl shadow-sm placeholder-transparent focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none transition duration-300 bg-white/80 backdrop-blur-sm text-lg font-medium"
                  placeholder="Full Name"
                  value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                  type="text"
                  required
                  onFocus={() => setFocusedField('name')}
                  onBlur={() => setFocusedField(null)}
                />
              </div>
            </div>
            
            {/* Contact Input with Floating Label */}
            <div className="relative group">
              <div className={`absolute inset-0 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-2xl blur opacity-0 transition duration-500 ${focusedField === 'contact' ? 'opacity-30' : 'group-hover:opacity-30'}`}></div>
              <div className="relative">
                <label className={`absolute left-4 -top-3 text-sm font-semibold transition-all duration-300 bg-white/90 px-2 z-20 ${focusedField === 'contact' ? 'text-blue-600 scale-110' : 'text-blue-600'}`}>
                  Contact
                </label>
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none z-10">
                  <svg className={`h-6 w-6 transition-colors duration-300 ${focusedField === 'contact' ? 'text-blue-600 scale-110' : 'text-blue-500'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <input
                  className="w-full pl-12 pr-4 pt-6 pb-3 border-2 border-gray-300 rounded-2xl shadow-sm placeholder-transparent focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none transition duration-300 bg-white/80 backdrop-blur-sm text-lg font-medium"
                  placeholder="Contact Number / Email"
                  value={form.contact}
                  onChange={e => setForm({ ...form, contact: e.target.value })}
                  type="text"
                  required
                  onFocus={() => setFocusedField('contact')}
                  onBlur={() => setFocusedField(null)}
                />
              </div>
            </div>

            {/* College Input with Floating Label */}
            <div className="relative group">
              <div className={`absolute inset-0 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-2xl blur opacity-0 transition duration-500 ${focusedField === 'college' ? 'opacity-30' : 'group-hover:opacity-30'}`}></div>
              <div className="relative">
                <label className={`absolute left-4 -top-3 text-sm font-semibold transition-all duration-300 bg-white/90 px-2 z-20 ${focusedField === 'college' ? 'text-blue-600 scale-110' : 'text-blue-600'}`}>
                  College
                </label>
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none z-10">
                  <svg className={`h-6 w-6 transition-colors duration-300 ${focusedField === 'college' ? 'text-blue-600 scale-110' : 'text-blue-500'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <input
                  className="w-full pl-12 pr-4 pt-6 pb-3 border-2 border-gray-300 rounded-2xl shadow-sm placeholder-transparent focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none transition duration-300 bg-white/80 backdrop-blur-sm text-lg font-medium"
                  placeholder="College/Organization Name"
                  value={form.college}
                  onChange={e => setForm({ ...form, college: e.target.value })}
                  type="text"
                  required
                  onFocus={() => setFocusedField('college')}
                  onBlur={() => setFocusedField(null)}
                />
              </div>
            </div>

            {/* Enhanced Submit Button */}
            <div className="relative mt-10">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-2xl blur-lg opacity-70 animate-pulse"></div>
              <button
                className="relative w-full py-5 flex items-center justify-center bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white font-bold text-xl rounded-2xl shadow-2xl transform transition-all duration-300 hover:scale-105 hover:shadow-3xl active:scale-95 focus:outline-none focus:ring-4 focus:ring-blue-300 overflow-hidden group"
                type="submit"
              >
                <span className="relative z-10 flex items-center gap-3">
                  <svg className="w-6 h-6 transform transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                  Save & Continue
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-white/0 to-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </button>
            </div>
          </form>
          
          {/* Footer with Decorative Line */}
          <div className="mt-10 text-center relative z-10">
            <div className="flex items-center justify-center mb-3">
              <div className="h-px bg-gray-300 flex-1"></div>
              <span className="px-4 text-sm text-slate-500 whitespace-nowrap flex items-center gap-2">
                <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                Your information is secure
              </span>
              <div className="h-px bg-gray-300 flex-1"></div>
            </div>
            <p className="text-xs text-slate-400">© 2023 Exam Portal. All rights reserved.</p>
          </div>
        </div>
      </div>
      
      {/* Custom animation styles */}
      <style jsx>{`
        .perspective-1000 {
          perspective: 1000px;
        }
        
        .transform-style-3d {
          transform-style: preserve-3d;
        }
        
        @keyframes float {
          0% { transform: translate(0px, 0px) rotate(0deg); }
          50% { transform: translate(20px, -20px) rotate(5deg); }
          100% { transform: translate(0px, 0px) rotate(0deg); }
        }
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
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
            transform: translateY(30px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
        }
        
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        
        .animate-bounce-slow {
          animation: bounce-slow 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}