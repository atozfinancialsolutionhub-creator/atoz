import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Loader2, CheckCircle, UserPlus, X } from "lucide-react";
import { submitLead } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";

const POPUP_KEY = "leadPopupShown";

const LeadFormPopup = () => {
  const location = useLocation();
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    interest: "",
  });

  useEffect(() => {
    // Don't show on the lead page itself
    if (location.pathname === "/lead") return;

    const alreadyShown = sessionStorage.getItem(POPUP_KEY);
    if (alreadyShown) return;

    const timer = setTimeout(() => {
      setOpen(true);
      sessionStorage.setItem(POPUP_KEY, "true");
    }, 10000);

    return () => clearTimeout(timer);
  }, [location.pathname]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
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
      setTimeout(() => {
        setSubmitted(false);
        setOpen(false);
      }, 3000);
    } catch (err: any) {
      toast({ title: "Submission failed", description: err.message, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-md bg-card border-border">
        <DialogHeader>
          <DialogTitle className="text-xl font-display text-foreground">
            Get Free Expert Advice
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Share your details — our financial expert will connect within 24 hours.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-2">
          {submitted && (
            <div className="flex items-center gap-2 bg-green-500/10 text-green-400 border border-green-500/20 rounded-lg p-3 text-sm">
              <CheckCircle size={18} />
              <span>Thank you! We've received your details.</span>
            </div>
          )}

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
            className="w-full bg-secondary text-secondary-foreground py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity disabled:opacity-60 flex items-center justify-center gap-2"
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
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default LeadFormPopup;
