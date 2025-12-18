
import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, Bell, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ThemeToggle } from "./ThemeToggle";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <header className="bg-card border-b border-border sticky top-0 z-30">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo and site name */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center">
              <div className="h-10 w-10 bg-medblue-500 rounded-md flex items-center justify-center mr-2">
                <span className="text-white font-bold text-xl">M</span>
              </div>
              <span className="text-xl font-bold text-primary hidden sm:inline-block">MedTime Buddy</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-4">
            <Link to="/" className="text-foreground hover:text-medblue-600 font-medium px-3 py-2 rounded-md">
              Dashboard
            </Link>
            <Link to="/medications" className="text-foreground hover:text-medblue-600 font-medium px-3 py-2 rounded-md">
              Medications
            </Link>
            <Link to="/appointments" className="text-foreground hover:text-medblue-600 font-medium px-3 py-2 rounded-md">
              Appointments
            </Link>
            <Link to="/doctors" className="text-foreground hover:text-medblue-600 font-medium px-3 py-2 rounded-md">
              Doctors
            </Link>
          </nav>

          {/* User Actions */}
          <div className="flex items-center space-x-2">
            <ThemeToggle />
            
            <Button variant="ghost" size="icon" className="text-foreground">
              <Bell className="h-5 w-5" />
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-9 w-9 rounded-full">
                  <Avatar className="h-9 w-9 border border-border">
                    <AvatarFallback className="bg-medblue-100 text-medblue-700">JD</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <User className="mr-2 h-4 w-4" />
                  <span>Profile</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  Log out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Button variant="ghost" size="icon" className="md:hidden" onClick={toggleMenu}>
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="mt-4 pb-3 space-y-2 md:hidden">
            <Link 
              to="/" 
              className="block px-3 py-2 rounded-md text-base font-medium text-foreground hover:text-medblue-600 hover:bg-accent"
              onClick={toggleMenu}
            >
              Dashboard
            </Link>
            <Link 
              to="/medications" 
              className="block px-3 py-2 rounded-md text-base font-medium text-foreground hover:text-medblue-600 hover:bg-accent"
              onClick={toggleMenu}
            >
              Medications
            </Link>
            <Link 
              to="/appointments" 
              className="block px-3 py-2 rounded-md text-base font-medium text-foreground hover:text-medblue-600 hover:bg-accent"
              onClick={toggleMenu}
            >
              Appointments
            </Link>
            <Link 
              to="/doctors" 
              className="block px-3 py-2 rounded-md text-base font-medium text-foreground hover:text-medblue-600 hover:bg-accent"
              onClick={toggleMenu}
            >
              Doctors
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
