import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ChevronRight, Home } from "lucide-react";

interface Crumb {
  label: string;
  to?: string;
}

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  breadcrumbs: Crumb[];
}

const PageHeader = ({ title, subtitle, breadcrumbs }: PageHeaderProps) => (
  <section className="relative pt-28 pb-16 overflow-hidden">
    <div className="absolute inset-0 hero-gradient" />
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_hsl(var(--gold-warm)/0.15)_0%,_transparent_60%)]" />
    <div className="container mx-auto relative z-10">
      <nav className="flex items-center gap-1.5 text-sm text-primary-foreground/60 mb-6 flex-wrap">
        <Link to="/" className="hover:text-secondary transition-colors flex items-center gap-1">
          <Home size={14} /> Home
        </Link>
        {breadcrumbs.map((crumb, i) => (
          <span key={i} className="flex items-center gap-1.5">
            <ChevronRight size={14} />
            {crumb.to ? (
              <Link to={crumb.to} className="hover:text-secondary transition-colors">
                {crumb.label}
              </Link>
            ) : (
              <span className="text-primary-foreground/90">{crumb.label}</span>
            )}
          </span>
        ))}
      </nav>
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl md:text-5xl font-display font-bold text-primary-foreground mb-3"
      >
        {title}
      </motion.h1>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="text-lg text-primary-foreground/70 max-w-2xl"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  </section>
);

export default PageHeader;
