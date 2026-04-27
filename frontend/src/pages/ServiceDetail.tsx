import { useParams, Link, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Check, Phone, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import { getSubServiceBySlug } from "@/data/services";
import { serviceImages } from "@/data/serviceImages";

const ServiceDetail = () => {
  const { categorySlug, serviceSlug } = useParams<{
    categorySlug: string;
    serviceSlug: string;
  }>();
  const result = getSubServiceBySlug(categorySlug || "", serviceSlug || "");

  if (!result) return <Navigate to="/services" replace />;

  const { category, subService } = result;
  const related = category.subServices.filter(
    (s) => s.slug !== subService.slug
  );

  return (
    <div className="min-h-screen">
      <Navbar />
      <PageHeader
        title={subService.name}
        subtitle={subService.shortDesc}
        breadcrumbs={[
          { label: "Services", to: "/services" },
          { label: category.name, to: `/services/${category.slug}` },
          { label: subService.name },
        ]}
      />

      <section className="py-20 bg-background">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Main content */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                {/* Hero image */}
                <div className="rounded-2xl overflow-hidden mb-8">
                  <img
                    src={serviceImages[subService.slug]}
                    alt={subService.name}
                    width={800}
                    height={544}
                    className="w-full h-64 md:h-80 object-cover"
                  />
                </div>

                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
                    <subService.icon className="text-primary" size={28} />
                  </div>
                  <h2 className="font-display font-bold text-2xl text-foreground">
                    {subService.name}
                  </h2>
                </div>

                <p className="text-muted-foreground text-lg leading-relaxed mb-10">
                  {subService.description}
                </p>

                <h2 className="font-display font-bold text-2xl text-foreground mb-6">
                  What's Covered
                </h2>
                <div className="grid sm:grid-cols-2 gap-4 mb-10">
                  {subService.features.map((feature, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.08 }}
                      className="flex items-start gap-3 card-shine rounded-lg border border-border p-4"
                    >
                      <div className="w-6 h-6 rounded-full bg-secondary/20 flex items-center justify-center shrink-0 mt-0.5">
                        <Check size={14} className="text-secondary" />
                      </div>
                      <span className="text-sm text-foreground">{feature}</span>
                    </motion.div>
                  ))}
                </div>

                {/* CTA */}
                <div className="card-shine rounded-2xl border border-secondary/20 p-8">
                  <h3 className="font-display font-bold text-xl text-foreground mb-2">
                    Interested in {subService.name}?
                  </h3>
                  <p className="text-muted-foreground mb-5">
                    Talk to our expert for personalized recommendations and the best rates.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href="tel:8457090436"
                      className="inline-flex items-center justify-center gap-2 bg-secondary text-secondary-foreground px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
                    >
                      <Phone size={16} /> Call Now
                    </a>
                    <Link
                      to="/#contact"
                      className="inline-flex items-center justify-center gap-2 border border-border text-foreground px-6 py-3 rounded-lg font-semibold hover:bg-muted transition-colors"
                    >
                      Send Enquiry
                    </Link>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Sidebar */}
            <div>
              <div className="sticky top-28">
                <h3 className="font-display font-bold text-lg text-foreground mb-4">
                  Other {category.name} Services
                </h3>
                <div className="space-y-3">
                  {related.map((s) => (
                    <Link
                      key={s.slug}
                      to={`/services/${category.slug}/${s.slug}`}
                      className="flex items-center gap-3 p-3 rounded-lg border border-border hover:border-secondary/30 hover:bg-muted/50 transition-all group"
                    >
                      <img
                        src={serviceImages[s.slug]}
                        alt={s.name}
                        loading="lazy"
                        width={48}
                        height={48}
                        className="w-12 h-12 rounded-lg object-cover shrink-0"
                      />
                      <span className="text-sm font-medium text-foreground group-hover:text-primary transition-colors flex-1">
                        {s.name}
                      </span>
                      <ArrowRight
                        size={14}
                        className="text-muted-foreground group-hover:text-secondary transition-colors shrink-0"
                      />
                    </Link>
                  ))}
                </div>

                <div className="mt-8 rounded-xl bg-primary p-6 text-primary-foreground">
                  <h4 className="font-display font-bold text-lg mb-2">
                    Free Consultation
                  </h4>
                  <p className="text-sm text-primary-foreground/70 mb-4">
                    Get expert advice tailored to your financial needs.
                  </p>
                  <a
                    href="tel:8457090436"
                    className="inline-flex items-center gap-2 bg-secondary text-secondary-foreground px-5 py-2.5 rounded-lg text-sm font-semibold hover:opacity-90 transition-opacity w-full justify-center"
                  >
                    <Phone size={14} /> 8457090436
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ServiceDetail;
