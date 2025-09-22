import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, Star, Users, Video, Phone } from "lucide-react";

const Services = () => {
  const predictionTypes = [
    {
      icon: <Star className="h-8 w-8" />,
      title: "Sivanadi",
      subtitle: "Written by Sivavakkiyar",
      features: ["Leaves Rare to Find", "Customers Favorite"],
      description: "Exclusive predictions from the rare Sivanadi leaves written by the great sage Sivavakkiyar."
    },
    {
      icon: <BookOpen className="h-8 w-8" />,
      title: "Agasthya Nadi",
      subtitle: "Written by Agasthyar",
      features: ["Cost Effective", "Much Older Leaves"],
      description: "Traditional Nadi readings from the ancient Agasthya manuscripts."
    }
  ];

  const predictionMethods = [
    {
      icon: <Users className="h-8 w-8" />,
      title: "Live Reading",
      description: "Prediction done one on one with an experienced astrologer in your nearest branch and will be given a copy of your birth chart and Audio CD of the prediction.",
      features: ["Personal Consultation", "Birth Chart Copy", "Audio Recording", "Expert Guidance"],
      buttonText: "Book Live Reading",
      buttonType: "single"
    },
    {
      icon: <Video className="h-8 w-8" />,
      title: "Online Video Reading",
      description: "Get your Nadi reading from the comfort of your home through a secure video call with our expert astrologers. Receive digital copies of all documents.",
      features: ["Video Consultation", "Digital Charts", "Screen Recording", "Global Access"],
      buttonText: "Book Video Reading",
      buttonType: "single"
    },
    {
      icon: <Phone className="h-8 w-8" />,
      title: "Phone & Email Reading",
      description: "Choose between a detailed phone consultation or comprehensive email reading with complete analysis and remedies sent to your inbox.",
      features: ["Phone Consultation", "Email Analysis", "Detailed Report", "Follow-up Support"],
      buttonText: ["Book Phone Reading", "Request Email Reading"],
      buttonType: "double"
    }
  ];

  return (
    <section id="services" className="py-20 cosmic-bg">
      <div className="container mx-auto px-4">
        {/* Prediction Types */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-foreground">Prediction Can Be </span>
            <span className="text-primary">Pursued In</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Choose from our authentic Nadi astrology services based on ancient manuscripts
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-20">
          {predictionTypes.map((service, index) => (
            <Card key={index} className="bg-card/30 gap-8 backdrop-blur-sm border-primary/20 hover:border-primary/40 transition-all duration-300 hover:shadow-lg group">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <div className="text-primary-foreground">
                    {service.icon}
                  </div>
                </div>
                
                <h3 className="text-2xl font-bold text-foreground mb-2">{service.title}</h3>
                <p className="text-primary font-medium mb-4">{service.subtitle}</p>
                <p className="text-muted-foreground mb-6">{service.description}</p>
                
                <div className="space-y-2 mb-6">
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center justify-center gap-2">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <span className="text-sm text-muted-foreground">{feature}</span>
                    </div>
                  ))}
                </div>

                <Button 
                  variant="outline"
                  className="border-primary/50 text-primary hover:bg-primary/10 w-full"
                >
                  View Fees Details
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Prediction Methods */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-foreground">Get Prediction </span>
            <span className="text-primary">By</span>
          </h2>
        </div>

        <div className="max-w-4xl mx-auto flex flex-col gap-8">
          {predictionMethods.map((method, index) => (
            <Card key={index} className="bg-card/30 backdrop-blur-sm border-primary/20 hover:border-primary/40 transition-all duration-300">
              <CardContent className="p-8 md:p-12">
                <div className="flex flex-col md:flex-row items-center gap-8">
                  <div className="w-20 h-20 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center flex-shrink-0">
                    <div className="text-primary-foreground">
                      {method.icon}
                    </div>
                  </div>
                  
                  <div className="flex-1 text-center md:text-left">
                    <h3 className="text-3xl font-bold text-foreground mb-4">{method.title}</h3>
                    <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
                      {method.description}
                    </p>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                      {method.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-primary rounded-full"></div>
                          <span className="text-sm text-muted-foreground">{feature}</span>
                        </div>
                      ))}
                    </div>

                    {/* Conditional Button Rendering */}
                    {method.buttonType === "single" ? (
                      <Button 
                        size="lg"
                        className="bg-gradient-to-r from-primary to-accent hover:from-accent hover:to-primary text-primary-foreground font-semibold px-8 py-6 text-lg shadow-lg hover:shadow-xl transition-all duration-300"
                      >
                        {method.buttonText}
                      </Button>
                    ) : (
                      <div className="flex flex-col sm:flex-row gap-4">
                        <Button 
                          size="lg"
                          className="bg-gradient-to-r from-primary to-accent hover:from-accent hover:to-primary text-primary-foreground font-semibold px-8 py-6 text-lg shadow-lg hover:shadow-xl transition-all duration-300"
                        >
                          {method.buttonText[0]}
                        </Button>
                        <Button 
                          variant="outline"
                          size="lg"
                          className="border-primary/50 text-primary hover:bg-primary/10 px-8 py-6 text-lg font-semibold"
                        >
                          {method.buttonText[1]}
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <Card className="bg-gradient-to-r from-primary/10 to-accent/10 border-primary/30">
            <CardContent className="p-8 md:p-12">
              <h3 className="text-3xl font-bold text-foreground mb-4">
                Ready to Discover Your Future?
              </h3>
              <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
                Connect with our expert Nadi astrologers and unlock the secrets written in your palm leaves
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  size="lg"
                  className="bg-gradient-to-r from-primary to-accent hover:from-accent hover:to-primary text-primary-foreground font-semibold px-8 py-6 text-lg"
                >
                  Start Your Reading
                </Button>
                <Button 
                  variant="outline"
                  size="lg"
                  className="border-primary/50 text-primary hover:bg-primary/10 px-8 py-6 text-lg"
                >
                  Contact Us
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <style>{`
        .cosmic-bg {
          background: linear-gradient(135deg, hsl(var(--background)) 0%, hsl(var(--muted)) 100%);
        }
      `}</style>
    </section>
  );
};

export default Services;