import { Phone, Mail, Globe } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "@/assets/logo.png";

const Footer = () => (
  <footer className="bg-primary text-primary-foreground py-16">
    <div className="container mx-auto">
      <div className="grid md:grid-cols-3 gap-12 mb-12">
        <div>
          <div className="flex items-center gap-2 mb-4">
            {/* ✅ Logo here */}
            <img
              src={logo}
              alt="A to Z Financial Solutions Hub"
              className="w-10 h-10 rounded-full object-cover"
            />

            <div className="leading-tight">
              <span className="font-display font-bold text-lg">A to Z</span>
              <span className="block text-xs text-primary-foreground/60">
                Financial Solution Hub
              </span>
            </div>
          </div>

          <p className="text-sm text-primary-foreground/70 max-w-xs">
            Your trusted partner for insurance, investments, tax filing and financial planning.
          </p>
        </div>

        <div>
          <h4 className="font-display font-semibold mb-4">Quick Links</h4>
          <div className="space-y-2">
            <Link to="/" className="block text-sm text-primary-foreground/70 hover:text-secondary transition-colors">Home</Link>
            <Link to="/services" className="block text-sm text-primary-foreground/70 hover:text-secondary transition-colors">Services</Link>
            <Link to="/services/insurance" className="block text-sm text-primary-foreground/70 hover:text-secondary transition-colors">Insurance</Link>
            <Link to="/services/investments" className="block text-sm text-primary-foreground/70 hover:text-secondary transition-colors">Investments</Link>
            <Link to="/services/tax-loans" className="block text-sm text-primary-foreground/70 hover:text-secondary transition-colors">Tax & Loans</Link>
          </div>
        </div>

        <div>
          <h4 className="font-display font-semibold mb-4">Contact</h4>
          <div className="space-y-3">
            <a href="tel:8457090436" className="flex items-center gap-2 text-sm text-primary-foreground/70 hover:text-secondary transition-colors">
              <Phone size={14} /> 8457090436
            </a>
            <a href="mailto:santwona.mahapatra@gmail.com" className="flex items-center gap-2 text-sm text-primary-foreground/70 hover:text-secondary transition-colors">
              <Mail size={14} /> santwona.mahapatra@gmail.com
            </a>
            <a href="https://www.santwanamohapatra.in" className="flex items-center gap-2 text-sm text-primary-foreground/70 hover:text-secondary transition-colors">
              <Globe size={14} /> santwanamohapatra.in
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-primary-foreground/10 pt-8 text-center text-sm text-primary-foreground/50">
        © {new Date().getFullYear()} A to Z Financial Solution Hub. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;