import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ProfileSetup from "./pages/ProfileSetup";
import Home from "./pages/Home";
import SearchPage from "./pages/SearchPage";
import Dashboard from "./pages/Dashboard";
import NotFound from "./pages/NotFound";
import ResumeUpload from "./ResumeUpload";
import LandingPage from "./pages/landing";
import CompanyPOV from "./pages/CompanyPOV";
import NotificationSettings from "./pages/NotificationSettings";
import NotificationsPage from "./pages/NotificationsPage";
import { SelectionProvider } from "./context/SelectionContext";
import { NotificationProvider } from "./context/NotificationContext";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <NotificationProvider>
      <SelectionProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<LandingPage />} />

              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/profile-setup" element={<ProfileSetup />} />

              <Route path="/home" element={<Home />} />
              <Route path="/search" element={<SearchPage />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/upload" element={<ResumeUpload />} />
              <Route path="/company-pov" element={<CompanyPOV />} />
              <Route path="/notifications" element={<NotificationsPage />} />
              <Route path="/notification-settings" element={<NotificationSettings />} />

              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </SelectionProvider>
    </NotificationProvider>
  </QueryClientProvider>
);

export default App;
