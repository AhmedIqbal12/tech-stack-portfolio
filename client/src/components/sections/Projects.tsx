import React, { useState, useEffect, useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { TiltCard } from "@/components/ui/tilt-card";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

// Images
import healthImg from "@assets/generated_images/futuristic_medical_interface_with_health_data.png";
import agriImg from "@assets/generated_images/smart_agriculture_drone_scanning_fields.png";
import stockImg from "@assets/generated_images/stock_market_holographic_trading_chart.png";
import aiImg from "@assets/generated_images/abstract_neural_network_ai_brain.png";

const projects = [
  {
    title: "AI Health Advisor",
    subtitle: "Multi-Disease Prediction Platform",
    image: healthImg,
    description: "An advanced diagnostic support system using ensemble learning to predict multiple disease risks from patient vitals and history with 94% accuracy.",
    tags: ["Healthcare", "Ensemble Learning", "Python"]
  },
  {
    title: "Smart Crop Yield",
    subtitle: "Computer Vision Agriculture",
    image: agriImg,
    description: "Drone-based computer vision system for early disease detection in crops, optimizing yield and reducing pesticide usage by 40%.",
    tags: ["Computer Vision", "Agriculture", "Edge AI"]
  },
  {
    title: "Stock AI Expert",
    subtitle: "Financial Market Advisor",
    image: stockImg,
    description: "Real-time trading advisor using LSTM networks to analyze market sentiment and technical indicators for high-frequency trading signals.",
    tags: ["FinTech", "LSTM", "Time-series"]
  },
  {
    title: "COVID-19 Early Warning",
    subtitle: "Epidemic Surveillance",
    image: aiImg, // Reusing generic AI img for now
    description: "National-scale surveillance system tracking viral spread patterns using mobility data and SIR modeling for government policy support.",
    tags: ["Epidemiology", "Big Data", "Policy"]
  }
];

export function Projects() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "center", skipSnaps: false });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on("select", onSelect);
    onSelect();
  }, [emblaApi, onSelect]);

  return (
    <section className="py-24 bg-background overflow-hidden">
      <div className="container px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Projects</h2>
          <p className="text-muted-foreground">Innovation applied to real-world challenges.</p>
        </motion.div>

        <div className="relative max-w-6xl mx-auto">
          <div className="overflow-hidden px-4" ref={emblaRef}>
            <div className="flex -ml-4 touch-pan-y">
              {projects.map((project, index) => (
                <div 
                  key={index} 
                  className={`flex-[0_0_100%] md:flex-[0_0_70%] lg:flex-[0_0_60%] min-w-0 pl-4 transition-all duration-500 ${
                    index === selectedIndex ? "scale-100 opacity-100 z-10" : "scale-90 opacity-50 blur-[1px] z-0"
                  }`}
                >
                  <TiltCard 
                    className="h-full w-full rounded-2xl overflow-hidden border border-white/10 bg-card shadow-2xl"
                    intensity={index === selectedIndex ? 10 : 0}
                  >
                    <div className="relative aspect-video group">
                      <img 
                        src={project.image} 
                        alt={project.title} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
                      
                      <div className="absolute bottom-0 left-0 p-8 w-full">
                        <div className="flex flex-wrap gap-2 mb-3">
                          {project.tags.map((tag, i) => (
                            <span key={i} className="px-2 py-1 text-xs rounded bg-white/10 backdrop-blur-md border border-white/10 text-white/80">
                              {tag}
                            </span>
                          ))}
                        </div>
                        <h3 className="text-2xl md:text-3xl font-bold text-white mb-1">{project.title}</h3>
                        <p className="text-lg text-primary/80 font-medium mb-4">{project.subtitle}</p>
                        <p className="text-gray-300 text-sm md:text-base max-w-xl mb-6">
                          {project.description}
                        </p>
                        <Button className="rounded-full bg-white/10 hover:bg-white/20 border-white/10 backdrop-blur-md">
                          View Case Study <ExternalLink className="ml-2 w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </TiltCard>
                </div>
              ))}
            </div>
          </div>
          
          <div className="flex justify-center gap-4 mt-8">
            <Button variant="outline" size="icon" onClick={scrollPrev} className="rounded-full border-white/10 hover:bg-white/5">
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <Button variant="outline" size="icon" onClick={scrollNext} className="rounded-full border-white/10 hover:bg-white/5">
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
