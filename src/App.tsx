import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ThemeProvider } from "next-themes";
import { RoleProvider } from "./contexts/RoleContext";
import ProtectedRoute from "./components/ProtectedRoute"; // Import this

// Pages
import Login from "./pages/Login";
import Register from "./pages/Register";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

// Student Pages
import BrowseInternships from "./pages/student/BrowseInternships";
import SeniorExperiences from "./pages/student/SeniorExperiences";
import StudentProfile from "./pages/student/StudentProfile";
import ResumeBuilder from "./pages/student/ResumeBuilder";
import InterviewPrep from "./pages/student/InterviewPrep";
import InterviewResults from "./pages/student/InterviewResults";

// Company Pages
import CompanyDashboard from "./pages/company/CompanyDashboard";
import PostInternship from "./pages/company/PostInternship";
import ManageApplications from "./pages/company/ManageApplications";
import CompanyNotifications from "./pages/company/CompanyNotifications";

// Admin Pages
import AdminDashboard from "./pages/admin/AdminDashboard";
import ManageStudents from "./pages/admin/ManageStudents";
import ManageCompanies from "./pages/admin/ManageCompanies";
import SystemSettings from "./pages/admin/SystemSettings";

const queryClient = new QueryClient();

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/" element={<Index />} />
      
      {/* Student Routes - Protected */}
      <Route path="/student/*" element={
        <ProtectedRoute allowedRole="student">
          <Routes>
            <Route path="/" element={<BrowseInternships />} />
            <Route path="experiences" element={<SeniorExperiences />} />
            <Route path="interview-prep" element={<InterviewPrep />} />
            <Route path="interview-results" element={<InterviewResults />} />
            <Route path="profile" element={<StudentProfile />} />
            <Route path="resume" element={<ResumeBuilder />} />
          </Routes>
        </ProtectedRoute>
      } />
      
      {/* Company Routes - Protected */}
      <Route path="/company/*" element={
        <ProtectedRoute allowedRole="company">
          <Routes>
            <Route path="/" element={<CompanyDashboard />} />
            <Route path="post" element={<PostInternship />} />
            <Route path="applications" element={<ManageApplications />} />
            <Route path="notifications" element={<CompanyNotifications />} />
          </Routes>
        </ProtectedRoute>
      } />
      
      {/* Admin Routes - Protected */}
      <Route path="/admin/*" element={
        <ProtectedRoute allowedRole="admin">
          <Routes>
            <Route path="/" element={<AdminDashboard />} />
            <Route path="students" element={<ManageStudents />} />
            <Route path="companies" element={<ManageCompanies />} />
            <Route path="settings" element={<SystemSettings />} />
          </Routes>
        </ProtectedRoute>
      } />
      
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider attribute="class" defaultTheme="light" storageKey="uit-intern-theme" enableSystem={false}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <RoleProvider>
            <AppRoutes />
          </RoleProvider>
        </BrowserRouter>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;