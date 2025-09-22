import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Appa from "@/assets/apaaa.jpeg";

const About = () => {
  return (
    <section id="about" className="py-20 cosmic-bg">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="order-2 lg:order-1">
            <div className="relative">
              <Card className="overflow-hidden bg-card/50 backdrop-blur-sm border-primary/20">
                <CardContent className="p-0">
                  <img 
                    src={Appa} 
                    alt="Nadi Astrology Palm Leaves - Ancient Sanskrit Manuscripts"
                    className="w-full h-90 object-cover"
                  />
                </CardContent>
              </Card>
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-r from-primary to-accent rounded-full opacity-20 float-animation"></div>
            </div>
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2 space-y-6">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                <span className="text-primary">Nadi Astrology</span>
                <span className="text-foreground"> In Pune</span>
              </h2>
            </div>

            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Guruji Swamy is well known, famous nadi astrologer in Pune as well as vaitheeswaran koil nadi astrologer. 
                Nadi astrology is the oldest form of future prediction in which people can get to know about their future, 
                and sometimes they can also get better answers for their current life problems.
              </p>
              
              <p>
                People who trust Nadi astrology in Pune and other states of India will properly understand this process. 
                Similarly, they also know the requirements to provide for the prediction process. The experts of Nadi shastra 
                Pune will help people know various things about their future with their thumbprints.
              </p>
              
              <p>
                Most modern generation people don't trust these things, but if they once experienced the features of 
                Nadi Jyotish in Pune, they will also trust this future prediction process. This practice of future 
                prediction is from the ancient days of India, and several old scripts are available about this Nasi astrology.
              </p>
            </div>

            <Button 
              size="lg"
              className="bg-gradient-to-r from-primary to-accent hover:from-accent hover:to-primary text-primary-foreground font-semibold px-8 py-6 text-lg shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Read More About Nadi Astrology
            </Button>
          </div>
        </div>
        <br />
        <br />
        <br />
        <br />
        
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="order-2 lg:order-1">
            <div className="relative">
              <Card className="overflow-hidden bg-card/50 backdrop-blur-sm border-primary/20">
                <CardContent className="p-0">
                  <img 
                    src={Appa} 
                    alt="Nadi Astrology Palm Leaves - Ancient Sanskrit Manuscripts"
                    className="w-full h-90 object-cover"
                  />
                </CardContent>
              </Card>
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-r from-primary to-accent rounded-full opacity-20 float-animation"></div>
            </div>
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2 space-y-6">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                <span className="text-primary">Nadi Astrology</span>
                <span className="text-foreground"> In Pune</span>
              </h2>
            </div>

            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Guruji Swamy is well known, famous nadi astrologer in Pune as well as vaitheeswaran koil nadi astrologer. 
                Nadi astrology is the oldest form of future prediction in which people can get to know about their future, 
                and sometimes they can also get better answers for their current life problems.
              </p>
              
              <p>
                People who trust Nadi astrology in Pune and other states of India will properly understand this process. 
                Similarly, they also know the requirements to provide for the prediction process. The experts of Nadi shastra 
                Pune will help people know various things about their future with their thumbprints.
              </p>
              
              <p>
                Most modern generation people don't trust these things, but if they once experienced the features of 
                Nadi Jyotish in Pune, they will also trust this future prediction process. This practice of future 
                prediction is from the ancient days of India, and several old scripts are available about this Nasi astrology.
              </p>
            </div>

            <Button 
              size="lg"
              className="bg-gradient-to-r from-primary to-accent hover:from-accent hover:to-primary text-primary-foreground font-semibold px-8 py-6 text-lg shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Read More About Nadi Astrology
            </Button>
          </div>
        </div>

        {/* Online Services Section */}
        
      </div>
    </section>
  );
};

export default About;