import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import heroImg from "@/assets/hero-finance.jpg";

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 hero-gradient" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_hsl(var(--gold-warm)/0.15)_0%,_transparent_60%)]" />

      <div className="container mx-auto relative z-10 pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block bg-secondary/20 text-secondary border border-secondary/30 px-4 py-1.5 rounded-full text-sm font-medium mb-6">
              Tax & GST Consultant • POSP Partner
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-primary-foreground leading-tight mb-6">
              Your Complete{" "}
              <span className="text-secondary">Financial</span>{" "}
              Solution Hub
            </h1>
            <p className="text-lg text-primary-foreground/80 font-body mb-8 max-w-lg">
              From insurance to investments, tax filing to portfolio management — we help families achieve financial freedom with personalized solutions.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <a href="#contact" className="inline-flex items-center justify-center gap-2 bg-secondary text-secondary-foreground px-8 py-3.5 rounded-lg font-semibold hover:opacity-90 transition-opacity">
                Free Financial Check-up <ArrowRight size={18} />
              </a>
              <a href="#services" className="inline-flex items-center justify-center gap-2 border border-primary-foreground/30 text-primary-foreground px-8 py-3.5 rounded-lg font-semibold hover:bg-primary-foreground/10 transition-colors">
                Explore Services
              </a>
            </div>

            <div className="flex gap-8">
              {[
                { num: "1000+", label: "Families Helped" },
                { num: "15+", label: "Years Experience" },
                { num: "5%", label: "Insurance Cashback" },
              ].map((s) => (
                <div key={s.label}>
                  <div className="text-2xl font-display font-bold text-secondary">{s.num}</div>
                  <div className="text-xs text-primary-foreground/60">{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="hidden lg:block"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-primary-foreground/10">
              <img
                src={heroImg}
                alt="Financial advisor consulting with clients"
                width={1024}
                height={768}
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
