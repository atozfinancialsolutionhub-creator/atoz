import { useState } from "react";
import { motion } from "framer-motion";
import { Loader2, CheckCircle, UserPlus } from "lucide-react";
import { submitLead } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";

const LeadFormSection = () => {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    interest: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.fullName || !form.phone || !form.email) {
      toast({ title: "Please fill all required fields", variant: "destructive" });
      return;
    }

    setLoading(true);
    try {
      await submitLead(form);
      setSubmitted(true);
      toast({ title: "Thank you!", description: "We'll reach out to you shortly." });
      setForm({ fullName: "", phone: "", email: "", interest: "" });
      setTimeout(() => setSubmitted(false), 4000);
    } catch (err: any) {
      toast({ title: "Submission failed", description: err.message, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-20 bg-gradient-to-b from-primary/5 to-background">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto"
        >
          <div className="text-center mb-10">
            <span className="text-secondary font-semibold text-sm uppercase tracking-widest">
              Quick Connect
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mt-2">
              Get Expert Financial Advice
            </h2>
            <p className="text-muted-foreground mt-3">
              Share your details and our expert will get back to you within 24 hours.
            </p>
            <div className="section-divider w-24 mx-auto mt-4" />
          </div>

          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="bg-card rounded-2xl border border-border p-8 shadow-lg space-y-5"
          >
            {submitted && (
              <div className="flex items-center gap-2 bg-green-500/10 text-green-400 border border-green-500/20 rounded-lg p-3 text-sm">
                <CheckCircle size={18} />
                <span>Thank you! We've received your details.</span>
              </div>
            )}

            <div className="grid sm:grid-cols-2 gap-4">
              <input
                name="fullName"
                value={form.fullName}
                onChange={handleChange}
                type="text"
                placeholder="Full Name *"
                className="w-full px-4 py-3 rounded-lg bg-muted border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                type="tel"
                placeholder="Phone Number *"
                className="w-full px-4 py-3 rounded-lg bg-muted border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
            </div>

            <input
              name="email"
              value={form.email}
              onChange={handleChange}
              type="email"
              placeholder="Email Address *"
              className="w-full px-4 py-3 rounded-lg bg-muted border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
            />

            <select
              name="interest"
              value={form.interest}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg bg-muted border border-border text-sm text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
            >
              <option value="">What are you interested in?</option>
              <option>Insurance</option>
              <option>Investment</option>
              <option>Tax & GST Filing</option>
              <option>Loan</option>
              <option>Portfolio Management</option>
              <option>Other</option>
            </select>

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
                <>
                  <UserPlus size={18} />
                  Get Free Consultation
                </>
              )}
            </button>
          </motion.form>
        </motion.div>
      </div>
    </section>
  );
};

export default LeadFormSection;
