import React from "react";
import { Routes, Route } from "react-router-dom";
import MainLayout from "./components/Layout/MainLayout";
import Dashboard from "./page/Dashboard";
import Teachers from "./page/Teachers";
import Students from "./page/Students";
import Billing from "./page/Billing";
import Settings from "./page/Settings";
import Exams from "./page/Exams";
import Features from "./page/Features";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="teachers" element={<Teachers />} />
        <Route path="students" element={<Students />} />
        <Route path="billing" element={<Billing />} />
        <Route path="settings" element={<Settings />} />
        <Route path="exams" element={<Exams />} />
        <Route path="features" element={<Features />} />
      </Route>
    </Routes>
  );
};

export default App;
