
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Menu,
  X,
  Phone,
  ArrowUpRight,
  House
} from "lucide-react";
import { Link as ScrollLink } from "react-scroll";
import { siteData } from "../data/siteData";

const navItems = [
  ["Home", "home"],
  ["About", "about"],
  ["Services", "services"],
  ["Projects", "projects"],
  ["Contact", "contact"]
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  return (
    <>
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-xl border-b border-slate-100">
        <div className="container-main h-[78px] flex items-center justify-between">

          {/* Logo */}
          <ScrollLink
            to="home"
            smooth
            duration={500}
            className="cursor-pointer flex items-center gap-3"
            onClick={closeMenu}
          >
            <div className="w-11 h-11 rounded-xl bg-[#0b1830] flex items-center justify-center shadow-lg">
              <House size={25} strokeWidth={2.3} className="text-white" />
            </div>

            <div className="flex flex-col">
              <span className="text-[25px] leading-none font-extrabold tracking-tight text-[#0b1830]">
                {siteData.brand}
                <span className="text-[#2675ff]">.</span>
              </span>

              <span className="text-[9px] mt-1 tracking-[2.2px] font-extrabold text-slate-500">
                {siteData.brandSuffix}
              </span>
            </div>
          </ScrollLink>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-9">
            {navItems.map(([label, target]) => (
              <ScrollLink
                key={target}
                to={target}
                smooth
                duration={550}
                offset={-75}
                className="nav-link cursor-pointer"
              >
                {label}
              </ScrollLink>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-5">
            <a
              href={`tel:${siteData.phoneLink}`}
              className="flex items-center gap-2 text-sm font-bold text-[#0b1830]"
            >
              <Phone size={17} className="text-[#2675ff]" />
              {siteData.phone}
            </a>

            <ScrollLink
              to="contact"
              smooth
              duration={550}
              offset={-75}
              className="primary-btn cursor-pointer"
            >
              Get a Free Quote <ArrowUpRight size={16} />
            </ScrollLink>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            className="lg:hidden w-11 h-11 grid place-items-center rounded-xl bg-[#0b1830] text-white"
          >
            <Menu size={23} />
          </button>
        </div>
      </header>

      {/* Right Side Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <>
            {/* Background Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={closeMenu}
              className="fixed inset-0 z-[60] bg-[#081426]/60 backdrop-blur-sm lg:hidden"
            />

            {/* Drawer */}
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{
                type: "spring",
                damping: 28,
                stiffness: 260
              }}
              className="fixed top-0 right-0 bottom-0 z-[70] w-[85%] max-w-[380px] bg-white shadow-2xl lg:hidden flex flex-col"
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between px-6 h-[85px] border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#0b1830] flex items-center justify-center">
                    <House size={23} className="text-white" />
                  </div>

                  <div>
                    <div className="text-xl font-extrabold text-[#0b1830]">
                      {siteData.brand}
                      <span className="text-[#2675ff]">.</span>
                    </div>
                    <div className="text-[8px] tracking-[2px] font-extrabold text-slate-500">
                      {siteData.brandSuffix}
                    </div>
                  </div>
                </div>

                <button
                  onClick={closeMenu}
                  aria-label="Close menu"
                  className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-[#0b1830]"
                >
                  <X size={22} />
                </button>
              </div>

              {/* Drawer Navigation */}
              <div className="flex-1 px-6 py-8">
                <p className="text-[10px] font-extrabold tracking-[2px] text-[#2675ff] mb-5">
                  MENU
                </p>

                <nav className="flex flex-col">
                  {navItems.map(([label, target], index) => (
                    <motion.div
                      key={target}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.06 }}
                    >
                      <ScrollLink
                        to={target}
                        smooth
                        duration={500}
                        offset={-75}
                        onClick={closeMenu}
                        className="flex items-center justify-between py-5 border-b border-slate-100 text-[17px] font-bold text-[#0b1830] cursor-pointer hover:text-[#2675ff] transition-colors"
                      >
                        {label}
                        <ArrowUpRight size={18} className="text-slate-400" />
                      </ScrollLink>
                    </motion.div>
                  ))}
                </nav>

                {/* Contact Card */}
                <div className="mt-9 rounded-2xl bg-[#0b1830] p-6 text-white">
                  <p className="text-xs text-slate-300 mb-2">
                    Need professional home services?
                  </p>

                  <h3 className="text-xl font-extrabold mb-5">
                    Let's get your home sorted.
                  </h3>

                  <ScrollLink
                    to="contact"
                    smooth
                    duration={500}
                    offset={-75}
                    onClick={closeMenu}
                    className="flex items-center justify-center gap-2 w-full rounded-xl bg-[#2675ff] py-3 font-bold text-sm cursor-pointer"
                  >
                    Get a Free Quote
                    <ArrowUpRight size={17} />
                  </ScrollLink>
                </div>
              </div>

              {/* Drawer Footer */}
              <div className="p-6 border-t border-slate-100">
                <a
                  href={`tel:${siteData.phoneLink}`}
                  className="flex items-center gap-3 text-sm font-bold text-[#0b1830]"
                >
                  <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center">
                    <Phone size={18} className="text-[#2675ff]" />
                  </div>

                  <div>
                    <p className="text-[10px] text-slate-400 font-semibold">
                      CALL US
                    </p>
                    <p>{siteData.phone}</p>
                  </div>
                </a>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
