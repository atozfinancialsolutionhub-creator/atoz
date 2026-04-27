import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import { serviceCategories } from "@/data/services";
import { serviceImages } from "@/data/serviceImages";

const Services = () => (
  <div className="min-h-screen">
    <Navbar />
    <PageHeader
      title="Our Services"
      subtitle="Comprehensive financial solutions covering insurance, investments, tax compliance, and loans."
      breadcrumbs={[{ label: "Services" }]}
    />

    <section className="py-20 bg-background">
      <div className="container mx-auto">
        {serviceCategories.map((cat, ci) => (
          <motion.div
            key={cat.slug}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: ci * 0.1 }}
            className="mb-16 last:mb-0"
          >
            <Link
              to={`/services/${cat.slug}`}
              className="flex items-center gap-3 mb-2 group"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <cat.icon className="text-primary" size={24} />
              </div>
              <div>
                <h2 className="text-2xl font-display font-bold text-foreground group-hover:text-primary transition-colors">
                  {cat.name}
                </h2>
                <p className="text-sm text-muted-foreground">{cat.tagline}</p>
              </div>
            </Link>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mt-6">
              {cat.subServices.map((sub, si) => (
                <motion.div
                  key={sub.slug}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: si * 0.05 }}
                >
                  <Link
                    to={`/services/${cat.slug}/${sub.slug}`}
                    className="card-shine rounded-xl border border-border overflow-hidden flex flex-col h-full hover:shadow-lg hover:border-secondary/30 transition-all group"
                  >
                    <div className="relative h-32 overflow-hidden">
                      <img
                        src={serviceImages[sub.slug]}
                        alt={sub.name}
                        loading="lazy"
                        width={800}
                        height={544}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
                    </div>
                    <div className="p-5 flex flex-col flex-1">
                      <sub.icon className="text-secondary mb-3" size={22} />
                      <h3 className="font-display font-semibold text-foreground mb-2 text-sm">
                        {sub.name}
                      </h3>
                      <p className="text-xs text-muted-foreground flex-1">
                        {sub.shortDesc}
                      </p>
                      <span className="mt-3 text-xs text-primary font-medium flex items-center gap-1 group-hover:text-secondary transition-colors">
                        Learn more <ArrowRight size={12} />
                      </span>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>

    <Footer />
  </div>
);

export default Services;
