import { motion } from "framer-motion";
import { Award, TrendingUp, Users } from "lucide-react";

export function Impact() {
  return (
    <section className="py-24 bg-background relative border-y border-white/5">
      <div className="container px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-6"
          >
            <Award className="w-12 h-12 text-primary mx-auto mb-6 opacity-80" />
            <h3 className="text-4xl font-bold mb-2">Nominee</h3>
            <p className="text-muted-foreground uppercase tracking-widest text-sm">Prime Minister Award</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="p-6 border-x-0 md:border-x border-white/5"
          >
            <Users className="w-12 h-12 text-indigo-400 mx-auto mb-6 opacity-80" />
            <h3 className="text-4xl font-bold mb-2">Policy</h3>
            <p className="text-muted-foreground uppercase tracking-widest text-sm">Leadership & Innovation</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="p-6"
          >
            <TrendingUp className="w-12 h-12 text-purple-400 mx-auto mb-6 opacity-80" />
            <h3 className="text-4xl font-bold mb-2">Impact</h3>
            <p className="text-muted-foreground uppercase tracking-widest text-sm">AI for Health & Agriculture</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
