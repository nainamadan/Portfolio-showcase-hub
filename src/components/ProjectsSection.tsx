import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";

const projects = [
  {
    title: "Dashboard UI",
    description:
      "A modern analytics dashboard with real-time data visualization and dark-mode interface.",
    tags: ["React", "TypeScript", "Tailwind"],
    image: project1,
  },
  {
    title: "E-Commerce App",
    description:
      "Full-featured mobile shopping experience with smooth animations and intuitive checkout flow.",
    tags: ["Next.js", "Stripe", "Prisma"],
    image: project2,
  },
  {
    title: "Brand Identity",
    description:
      "Complete visual identity system including logo, typography, and brand guidelines.",
    tags: ["Design", "Figma", "Branding"],
    image: project3,
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.15 },
  }),
};

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 md:py-32">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <p className="font-body text-sm uppercase tracking-[0.3em] text-primary mb-3">
            Portfolio
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground">
            Selected Projects
          </h2>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={cardVariants}
              className="group rounded-xl overflow-hidden bg-card-gradient shadow-card border border-border hover:border-primary/30 transition-colors duration-500"
            >
              <div className="relative overflow-hidden aspect-[4/3]">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                  <a
                    href="#"
                    className="rounded-full bg-primary p-3 text-primary-foreground hover:opacity-80 transition-opacity"
                    aria-label="View live"
                  >
                    <ExternalLink size={18} />
                  </a>
                  <a
                    href="#"
                    className="rounded-full bg-secondary p-3 text-secondary-foreground hover:opacity-80 transition-opacity"
                    aria-label="View code"
                  >
                    <Github size={18} />
                  </a>
                </div>
              </div>

              <div className="p-6">
                <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                  {project.title}
                </h3>
                <p className="font-body text-sm text-muted-foreground mb-4 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
