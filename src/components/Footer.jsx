import {
  ArrowUpRight,
  Phone
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn
} from "react-icons/fa";
import { Link as ScrollLink } from "react-scroll";
import { siteData } from "../data/siteData";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#081426] text-white pt-16 pb-8">
      <div className="container-main">

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-14 border-b border-slate-700">

          <div className="sm:col-span-2 lg:col-span-1">
            <ScrollLink
              to="home"
              smooth
              className="cursor-pointer inline-block"
            >
              <span className="text-3xl font-extrabold">
                {siteData.brand}
                <span className="text-[#4d91ff]">.</span>
              </span>

              <span className="block text-[9px] tracking-[2px] text-slate-400 font-extrabold">
                {siteData.brandSuffix}
              </span>
            </ScrollLink>

            <p className="text-slate-400 text-sm leading-7 mt-6 max-w-xs">
              Professional home service solutions designed to make
              your property more comfortable and easier to maintain.
            </p>

            <div className="flex gap-3 mt-6">
             {[FaFacebookF, FaInstagram, FaLinkedinIn].map((Icon, index) => (
  <a
    key={index}
    href="#contact"
    aria-label={`Social media ${index + 1}`}
    className="w-10 h-10 grid place-items-center rounded-lg bg-white/10 hover:bg-[#2675ff] transition"
  >
    <Icon size={18} />
  </a>
))}
            </div>
          </div>

          <div>
            <h4 className="font-extrabold mb-6">Quick Links</h4>

            <div className="flex flex-col gap-4">
              {[
                ["Home", "home"],
                ["About Us", "about"],
                ["Services", "services"],
                ["Our Work", "projects"],
                ["Contact", "contact"]
              ].map(([label, target]) => (
                <ScrollLink
                  key={target}
                  to={target}
                  smooth
                  className="footer-link cursor-pointer"
                >
                  {label}
                </ScrollLink>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-extrabold mb-6">Our Services</h4>

            <div className="flex flex-col gap-4">
              {siteData.services.map((service) => (
                <ScrollLink
                  key={service.id}
                  to="services"
                  smooth
                  className="footer-link cursor-pointer"
                >
                  {service.title}
                </ScrollLink>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-extrabold mb-6">Get In Touch</h4>

            <a
              href={`tel:${siteData.phoneLink}`}
              className="flex items-center gap-3 footer-link mb-5"
            >
              <Phone size={17} className="text-blue-400" />
              {siteData.phone}
            </a>

            <p className="text-sm text-slate-400 leading-7">
              {siteData.location}
            </p>

            <ScrollLink
              to="contact"
              smooth
              className="inline-flex items-center gap-2 text-blue-400 font-bold text-sm mt-6 cursor-pointer"
            >
              Request a Quote <ArrowUpRight size={17} />
            </ScrollLink>
          </div>

        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-between items-center pt-8">
          <p className="text-xs text-slate-500">
            © {currentYear} {siteData.brand} {siteData.brandSuffix}.
            All rights reserved.
          </p>

          <p className="text-xs text-slate-500">
            Designed with care. Built for your home.
          </p>
        </div>

      </div>
    </footer>
  );
}
