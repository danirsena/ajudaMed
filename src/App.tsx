
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout";
import Dashboard from "./pages/Dashboard";
import Medications from "./pages/Medications";
import AddMedication from "./pages/AddMedication";
import Appointments from "./pages/Appointments";
import AddAppointment from "./pages/AddAppointment";
import Doctors from "./pages/Doctors";
import AddDoctor from "./pages/AddDoctor";
import NotFound from "./pages/NotFound";
import { ThemeProvider } from "./hooks/use-theme";

const queryClient = new QueryClient();

const App = () => (
  <ThemeProvider defaultTheme="dark">
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<Dashboard />} />
              <Route path="/medications" element={<Medications />} />
              <Route path="/medications/add" element={<AddMedication />} />
              <Route path="/medications/edit/:id" element={<AddMedication />} />
              <Route path="/appointments" element={<Appointments />} />
              <Route path="/appointments/add" element={<AddAppointment />} />
              <Route path="/appointments/edit/:id" element={<AddAppointment />} />
              <Route path="/doctors" element={<Doctors />} />
              <Route path="/doctors/add" element={<AddDoctor />} />
              <Route path="/doctors/edit/:id" element={<AddDoctor />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </ThemeProvider>
);

export default App;
