import { createBrowserRouter } from "react-router";
import { RootLayout } from "./layouts/RootLayout";
import { DashboardLayout } from "./layouts/DashboardLayout";
import { LoginPage } from "./pages/LoginPage";
import { SignupPage } from "./pages/SignupPage";
import { AdminDashboard } from "./pages/admin/AdminDashboard";
import { StudentManagement } from "./pages/admin/StudentManagement";
import { FacultyManagement } from "./pages/admin/FacultyManagement";
import { TimetablePage } from "./pages/admin/TimetablePage";
import { AttendancePage } from "./pages/admin/AttendancePage";
import { AnalyticsPage } from "./pages/admin/AnalyticsPage";
import { ChatbotPage } from "./pages/admin/ChatbotPage";
import { StudentDashboard } from "./pages/student/StudentDashboard";
import { FacultyDashboard } from "./pages/faculty/FacultyDashboard";
import { FacultyTimetable } from "./pages/faculty/FacultyTimetable";
import { StudentList } from "./pages/faculty/StudentList";
import { PerformancePrediction } from "./pages/admin/PerformancePrediction";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      { index: true, element: <LoginPage /> },
      { path: "login", element: <LoginPage /> },
      { path: "signup", element: <SignupPage /> },
    ],
  },
  {
    path: "/admin",
    element: <DashboardLayout role="admin" />,
    children: [
      { index: true, element: <AdminDashboard /> },
      { path: "students", element: <StudentManagement /> },
      { path: "faculty", element: <FacultyManagement /> },
      { path: "timetable", element: <TimetablePage /> },
      { path: "attendance", element: <AttendancePage /> },
      { path: "analytics", element: <AnalyticsPage /> },
      { path: "performance", element: <PerformancePrediction /> },
      { path: "chatbot", element: <ChatbotPage /> },
    ],
  },
  {
    path: "/student",
    element: <DashboardLayout role="student" />,
    children: [
      { index: true, element: <StudentDashboard /> },
      { path: "chatbot", element: <ChatbotPage /> },
    ],
  },
  {
    path: "/faculty",
    element: <DashboardLayout role="faculty" />,
    children: [
      { index: true, element: <FacultyDashboard /> },
      { path: "timetable", element: <FacultyTimetable /> },
      { path: "students", element: <StudentList /> },
      { path: "attendance", element: <AttendancePage /> },
      { path: "chatbot", element: <ChatbotPage /> },
    ],
  },
]);
