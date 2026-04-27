import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { serviceCategories } from "@/data/services";
import insuranceImg from "@/assets/insurance-category.jpg";
import investmentsImg from "@/assets/investments-category.jpg";
import taxLoansImg from "@/assets/tax-loans-category.jpg";

const categoryImages: Record<string, string> = {
  insurance: insuranceImg,
  investments: investmentsImg,
  "tax-loans": taxLoansImg,
};

const ServicesSection = () => (
  <section id="services" className="py-24 bg-background">
    <div className="container mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <span className="text-secondary font-semibold text-sm uppercase tracking-widest">What We Offer</span>
        <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mt-2">
          Comprehensive Financial Services
        </h2>
        <div className="section-divider w-24 mx-auto mt-4" />
      </motion.div>

      <div className="grid md:grid-cols-3 gap-8">
        {serviceCategories.map((group, gi) => (
          <motion.div
            key={group.slug}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: gi * 0.15 }}
            className="card-shine rounded-2xl border border-border overflow-hidden hover:shadow-xl transition-shadow"
          >
            {/* Category Image */}
            <div className="relative h-44 overflow-hidden">
              <img
                src={categoryImages[group.slug]}
                alt={group.name}
                loading="lazy"
                width={800}
                height={544}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
              <div className="absolute bottom-4 left-6 flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/90 flex items-center justify-center">
                  <group.icon className="text-primary-foreground" size={22} />
                </div>
                <h3 className="font-display font-bold text-lg text-foreground">{group.name}</h3>
              </div>
            </div>

            <div className="p-6">
              <ul className="space-y-3 mb-6">
                {group.subServices.slice(0, 5).map((item) => (
                  <li key={item.slug}>
                    <Link
                      to={`/services/${group.slug}/${item.slug}`}
                      className="flex items-start gap-3 group"
                    >
                      <item.icon size={18} className="text-secondary mt-0.5 shrink-0" />
                      <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors font-medium">
                        {item.name}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                to={`/services/${group.slug}`}
                className="inline-flex items-center gap-1 text-sm font-bold text-primary hover:text-secondary transition-colors"
              >
                View all {group.name.toLowerCase()} services <ArrowRight size={14} />
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ServicesSection;
