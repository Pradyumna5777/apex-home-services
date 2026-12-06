
import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { Link as ScrollLink } from "react-scroll";

export default function About() {
  const benefits = [
    "Professional home service solutions",
    "Clear communication and service planning",
    "Quality-focused workmanship",
    "Solutions tailored to your property"
  ];

  return (
    <section id="about" className="section-space bg-white">
      <div className="container-main grid lg:grid-cols-2 gap-14 items-center">

        <motion.div
          initial={{ opacity: 0, x: -35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <img
            src="https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=1200&q=85"
            alt="Home service professional working on a residential property"
            className="about-image"
            loading="lazy"
          />

          <div className="absolute bottom-5 left-5 right-5 sm:right-auto bg-white rounded-xl p-5 shadow-xl max-w-[260px]">
            <div className="text-3xl font-extrabold text-[#2675ff]">
              APEX
            </div>
            <p className="text-sm text-slate-600 font-semibold mt-1">
              Service you can count on.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="section-label">About Our Company</span>

          <h2 className="section-title text-[#0b1830] mt-5">
            Making Home Care
            <span className="text-[#2675ff]"> Simple & Reliable.</span>
          </h2>

          <p className="text-slate-500 leading-8 mt-6">
            Your home deserves attention from people who understand
            the importance of dependable service. At Apex Home Services,
            our goal is to make home repairs and maintenance easier
            through professional solutions and clear communication.
          </p>

          <p className="text-slate-500 leading-8 mt-4">
            Whether it is a small repair or a larger installation,
            we focus on understanding your needs and delivering
            the right solution for your property.
          </p>

          <div className="grid sm:grid-cols-2 gap-5 mt-8">
            {benefits.map((benefit) => (
              <div key={benefit} className="flex gap-3 items-start">
                <CheckCircle2
                  size={20}
                  className="text-[#2675ff] shrink-0 mt-0.5"
                />
                <span className="text-sm font-semibold text-[#263a56]">
                  {benefit}
                </span>
              </div>
            ))}
          </div>

          <ScrollLink
            to="contact"
            smooth
            duration={550}
            offset={-75}
            className="primary-btn mt-9 cursor-pointer"
          >
            Talk to Our Team <ArrowRight size={17} />
          </ScrollLink>
        </motion.div>

      </div>
    </section>
  );
}
