import React from 'react';
import { Button } from "@/components/ui/button";

const Process = () => {
  const processSteps = [
    {
      step: "01",
      title: "Thumbprint",
      description: "All you need to find your palm leaf is your thumbprint, your gender and your country of birth.",
      icon: "👍"
    },
    {
      step: "02",
      title: "The Search", 
      description: "Depending on the thumbprint pattern, bundles of palm leaves are selected from the palm leaf library.",
      icon: "🔍"
    },
    {
      step: "03",
      title: "Identification",
      description: "In a Zoom call, your palm leaf is identified from the bundles of palm leaves.",
      icon: "📋"
    },
    {
      step: "04",
      title: "The Reading",
      description: "After your palm leaf has been found, the summary of your future life will be read to you.",
      icon: "📜"
    },
    {
      step: "05",
      title: "Remedies & Solutions",
      description: "Receive personalized remedies and spiritual guidance to overcome challenges in your life journey.",
      icon: "✨"
    },
    {
      step: "06",
      title: "Future Guidance",
      description: "Get detailed insights about your future path, career, relationships, and spiritual evolution.",
      icon: "🌟"
    }
  ];

  return (
    <section className="cosmic-bg relative min-h-screen overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-4 h-4 bg-primary/30 rounded-full twinkle-animation"></div>
      <div className="absolute top-40 right-20 w-2 h-2 bg-accent/50 rounded-full twinkle-animation" style={{animationDelay: '1s'}}></div>
      <div className="absolute bottom-40 left-20 w-3 h-3 bg-primary/40 rounded-full twinkle-animation" style={{animationDelay: '2s'}}></div>
      <div className="absolute bottom-20 right-40 w-2 h-2 bg-accent/60 rounded-full twinkle-animation" style={{animationDelay: '3s'}}></div>

      <div className="container mx-auto px-4 py-12 lg:py-20 relative z-10">
        {/* Header Section */}
        <div className="text-center space-y-8 mb-16 lg:mb-24">
          <div className="space-y-6">
            <span className="inline-block px-6 py-3 bg-primary/20 text-primary rounded-full text-sm font-medium border border-primary/30 uppercase tracking-wide">
              Ancient Wisdom Process
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight text-primary">
              The Process
            </h1>
            <p className="text-lg lg:text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
              Finding your palm leaf is a complex process that involves many steps and people. We invite you to 
              feel into this beautiful process, the love and care within it, and how the universe conspired over 
              millennia to help you at this very moment in your life and soul journey.
            </p>
          </div>
        </div>

        {/* Process Steps - One by One */}
        <div className="max-w-4xl mx-auto space-y-8 lg:space-y-12">
          {processSteps.map((step, index) => (
            <div key={index} className="relative">
              {/* Process Card */}
              <div className="bg-card border border-primary/20 rounded-2xl shadow-2xl p-8 lg:p-12 hover:shadow-3xl transition-all duration-300 group">
                <div className="flex flex-col lg:flex-row items-center lg:items-start gap-6 lg:gap-8">
                  {/* Step Number */}
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 lg:w-20 lg:h-20 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center shadow-lg">
                      <span className="text-xl lg:text-2xl font-bold text-primary-foreground">
                        {step.step}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 text-center lg:text-left space-y-4">
                    <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                      <div className="text-4xl lg:text-5xl">{step.icon}</div>
                      <h3 className="text-2xl lg:text-3xl font-bold text-foreground">
                        {step.title}
                      </h3>
                    </div>
                    <p className="text-base lg:text-lg text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Book Appointment Button */}
                  {/* <div className="flex-shrink-0">
                    <Button 
                      size="lg"
                      className="bg-gradient-to-r from-primary to-accent hover:from-accent hover:to-primary text-primary-foreground font-semibold px-8 py-3 text-sm uppercase tracking-wide shadow-lg hover:shadow-xl transition-all duration-300 rounded-full"
                    >
                      Book Appointment
                    </Button>
                  </div> */}
                </div>

                {/* Hover Glow Effect */}
                <div className="absolute inset-0 bg-gradient-radial from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none" />
              </div>

              {/* Connecting Line (except for last item) */}
              {index < processSteps.length - 1 && (
                <div className="flex justify-center py-4">
                  <div className="w-px h-8 bg-gradient-to-b from-primary/40 to-accent/40"></div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Bottom CTA Section */}
        <div className="text-center mt-20 lg:mt-32 space-y-8">
          <div className="space-y-4">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground">
              Ready to Rewrite Your Destiny?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Start your ancient palm leaf reading experience with Guruji Swamy
            </p>
          </div>
          <Button 
            size="lg"
            className="bg-gradient-to-r from-primary to-accent hover:from-accent hover:to-primary text-primary-foreground font-semibold px-12 py-4 text-base uppercase tracking-wide shadow-lg hover:shadow-xl transition-all duration-300 rounded-full"
          >
            Book Your Reading Now
          </Button>
        </div>
      </div>

      <style >{`
        .cosmic-bg {
          background: linear-gradient(135deg, hsl(var(--background)) 0%, hsl(var(--muted)) 100%);
        }
        
        .twinkle-animation {
          animation: twinkle 2s ease-in-out infinite alternate;
        }
        
        .bg-gradient-radial {
          background: radial-gradient(circle, var(--tw-gradient-stops));
        }
        
        @keyframes twinkle {
          from { opacity: 0.3; transform: scale(1); }
          to { opacity: 1; transform: scale(1.2); }
        }
      `}</style>
    </section>
  );
};
export default Process;