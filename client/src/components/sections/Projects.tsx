import React, { useState, useEffect, useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { TiltCard } from "@/components/ui/tilt-card";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

// Images
import healthImg from "@assets/generated_images/futuristic_medical_interface_with_health_data.png";
import agriImg from "@assets/generated_images/smart_agriculture_drone_scanning_fields.png";
import stockImg from "@assets/generated_images/stock_market_holographic_trading_chart.png";
import aiImg from "@assets/generated_images/abstract_neural_network_ai_brain.png";
import projectImg1 from "@assets/5_1765887500758.jpeg";
import projectImg2 from "@assets/4_1765887500758.jpeg";
import projectImg3 from "@assets/3_1765887500759.jpeg";
import projectImg4 from "@assets/2_1765887500759.jpeg";

// Generate 100+ Mock Projects
const generateProjects = () => {
  const baseProjects = [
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
      image: aiImg,
      description: "National-scale surveillance system tracking viral spread patterns using mobility data and SIR modeling for government policy support.",
      tags: ["Epidemiology", "Big Data", "Policy"]
    },
    {
      title: "Robotic Arm Control",
      subtitle: "Industrial Automation",
      image: projectImg1,
      description: "Reinforcement learning based control system for 6-DOF robotic arms in manufacturing lines.",
      tags: ["Robotics", "RL", "Automation"]
    },
    {
      title: "Smart Meeting Assistant",
      subtitle: "NLP & Transcription",
      image: projectImg2,
      description: "Real-time meeting transcription and summarization tool using Transformer models.",
      tags: ["NLP", "Transformers", "Productivity"]
    },
    {
      title: "Botanical AI",
      subtitle: "Plant Health Monitoring",
      image: projectImg3,
      description: "IoT connected plant monitor with computer vision for leaf health analysis.",
      tags: ["IoT", "Computer Vision", "GreenTech"]
    },
    {
      title: "Lab Automation",
      subtitle: "Research Assistant",
      image: projectImg4,
      description: "Automated data collection and experiment monitoring system for biology labs.",
      tags: ["Automation", "Science", "Data"]
    }
  ];

  const generated = [];
  const domains = ["Healthcare", "Finance", "Agriculture", "Robotics", "Education", "Security", "Retail", "Energy"];
  const techs = ["PyTorch", "TensorFlow", "OpenCV", "React", "Node.js", "AWS", "Docker", "Kubernetes"];

  // Add base projects first
  generated.push(...baseProjects);

  // Generate remaining projects to reach >100
  for (let i = 0; i < 92; i++) {
    const domain = domains[Math.floor(Math.random() * domains.length)];
    const tech = techs[Math.floor(Math.random() * techs.length)];
    generated.push({
      title: `${domain} AI System ${i + 1}`,
      subtitle: `Advanced ${domain} Solution`,
      image: [healthImg, agriImg, stockImg, aiImg][Math.floor(Math.random() * 4)], // Rotate through generated images for placeholders
      description: `A scalable, high-performance AI solution designed for the ${domain} sector, utilizing state-of-the-art ${tech} frameworks.`,
      tags: [domain, tech, "Enterprise"]
    });
  }

  return generated;
};

const projects = generateProjects();

export function Projects() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ 
    loop: true, 
    align: "center", 
    containScroll: "trimSnaps",
    dragFree: false
  }, [
    Autoplay({ delay: 4000, stopOnInteraction: true })
  ]);
  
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
    <section className="py-24 bg-background overflow-hidden relative">
       {/* Background Elements */}
       <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/5 via-background to-background pointer-events-none" />

      <div className="container px-4 md:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 font-display">Global Project Portfolio</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto font-light">
            Over 100+ projects delivered across diverse industries, from prototype to production.
          </p>
        </motion.div>

        <div className="relative max-w-[1400px] mx-auto">
          <div className="overflow-hidden px-4 py-12" ref={emblaRef}>
            <div className="flex -ml-4 touch-pan-y">
              {projects.map((project, index) => {
                const isSelected = index === selectedIndex;
                return (
                  <div 
                    key={index} 
                    className={`flex-[0_0_85%] md:flex-[0_0_60%] lg:flex-[0_0_50%] min-w-0 pl-4 transition-all duration-700 ease-[cubic-bezier(0.25,0.1,0.25,1)] ${
                      isSelected ? "scale-100 opacity-100 z-20" : "scale-[0.85] opacity-40 z-10 grayscale-[50%]"
                    }`}
                  >
                    <TiltCard 
                      className={`h-full w-full rounded-2xl overflow-hidden border bg-card shadow-2xl transition-colors duration-500 ${isSelected ? "border-primary/30 shadow-[0_0_50px_rgba(139,92,246,0.15)]" : "border-white/5"}`}
                      intensity={isSelected ? 10 : 0}
                      glowColor="rgba(139, 92, 246, 0.4)"
                    >
                      <div className="relative aspect-[16/9] group cursor-pointer">
                        <img 
                          src={project.image} 
                          alt={project.title} 
                          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
                        />
                        <div className={`absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent transition-opacity duration-500 ${isSelected ? "opacity-90" : "opacity-60"}`} />
                        
                        <div className={`absolute bottom-0 left-0 p-6 md:p-10 w-full transition-all duration-500 ${isSelected ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0 md:opacity-100 md:translate-y-0"}`}>
                          <div className="flex flex-wrap gap-2 mb-4">
                            {project.tags.map((tag, i) => (
                              <span key={i} className="px-3 py-1 text-xs font-mono uppercase tracking-wider rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-white/90">
                                {tag}
                              </span>
                            ))}
                          </div>
                          <h3 className="text-2xl md:text-4xl font-bold text-white mb-2 font-display tracking-tight">{project.title}</h3>
                          <p className="text-lg text-primary/80 font-medium mb-4">{project.subtitle}</p>
                          <p className={`text-gray-300 text-sm md:text-base max-w-xl mb-8 font-light leading-relaxed ${isSelected ? "line-clamp-none" : "line-clamp-2"}`}>
                            {project.description}
                          </p>
                          <Button className="rounded-full bg-white/10 hover:bg-white/20 border-white/10 backdrop-blur-md px-6">
                            View Case Study <ExternalLink className="ml-2 w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </TiltCard>
                  </div>
                );
              })}
            </div>
          </div>
          
          <div className="absolute top-1/2 -translate-y-1/2 left-4 md:-left-12 z-30">
            <Button variant="outline" size="icon" onClick={scrollPrev} className="rounded-full w-12 h-12 border-white/10 bg-background/50 backdrop-blur-md hover:bg-white/10 hover:border-primary/50 text-white">
              <ChevronLeft className="w-6 h-6" />
            </Button>
          </div>
          <div className="absolute top-1/2 -translate-y-1/2 right-4 md:-right-12 z-30">
            <Button variant="outline" size="icon" onClick={scrollNext} className="rounded-full w-12 h-12 border-white/10 bg-background/50 backdrop-blur-md hover:bg-white/10 hover:border-primary/50 text-white">
              <ChevronRight className="w-6 h-6" />
            </Button>
          </div>

          <div className="flex justify-center mt-8 gap-2">
            {projects.slice(0, 10).map((_, i) => ( /* Only show first 10 dots */
              <button
                key={i}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  i === selectedIndex ? "w-8 bg-primary" : "bg-white/20 hover:bg-white/40"
                }`}
                onClick={() => emblaApi?.scrollTo(i)}
              />
            ))}
            <span className="text-xs text-muted-foreground self-center ml-2">+{projects.length - 10} more</span>
          </div>
        </div>
      </div>
    </section>
  );
}
