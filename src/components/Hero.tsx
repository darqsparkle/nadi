import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useEffect } from "react";
import zodiacWheel from "@/assets/zodiac-wheel.jpg";
import gurujiImage from "@/assets/guruji-swamy.jpg";
import HeroAbout from "./HeroAbout";
import { useNavigate } from "react-router-dom";

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const slides = [
    {
      id: 1,
      title: "Guruji Swamy",
      subtitle: "Famous Nadi Astrologer In Pune",
      description: "Guruji Swamy is one of famous nadi astrologer in Pune",
      label: "Chief Nadi Astrologer"
    },
    {
      id: 2,
      title: "Guruji Swamy", 
      subtitle: "Best Nadi Astrologer In Pune",
      description: "Guruji Swamy is one of best nadi astrologer in Pune",
      label: "Expert Nadi Reader"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const navigate = useNavigate();

  const handleAppointment = () => {
    navigate("/process"); // navigates to /about
  };

  return (
    <>
    <section id="home" className="relative min-h-screen cosmic-bg flex items-center overflow-hidden">
      <div className="container mx-auto px-4 py-12 lg:py-20">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center min-h-[80vh]">
          {/* Left Content */}
          
          <div className="lg:col-span-5 text-center lg:text-left order-2 lg:order-1 space-y-8">
            <div className="space-y-6">
              <div className="space-y-4">
                <span className="inline-block px-6 py-3 bg-primary/20 text-primary rounded-full text-sm font-medium border border-primary/30 uppercase tracking-wide">
                  {slides[currentSlide].label}
                </span>
                <h1 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight">
                  <span className="text-primary block text-2xl md:text-3xl lg:text-4xl xl:text-5xl">{slides[currentSlide].title}</span>
                  <span className="text-foreground block text-xl md:text-2xl lg:text-3xl xl:text-4xl mt-2 font-normal">
                    {slides[currentSlide].subtitle}
                  </span>
                </h1>
              </div>
              
              <p className="text-lg lg:text-xl text-muted-foreground max-w-md mx-auto lg:mx-0 leading-relaxed">
                {slides[currentSlide].description}
              </p>

              <div className="pt-4">
                <Button 
                  onClick={handleAppointment}
                  size="lg" 
                  className="bg-gradient-to-r from-primary to-accent hover:from-accent hover:to-primary text-primary-foreground font-semibold px-10 py-4 text-base uppercase tracking-wide shadow-lg hover:shadow-xl transition-all duration-300 rounded-full"
                >
                  Book Your Appointment
                </Button>
              </div>
            </div>

            {/* Slide Navigation */}
            <div className="flex items-center justify-center lg:justify-start gap-6 pt-8">
              <Button
                variant="outline"
                size="sm"
                onClick={prevSlide}
                className="border-primary/40 hover:bg-primary/20 text-primary px-4 py-2 uppercase text-sm font-medium"
              >
                <ChevronLeft className="h-4 w-4 mr-1" />
                PREV
              </Button>
              
              <div className="flex gap-3">
                {slides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`w-10 h-10 rounded-full border-2 transition-all duration-300 text-sm font-bold ${
                      index === currentSlide 
                        ? 'bg-primary border-primary text-primary-foreground shadow-lg' 
                        : 'border-primary/40 text-primary hover:border-primary/60 hover:bg-primary/10'
                    }`}
                  >
                    {index + 1}
                  </button>
                ))}
              </div>

              <Button
                variant="outline"
                size="sm"
                onClick={nextSlide}
                className="border-primary/40 hover:bg-primary/20 text-primary px-4 py-2 uppercase text-sm font-medium"
              >
                NEXT
                <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </div>
          </div>

          {/* Right Content - Zodiac Wheel */}
          <div className="lg:col-span-7 flex justify-center lg:justify-end order-1 lg:order-2">
            <div className="relative w-full max-w-lg lg:max-w-2xl">
              <div className="w-full aspect-square relative float-animation">
                <img 
                  src={zodiacWheel} 
                  alt="Zodiac Wheel - Nadi Astrology Chart"
                  className="w-full h-full object-cover rotate-slow shadow-2xl rounded-full"
                  style={{
                    clipPath: 'circle(50% at center)',
                    background: 'transparent'
                  }}
                />
                {/* Enhanced mystical glow effect */}
                <div className="absolute inset-0 bg-gradient-radial from-primary/10 via-transparent to-transparent rounded-full"></div>
                <div className="absolute inset-8 bg-gradient-radial from-accent/8 via-transparent to-transparent rounded-full"></div>
              </div>
              
              {/* Floating Astrologer Image - positioned like original */}
              <div className="absolute bottom-8 left-8 w-20 h-20 lg:w-28 lg:h-28 rounded-full overflow-hidden border-4 border-primary/60 shadow-2xl bg-card">
                <img 
                  src={gurujiImage} 
                  alt="Guruji Swamy - Chief Nadi Astrologer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent"></div>
              </div>

              {/* Additional mystical elements */}
              <div className="absolute top-4 right-4 w-6 h-6 bg-primary/30 rounded-full twinkle-animation"></div>
              <div className="absolute bottom-4 right-12 w-4 h-4 bg-accent/40 rounded-full twinkle-animation" style={{animationDelay: '1.5s'}}></div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-4 h-4 bg-primary/30 rounded-full twinkle-animation"></div>
      <div className="absolute top-40 right-20 w-2 h-2 bg-accent/50 rounded-full twinkle-animation" style={{animationDelay: '1s'}}></div>
      <div className="absolute bottom-40 left-20 w-3 h-3 bg-primary/40 rounded-full twinkle-animation" style={{animationDelay: '2s'}}></div>
      <div className="absolute bottom-20 right-40 w-2 h-2 bg-accent/60 rounded-full twinkle-animation" style={{animationDelay: '3s'}}></div>

      
    </section>
    <HeroAbout />
  </>
  );
};

export default Hero;