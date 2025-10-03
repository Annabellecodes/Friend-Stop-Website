import { Trophy, Users, Search, Palette, Heart, Zap } from "lucide-react";

export function Features() {
  const features = [
    {
      icon: Trophy,
      title: "Photo Editing Challenges",
      description: "Create exciting editing competitions with friends using multiple photos as rounds.",
      gradient: "from-yellow-400 to-orange-500"
    },
    {
      icon: Users,
      title: "Social Feed & Interactions", 
      description: "Follow friends, like and comment on edits, and repost your favorite creations.",
      gradient: "from-blue-400 to-purple-500"
    },
    {
      icon: Search,
      title: "AI-Powered Search",
      description: "Find specific images across the entire app with intelligent search technology.",
      gradient: "from-purple-400 to-pink-500"
    },
    {
      icon: Palette,
      title: "Professional Editing Tools",
      description: "Access powerful photo editing features to bring your creative vision to life.",
      gradient: "from-pink-400 to-red-500"
    },
    {
      icon: Heart,
      title: "Community Recognition",
      description: "Get featured on the community feed when you win challenges and gain followers.",
      gradient: "from-red-400 to-orange-500"
    },
    {
      icon: Zap,
      title: "Real-time Voting",
      description: "Participate in live voting sessions to determine challenge winners together.",
      gradient: "from-green-400 to-blue-500"
    }
  ];

  return (
    <section id="features" className="py-16 lg:py-24 bg-gradient-to-br from-gray-50 to-blue-50/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Powerful Features for Creators
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Everything you need to create, compete, and connect with a community of passionate photo editors.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div 
                key={index} 
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 group border border-gray-100"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${feature.gradient} p-3 mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-[#4D63DA] transition-colors duration-300">
                  {feature.title}
                </h3>
                
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}