import React, { useEffect, useState } from "react";
import api from "../api/http";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

// Enhanced Toast Component
const useToast = () => {
  const toast = (msg, type = "success") => {
    const el = document.createElement("div");
    el.textContent = msg;
    
    // Dynamic styling based on type
    const bgColor = type === "success" 
      ? "rgba(16, 185, 129, 0.95)" 
      : type === "error" 
        ? "rgba(239, 68, 68, 0.95)" 
        : "rgba(59, 130, 246, 0.95)";
    
    Object.assign(el.style, {
      position: "fixed",
      right: "20px",
      bottom: "20px",
      background: bgColor,
      color: "white",
      padding: "14px 20px",
      borderRadius: "12px",
      zIndex: 9999,
      boxShadow: "0 10px 25px rgba(0, 0, 0, 0.2)",
      opacity: "0",
      transition: "all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55)",
      transform: "translateY(20px) scale(0.9)",
      fontSize: "15px",
      fontWeight: "500",
      maxWidth: "320px",
      backdropFilter: "blur(10px)",
    });
    
    document.body.appendChild(el);
    
    // Animate in
    requestAnimationFrame(() => {
      el.style.opacity = "1";
      el.style.transform = "translateY(0) scale(1)";
    });
    
    // Animate out
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transform = "translateY(20px) scale(0.9)";
      setTimeout(() => el.remove(), 400);
    }, 3000);
  };
  return toast;
};

// Enhanced Submissions Modal Component
function SubmissionsModal({
  examTitle,
  subs,
  selectedExamId,
  deleteSubmission,
  onClose,
  exportToExcel,
}) {
  if (!selectedExamId) return null;

  // Close modal when clicking outside
  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm z-50 flex items-center justify-center p-4 transition-opacity duration-300"
      onClick={handleBackdropClick}
    >
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col transform transition-all duration-300 scale-95 animate-scaleIn">
        {/* Modal Header */}
        <header className="p-6 border-b border-gray-200 flex justify-between items-center bg-gradient-to-r from-indigo-50 to-blue-50 rounded-t-2xl">
          <h3 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
            <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Submissions for: <span className="text-indigo-600">{examTitle}</span>
          </h3>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gray-200 transition-colors duration-200"
            aria-label="Close"
          >
            <svg className="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </header>

        {/* Modal Content */}
        <div className="p-6 overflow-y-auto flex-grow">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <div className="text-lg font-medium text-gray-700">
              {subs.length} submission{subs.length !== 1 ? 's' : ''} found
            </div>
            <button
              onClick={exportToExcel}
              className="flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-indigo-600 to-blue-600 text-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5 font-medium"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Export to Excel
            </button>
          </div>

          <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Student</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Score</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Correct</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Submitted</th>
                  <th className="px-6 py-4 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {(subs || []).length === 0 ? (
                  <tr>
                    <td colSpan="5" className="px-6 py-12 text-center text-gray-500">
                      <div className="flex flex-col items-center justify-center">
                        <svg className="w-16 h-16 text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <p className="text-lg font-medium">No submissions found</p>
                        <p className="text-gray-400 mt-1">Students haven't submitted this exam yet</p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  (subs || []).map((s) => {
                    const correct = s.answers?.filter((a) => a.correct).length || 0;
                    return (
                      <tr key={s._id} className="hover:bg-blue-50 transition-colors duration-150">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="flex-shrink-0 h-10 w-10 bg-indigo-100 rounded-full flex items-center justify-center">
                              <span className="text-indigo-800 font-medium">
                                {(s.studentInfo?.name || "N/A").charAt(0)}
                              </span>
                            </div>
                            <div className="ml-4">
                              <div className="text-sm font-medium text-gray-900">
                                {s.studentInfo?.name || "N/A"}
                              </div>
                              <div className="text-sm text-gray-500">
                                {s.studentInfo?.contact || "N/A"}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-lg font-bold text-gray-900">
                            {s.totalMarks ?? 0}<span className="text-gray-400 text-base font-normal">/{s.outOf ?? 0}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="px-3 py-1 inline-flex text-sm leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                            {correct}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {new Date(s.submittedAt).toLocaleDateString()} <span className="text-gray-400">{new Date(s.submittedAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                          <button
                            onClick={() => deleteSubmission(s._id)}
                            className="text-red-600 hover:text-red-900 bg-red-50 hover:bg-red-100 p-2 rounded-full transition-colors duration-200"
                            title="Delete Submission"
                          >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
        
        {/* Modal Footer */}
        <div className="px-6 py-4 bg-gray-50 rounded-b-2xl flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition font-medium"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

// Main Dashboard Component
export default function ExaminerDashboard() {
  const [questions, setQuestions] = useState([]);
  const [activeTab, setActiveTab] = useState("questions"); 
  const [isSubsModalOpen, setIsSubsModalOpen] = useState(false);
  const [examTitleForSubs, setExamTitleForSubs] = useState("");

  const [qForm, setQForm] = useState({
    title: "",
    opt0: "",
    opt1: "",
    opt2: "",
    opt3: "",
    correctIndex: 1, 
    marks: 1,
  });

  const [examForm, setExamForm] = useState({
    title: "",
    durationMinutes: 30,
    questions: [],
  });

  const [exams, setExams] = useState([]);
  const [selectedExamId, setSelectedExamId] = useState(null);
  const [subs, setSubs] = useState([]);
  const [loading, setLoading] = useState(false);
  const toast = useToast(); 

  useEffect(() => {
    load();
  }, []);

  async function load() {
    setLoading(true);
    try {
      const q = await api.get("/questions");
      const e = await api.get("/exams");

      setQuestions(q.data.questions || q.data.q || []);
      setExams(e.data.exams || []);
    } catch (err) {
      console.error("Load error:", err);
      toast("Failed to load data from server", "error");
      setQuestions([]);
      setExams([]);
    } finally {
      setLoading(false);
    }
  }

  async function createQuestion(e) {
    e.preventDefault();
    if (!qForm.title.trim()) return toast("Please enter question title", "error");
    const opts = [qForm.opt0, qForm.opt1, qForm.opt2, qForm.opt3].map((s) =>
      String(s || "").trim()
    );
    if (opts.some((o) => !o)) return toast("Fill all four options", "error");
    
    const submittedIndex = Number(qForm.correctIndex);
    if (submittedIndex < 1 || submittedIndex > 4) return toast("Correct answer index must be between 1 and 4", "error");

    try {
      await api.post("/questions", {
        title: qForm.title,
        options: opts,
        correctIndex: submittedIndex - 1, 
        marks: Number(qForm.marks),
      });

      setQForm({
        title: "",
        opt0: "",
        opt1: "",
        opt2: "",
        opt3: "",
        correctIndex: 1, 
        marks: 1,
      });

      await load();
      toast("Question created successfully");
    } catch (err) {
      console.error("Create question error:", err);
      toast("Failed to create question", "error");
    }
  }

  async function createExam(e) {
    e.preventDefault();
    if (!examForm.title.trim()) return toast("Please enter exam title", "error");
    if (!examForm.questions.length) return toast("Select at least one question", "error");

    try {
      await api.post("/exams", examForm);
      setExamForm({ title: "", durationMinutes: 30, questions: [] });
      await load();
      toast("Exam created successfully");
    } catch (err) {
      console.error("Create exam error:", err);
      toast("Failed to create exam", "error");
    }
  }

  async function deleteExam(id) {
    if (!confirm("Delete exam permanently?")) return;
    try {
      await api.delete(`/exams/${id}`);
      await load();
      toast("Exam deleted successfully");
      if (selectedExamId === id) {
        setSelectedExamId(null);
        setSubs([]);
        setIsSubsModalOpen(false);
      }
    } catch (err) {
      console.error("Delete exam error:", err);
      toast("Failed to delete exam", "error");
    }
  }

  async function loadSubsForExam(id) {
    const exam = exams.find(e => e._id === id);
    if (!exam) return toast("Exam not found", "error");
    
    setExamTitleForSubs(exam.title);
    setSelectedExamId(id);
    setIsSubsModalOpen(true);
    setSubs([]); 
    
    try {
      const res = await api.get(`/exams/${id}/submissions`);
      setSubs(res.data.subs || res.data.submissions || []);
    } catch (err) {
      console.error("Load submissions error:", err);
      toast("Failed to load submissions", "error");
    }
  }

  async function deleteSubmission(id) {
    if (!confirm("Delete this submission?")) return;
    try {
      await api.delete(`/submissions/${id}`);
      await loadSubsForExam(selectedExamId); 
      toast("Submission deleted successfully");
    } catch (err) {
      console.error("Delete submission error:", err);
      toast("Failed to delete submission", "error");
    }
  }

  async function deleteQuestion(id) {
    if (!confirm("Delete this question?")) return;
    try {
      await api.delete(`/questions/${id}`);
      await load();
      toast("Question deleted successfully");
    } catch (err) {
      console.error("Delete question error:", err);
      toast("Failed to delete question", "error");
    }
  }

  function exportToExcel() {
    if (!subs.length) return toast("No submissions available", "error");

    const excelData = subs.map((s) => {
      const correct = s.answers?.filter((a) => a.correct).length || 0;
      const wrong = (s.answers?.length || 0) - correct;

      return {
        Name: s.studentInfo?.name || "N/A",
        Contact: s.studentInfo?.contact || "N/A",
        College: s.studentInfo?.college || "N/A",
        Marks: `${s.totalMarks ?? 0}/${s.outOf ?? 0}`,
        Correct: correct,
        Wrong: wrong,
        SubmittedAt: new Date(s.submittedAt).toLocaleString(),
      };
    });

    const ws = XLSX.utils.json_to_sheet(excelData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Submissions");

    const buf = XLSX.write(wb, { bookType: "xlsx", type: "array" });
    saveAs(new Blob([buf]), `submissions_${selectedExamId}.xlsx`);
    toast("Exported to Excel successfully");
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 md:p-8">
      {/* Header */}
      <header className="max-w-7xl mx-auto mb-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">
              📚 Exam Controller Dashboard
            </h1>
            <p className="text-gray-600 mt-2">Manage questions, exams, and student submissions</p>
          </div>

          <div className="flex items-center gap-4">
            <div
              className={`px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-2 ${
                loading ? "bg-amber-100 text-amber-800" : "bg-emerald-100 text-emerald-800"
              } shadow-sm`}
            >
              <div className={`w-2 h-2 rounded-full ${loading ? "bg-amber-500 animate-pulse" : "bg-emerald-500"}`}></div>
              {loading ? "Loading..." : "Connected"}
            </div>
            <button
              onClick={load}
              className="inline-flex items-center justify-center w-12 h-12 bg-white border border-gray-200 rounded-full text-gray-600 hover:bg-gray-100 transition duration-150 ease-in-out shadow-md hover:shadow-lg"
              title="Refresh Data"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 12m15.356-2H20M4 12V4" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto">
        {/* Tab Navigation */}
        <nav className="flex space-x-1 mb-8 bg-white p-1 rounded-xl shadow-sm">
          <button
            onClick={() => setActiveTab("questions")}
            className={`flex-1 py-3 px-4 text-center rounded-lg font-medium transition-all duration-300 ${
              activeTab === "questions"
                ? "bg-indigo-600 text-white shadow-md"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            <div className="flex items-center justify-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Question Bank ({questions.length})
            </div>
          </button>
          <button
            onClick={() => setActiveTab("exams")}
            className={`flex-1 py-3 px-4 text-center rounded-lg font-medium transition-all duration-300 ${
              activeTab === "exams"
                ? "bg-emerald-600 text-white shadow-md"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            <div className="flex items-center justify-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
              Exam Manager ({exams.length})
            </div>
          </button>
        </nav>

        {/* Content based on Active Tab */}
        {activeTab === "questions" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Create Question Form */}
            <section className="lg:col-span-1">
              <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
                <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <span className="text-indigo-600">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                  </span>
                  Create New Question
                </h2>

                <form onSubmit={createQuestion} className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Question</label>
                    <input
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition duration-200"
                      placeholder="Enter your question"
                      value={qForm.title}
                      onChange={(e) => setQForm({ ...qForm, title: e.target.value })}
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Options</label>
                    <div className="grid grid-cols-2 gap-3">
                      {[0, 1, 2, 3].map((index) => (
                        <div key={index} className="relative">
                          <input
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:ring-1 focus:ring-indigo-500 outline-none transition duration-200"
                            placeholder={`Option ${index + 1}`}
                            value={qForm[`opt${index}`]}
                            onChange={(e) => setQForm({ ...qForm, [`opt${index}`]: e.target.value })}
                            required
                          />
                          <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                            <span className="text-gray-400 text-sm">{index + 1}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Correct Answer</label>
                      <select
                        value={qForm.correctIndex}
                        onChange={(e) => setQForm({ ...qForm, correctIndex: Number(e.target.value) })}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-1 focus:ring-indigo-500 outline-none appearance-none bg-white pr-8 transition duration-200"
                      >
                        <option value={1}>Option 1</option>
                        <option value={2}>Option 2</option>
                        <option value={3}>Option 3</option>
                        <option value={4}>Option 4</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Marks</label>
                      <input
                        type="number"
                        min={1}
                        value={qForm.marks}
                        onChange={(e) => setQForm({ ...qForm, marks: Number(e.target.value) })}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-1 focus:ring-indigo-500 outline-none"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 text-white rounded-lg shadow-md hover:shadow-lg transition duration-200 font-semibold flex items-center justify-center gap-2"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Save Question
                  </button>
                </form>
              </div>
            </section>

            {/* Questions List */}
            <section className="lg:col-span-2">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold text-gray-800">Question Bank</h3>
                <div className="text-sm text-gray-500">{questions.length} questions</div>
              </div>
              
              <div className="space-y-4">
                {(questions || []).length === 0 ? (
                  <div className="p-8 bg-white rounded-2xl shadow-lg text-center border border-gray-100">
                    <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <h3 className="text-lg font-medium text-gray-900 mb-1">No questions yet</h3>
                    <p className="text-gray-500">Create your first question to get started</p>
                  </div>
                ) : (
                  (questions || []).map((q) => (
                    <div
                      key={q._id}
                      className="bg-white rounded-2xl p-5 shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100 flex flex-col sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="flex-1 min-w-0">
                        <div className="text-gray-800 font-semibold text-lg mb-1">
                          {q.title}
                        </div>
                        <div className="flex flex-wrap gap-3 mt-2">
                          <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-indigo-100 text-indigo-800">
                            Correct: {q.options[q.correctIndex]}
                          </span>
                          <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-800">
                            {q.marks} Mark{q.marks !== 1 ? 's' : ''}
                          </span>
                        </div>
                      </div>

                      <div className="mt-4 sm:mt-0 flex-shrink-0">
                        <button
                          onClick={() => deleteQuestion(q._id)}
                          className="px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition duration-150 ease-in-out font-medium flex items-center gap-1"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                          Delete
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </section>
          </div>
        )}

        {activeTab === "exams" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Create Exam Form */}
            <section className="lg:col-span-1">
              <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
                <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <span className="text-emerald-600">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </span>
                  Schedule New Exam
                </h2>

                <form onSubmit={createExam} className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Exam Title</label>
                    <input
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition duration-200"
                      placeholder="Enter exam title"
                      value={examForm.title}
                      onChange={(e) => setExamForm({ ...examForm, title: e.target.value })}
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Duration (minutes)
                    </label>
                    <input
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-1 focus:ring-emerald-500 outline-none"
                      type="number"
                      min={1}
                      value={examForm.durationMinutes}
                      onChange={(e) => setExamForm({ ...examForm, durationMinutes: Number(e.target.value) })}
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Select Questions ({examForm.questions.length} selected)
                    </label>
                    <div className="max-h-64 overflow-y-auto border border-gray-200 rounded-lg p-3 bg-gray-50">
                        {(questions || []).length === 0 ? (
                        <div className="text-gray-500 text-sm py-4 text-center">Create questions first.</div>
                        ) : (
                        <div className="space-y-2">
                            {(questions || []).map((q) => (
                            <label key={q._id} className="flex items-center gap-3 p-3 bg-white rounded-md hover:bg-gray-100 transition cursor-pointer">
                                <input
                                type="checkbox"
                                checked={examForm.questions.includes(q._id)}
                                onChange={() => {
                                    const exists = examForm.questions.includes(q._id);
                                    setExamForm({
                                    ...examForm,
                                    questions: exists ? examForm.questions.filter((id) => id !== q._id) : [...examForm.questions, q._id],
                                    });
                                }}
                                className="w-5 h-5 text-emerald-600 border-gray-300 rounded focus:ring-emerald-500"
                                />
                                <div className="flex-1">
                                  <div className="text-gray-700 text-sm font-medium">{q.title}</div>
                                  <div className="text-xs text-gray-500">{q.marks} mark{q.marks !== 1 ? 's' : ''}</div>
                                </div>
                            </label>
                            ))}
                        </div>
                        )}
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 text-white rounded-lg shadow-md hover:shadow-lg transition duration-200 font-semibold flex items-center justify-center gap-2"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Create Exam
                  </button>
                </form>
              </div>
            </section>

            {/* Exams List */}
            <section className="lg:col-span-2">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold text-gray-800">Active Exams</h3>
                <div className="text-sm text-gray-500">{exams.length} exams</div>
              </div>
              
              <div className="space-y-4">
                {(exams || []).length === 0 ? (
                  <div className="p-8 bg-white rounded-2xl shadow-lg text-center border border-gray-100">
                    <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                    <h3 className="text-lg font-medium text-gray-900 mb-1">No exams scheduled</h3>
                    <p className="text-gray-500">Create your first exam to get started</p>
                  </div>
                ) : (
                  (exams || []).map((ex) => (
                    <div
                      key={ex._id}
                      className="bg-white rounded-2xl p-5 shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100"
                    >
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                        <div className="flex-1 min-w-0">
                          <div className="text-xl text-gray-800 font-bold mb-2">{ex.title}</div>
                          <div className="flex flex-wrap gap-3 mb-3">
                            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                              {ex.durationMinutes} min
                            </span>
                            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-purple-100 text-purple-800">
                              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                              {ex.questions?.length || 0} questions
                            </span>
                          </div>
                          <div className="bg-gray-50 p-3 rounded-lg">
                            <div className="text-xs font-semibold text-gray-500 uppercase mb-1">Student Link</div>
                            <div className="flex items-center">
                              <code className="text-sm text-indigo-600 bg-white px-2 py-1 rounded break-all flex-1">
                                http://localhost:5173/exam/{ex._id}/redirect
                              </code>
                              <button 
                                onClick={() => {
                                  navigator.clipboard.writeText(`http://localhost:5173/exam/${ex._id}/redirect`);
                                  toast("Link copied to clipboard");
                                }}
                                className="ml-2 p-2 text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-full transition-colors"
                                title="Copy link"
                              >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                                </svg>
                              </button>
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
                          <button
                            onClick={() => loadSubsForExam(ex._id)}
                            className="px-5 py-2.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition font-medium shadow-md flex items-center justify-center gap-2"
                          >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                            View Submissions
                          </button>

                          <button
                            onClick={() => deleteExam(ex._id)}
                            className="px-5 py-2.5 bg-red-600 text-white rounded-lg hover:bg-red-700 transition font-medium shadow-md flex items-center justify-center gap-2"
                          >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                            Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </section>
          </div>
        )}
      </main>

      {/* Submissions Modal */}
      <SubmissionsModal
        examTitle={examTitleForSubs}
        subs={subs}
        selectedExamId={selectedExamId}
        deleteSubmission={deleteSubmission}
        onClose={() => setIsSubsModalOpen(false)}
        exportToExcel={exportToExcel}
      />
    </div>
  );
}