import { TiltCard } from "@/components/ui/tilt-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Twitter } from "lucide-react";

export function Contact() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-primary/5 to-transparent pointer-events-none" />

      <div className="container px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Let's Build the Future</h2>
            <p className="text-xl text-muted-foreground mb-8 font-light">
              Available for consulting, research collaboration, and leadership roles in AI & Data Science.
            </p>
            
            <div className="flex gap-4 mb-12">
              {[Github, Linkedin, Twitter, Mail].map((Icon, i) => (
                <a key={i} href="#" className="p-3 rounded-full bg-white/5 hover:bg-primary/20 hover:text-primary transition-all duration-300 border border-white/5 hover:border-primary/30 hover:scale-110">
                  <Icon size={24} />
                </a>
              ))}
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="w-12 h-[1px] bg-white/20" />
                <span>Based in Tech Hub City</span>
              </div>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="w-12 h-[1px] bg-white/20" />
                <span>Open for Global Remote Work</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <TiltCard className="p-8 rounded-2xl bg-card border border-white/10 shadow-2xl" intensity={5}>
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium ml-1">Name</label>
                    <Input placeholder="John Doe" className="bg-white/5 border-white/10 focus:border-primary/50 h-12" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium ml-1">Email</label>
                    <Input placeholder="john@example.com" className="bg-white/5 border-white/10 focus:border-primary/50 h-12" />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium ml-1">Subject</label>
                  <Input placeholder="Project Collaboration" className="bg-white/5 border-white/10 focus:border-primary/50 h-12" />
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium ml-1">Message</label>
                  <Textarea placeholder="Tell me about your project..." className="bg-white/5 border-white/10 focus:border-primary/50 min-h-[150px] resize-none" />
                </div>
                
                <Button className="w-full h-12 text-lg bg-primary hover:bg-primary/90 text-white rounded-lg">
                  Send Message
                </Button>
              </form>
            </TiltCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
