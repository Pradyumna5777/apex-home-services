
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Droplets,
  Zap,
  Thermometer,
  Wrench
} from "lucide-react";
import { siteData } from "../data/siteData";

const icons = {
  plumbing: Droplets,
  electrical: Zap,
  hvac: Thermometer,
  maintenance: Wrench
};

export default function Services() {
  return (
    <section id="services" className="section-space bg-[#f7f9fc]">
      <div className="container-main">

        <div className="max-w-2xl mb-14">
          <span className="section-label">What We Do</span>

          <h2 className="section-title text-[#0b1830] mt-5">
            Complete Home Services.
            <span className="text-[#2675ff]"> One Trusted Team.</span>
          </h2>

          <p className="text-slate-500 leading-7 mt-5">
            From everyday repairs to important home installations,
            our services help make your property safer, more comfortable
            and easier to maintain.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {siteData.services.map((service, index) => {
            const Icon = icons[service.icon] || Wrench;

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: index * 0.1 }}
                className="service-card"
              >
                <div className="overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="service-image"
                    loading="lazy"
                  />
                </div>

                <div className="p-6">
                  <div className="icon-box mb-5">
                    <Icon size={23} />
                  </div>

                  <h3 className="text-lg font-extrabold text-[#0b1830]">
                    {service.title}
                  </h3>

                  <p className="text-sm leading-7 text-slate-500 mt-3">
                    {service.description}
                  </p>

                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 text-sm font-bold text-[#2675ff] mt-6 hover:gap-3 transition-all"
                  >
                    Request Service <ArrowUpRight size={16} />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>

      </div>
    </section>
  );
}
