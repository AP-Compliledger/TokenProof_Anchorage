import { Routes, Route, Navigate } from "react-router-dom";
import LandingPage from "@/pages/LandingPage";
import Dashboard from "@/pages/Dashboard";
import Proofs from "@/pages/Proofs";
import DecisionPage from "@/pages/DecisionPage";
import PassportPage from "@/pages/PassportPage";
import ExplorerPage from "@/pages/ExplorerPage";
import NetworkPage from "@/pages/NetworkPage";
import TimelinePage from "@/pages/TimelinePage";
import ApiDocsPage from "@/pages/ApiDocsPage";
import SubmitProofPage from "@/pages/SubmitProofPage";
import GovernancePage from "@/pages/GovernancePage";
import NotFound from "@/pages/NotFound";

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/protocol" element={<Dashboard />} />
      <Route path="/proofs" element={<Proofs />} />
      <Route path="/decision" element={<DecisionPage />} />
      <Route path="/passport" element={<PassportPage />} />
      <Route path="/explorer" element={<ExplorerPage />} />
      <Route path="/explorer/:id" element={<ExplorerPage />} />
      <Route path="/timeline" element={<TimelinePage />} />
      <Route path="/network" element={<NetworkPage />} />
      <Route path="/governance" element={<GovernancePage />} />
      <Route path="/api" element={<ApiDocsPage />} />
      <Route path="/submit-proof" element={<SubmitProofPage />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
