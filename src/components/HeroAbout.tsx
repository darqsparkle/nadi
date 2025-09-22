// src/components/HeroAbout.tsx
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import nadiLeavesImage from "@/assets/nadi-leaves.jpg";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import ImageCubeGallery from "./ImageCubeGallery";
import { BrowserRouter, useNavigate } from "react-router-dom";


const HeroAbout = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

const navigate = useNavigate();

  const handleClick = () => {
    navigate("/about"); // navigates to /about
  };

  return (
    <section className="py-20 cosmic-bg border-t border-primary/20">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Image */}
          <div className="order-2 lg:order-1">
            <Card className="overflow-hidden bg-card/50 backdrop-blur-sm border-primary/20 shadow-xl">
              <CardContent className="p-0">
                <img
                  src={nadiLeavesImage}
                  alt="Ancient Nadi Astrology Palm Leaves"
                  className="w-full h-[400px] object-cover"
                />
              </CardContent>
            </Card>
          </div>

          {/* Right Content */}
          <div className="order-1 lg:order-2 space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold">
              <span className="text-primary">Nadi Astrology</span>{" "}
              <span className="text-foreground">In Pune</span>
            </h2>

            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Guruji Swamy is well known, famous nadi astrologer in Pune as well
                as Vaitheeswaran Koil nadi astrologer. Nadi astrology is one of the
                oldest forms of future prediction in which people can get to know
                about their destiny and solutions for their life problems.
              </p>

              <p>
                People who trust Nadi astrology in Pune and other states of India
                understand this process. The experts of Nadi shastra Pune help people
                know about their future using thumbprints.
              </p>

              <p>
                Even though modern generation people often doubt such practices, once
                they experience Nadi Jyotish, they begin to trust its authenticity.
                This ancient practice has roots in Indian scriptures and manuscripts
                preserved for centuries.
              </p>
            </div>

            <Button
            onClick={handleClick}
              size="lg"
              className="bg-gradient-to-r from-primary to-accent hover:from-accent hover:to-primary 
                         text-primary-foreground font-semibold px-8 py-6 text-lg shadow-lg hover:shadow-xl 
                         transition-all duration-300"
              
            >
              Read More About Nadi Astrology
            </Button>
          </div>
        </div>

        {/* Key Offerings / Achievements */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mt-20 text-center"
        >
          <h3 className="text-3xl md:text-4xl font-bold mb-12 text-primary">
            Our Achievements
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
            <div>
              <p className="text-4xl font-extrabold text-accent">10000+</p>
              <p className="mt-2 text-muted-foreground">Happy Clients</p>
            </div>
            <div>
              <p className="text-4xl font-extrabold text-accent">10+</p>
              <p className="mt-2 text-muted-foreground">Languages Available</p>
            </div>
            <div>
              <p className="text-4xl font-extrabold text-accent">1M+</p>
              <p className="mt-2 text-muted-foreground">Palm Leaf Bundles Available</p>
            </div>
            <div>
              <p className="text-4xl font-extrabold text-accent">20+</p>
              <p className="mt-2 text-muted-foreground">Libraries Available</p>
            </div>
            <div>
              <p className="text-4xl font-extrabold text-accent">500+</p>
              <p className="mt-2 text-muted-foreground">5 Star Ratings on google</p>
            </div>
          </div>
        </motion.div>
      </div>
      <ImageCubeGallery/>
    </section>
  );
};

export default HeroAbout;
