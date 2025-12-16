import { TiltCard } from "@/components/ui/tilt-card";
import { motion } from "framer-motion";
import { Brain, Database, Eye, Server, Cpu, Globe } from "lucide-react";

const skills = [
  {
    category: "AI & Machine Learning",
    icon: Brain,
    items: ["Deep Learning", "Transformers", "Reinforcement Learning", "TensorFlow/PyTorch"]
  },
  {
    category: "Data Science",
    icon: Database,
    items: ["Predictive Analytics", "Statistical Modeling", "Data Mining", "Pandas/NumPy"]
  },
  {
    category: "Computer Vision",
    icon: Eye,
    items: ["Object Detection", "Image Segmentation", "Medical Imaging", "OpenCV"]
  },
  {
    category: "Backend & Systems",
    icon: Server,
    items: ["Microservices", "API Design", "Docker/Kubernetes", "Cloud Architecture"]
  },
  {
    category: "Low-Level Programming",
    icon: Cpu,
    items: ["C++ Optimization", "Embedded Systems", "Edge AI Deployment", "CUDA"]
  },
  {
    category: "Networking",
    icon: Globe,
    items: ["Distributed Systems", "IoT Protocols", "Real-time Communication", "Security"]
  }
];

export function Skills() {
  return (
    <section className="py-24 bg-background relative">
      <div className="container px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 font-display">Technical Expertise</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Comprehensive proficiency across the entire AI deployment lifecycle.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <TiltCard 
                className="h-full bg-card/50 border border-white/5 rounded-xl p-6 hover:border-primary/50 transition-colors text-center"
                intensity={5}
              >
                <div className="flex flex-col items-center gap-4 mb-6">
                  <div className="p-4 rounded-full bg-primary/10 text-primary shadow-[0_0_15px_rgba(124,58,237,0.2)]">
                    <skill.icon size={32} />
                  </div>
                  <h3 className="text-xl font-semibold font-display">{skill.category}</h3>
                </div>
                
                <ul className="space-y-3">
                  {skill.items.map((item, i) => (
                    <li key={i} className="text-sm text-gray-400 hover:text-white transition-colors">
                      {item}
                    </li>
                  ))}
                </ul>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
