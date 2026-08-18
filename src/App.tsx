import Dashboard from "./pages/dashboard/Dashboard"
import Students from "./pages/students/Students"
import Layout from "./layout/Layout"
import PendingStudentVerification from "./pages/students/pendingStudentVerification/PendingStudentVerification"
import StudentDetails from "./pages/students/studenDetails/StudentDetails"
import "./App.css"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Attendance from "./pages/attendance/Attendance"
import Result from "./pages/result/Result"
import Courses from "./pages/courses/Courses"
import Quiz from "./pages/quiz/Quiz"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout/>}>
          <Route index element={<Dashboard />}/>          
          <Route path="dashboard" element={<Dashboard />}/>
          <Route path="students" element={<Students />}/>
          <Route path="students/approve-new-students" element={<PendingStudentVerification />}/>
          <Route path="students/student-details" element={<StudentDetails/>}/>
          <Route path="attendance" element={<Attendance />}/>
          <Route path="result" element={<Result />}/>
          <Route path="courses" element={<Courses />}/>
          <Route path="quiz" element={<Quiz />}/>

        </Route> 
      </Routes>
    </BrowserRouter>
  )
}

export default App