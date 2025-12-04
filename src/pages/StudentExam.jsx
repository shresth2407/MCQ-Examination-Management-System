import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/http";

// Assuming these are external components, we define placeholders here
// In a real project, replace these with your actual component code.

// --- Placeholder for SidebarNav component ---
function SidebarNav({ questions, currentIndex, onJump, answeredMap }) {
  return (
    <div className="w-64 bg-white border-r border-gray-200 p-4 hidden lg:block sticky top-0 h-screen overflow-y-auto shadow-xl">
      <h3 className="text-lg font-bold text-gray-800 mb-4 border-b pb-2">
        Question Pallete
      </h3>
      <div className="flex flex-wrap gap-2">
        {questions.map((q, index) => {
          const status = answeredMap[q._id] !== undefined 
            ? "bg-green-500 text-white shadow-md hover:bg-green-600"
            : (index === currentIndex 
              ? "bg-blue-500 text-white shadow-lg ring-2 ring-blue-300 hover:bg-blue-600"
              : "bg-gray-200 text-gray-800 hover:bg-gray-300");

          return (
            <button
              key={q._id}
              onClick={() => onJump(index)}
              className={`w-10 h-10 rounded-lg font-semibold transition duration-150 transform active:scale-95 ${status}`}
              title={`Question ${index + 1}`}
            >
              {index + 1}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// --- Placeholder for TopBar component ---
function TopBar({ title, timeLeft }) {
  const formatTime = (seconds) => {
    const h = String(Math.floor(seconds / 3600)).padStart(2, '0');
    const m = String(Math.floor((seconds % 3600) / 60)).padStart(2, '0');
    const s = String(seconds % 60).padStart(2, '0');
    return `${h}:${m}:${s}`;
  };

  const isLowTime = timeLeft < 300; // 5 minutes

  return (
    <div className="bg-white border-b border-gray-200 p-4 shadow-lg sticky top-0 z-10 flex flex-col md:flex-row justify-between items-center">
      <h1 className="text-xl font-extrabold text-indigo-700 mb-2 md:mb-0">
        {title}
      </h1>
      <div 
        className={`px-4 py-2 rounded-xl text-lg font-bold transition-colors duration-300 ${
          isLowTime 
            ? 'bg-red-500 text-white shadow-red-300' 
            : 'bg-green-500 text-white shadow-green-300'
        } shadow-md`}
      >
        Time Left: {formatTime(timeLeft)}
      </div>
    </div>
  );
}

// --- Main StudentExam Component ---
export default function StudentExam() {
  const { examId } = useParams();
  const nav = useNavigate();

  const [exam, setExam] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(0);
  const [studentInfo, setStudentInfo] = useState(null);
  const [examStarted, setExamStarted] = useState(false);

  /* ---------------------- LOAD EXAM ---------------------- */
  useEffect(() => {
    const info = JSON.parse(localStorage.getItem("studentInfo"));
    setStudentInfo(info);
    loadExam();
  }, []);

  async function loadExam() {
    try {
      const res = await api.get(`/exams/${examId}`);
      const examData = res.data.exam;
      setExam(examData);

      setTimeLeft(examData.durationMinutes * 60);
      setExamStarted(true);
    } catch (e) {
      console.error("Exam load error", e);
    }
  }

  /* ---------------------- TIMER ---------------------- */
  useEffect(() => {
    if (!timeLeft || !examStarted) return; // Ensure timer only starts after exam is loaded

    const timer = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(timer);
          submitExam(true); // Auto-submit on time out
          return 0;
        }
        return t - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, examStarted]); // Added examStarted to dependency

  /* ---------------------- AUTO-SUBMIT ON TAB SWITCH / MINIMIZE ---------------------- */
  useEffect(() => {
    if (!examStarted) return;

    const autoSubmit = () => {
      // Use a timeout to ensure all cleanup runs before navigation
      setTimeout(() => submitExam(true), 100); 
    };

    // ALT+TAB, minimize, switch window
    window.addEventListener("blur", autoSubmit);

    // Switch tab/visibility change
    const vis = () => {
      if (document.hidden) autoSubmit();
    };
    document.addEventListener("visibilitychange", vis);

    return () => {
      window.removeEventListener("blur", autoSubmit);
      document.removeEventListener("visibilitychange", vis);
    };
  }, [examStarted]);

  /* ---------------------- HANDLE ANSWER ---------------------- */
  function handleSelect(optionIndex) {
    setAnswers({
      ...answers,
      [exam.questions[currentIndex]._id]: optionIndex,
    });
  }

  /* ---------------------- SUBMIT EXAM ---------------------- */
  async function submitExam(auto = false) {
    // Prevent double submission if already submitted
    if (!examStarted) return;
    setExamStarted(false); 

    try {
      // Safe fullscreen exit
      try {
        if (document.exitFullscreen && document.fullscreenElement) {
          await document.exitFullscreen();
        }
      } catch (e) {}

      const formatted = Object.keys(answers).map((qid) => ({
        question: qid,
        selectedIndex: answers[qid],
      }));

      await api.post("/submissions", {
        examId,
        studentInfo,
        answers: formatted,
        autoSubmitted: auto,
      });

      // Show alert if auto-submitted
      if (auto) {
        alert("Your exam was automatically submitted due to violation of exam rules (tab/window switch, or time expiry).");
      }

      nav("/thank-you");
    } catch (err) {
      console.error("Submit Error:", err);
      // Fallback navigation even on error
      nav("/thank-you");
    }
  }

  if (!exam) return <div className="min-h-screen flex items-center justify-center text-xl text-gray-600">Loading Exam...</div>;
  
  const q = exam.questions[currentIndex];
  const totalQuestions = exam.questions.length;
  const isLastQuestion = currentIndex === totalQuestions - 1;
  const currentAnswer = answers[q._id];

  return (
    <div className="flex min-h-screen bg-gray-50">

      {/* SIDEBAR (Question Navigator) - Visible on large screens */}
      <SidebarNav
        questions={exam.questions}
        currentIndex={currentIndex}
        onJump={(i) => setCurrentIndex(i)}
        answeredMap={answers}
      />

      {/* MAIN AREA */}
      <div className="flex-1 flex flex-col">

        {/* TOP BAR */}
        <TopBar title={exam.title} timeLeft={timeLeft} />

        {/* QUESTION CARD */}
        <div className="p-4 md:p-8 flex-1">
          <div className="bg-white p-6 md:p-10 rounded-xl shadow-xl border border-gray-100 h-full">
            
            <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-6">
              <span className="text-indigo-600 mr-2">Q{currentIndex + 1}.</span> 
              {q.title}
            </h2>
            <div className="text-sm font-medium text-gray-500 mb-6">
                (Marks: {q.marks || 1})
            </div>

            {/* Options */}
            <div className="space-y-4">
              {q.options.map((opt, idx) => {
                const isSelected = currentAnswer === idx;
                
                return (
                  <label
                    key={idx}
                    className={`block p-4 border rounded-lg cursor-pointer transition duration-200 shadow-sm 
                      ${isSelected 
                        ? 'bg-blue-50 border-blue-500 text-blue-800 shadow-md ring-2 ring-blue-200' 
                        : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-100'
                      }`}
                  >
                    <input
                      type="radio"
                      name="option"
                      checked={isSelected}
                      onChange={() => handleSelect(idx)}
                      className="w-4 h-4 text-indigo-600 border-gray-300 focus:ring-indigo-500 mr-3"
                    />
                    <span className="text-base font-medium">{opt}</span>
                  </label>
                );
              })}
            </div>

            {/* Navigation Buttons */}
            <div className="mt-8 flex flex-wrap gap-4 items-center justify-between">
              
              <button
                onClick={() => setCurrentIndex(currentIndex - 1)}
                disabled={currentIndex === 0}
                className={`px-6 py-3 rounded-lg font-semibold transition duration-200 transform active:scale-95 ${
                    currentIndex > 0
                    ? 'bg-gray-800 text-white hover:bg-gray-700 shadow-md'
                    : 'bg-gray-300 text-gray-600 cursor-not-allowed'
                }`}
              >
                ← Previous
              </button>
              
              {isLastQuestion ? (
                <button 
                  onClick={() => submitExam(false)} 
                  className="px-8 py-3 bg-green-600 text-white rounded-lg font-bold text-lg hover:bg-green-700 transition duration-200 transform active:scale-95 shadow-xl shadow-green-300"
                >
                  Submit Exam
                </button>
              ) : (
                <button
                  onClick={() => setCurrentIndex(currentIndex + 1)}
                  className="px-6 py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition duration-200 transform active:scale-95 shadow-md ml-auto"
                >
                  Next →
                </button>
              )}
            </div>
            
            {/* Mobile Sidebar Toggle (Optional: for mobile navigation) */}
            <div className="lg:hidden mt-8 text-center">
                <button 
                    onClick={() => alert("Implement a mobile modal for Question Pallete here!")}
                    className="px-4 py-2 bg-indigo-100 text-indigo-600 rounded-lg text-sm font-medium hover:bg-indigo-200 transition"
                >
                    View Question Pallete
                </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}