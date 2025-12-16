import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export function Vision() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.5, 1, 0.5]);

  return (
    <section ref={containerRef} className="py-32 bg-background relative overflow-hidden flex items-center justify-center min-h-[60vh]">
      {/* Abstract Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-indigo-900/20 via-background to-background" />
      </div>

      <div className="container px-4 md:px-6 relative z-10 text-center">
        <motion.div 
          style={{ y, opacity }}
          className="max-w-4xl mx-auto space-y-8"
        >
          <h2 className="text-4xl md:text-6xl font-bold font-display tracking-tight leading-tight">
            "We don't just predict the future.<br/>
            <span className="text-gradient">We engineer it.</span>"
          </h2>
          
          <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
          
          <p className="text-xl md:text-2xl text-muted-foreground font-light leading-relaxed max-w-3xl mx-auto">
            Strategic AI implementation requires more than algorithms. It demands a vision for systemic change, 
            ethical responsibility, and robust architecture that stands the test of time.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
