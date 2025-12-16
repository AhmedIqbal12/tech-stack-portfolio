import { useRef, useEffect } from "react";
import { TiltCard } from "@/components/ui/tilt-card";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import heroVideo from "@assets/11_1765887500750.mp4";
import heroImage from "@assets/10_1765887500751.jpeg";
import { motion, useScroll, useTransform } from "framer-motion";

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -100]);

  return (
    <section 
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Video Loop */}
      <div className="absolute inset-0 z-0">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline
          className="w-full h-full object-cover opacity-60"
        >
          <source src={heroVideo} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/40 to-background" />
        <div className="absolute inset-0 bg-black/20" /> {/* Extra darkening for contrast if needed */}
      </div>

      <div className="container relative z-10 px-4 md:px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center pt-20">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-2xl"
        >
          {/* Text is minimal as requested, relying on the video's embedded text or just being subtle */}
          <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-6 sr-only">
            AI Engineer & Data Scientist
          </h1>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <TiltCard className="w-auto" intensity={10}>
              <Button size="lg" className="bg-primary/90 hover:bg-primary text-white min-w-[160px] h-12 text-lg rounded-full shadow-[0_0_20px_rgba(124,58,237,0.3)] border border-white/10 backdrop-blur-md">
                View My Work
              </Button>
            </TiltCard>
          </div>
        </motion.div>

        <motion.div 
          style={{ y: y2 }}
          className="relative hidden lg:block"
        >
          <TiltCard intensity={15} className="relative z-10">
            <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-black/20 backdrop-blur-sm">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent mix-blend-overlay z-10" />
              <img 
                src={heroImage} 
                alt="AI Engineer at work" 
                className="w-full h-auto object-cover opacity-90 hover:scale-105 transition-transform duration-700"
              />
            </div>
          </TiltCard>
          
          {/* Floating decorative elements */}
          <motion.div 
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-10 -right-10 w-32 h-32 bg-primary/30 rounded-full blur-3xl" 
          />
          <motion.div 
            animate={{ y: [0, 30, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-10 -left-10 w-40 h-40 bg-indigo-500/20 rounded-full blur-3xl" 
          />
        </motion.div>
      </div>

      <motion.div 
        style={{ opacity: useTransform(scrollY, [0, 100], [1, 0]) }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce text-muted-foreground"
      >
        <ChevronDown size={32} />
      </motion.div>
    </section>
  );
}
