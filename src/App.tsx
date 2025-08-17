import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import About from "./pages/About";
import Testimonials from "./pages/Testimonials";
import BreedInfo from "./pages/BreedInfo";
import Bulldogs from "./pages/Bulldogs";
import PuppyProfile from "./components/PuppyProfile";
import { PaymentConfirmation } from "./pages/PaymentConfirmation";
import Contact from "./pages/Contact";
import AdoptionProcess from "./pages/AdoptionProcess";
import HealthGuarantee from "./pages/HealthGuarantee";
import Gallery from "./pages/Gallery";
import Blog from "./pages/Blog";
import FAQ from "./pages/FAQ";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<About />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/breed-info" element={<BreedInfo />} />
          <Route path="/bulldogs" element={<Bulldogs />} />
          <Route path="/puppy/:id" element={<PuppyProfile />} />
          <Route path="/payment-confirmation" element={<PaymentConfirmation />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/adoption-process" element={<AdoptionProcess />} />
          <Route path="/health-guarantee" element={<HealthGuarantee />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
