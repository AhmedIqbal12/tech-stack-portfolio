import { TiltCard } from "@/components/ui/tilt-card";
import { motion } from "framer-motion";
import img1 from "@assets/stock_images/futuristic_humanoid__34c8c162.jpg";
import img2 from "@assets/stock_images/advanced_ai_laborato_e936c916.jpg";
import img3 from "@assets/stock_images/futuristic_humanoid__aef7d2e9.jpg";

export function About() {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      <div className="container px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-8 font-display">
              Bridging Research & <br/>
              <span className="text-gradient">Real-World Impact</span>
            </h2>
            
            <div className="space-y-6 text-lg text-gray-300 font-light leading-relaxed">
              <p>
                I am a specialized AI consultant and engineer focused on high-impact solutions in healthcare and agriculture. 
                My approach combines rigorous academic research with practical, scalable engineering.
              </p>
              <p>
                Beyond just building models, I architect resilient intelligent systems that solve complex real-world problems.
                Currently bridging the gap between state-of-the-art deep learning and deployed applications in resource-constrained environments.
              </p>
            </div>
            
            <div className="mt-8 flex gap-4 text-sm text-muted-foreground font-mono">
              <span className="px-4 py-2 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 transition-colors cursor-default">Machine Learning</span>
              <span className="px-4 py-2 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 transition-colors cursor-default">System Design</span>
              <span className="px-4 py-2 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 transition-colors cursor-default">Research</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <TiltCard className="col-span-2" intensity={5}>
                <div className="rounded-2xl overflow-hidden border border-white/10 shadow-2xl h-64">
                  <img src={img1} alt="Futuristic Humanoid" className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700" />
                </div>
              </TiltCard>
              <TiltCard intensity={8}>
                <div className="rounded-2xl overflow-hidden border border-white/10 shadow-xl h-48">
                  <img src={img2} alt="AI Lab" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                </div>
              </TiltCard>
              <TiltCard intensity={8}>
                <div className="rounded-2xl overflow-hidden border border-white/10 shadow-xl h-48">
                  <img src={img3} alt="Robot Interaction" className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700" />
                </div>
              </TiltCard>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
