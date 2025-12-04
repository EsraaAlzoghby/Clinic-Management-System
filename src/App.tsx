import { Toaster } from "./components/ui/toaster";
import { Toaster as Sonner } from "./components/ui/sonner";
import { TooltipProvider } from "./components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import AddPatient from "./pages/assistant/AddPatient";
import WaitingQueue from "./pages/assistant/WaitingQueue";
import PatientQueue from "./pages/doctor/PatientQueue";
import PatientExamination from "./pages/doctor/PatientExamination";
import AdminDashboard from "./pages/admin/AdminDashboard";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/assistant/patients" element={<AddPatient />} />
          <Route path="/assistant/queue" element={<WaitingQueue />} />
          <Route path="/doctor/queue" element={<PatientQueue />} />
          <Route path="/doctor/examination/:patientId" element={<PatientExamination />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
