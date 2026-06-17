import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import ProtectedRoute from "./components/common/ProtectedRoute";

import AdminLogin from "./components/admin/AdminLogin";
import AdminLayout from "./components/admin/AdminLayout";
import AdminDashboard from "./components/admin/AdminDashboard";
import ManageAbout from "./components/admin/ManageAbout";
import ManageQualifications from "./components/admin/ManageQualifications";
import ManageSkills from "./components/admin/ManageSkills";
import ManageCertificates from "./components/admin/ManageCertificates";
import ManageProjects from "./components/admin/ManageProjects";
import ManageResume from "./components/admin/ManageResume";
import ManageContact from "./components/admin/ManageContact";
import Messages from "./components/admin/Messages";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/admin/login" element={<AdminLogin />} />

      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<AdminDashboard />} />
        <Route path="about" element={<ManageAbout />} />
        <Route path="qualifications" element={<ManageQualifications />} />
        <Route path="skills" element={<ManageSkills />} />
        <Route path="certificates" element={<ManageCertificates />} />
        <Route path="projects" element={<ManageProjects />} />
        <Route path="resume" element={<ManageResume />} />
        <Route path="contact" element={<ManageContact />} />
        <Route path="messages" element={<Messages />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;
