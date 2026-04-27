import { motion } from "framer-motion";
import { Target, Award, Users, CheckCircle } from "lucide-react";

const AboutSection = () => (
  <section id="about" className="py-24 bg-muted/50">
    <div className="container mx-auto">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-secondary font-semibold text-sm uppercase tracking-widest">About Us</span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mt-2 mb-6">
            Santwona Mohapatra
          </h2>
          <p className="text-muted-foreground mb-4">
            A qualified Lawyer and Tax & GST Consultant, Santwona brings years of expertise as a POSP partner with all leading life and general insurance companies.
          </p>
          <p className="text-muted-foreground mb-8">
            Our mission is to help <strong className="text-foreground">1000 families achieve their financial freedom</strong> through personalized insurance, investment, and tax solutions.
          </p>

          <div className="space-y-3">
            {[
              "Partner with all major insurance companies",
              "Free Financial Health Check-up",
              "2 to 5% cashback on insurance products",
              "Personalized portfolio management",
            ].map((text) => (
              <div key={text} className="flex items-center gap-3">
                <CheckCircle size={18} className="text-secondary shrink-0" />
                <span className="text-sm text-foreground">{text}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 gap-6"
        >
          {[
            { icon: Target, title: "Our Mission", desc: "Empower 1000 families with financial literacy and freedom" },
            { icon: Award, title: "POSP Certified", desc: "Licensed partner across all major insurance providers" },
            { icon: Users, title: "Family First", desc: "Tailored solutions for education, marriage & retirement" },
            { icon: CheckCircle, title: "Free Check-up", desc: "Complimentary Financial Thali & Financial Kundi analysis" },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              whileHover={{ y: -4 }}
              className="bg-card rounded-2xl border border-border p-6 hover:shadow-lg transition-shadow"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <item.icon className="text-primary" size={22} />
              </div>
              <h3 className="font-display font-semibold text-foreground mb-1">{item.title}</h3>
              <p className="text-xs text-muted-foreground">{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  </section>
);

export default AboutSection;
