import { Instagram, Twitter, Facebook, Mail } from "lucide-react";
import friendstopLogo from "figma:asset/582f650c11fafd067263a8ff81cc4883296c75d9.png";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <img 
                src={friendstopLogo} 
                alt="Friend-Stop Logo" 
                className="w-8 h-8 rounded-full object-cover"
              />
              <h3 className="text-xl font-bold text-white">Friend-Stop</h3>
            </div>
            <p className="text-gray-400 max-w-md mb-6">
              The social photo editing app that turns creativity into friendly competition. 
              Edit together, vote together, grow together.
            </p>
            
            {/* Social Links */}
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-[#4D63DA] transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-[#4D63DA] transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-[#4D63DA] transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-[#4D63DA] transition-colors">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          {/* Product Links */}
          <div>
            <h4 className="font-semibold text-white mb-4">Product</h4>
            <ul className="space-y-2">
              <li><a href="#features" className="hover:text-[#4D63DA] transition-colors">Features</a></li>
              <li><a href="#how-it-works" className="hover:text-[#4D63DA] transition-colors">How it Works</a></li>
              <li><a href="#" className="hover:text-[#4D63DA] transition-colors">Pricing</a></li>
              <li><a href="#" className="hover:text-[#4D63DA] transition-colors">Downloads</a></li>
            </ul>
          </div>
          
          {/* Company Links */}
          <div>
            <h4 className="font-semibold text-white mb-4">Company</h4>
            <ul className="space-y-2">
              <li><a href="#about" className="hover:text-[#4D63DA] transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-[#4D63DA] transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-[#4D63DA] transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-[#4D63DA] transition-colors">Contact</a></li>
            </ul>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2024 Friend-Stop. All rights reserved.
          </p>
          <p className="text-gray-400 text-sm mt-2 md:mt-0">
            Made with ❤️ for creative minds everywhere
          </p>
        </div>
      </div>
    </footer>
  );
}