import { useParams, Link, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import { getCategoryBySlug } from "@/data/services";
import { serviceImages } from "@/data/serviceImages";

const ServiceCategory = () => {
  const { categorySlug } = useParams<{ categorySlug: string }>();
  const category = getCategoryBySlug(categorySlug || "");

  if (!category) return <Navigate to="/services" replace />;

  return (
    <div className="min-h-screen">
      <Navbar />
      <PageHeader
        title={category.name}
        subtitle={category.description}
        breadcrumbs={[
          { label: "Services", to: "/services" },
          { label: category.name },
        ]}
      />

      <section className="py-20 bg-background">
        <div className="container mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {category.subServices.map((sub, si) => (
              <motion.div
                key={sub.slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: si * 0.08 }}
              >
                <Link
                  to={`/services/${category.slug}/${sub.slug}`}
                  className="card-shine rounded-2xl border border-border overflow-hidden flex flex-col h-full hover:shadow-xl hover:border-secondary/30 transition-all group"
                >
                  {/* Service Image */}
                  <div className="relative h-40 overflow-hidden">
                    <img
                      src={serviceImages[sub.slug]}
                      alt={sub.name}
                      loading="lazy"
                      width={800}
                      height={544}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                    <div className="absolute bottom-3 left-4">
                      <div className="w-10 h-10 rounded-lg bg-primary/90 flex items-center justify-center">
                        <sub.icon className="text-primary-foreground" size={20} />
                      </div>
                    </div>
                  </div>

                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="font-display font-bold text-lg text-foreground mb-2 group-hover:text-primary transition-colors">
                      {sub.name}
                    </h3>
                    <p className="text-sm text-muted-foreground flex-1 mb-4">
                      {sub.shortDesc}
                    </p>
                    <span className="text-sm text-secondary font-medium flex items-center gap-1">
                      View Details <ArrowRight size={14} />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16 text-center card-shine rounded-2xl border border-border p-10"
          >
            <h3 className="font-display font-bold text-2xl text-foreground mb-3">
              Need help choosing the right {category.name.toLowerCase()} plan?
            </h3>
            <p className="text-muted-foreground mb-6 max-w-lg mx-auto">
              Our experts will analyze your needs and recommend the best options.
              Get a free consultation today.
            </p>
            <a
              href="tel:8457090436"
              className="inline-flex items-center gap-2 bg-secondary text-secondary-foreground px-8 py-3.5 rounded-lg font-semibold hover:opacity-90 transition-opacity"
            >
              <Phone size={18} /> Call for Free Consultation
            </a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ServiceCategory;
