import { useRef, useEffect } from "react";
import { TiltCard } from "@/components/ui/tilt-card";
import { Button } from "@/components/ui/button";
import { ArrowRight, ChevronDown } from "lucide-react";
import heroBg from "@assets/generated_images/abstract_neural_network_ai_brain.png";
import { motion } from "framer-motion";

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const shapeRef1 = useRef<HTMLDivElement>(null);
  const shapeRef2 = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      
      const moveX = (clientX - innerWidth / 2) / innerWidth;
      const moveY = (clientY - innerHeight / 2) / innerHeight;

      if (shapeRef1.current) {
        shapeRef1.current.style.transform = `translate(${moveX * 50}px, ${moveY * 50}px)`;
      }
      if (shapeRef2.current) {
        shapeRef2.current.style.transform = `translate(${moveX * -30}px, ${moveY * -30}px)`;
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section 
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroBg} 
          alt="AI Neural Network" 
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/80 to-background" />
      </div>

      {/* Floating 3D Shapes */}
      <div 
        ref={shapeRef1} 
        className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl z-0 pointer-events-none"
      />
      <div 
        ref={shapeRef2} 
        className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl z-0 pointer-events-none"
      />

      <div className="container relative z-10 px-4 md:px-6 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl"
        >
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter mb-6">
            AI Engineer & <br />
            <span className="text-gradient">Data Scientist</span>
          </h1>
          
          <div className="h-1 w-32 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto mb-8 rounded-full" />
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 font-light leading-relaxed">
            Building Intelligent Systems for Health, Agriculture & Society.
            Transforming complex data into actionable insights through advanced machine learning and computer vision.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <TiltCard className="w-auto" intensity={10}>
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white min-w-[160px] h-12 text-lg rounded-full shadow-[0_0_20px_rgba(124,58,237,0.3)] border border-white/10">
                View Projects
              </Button>
            </TiltCard>
            <TiltCard className="w-auto" intensity={10}>
              <Button variant="outline" size="lg" className="bg-transparent hover:bg-white/5 border-white/20 text-white min-w-[160px] h-12 text-lg rounded-full backdrop-blur-sm">
                Contact Me
              </Button>
            </TiltCard>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce text-muted-foreground">
        <ChevronDown size={32} />
      </div>
    </section>
  );
}
