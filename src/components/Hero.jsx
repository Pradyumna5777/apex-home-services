
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { Link as ScrollLink } from "react-scroll";
import { siteData } from "../data/siteData";

export default function Hero() {
  return (
    <section id="home" className="hero-section">
      <div
        className="hero-background"
        style={{ backgroundImage: `url("${siteData.heroImage}")` }}
      />

      <div className="hero-overlay" />

      <div className="container-main">
        <div className="hero-content">

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 mb-7"
          >
            <span className="w-2 h-2 rounded-full bg-blue-400" />
            <span className="text-xs font-bold tracking-wide text-blue-100">
              YOUR TRUSTED HOME SERVICE PARTNER
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="hero-title"
          >
            Your Home.
            <br />
            Our Expertise.
            <br />
            <span className="hero-highlight">
              Quality You Can Trust.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hero-description mt-7"
          >
            Professional home repair, installation and maintenance
            services. We bring reliable solutions, quality workmanship
            and peace of mind to every home.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-wrap gap-4 mt-9"
          >
            <ScrollLink
              to="contact"
              smooth
              duration={550}
              offset={-75}
              className="primary-btn cursor-pointer"
            >
              Request a Free Quote <ArrowRight size={17} />
            </ScrollLink>

            <ScrollLink
              to="services"
              smooth
              duration={550}
              className="secondary-btn cursor-pointer"
            >
              Explore Services
            </ScrollLink>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="flex flex-wrap gap-x-7 gap-y-3 mt-12 text-sm text-blue-100"
          >
            <span className="flex items-center gap-2">
              <CheckCircle2 size={17} className="text-blue-400" />
              Professional Service
            </span>

            <span className="flex items-center gap-2">
              <CheckCircle2 size={17} className="text-blue-400" />
              Quality Workmanship
            </span>

            <span className="flex items-center gap-2">
              <ShieldCheck size={17} className="text-blue-400" />
              Customer Focused
            </span>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
