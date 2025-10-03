import { ImageWithFallback } from './figma/ImageWithFallback';
import { Users, Lightbulb, Rocket, Heart } from 'lucide-react';

export function About() {
  return (
    <section id="about" className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            About Friend-Stop
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We believe creativity is more fun when shared. Friend-Stop was born from the idea that photo editing 
            shouldn't be a solitary activity—it should bring people together.
          </p>
        </div>

        {/* Story Section */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20">
          <div>
            <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-6">
              Our Story
            </h3>
            <div className="space-y-4 text-gray-600">
              <p>
                It started with a simple observation: everyone's editing the same photos differently, 
                but sharing the results felt disconnected. We wondered—what if the editing process 
                itself could be social and competitive?
              </p>
              <p>
                Friend-Stop transforms photo editing from a solo activity into a collaborative challenge. 
                Whether you're a professional photographer or someone who just loves playing with filters, 
                our platform lets you challenge friends, discover new techniques, and celebrate creativity together.
              </p>
              <p>
                Today, we're building a community where every edit tells a story, every challenge sparks 
                inspiration, and every vote celebrates the unique perspective that each creator brings to 
                the platform.
              </p>
            </div>
          </div>
          
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <ImageWithFallback 
                src="https://images.unsplash.com/photo-1742440710226-450e3b85c100?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFtJTIwY29sbGFib3JhdGlvbiUyMGNyZWF0aXZlJTIwd29ya3NwYWNlfGVufDF8fHx8MTc1ODQ2ODM1OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Creative team collaboration"
                className="w-full h-80 object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-[#4D63DA] rounded-2xl p-6 shadow-xl">
              <div className="text-white text-center">
                <div className="text-2xl font-bold">2024</div>
                <div className="text-sm opacity-90">Founded</div>
              </div>
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div>
          <div className="text-center mb-12">
            <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
              Our Values
            </h3>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do at Friend-Stop
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl mx-auto mb-4 flex items-center justify-center">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-lg font-bold text-gray-900 mb-2">Community First</h4>
              <p className="text-gray-600 text-sm">
                Everything we build strengthens connections between creators and celebrates collaborative creativity.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl mx-auto mb-4 flex items-center justify-center">
                <Lightbulb className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-lg font-bold text-gray-900 mb-2">Creative Freedom</h4>
              <p className="text-gray-600 text-sm">
                We provide powerful tools while keeping the experience intuitive, so creativity flows naturally.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-orange-500 rounded-2xl mx-auto mb-4 flex items-center justify-center">
                <Rocket className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-lg font-bold text-gray-900 mb-2">Innovation</h4>
              <p className="text-gray-600 text-sm">
                We're constantly exploring new ways to make photo editing more social, fun, and accessible.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl mx-auto mb-4 flex items-center justify-center">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-lg font-bold text-gray-900 mb-2">Inclusive Design</h4>
              <p className="text-gray-600 text-sm">
                Our platform welcomes creators of all skill levels and celebrates diverse perspectives.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}