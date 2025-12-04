import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Login from "./pages/Login";
import ExaminerDashboard from "./pages/ExaminerDashboard";
import ExamRedirect from "./pages/ExamRedirect";
import StudentDetails from "./pages/StudentDetails";
import Instructions from "./pages/Instructions";
import StudentExam from "./pages/StudentExam";
import ThankYou from "./pages/ThankYou";

export default function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/examiner" element={<ExaminerDashboard />} />
        <Route path="/exam/:examId/redirect" element={<ExamRedirect />} />
        <Route path="/student/details" element={<StudentDetails />} />
        <Route path="/instructions" element={<Instructions />} />
        <Route path="/start-exam/:examId" element={<StudentExam />} />
        <Route path="/thank-you" element={<ThankYou />} />
      </Routes>
    </div>
  );
}
