import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { useSelector } from "react-redux";

// Pages
import LandingPage from "./pages/LandingPage";
import Login from "./pages/auth/Login";
import SignUp from "./pages/auth/SignUp";
import Profile from "./pages/Profile";
import Notifications from "./pages/Notifications";

// Layouts
import DashboardLayout from "./components/DashboardLayout";

// Client Pages
import ClientDashboard from "./pages/client/ClientDashboard";
import ClientCases from "./pages/client/ClientCases";
import ClientCaseDetails from "./pages/client/ClientCaseDetails";
import ClientDocuments from "./pages/client/ClientDocuments";
import ClientChat from "./pages/client/ClientChat";
import ClientAIAssistant from "./pages/client/ClientAIAssistant";

// Lawyer Pages
import LawyerDashboard from "./pages/lawyer/LawyerDashboard";
import LawyerCases from "./pages/lawyer/LawyerCases";
import LawyerCaseDetails from "./pages/lawyer/LawyerCaseDetails";
import LawyerDocuments from "./pages/lawyer/LawyerDocuments";
import LawyerClients from "./pages/lawyer/LawyerClients";
import LawyerChat from "./pages/lawyer/LawyerChat";
import LawyerAIAssistant from "./pages/lawyer/LawyerAIAssistant";

// Admin Pages
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminUsers from "./pages/admin/AdminUsers";
import AdminCases from "./pages/admin/AdminCases";

import "./App.css";

// Protected Route Component
const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, token } = useSelector((state) => state.auth);

  if (!token || !user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }

  return children;
};

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />

        {/* Protected Routes - Client */}
        <Route
          path="/client/*"
          element={
            <ProtectedRoute allowedRoles={["client"]}>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route path="dashboard" element={<ClientDashboard />} />
          <Route path="cases" element={<ClientCases />} />
          <Route path="cases/:id" element={<ClientCaseDetails />} />
          <Route path="documents" element={<ClientDocuments />} />
          <Route path="chat" element={<ClientChat />} />
          <Route path="ai-assistant" element={<ClientAIAssistant />} />
        </Route>

        {/* Protected Routes - Lawyer */}
        <Route
          path="/lawyer/*"
          element={
            <ProtectedRoute allowedRoles={["lawyer"]}>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route path="dashboard" element={<LawyerDashboard />} />
          <Route path="cases" element={<LawyerCases />} />
          <Route path="cases/:id" element={<LawyerCaseDetails />} />
          <Route path="documents" element={<LawyerDocuments />} />
          <Route path="clients" element={<LawyerClients />} />
          <Route path="chat" element={<LawyerChat />} />
          <Route path="ai-assistant" element={<LawyerAIAssistant />} />
        </Route>

        {/* Protected Routes - Admin */}
        <Route
          path="/admin/*"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="cases" element={<AdminCases />} />
        </Route>

        {/* Common Protected Routes */}
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route path="" element={<Profile />} />
        </Route>

        <Route
          path="/notifications"
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route path="" element={<Notifications />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
