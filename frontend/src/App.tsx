import React from "react";
import { Routes, Route } from "react-router-dom";

import { LandingPage } from "./pages/LandingPage";
import JobsPage from "./pages/JobsPage";
import { JobDetails } from "./pages/JobDetails";

import TermsConditions from "./pages/TermsConditions";
export function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/jobs" element={<JobsPage />} />
      <Route path="/jobs/:id" element={<JobDetails />} />
      <Route
  path="/terms-and-conditions"
  element={<TermsConditions />}
/>
    </Routes>
  );
}