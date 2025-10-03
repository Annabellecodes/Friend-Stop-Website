import { Upload, Edit, Vote, Share } from "lucide-react";

export function HowItWorks() {
  const steps = [
    {
      icon: Upload,
      title: "Upload Photos",
      description: "Start a challenge by uploading multiple photos. Each photo becomes a round for friends to edit.",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: Edit,
      title: "Edit Creatively", 
      description: "Friends join and edit each photo in their own unique style using powerful editing tools.",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: Vote,
      title: "Vote for Winners",
      description: "Once all rounds are complete, everyone votes on their favorite edits in a fun voting session.",
      color: "from-pink-500 to-orange-500"
    },
    {
      icon: Share,
      title: "Share & Celebrate",
      description: "Winners get their amazing edits posted to the community feed for everyone to see and celebrate.",
      color: "from-orange-500 to-red-500"
    }
  ];

  return (
    <section id="how-it-works" className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            How Friendstop Works
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Four simple steps to turn your photos into exciting creative challenges with friends.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="text-center group">
                {/* Step Number */}
                <div className="flex items-center justify-center mb-6">
                  <div className="relative">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${step.color} p-1 shadow-lg group-hover:shadow-xl transition-all duration-300`}>
                      <div className="w-full h-full bg-white rounded-xl flex items-center justify-center">
                        <Icon className="w-8 h-8 text-gray-700" />
                      </div>
                    </div>
                    <div className="absolute -top-2 -right-2 w-6 h-6 bg-[#4D63DA] text-white rounded-full flex items-center justify-center text-sm font-bold">
                      {index + 1}
                    </div>
                  </div>
                </div>
                
                {/* Content */}
                <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                <p className="text-gray-600 leading-relaxed">{step.description}</p>
                
                {/* Connector Line (hidden on last item) */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-1/2 w-full h-0.5 bg-gradient-to-r from-gray-200 to-gray-300 transform translate-x-8"></div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}