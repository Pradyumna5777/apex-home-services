
import { useState } from "react";
import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ArrowUpRight,
  Send
} from "lucide-react";
import { siteData } from "../data/siteData";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: ""
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = encodeURIComponent(
      `Website inquiry - ${form.service}`
    );

    const body = encodeURIComponent(
      `Name: ${form.name}\n` +
      `Email: ${form.email}\n` +
      `Phone: ${form.phone}\n` +
      `Service: ${form.service}\n\n` +
      `Message:\n${form.message}`
    );

    setStatus("Opening your email application...");

    window.location.href =
      `mailto:${siteData.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="section-space bg-[#f5f8fc]">
      <div className="container-main">

        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="section-label">Get In Touch</span>

          <h2 className="section-title text-[#0b1830] mt-5">
            Let's Take Care of
            <span className="text-[#2675ff]"> Your Home.</span>
          </h2>

          <p className="text-slate-500 mt-5 leading-7">
            Have a repair, installation or maintenance requirement?
            Tell us what you need and we'll help you take the next step.
          </p>
        </div>

        <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-8 items-stretch">

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-[#0b1830] rounded-2xl p-8 sm:p-10 text-white"
          >
            <h3 className="text-2xl font-extrabold">
              Contact Information
            </h3>

            <p className="text-slate-400 text-sm leading-7 mt-4">
              Reach out to discuss your home service requirements.
              We're happy to help you find the right solution.
            </p>

            <div className="space-y-7 mt-10">

              <a
                href={`tel:${siteData.phoneLink}`}
                className="flex gap-4 items-start group"
              >
                <div className="benefit-icon">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-xs text-slate-400">Call Us</p>
                  <p className="font-bold mt-1 group-hover:text-blue-400">
                    {siteData.phone}
                  </p>
                </div>
              </a>

              <a
                href={`mailto:${siteData.email}`}
                className="flex gap-4 items-start group"
              >
                <div className="benefit-icon">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-xs text-slate-400">Email Us</p>
                  <p className="font-bold mt-1 group-hover:text-blue-400 break-all">
                    {siteData.email}
                  </p>
                </div>
              </a>

              <div className="flex gap-4 items-start">
                <div className="benefit-icon">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-xs text-slate-400">Service Location</p>
                  <p className="font-bold mt-1">{siteData.location}</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="benefit-icon">
                  <Clock size={20} />
                </div>
                <div>
                  <p className="text-xs text-slate-400">Business Hours</p>
                  <p className="font-bold mt-1">{siteData.hours}</p>
                </div>
              </div>

            </div>

            <div className="mt-10 pt-7 border-t border-slate-700">
              <p className="text-sm text-slate-300 font-semibold">
                Our service areas
              </p>

              <div className="flex flex-wrap gap-2 mt-4">
                {siteData.serviceAreas.map((area) => (
                  <span
                    key={area}
                    className="text-xs px-3 py-2 rounded-full bg-white/10 text-slate-300"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl p-8 sm:p-10 shadow-sm border border-slate-100"
          >
            <h3 className="text-2xl font-extrabold text-[#0b1830]">
              Request a Free Quote
            </h3>

            <p className="text-slate-500 text-sm mt-3 mb-8">
              Fill in the details below and tell us about your project.
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-bold text-[#0b1830] mb-2">
                    Your Name *
                  </label>
                  <input
                    required
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    className="contact-input"
                    placeholder="John Smith"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-[#0b1830] mb-2">
                    Email Address *
                  </label>
                  <input
                    required
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    className="contact-input"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-bold text-[#0b1830] mb-2">
                    Phone Number
                  </label>
                  <input
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    className="contact-input"
                    placeholder="Your phone number"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-[#0b1830] mb-2">
                    Select Service *
                  </label>
                  <select
                    required
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                    className="contact-input"
                  >
                    <option value="">Choose a service</option>
                    {siteData.services.map((service) => (
                      <option key={service.id} value={service.title}>
                        {service.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-[#0b1830] mb-2">
                  Tell Us About Your Project *
                </label>
                <textarea
                  required
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={5}
                  className="contact-input resize-none"
                  placeholder="Describe the service you need..."
                />
              </div>

              <button
                type="submit"
                className="primary-btn w-full"
              >
                Send Inquiry <Send size={17} />
              </button>

              <p role="status" className="text-xs text-slate-500">
                {status}
              </p>

              <p className="text-xs text-slate-400">
                This demo form uses your device's email application.
                Connect a real form service or backend before commercial launch.
              </p>

            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
