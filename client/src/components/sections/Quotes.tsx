import { TiltCard } from "@/components/ui/tilt-card";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import img1 from "@assets/10_1765887500751.jpeg";
import img2 from "@assets/9_1765887500753.jpeg";
import img3 from "@assets/8_1765887500755.jpeg";
import img4 from "@assets/7_1765887500757.jpeg";

const quotes = [
  {
    text: "Artificial Intelligence is not about replacing humans. It's about amplifying human potential to solve the unsolvable.",
    image: img1,
    role: "AI Engineer"
  },
  {
    text: "The true test of an intelligent system is not just accuracy, but its ability to explain its reasoning in a way that builds trust.",
    image: img2,
    role: "Data Scientist"
  },
  {
    text: "In the era of big data, the most valuable currency is clarity. We turn noise into actionable strategic insight.",
    image: img3,
    role: "Consultant"
  },
  {
    text: "Building the future requires a balance of innovation and ethics. We code the values we want to see in the world.",
    image: img4,
    role: "Researcher"
  }
];

export function Quotes() {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      <div className="container px-4 md:px-6">
        <div className="mb-16 text-center">
          <h2 className="text-3xl md:text-5xl font-bold font-display mb-4">Perspectives on Intelligence</h2>
          <p className="text-muted-foreground">Insights from the intersection of humanity and technology.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {quotes.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={index % 2 === 1 ? "md:translate-y-12" : ""}
            >
              <TiltCard className="h-full" intensity={8}>
                <div className="bg-card border border-white/10 rounded-2xl overflow-hidden shadow-2xl h-full flex flex-col group">
                  <div className="relative h-64 overflow-hidden">
                    <img 
                      src={item.image} 
                      alt="AI Professional" 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent opacity-80" />
                  </div>
                  
                  <div className="p-8 relative flex-grow flex flex-col">
                    <Quote className="w-8 h-8 text-primary mb-4 opacity-50" />
                    <p className="text-xl md:text-2xl font-light leading-relaxed mb-6 italic text-gray-200">
                      "{item.text}"
                    </p>
                    <div className="mt-auto flex items-center gap-3">
                      <div className="h-[1px] w-12 bg-primary/50" />
                      <span className="text-sm font-mono uppercase tracking-widest text-muted-foreground">{item.role}</span>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
