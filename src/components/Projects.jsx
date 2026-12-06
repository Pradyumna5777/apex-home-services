
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "Residential Plumbing",
    category: "Plumbing",
    image:
      "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?auto=format&fit=crop&w=1100&q=85"
  },
  {
    title: "Modern Electrical Setup",
    category: "Electrical",
    image:
      "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1100&q=85"
  },
  {
    title: "Home Interior Maintenance",
    category: "Maintenance",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1100&q=85"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="section-space bg-white">
      <div className="container-main">

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-12">
          <div>
            <span className="section-label">Our Work</span>

            <h2 className="section-title text-[#0b1830] mt-5">
              Quality in Every
              <span className="text-[#2675ff]"> Detail.</span>
            </h2>
          </div>

          <p className="text-slate-500 text-sm leading-7 max-w-md">
            Explore the types of home service work our team is
            equipped to support.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <div className="relative overflow-hidden rounded-xl">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="project-image transition-transform duration-500 group-hover:scale-105"
                />

                <span className="absolute top-4 left-4 px-4 py-2 rounded-full bg-white text-[#0b1830] text-xs font-bold">
                  {project.category}
                </span>
              </div>

              <div className="flex justify-between items-center gap-3 mt-5">
                <h3 className="text-lg font-extrabold text-[#0b1830]">
                  {project.title}
                </h3>

                <ArrowUpRight
                  size={21}
                  className="text-[#2675ff] shrink-0"
                />
              </div>
            </motion.article>
          ))}
        </div>

        <p className="text-xs text-slate-400 mt-6">
          Illustrative imagery for demonstration purposes.
        </p>

      </div>
    </section>
  );
}
