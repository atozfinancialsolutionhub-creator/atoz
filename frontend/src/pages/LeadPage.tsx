import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LeadFormSection from "@/components/LeadFormSection";
import PageHeader from "@/components/PageHeader";

const LeadPage = () => (
  <div className="min-h-screen">
    <Navbar />
    <PageHeader title="Get Expert Advice" subtitle="Fill in your details and our financial expert will connect with you within 24 hours." breadcrumbs={[{ label: "Lead Form" }]} />
    <LeadFormSection />
    <Footer />
  </div>
);

export default LeadPage;
