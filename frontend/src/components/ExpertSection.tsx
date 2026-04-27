import { motion } from "framer-motion";
import { Award, BookOpen, Shield, Briefcase } from "lucide-react";
import portraitImg from "@/assets/santwona-portrait.jpg";

const credentials = [
  { icon: BookOpen, label: "Qualified Lawyer" },
  { icon: Award, label: "Tax & GST Consultant" },
  { icon: Shield, label: "POSP Certified Partner" },
  { icon: Briefcase, label: "15+ Years Experience" },
];

const ExpertSection = () => (
  <section className="py-20 bg-background">
    <div className="container mx-auto">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex justify-center"
        >
          <div className="relative">
            <div className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-primary/20 to-secondary/20 blur-lg" />
            <img
              src={portraitImg}
              alt="Santwona Mohapatra – Financial Expert"
              width={400}
              height={500}
              className="relative rounded-3xl object-cover shadow-xl border border-border"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-secondary font-semibold text-sm uppercase tracking-widest">
            Meet Your Financial Expert
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mt-2 mb-4">
            Santwona Mohapatra
          </h2>
          <p className="text-muted-foreground mb-4 leading-relaxed">
            A qualified Lawyer and Tax & GST Consultant with over 15 years of experience helping families secure their financial future. As a POSP partner with all leading life and general insurance companies, Santwona provides end-to-end financial solutions — from insurance and investments to tax filing and portfolio management.
          </p>
          <p className="text-muted-foreground mb-8 leading-relaxed">
            Her mission is simple: empower <strong className="text-foreground">1000 families to achieve complete financial freedom</strong> through personalized advice, transparent service, and genuine care.
          </p>

          <div className="grid grid-cols-2 gap-4">
            {credentials.map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-3 bg-muted/60 rounded-xl px-4 py-3"
              >
                <item.icon size={20} className="text-secondary shrink-0" />
                <span className="text-sm font-medium text-foreground">{item.label}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

export default ExpertSection;
