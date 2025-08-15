
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Pages
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import TechSection from "./pages/TechSection";
import FreelanceSection from "./pages/FreelanceSection";
import FreelancersSection from "./pages/FreelancersSection";
import ResearchSection from "./pages/ResearchSection";
import CollabSection from "./pages/CollabSection";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      {/* Toast Notifications */}
      <Toaster />
      <Sonner />

      {/* Routing */}
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />

          {/* Main Sections */}
          <Route path="/tech-hub" element={<TechSection />} />
          <Route path="/freelance-opportunity" element={<FreelanceSection />} />
          <Route path="/freelancers" element={<FreelancersSection />} />
          <Route path="/research-hub" element={<ResearchSection />} />
          <Route path="/collab-hub" element={<CollabSection />} />

          {/* Catch-all */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
