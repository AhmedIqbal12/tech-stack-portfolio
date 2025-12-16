import { TiltCard } from "@/components/ui/tilt-card";
import { motion } from "framer-motion";

export function About() {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      <div className="container px-4 md:px-6">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">About Me</h2>
            
            <TiltCard className="group glass-panel rounded-2xl p-8 md:p-12 border border-white/5 bg-gradient-to-br from-white/5 to-transparent">
              <p className="text-lg md:text-xl text-gray-300 leading-relaxed font-light">
                I am a specialized AI consultant and engineer focused on high-impact solutions in healthcare and agriculture. 
                My approach combines rigorous academic research with practical, scalable engineering. 
                I don't just build models; I build resilient intelligent systems that solve real-world problems.
                Currently bridging the gap between state-of-the-art deep learning and deployed applications in resource-constrained environments.
              </p>
              
              <div className="mt-8 flex gap-4 text-sm text-muted-foreground font-mono">
                <span className="px-3 py-1 rounded-full border border-white/10 bg-white/5">Machine Learning</span>
                <span className="px-3 py-1 rounded-full border border-white/10 bg-white/5">System Design</span>
                <span className="px-3 py-1 rounded-full border border-white/10 bg-white/5">Research</span>
              </div>
            </TiltCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
