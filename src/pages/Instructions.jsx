import React from "react";
import { useNavigate } from "react-router-dom";

/**
 * Instructions Component
 * - Modern, responsive layout with clear warnings.
 * - Retains the original startExam and Fullscreen logic.
 */
export default function Instructions() {
  const nav = useNavigate();

  async function startExam() {
    const examId = localStorage.getItem("currentExamId");

    if (!examId) {
      alert("Exam ID missing! Please start the exam via the link provided.");
      return;
    }

    // ⭐ ENTER FULLSCREEN BEFORE START EXAM (UNCHANGED CORE LOGIC)
    try {
      // Check if fullscreen API is available and request it on the entire document element
      if (document.documentElement.requestFullscreen) {
        await document.documentElement.requestFullscreen();
      }
      // Note: Fullscreen requests must be initiated by a user gesture (like a click)
    } catch (e) {
      console.error("Fullscreen Request Failed:", e);
      // Optional: Inform the user if fullscreen failed but proceed anyway
      alert("Note: Failed to enter Fullscreen mode. Proceeding to exam.");
    }

    // Now go to exam page
    nav(`/start-exam/${examId}`);
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-xl bg-white p-6 md:p-10 rounded-2xl shadow-2xl border border-indigo-100 transition duration-500 ease-in-out transform hover:shadow-3xl">
        
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-extrabold text-indigo-700 mb-2">
            📝 Exam Instructions
          </h2>
          <p className="text-md text-slate-500">Please read carefully before proceeding.</p>
        </div>

        {/* Proctored Warning Section */}
        <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-lg shadow-inner mb-6">
          <p className="text-lg font-bold text-red-700 flex items-center gap-2 mb-2">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.396 16c-.77 1.333.192 3 1.732 3z" /></svg>
            Mandatory Rules (Anti-Cheating)
          </p>
          <p className="font-semibold text-red-900 mb-3">
            **Your exam session is being monitored. Do NOT switch tabs or minimize the window.**
          </p>
          
          <ul className="list-disc list-inside text-red-800 space-y-2 pl-4 text-left text-sm font-medium bg-red-100 p-3 rounded-md">
            <li>Your exam will **auto-submit** immediately if you switch tabs.</li>
            <li>Minimizing the browser window will result in **auto-submission**.</li>
            <li>Exiting full screen mode (e.g., by pressing `Esc`) will also trigger **auto-submission**.</li>
          </ul>
        </div>

        {/* General Instructions (Optional but good for context) */}
        <div className="mt-6 border-t pt-6">
            <h3 className="text-xl font-semibold text-slate-700 mb-3">General Rules</h3>
            <ul className="list-disc list-outside text-slate-600 space-y-2 pl-6 text-left text-base">
                <li>Attempt all questions within the allocated time limit.</li>
                <li>Ensure a stable internet connection before starting.</li>
                <li>Your answers are saved automatically as you proceed.</li>
            </ul>
        </div>


        {/* Start Button */}
        <button 
          className="w-full mt-10 px-8 py-3 bg-indigo-600 text-white font-bold text-lg rounded-xl shadow-lg shadow-indigo-300 hover:bg-indigo-700 transition duration-200 transform active:scale-[0.98] hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-indigo-300"
          onClick={startExam}
        >
          I Understand the Rules & Start Exam
        </button>

      </div>
    </div>
  );
}