import { ImageWithFallback } from './figma/ImageWithFallback';
import { Smartphone, Users, Trophy, Star } from "lucide-react";

export function AppShowcase() {
  return (
    <section className="py-16 lg:py-24 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Experience Friend-Stop Everywhere
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            A powerful mobile app designed for creators who want to challenge friends and showcase their editing skills.
          </p>
        </div>
        
        {/* Main App Showcase */}
        <div className="relative max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Phone Mockup */}
            <div className="relative mx-auto lg:mx-0">
              <div className="relative w-80 h-[600px] bg-gradient-to-br from-[#4D63DA] to-[#6B46C1] rounded-[3rem] p-2 shadow-2xl">
                <div className="w-full h-full bg-black rounded-[2.5rem] overflow-hidden">
                  <ImageWithFallback 
                    src="https://images.unsplash.com/photo-1547027072-332f09bd6bb3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydHBob25lJTIwbW9ja3VwJTIwYXBwJTIwaW50ZXJmYWNlfGVufDF8fHx8MTc1ODQwNjc0Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                    alt="Friend-Stop App Interface"
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* Phone Details */}
                <div className="absolute top-6 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-white/30 rounded-full"></div>
                <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-white/30 rounded-full"></div>
              </div>
              
              {/* Floating UI Elements */}
              <div className="absolute -top-4 -right-4 bg-white rounded-2xl p-4 shadow-lg animate-pulse">
                <Trophy className="w-6 h-6 text-yellow-500" />
              </div>
              <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl p-4 shadow-lg animate-pulse delay-300">
                <Users className="w-6 h-6 text-[#4D63DA]" />
              </div>
              <div className="absolute top-1/2 -right-6 bg-white rounded-xl p-3 shadow-lg animate-pulse delay-500">
                <Star className="w-5 h-5 text-pink-500" />
              </div>
            </div>
            
            {/* Features List */}
            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Smartphone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Intuitive Mobile Design</h3>
                  <p className="text-gray-600">Sleek, user-friendly interface optimized for creating and editing on mobile devices.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Social Challenges</h3>
                  <p className="text-gray-600">Connect with friends, create photo editing challenges, and vote on the best creative results.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-orange-500 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Trophy className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Win & Get Featured</h3>
                  <p className="text-gray-600">Showcase your skills, win challenges, and get your edits featured in the community feed.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-8 mt-16">
          <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-purple-500 rounded-2xl mx-auto mb-4 flex items-center justify-center">
              <ImageWithFallback 
                src="https://images.unsplash.com/photo-1663153206192-6d0e4c9570dd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaG9uZSUyMHNjcmVlbiUyMGFwcCUyMGRlc2lnbiUyMGNyZWF0aXZlfGVufDF8fHx8MTc1ODQ5MTQzNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Creative Tools"
                className="w-8 h-8 object-cover rounded"
              />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Creative Tools</h3>
            <p className="text-gray-600">Professional-grade editing tools designed for mobile creativity and quick edits.</p>
          </div>
          
          <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-pink-500 rounded-2xl mx-auto mb-4 flex items-center justify-center">
              <Users className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Social Platform</h3>
            <p className="text-gray-600">Follow friends, discover new creators, and engage with a vibrant editing community.</p>
          </div>
          
          <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-pink-400 to-orange-500 rounded-2xl mx-auto mb-4 flex items-center justify-center">
              <ImageWithFallback 
                src="https://images.unsplash.com/photo-1622549037543-49cf1ca0babc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxtb2JpbGUlMjBhcHAlMjBzb2NpYWwlMjBwbGF0Zm9ybSUyMGVkaXRpbmd8ZW58MXx8fHwxNzU4NDkxNDM5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="AI Search"
                className="w-8 h-8 object-cover rounded"
              />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Smart Search</h3>
            <p className="text-gray-600">AI-powered search to find specific images, creators, and editing styles across the platform.</p>
          </div>
        </div>
      </div>
    </section>
  );
}