import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { ArrowRight, Smartphone } from "lucide-react";

export function CTA() {
  return (
    <section className="py-16 lg:py-24 bg-gradient-to-br from-[#4D63DA] to-[#6B46C1] relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:60px_60px]"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/20 text-white text-sm font-medium mb-6">
            <Smartphone className="w-4 h-4 mr-2" />
            Coming to iOS & Android
          </div>
          
          <h2 className="text-3xl lg:text-5xl font-bold text-white mb-6">
            Ready to Turn Your Photos Into 
            <span className="block">Creative Challenges?</span>
          </h2>
          
          <p className="text-xl text-purple-100 mb-8 max-w-2xl mx-auto">
            Join the waitlist today and be among the first to experience the future of social photo editing.
          </p>
          
          {/* Email Signup */}
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto mb-8">
            <Input 
              type="email" 
              placeholder="Enter your email address" 
              className="flex-1 rounded-full px-6 py-4 bg-white/90 border-0 placeholder:text-gray-500 text-gray-900 focus:bg-white focus:ring-2 focus:ring-white/50"
            />
            <Button className="bg-white text-[#4D63DA] hover:bg-white/90 rounded-full px-8 py-4 font-semibold whitespace-nowrap">
              Get Early Access
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
          
          <div className="flex flex-col sm:flex-row items-center gap-6 justify-center text-purple-100">
            <div className="flex items-center">
              <span className="text-2xl mr-2">🎉</span>
              <span>No credit card required</span>
            </div>
            <div className="flex items-center">
              <span className="text-2xl mr-2">⚡</span>
              <span>Instant access when we launch</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Decorative Elements */}
      <div className="absolute top-10 left-10 w-20 h-20 bg-white/10 rounded-full blur-xl"></div>
      <div className="absolute bottom-10 right-10 w-32 h-32 bg-white/10 rounded-full blur-xl"></div>
    </section>
  );
}