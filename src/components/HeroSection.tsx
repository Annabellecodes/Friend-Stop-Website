import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { ArrowRight, Play } from "lucide-react";
import { ImageWithFallback } from './figma/ImageWithFallback';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-white via-purple-50/30 to-blue-50/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-24 lg:pt-24 lg:pb-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-[#4D63DA]/10 text-[#4D63DA] text-sm font-medium mb-6">
              🎨 Now in Beta
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Edit, Challenge,
              <span className="block text-[#4D63DA]">Win Together</span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto lg:mx-0">
              Turn photo editing into a social game. Create challenges with friends, vote on the best edits, and share your creativity with the world.
            </p>
            
            {/* Email Signup */}
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto lg:mx-0 mb-8">
              <Input 
                type="email" 
                placeholder="Enter your email" 
                className="flex-1 rounded-full px-6 py-3 border-2 border-gray-200 focus:border-[#4D63DA] focus:ring-0"
              />
              <Button className="bg-[#4D63DA] hover:bg-[#4D63DA]/90 rounded-full px-8 py-3 whitespace-nowrap">
                Get Early Access
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
            
            <div className="flex flex-col sm:flex-row items-center gap-6 justify-center lg:justify-start">
              <Button variant="outline" className="rounded-full border-2 border-gray-200 hover:border-[#4D63DA]">
                <Play className="mr-2 h-4 w-4" />
                Watch Demo
              </Button>
              <div className="text-sm text-gray-500">
                Join <span className="font-semibold text-[#4D63DA]">2,500+</span> creators on the waitlist
              </div>
            </div>
          </div>
          
          {/* Hero Image */}
          <div className="relative">
            <div className="relative mx-auto w-80 h-96 rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-br from-[#4D63DA] to-[#6B46C1] p-1">
              <div className="w-full h-full bg-white rounded-3xl overflow-hidden">
                <ImageWithFallback 
                  src="https://images.unsplash.com/photo-1460132011327-1bcd44f7ae20?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMHBob3RvJTIwZWRpdGluZyUyMGZyaWVuZHMlMjBzb2NpYWx8ZW58MXx8fHwxNzU4NDg5NzM5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Creative photo editing"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            
            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl shadow-lg animate-pulse"></div>
            <div className="absolute -bottom-6 -left-6 w-16 h-16 bg-gradient-to-br from-pink-400 to-purple-500 rounded-2xl shadow-lg animate-pulse delay-300"></div>
            <div className="absolute top-1/2 -right-8 w-12 h-12 bg-gradient-to-br from-green-400 to-blue-500 rounded-xl shadow-lg animate-pulse delay-500"></div>
          </div>
        </div>
      </div>
    </section>
  );
}