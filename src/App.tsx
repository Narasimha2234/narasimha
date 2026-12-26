import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { lazy, Suspense } from "react";
import { BrowserRouter, MemoryRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import CaseStudy from "./pages/CaseStudy";
import NotFound from "./pages/NotFound";
import Navigation from "./components/Navigation";
import Footer from "./components/Footer";
import { SkipLink } from "./components/primitives/SkipLink";
import { PageTransition } from "./components/transition/PageTransition";

const queryClient = new QueryClient();

// Token reference page, available only while developing.
const DesignSystem = import.meta.env.DEV ? lazy(() => import("./pages/DesignSystem")) : null;

// `vite build --mode preview` makes a copy that runs from any folder or frame.
const Router = import.meta.env.MODE === "preview" ? MemoryRouter : BrowserRouter;

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <Router>
        <PageTransition>
        <SkipLink />
        <Navigation />
        <main id="main" tabIndex={-1} className="outline-none">
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/work/:slug" element={<CaseStudy />} />
          {DesignSystem && (
            <Route
              path="/design-system"
              element={
                <Suspense fallback={null}>
                  <DesignSystem />
                </Suspense>
              }
            />
          )}
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
        </main>
        <Footer />
        </PageTransition>
      </Router>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
