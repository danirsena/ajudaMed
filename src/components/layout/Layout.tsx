
import { Outlet } from "react-router-dom";
import Header from "./Header";
import { Toaster } from "@/components/ui/toaster";

const Layout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="bg-card border-t border-border py-4">
        <div className="container mx-auto px-4">
          <div className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} MedTime Buddy - Your medication and appointment companion
          </div>
        </div>
      </footer>
      <Toaster />
    </div>
  );
};

export default Layout;
