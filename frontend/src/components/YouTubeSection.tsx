import { motion } from "framer-motion";
import { Play } from "lucide-react";

const videos = [
  {
    id: "dQw4w9WgXcQ",
    title: "How to Choose the Right Insurance Plan",
    description: "Learn the basics of selecting insurance that fits your family's needs and budget.",
  },
  {
    id: "dQw4w9WgXcQ",
    title: "Smart Investment Strategies for Beginners",
    description: "Start your investment journey with proven strategies for mutual funds and SIPs.",
  },
  {
    id: "dQw4w9WgXcQ",
    title: "Tax Saving Tips for Salaried Employees",
    description: "Maximize your tax deductions and save more with these expert tips.",
  },
];

const YouTubeSection = () => (
  <section className="py-24 bg-muted/30">
    <div className="container mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <span className="text-secondary font-semibold text-sm uppercase tracking-widest">
          Learn With Us
        </span>
        <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mt-2">
          Financial Knowledge Videos
        </h2>
        <p className="text-muted-foreground mt-3 max-w-xl mx-auto">
          Watch our expert videos to understand insurance, investments, and tax planning in simple language.
        </p>
        <div className="section-divider w-24 mx-auto mt-4" />
      </motion.div>

      <div className="grid md:grid-cols-3 gap-8">
        {videos.map((video, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
            className="rounded-2xl border border-border overflow-hidden bg-card hover:shadow-xl transition-shadow"
          >
            <div className="relative aspect-video bg-muted">
              <iframe
                src={`https://www.youtube.com/embed/${video.id}`}
                title={video.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                loading="lazy"
                className="w-full h-full"
              />
            </div>
            <div className="p-5">
              <h3 className="font-display font-bold text-foreground mb-2">{video.title}</h3>
              <p className="text-sm text-muted-foreground">{video.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default YouTubeSection;
