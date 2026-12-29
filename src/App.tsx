import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import Layout from "./components/Layout";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import WorkInProgress from "./pages/WorkInProgress";

const queryClient = new QueryClient();

const unfinishedPages = [
  { path: "/services", title: "Services" },
  { path: "/locations", title: "Locations" },
  { path: "/about", title: "About" },
  { path: "/our-work", title: "Our Work" },
  { path: "/contact", title: "Contact" },
  { path: "/privacy-policy", title: "Privacy Policy" },
  { path: "/terms-of-service", title: "Terms of Service" },
];

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <BrowserRouter>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<Index />} />
              {unfinishedPages.map(({ path, title }) => (
                <Route
                  key={path}
                  path={path}
                  element={<WorkInProgress title={title} />}
                />
              ))}
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
