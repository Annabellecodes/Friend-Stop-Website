import { Button } from "./ui/button";
import { Menu } from "lucide-react";
import friendstopLogo from "figma:asset/582f650c11fafd067263a8ff81cc4883296c75d9.png";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center space-x-3">
          <img 
            src={friendstopLogo} 
            alt="Friend-Stop Logo" 
            className="w-8 h-8 rounded-full object-cover"
          />
          <h1 className="text-xl font-bold text-gray-900">Friend-Stop</h1>
        </div>
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          <a href="#features" className="text-gray-600 hover:text-[#4D63DA] transition-colors">Features</a>
          <a href="#how-it-works" className="text-gray-600 hover:text-[#4D63DA] transition-colors">How it Works</a>
          <a href="#about" className="text-gray-600 hover:text-[#4D63DA] transition-colors">About</a>
        </nav>
        
        <div className="flex items-center space-x-4">
          <Button variant="ghost" className="hidden md:inline-flex">
            Sign In
          </Button>
          <Button className="bg-[#4D63DA] hover:bg-[#4D63DA]/90 rounded-full px-6">
            Join Waitlist
          </Button>
          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </header>
  );
}