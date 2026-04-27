import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, Globe, MapPin, Loader2, CheckCircle } from "lucide-react";
import { submitQuotation } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";

const ContactSection = () => {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    service: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.fullName || !form.phone || !form.email || !form.service) {
      toast({ title: "Please fill all required fields", variant: "destructive" });
      return;
    }

    setLoading(true);
    try {
      await submitQuotation(form);
      setSubmitted(true);
      toast({ title: "Request submitted successfully!", description: "We'll contact you within 24 hours." });
      setForm({ fullName: "", phone: "", email: "", service: "", message: "" });
      setTimeout(() => setSubmitted(false), 4000);
    } catch (err: any) {
      toast({ title: "Submission failed", description: err.message, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-muted/50">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-secondary font-semibold text-sm uppercase tracking-widest">Get In Touch</span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mt-2">
            Start Your Financial Journey
          </h2>
          <div className="section-divider w-24 mx-auto mt-4" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="font-display text-xl font-bold text-foreground mb-6">Contact Information</h3>
            <div className="space-y-6">
              {[
                { icon: Phone, label: "Mobile", value: "8457090436", href: "tel:8457090436" },
                { icon: Phone, label: "Office", value: "0674-3526719", href: "tel:06743526719" },
                { icon: Mail, label: "Email", value: "santwona.mahapatra@gmail.com", href: "mailto:santwona.mahapatra@gmail.com" },
                { icon: Globe, label: "Website", value: "www.santwanamohapatra.in", href: "https://www.santwanamohapatra.in" },
              ].map((c) => (
                <a key={c.label} href={c.href} className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <c.icon className="text-primary" size={20} />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground">{c.label}</div>
                    <div className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">{c.value}</div>
                  </div>
                </a>
              ))}
            </div>

            <div className="mt-10 bg-card rounded-2xl border border-border p-6">
              <div className="flex items-center gap-3 mb-2">
                <MapPin className="text-secondary" size={20} />
                <h4 className="font-display font-semibold text-foreground">Visit Us</h4>
              </div>
              <p className="text-sm text-muted-foreground">Bhubaneswar, Odisha, India</p>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="bg-card rounded-2xl border border-border p-8 space-y-5"
          >
            <h3 className="font-display text-xl font-bold text-foreground mb-2">Book a Free Consultation</h3>
            <p className="text-sm text-muted-foreground mb-4">Fill in your details and we'll reach out within 24 hours.</p>

            {submitted && (
              <div className="flex items-center gap-2 bg-green-500/10 text-green-400 border border-green-500/20 rounded-lg p-3 text-sm">
                <CheckCircle size={18} />
                <span>Thank you! Your request has been saved successfully.</span>
              </div>
            )}

            <div className="grid sm:grid-cols-2 gap-4">
              <input name="fullName" value={form.fullName} onChange={handleChange} type="text" placeholder="Full Name *" className="w-full px-4 py-3 rounded-lg bg-muted border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30" />
              <input name="phone" value={form.phone} onChange={handleChange} type="tel" placeholder="Phone Number *" className="w-full px-4 py-3 rounded-lg bg-muted border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30" />
            </div>
            <input name="email" value={form.email} onChange={handleChange} type="email" placeholder="Email Address *" className="w-full px-4 py-3 rounded-lg bg-muted border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30" />
            <select name="service" value={form.service} onChange={handleChange} className="w-full px-4 py-3 rounded-lg bg-muted border border-border text-sm text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30">
              <option value="">Select Service *</option>
              <option>Insurance</option>
              <option>Investment</option>
              <option>Tax & GST Filing</option>
              <option>Loan</option>
              <option>Portfolio Management</option>
            </select>
            <textarea name="message" value={form.message} onChange={handleChange} placeholder="Tell us about your requirement..." rows={4} className="w-full px-4 py-3 rounded-lg bg-muted border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none" />
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-secondary text-secondary-foreground py-3.5 rounded-lg font-semibold hover:opacity-90 transition-opacity disabled:opacity-60 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Submitting...
                </>
              ) : (
                "Get Free Consultation"
              )}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
