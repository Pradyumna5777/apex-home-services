
import { motion } from "framer-motion";
import {
  MessageSquareText,
  ClipboardCheck,
  House
} from "lucide-react";

const steps = [
  {
    number: "01",
    icon: MessageSquareText,
    title: "Tell Us What You Need",
    description:
      "Share your home service requirements through our inquiry form or phone."
  },
  {
    number: "02",
    icon: ClipboardCheck,
    title: "Get a Service Plan",
    description:
      "Discuss the work, understand the proposed solution and review the estimate."
  },
  {
    number: "03",
    icon: House,
    title: "Get Your Home Sorted",
    description:
      "Arrange the service and get your home maintenance needs taken care of."
  }
];

export default function Process() {
  return (
    <section className="section-space bg-[#f5f8fc]">
      <div className="container-main">

        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="section-label">How It Works</span>

          <h2 className="section-title text-[#0b1830] mt-5">
            Simple From Start
            <span className="text-[#2675ff]"> to Finish.</span>
          </h2>

          <p className="text-slate-500 mt-5 leading-7">
            Getting the right help for your home should be easy.
            Our process keeps everything straightforward.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="process-card"
              >
                <div className="flex items-center justify-between">
                  <span className="process-number">{step.number}</span>

                  <div className="w-14 h-14 bg-blue-500/15 text-blue-400 rounded-xl grid place-items-center">
                    <Icon size={26} />
                  </div>
                </div>

                <h3 className="text-xl font-extrabold text-white mt-8">
                  {step.title}
                </h3>

                <p className="text-sm text-slate-400 leading-7 mt-4">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
