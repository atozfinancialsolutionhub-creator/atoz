import { motion } from "framer-motion";
import { Percent, HeartHandshake, Scale, Clock } from "lucide-react";

const reasons = [
  { icon: Percent, title: "2-5% Cashback", desc: "Get cashback on every insurance product you purchase through us." },
  { icon: HeartHandshake, title: "Trusted Advisor", desc: "Personal relationship with every client — not just a policy number." },
  { icon: Scale, title: "Legal Expertise", desc: "Backed by legal knowledge to protect your financial interests." },
  { icon: Clock, title: "Lifetime Support", desc: "From claim assistance to investment reviews, we're always here." },
];

const WhyUsSection = () => (
  <section id="why-us" className="py-24 bg-background">
    <div className="container mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <span className="text-secondary font-semibold text-sm uppercase tracking-widest">Why Choose Us</span>
        <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mt-2">
          Your Financial Partner for Life
        </h2>
        <div className="section-divider w-24 mx-auto mt-4" />
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {reasons.map((r, i) => (
          <motion.div
            key={r.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -6 }}
            className="text-center bg-card rounded-2xl border border-border p-8 hover:shadow-xl transition-all"
          >
            <div className="w-16 h-16 rounded-2xl bg-secondary/10 flex items-center justify-center mx-auto mb-5">
              <r.icon className="text-secondary" size={30} />
            </div>
            <h3 className="font-display font-bold text-lg text-foreground mb-2">{r.title}</h3>
            <p className="text-sm text-muted-foreground">{r.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default WhyUsSection;
