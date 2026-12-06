
import { motion } from "framer-motion";
import {
  ShieldCheck,
  Clock3,
  BadgeCheck,
  Headset
} from "lucide-react";

const benefits = [
  {
    icon: ShieldCheck,
    title: "Reliable Solutions",
    description:
      "We focus on practical solutions designed around your home's needs."
  },
  {
    icon: Clock3,
    title: "Convenient Scheduling",
    description:
      "Plan your service around your schedule and property requirements."
  },
  {
    icon: BadgeCheck,
    title: "Quality Focused",
    description:
      "We value attention to detail and a professional service experience."
  },
  {
    icon: Headset,
    title: "Clear Communication",
    description:
      "Stay informed throughout the service and request process."
  }
];

export default function WhyChooseUs() {
  return (
    <section className="section-space bg-[#0b1830] text-white">
      <div className="container-main">

        <div className="max-w-2xl mb-14">
          <span className="section-label">Why Choose Apex</span>

          <h2 className="section-title mt-5">
            More Than Repairs.
            <span className="text-[#4d91ff]">
              {" "}Peace of Mind.
            </span>
          </h2>

          <p className="text-slate-400 leading-7 mt-5">
            A dependable home service experience starts with
            understanding your needs and doing the job with care.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;

            return (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-7 rounded-xl border border-[#263957] bg-[#10213c] hover:border-blue-400/60 transition-colors"
              >
                <div className="w-14 h-14 rounded-xl bg-blue-500/15 text-blue-400 grid place-items-center mb-6">
                  <Icon size={28} />
                </div>

                <h3 className="font-extrabold text-lg">
                  {benefit.title}
                </h3>

                <p className="text-sm text-slate-400 leading-7 mt-3">
                  {benefit.description}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
