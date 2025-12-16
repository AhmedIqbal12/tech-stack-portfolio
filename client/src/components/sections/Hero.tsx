import { useRef } from "react";
import { TiltCard } from "@/components/ui/tilt-card";
import { Button } from "@/components/ui/button";
import { ChevronDown, PlayCircle } from "lucide-react";
import heroVideo from "@assets/11_1765887500750.mp4";
import { motion } from "framer-motion";

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section 
      ref={containerRef}
      className="relative min-h-screen flex items-center overflow-hidden bg-background pt-20 md:pt-0"
    >
      {/* Background Ambience - kept subtle */}
      <div className="absolute inset-0 z-0 pointer-events-none">
         <div className="absolute top-0 right-0 w-3/4 h-3/4 bg-primary/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3" />
         <div className="absolute bottom-0 left-0 w-3/4 h-3/4 bg-indigo-900/10 rounded-full blur-[120px] translate-y-1/3 -translate-x-1/3" />
      </div>

      <div className="container relative z-10 px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Left Column: Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1"
          >
            <div className="flex items-center gap-2 mb-6">
              <span className="h-px w-8 bg-primary"></span>
              <span className="text-primary font-mono uppercase tracking-widest text-sm">AI Innovation Partner</span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-8 font-display leading-[1.1]">
              Engineering <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-gray-500">Intelligence.</span>
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-lg mb-10 font-light leading-relaxed">
              We design and deploy autonomous systems that transform complex data into decisive action for health, agriculture, and society.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <TiltCard className="w-auto" intensity={5}>
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-white min-w-[160px] h-14 text-lg rounded-full shadow-[0_0_30px_rgba(124,58,237,0.2)] border border-white/10">
                  Explore Projects
                </Button>
              </TiltCard>
              <Button variant="ghost" size="lg" className="hover:bg-white/5 text-white h-14 text-lg rounded-full gap-2 group">
                <PlayCircle className="w-6 h-6 group-hover:text-primary transition-colors" />
                Watch Showreel
              </Button>
            </div>
          </motion.div>

          {/* Right Column: Video Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="order-1 lg:order-2 relative"
          >
            {/* Decorative Elements around video */}
            <div className="absolute -top-10 -right-10 w-24 h-24 bg-gradient-to-br from-primary to-indigo-600 rounded-full blur-2xl opacity-40 animate-pulse" />
            <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-purple-600 rounded-full blur-3xl opacity-30" />

            <TiltCard intensity={8} className="relative z-10">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-black aspect-[4/3] or aspect-video">
                <video 
                  autoPlay 
                  loop 
                  muted 
                  playsInline
                  className="w-full h-full object-cover"
                >
                  <source src={heroVideo} type="video/mp4" />
                </video>
                {/* No overlay as requested */}
              </div>
            </TiltCard>
          </motion.div>
        </div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce text-muted-foreground hidden md:block"
      >
        <ChevronDown size={24} />
      </motion.div>
    </section>
  );
}
