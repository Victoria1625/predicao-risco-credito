import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Predict from "./pages/Predict";
import Portfolio from "./pages/Portfolio";
import StressTest from "./pages/StressTest";
import { DashboardLayout } from "./components/layout/DashboardLayout";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        
        {/* Dashboard Routes wrapped in Layout */}
        <Route path="/dashboard" element={<DashboardLayout><Dashboard /></DashboardLayout>} />
        <Route path="/dashboard/predict" element={<DashboardLayout><Predict /></DashboardLayout>} />
        <Route path="/dashboard/portfolio" element={<DashboardLayout><Portfolio /></DashboardLayout>} />
        <Route path="/dashboard/stress-test" element={<DashboardLayout><StressTest /></DashboardLayout>} />
      </Routes>
    </BrowserRouter>
  );
}