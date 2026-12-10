import { useEffect, useState, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaBuilding,
  FaCheckCircle,
  FaCalendarAlt,
  FaCode,
  FaRocket,
  FaBookOpen,
  FaTimes,
  FaUser,
} from "react-icons/fa";
import { projectsData, type Project } from "../data/projects";

const cardColors = [
  "from-cyan-400 via-teal-400 to-emerald-400",
  "from-purple-500 via-indigo-400 to-cyan-400",
];

function TechPills({ technologies }: { technologies: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {technologies.map((tech) => (
        <span
          key={tech}
          className="px-3 py-1 rounded-lg text-xs font-medium border bg-slate-800/80 border-slate-700 text-slate-300"
        >
          {tech}
        </span>
      ))}
    </div>
  );
}

function FeatureList({ features }: { features: string[] }) {
  return (
    <ul className="space-y-2.5">
      {features.map((feature, i) => (
        <li key={i} className="flex items-start gap-2 text-xs md:text-sm text-slate-300 leading-relaxed">
          <FaCheckCircle className="text-cyan-400 text-xs mt-1 flex-shrink-0" />
          <span>{feature}</span>
        </li>
      ))}
    </ul>
  );
}

function CaseStudyModal({ project, onClose }: { project: Project; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[60] flex items-start justify-center bg-black/70 backdrop-blur-sm p-4 md:p-8 overflow-y-auto"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.article
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-study-title"
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 30, opacity: 0 }}
        transition={{ duration: 0.3 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl my-8 rounded-3xl border border-slate-700 bg-[#0a1324] shadow-2xl overflow-hidden"
      >
        <div className="h-1.5 bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-500" />

        <button
          onClick={onClose}
          aria-label="Close case study"
          className="absolute top-5 right-5 w-10 h-10 rounded-xl bg-slate-800/80 border border-slate-700 text-slate-300 hover:text-white hover:border-cyan-400 flex items-center justify-center transition"
        >
          <FaTimes />
        </button>

        <div className="p-7 md:p-10">
          <p className="uppercase tracking-[4px] text-emerald-400 text-xs font-semibold mb-2">Case Study</p>
          <h3 id="case-study-title" className="text-3xl md:text-4xl font-bold text-white pr-12">
            {project.title}
          </h3>
          {project.subtitle && <p className="text-lg text-cyan-400 font-medium mt-1">{project.subtitle}</p>}
          {project.status && (
            <p className="mt-4 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold">
              <FaRocket /> {project.status}
            </p>
          )}

          {project.stats && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-8">
              {project.stats.map((s) => (
                <div key={s.label} className="rounded-2xl bg-slate-900/80 border border-slate-800 p-4 text-center">
                  <p className="text-2xl font-extrabold text-cyan-400">{s.value}</p>
                  <p className="text-xs text-slate-400 mt-1">{s.label}</p>
                </div>
              ))}
            </div>
          )}

          <div className="mt-10 space-y-10">
            {project.caseStudy?.map((section) => (
              <section key={section.heading}>
                <h4 className="text-xl font-bold text-white mb-4 flex items-center gap-3">
                  <span className="w-1.5 h-6 rounded-full bg-gradient-to-b from-emerald-400 to-cyan-400" />
                  {section.heading}
                </h4>
                {section.paragraphs?.map((p, i) => (
                  <p key={i} className="text-slate-300 leading-relaxed mb-3">{p}</p>
                ))}
                {section.bullets && <FeatureList features={section.bullets} />}
                {section.items && (
                  <div className="grid md:grid-cols-2 gap-4">
                    {section.items.map((item) => (
                      <div key={item.title} className="rounded-2xl bg-slate-900/70 border border-slate-800 p-5">
                        <p className="font-semibold text-cyan-300 mb-2">{item.title}</p>
                        <p className="text-sm text-slate-300 leading-relaxed">{item.text}</p>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            ))}

            <section>
              <h4 className="text-xl font-bold text-white mb-4 flex items-center gap-3">
                <span className="w-1.5 h-6 rounded-full bg-gradient-to-b from-emerald-400 to-cyan-400" />
                Tech Stack
              </h4>
              <TechPills technologies={project.technologies} />
            </section>
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
}

function FeaturedProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="bg-slate-900/90 rounded-3xl border border-emerald-500/30 overflow-hidden hover:border-emerald-400/60 transition-all duration-300 shadow-2xl"
    >
      <div className="h-1.5 bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-500" />
      <div className="p-7 md:p-10 grid lg:grid-cols-5 gap-8">
        <div className="lg:col-span-3">
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-semibold">
              <FaUser /> {project.company}
            </span>
            {project.status && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold">
                <FaRocket /> {project.status}
              </span>
            )}
          </div>

          <h3 className="text-3xl md:text-4xl font-bold text-white leading-snug">{project.title}</h3>
          {project.subtitle && <p className="text-lg font-medium text-cyan-400 mt-1">{project.subtitle}</p>}
          <p className="text-sm text-slate-400 mt-1">{project.category}</p>

          <p className="text-slate-300 leading-relaxed mt-5">{project.description}</p>

          <div className="mt-6">
            <FeatureList features={project.features} />
          </div>

          {project.caseStudy && (
            <button
              onClick={onOpen}
              className="mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 via-cyan-500 to-blue-600 font-semibold text-white text-sm shadow-lg shadow-cyan-500/20 hover:scale-105 transition duration-300"
            >
              <FaBookOpen /> Read Case Study
            </button>
          )}
        </div>

        <div className="lg:col-span-2 flex flex-col gap-6">
          {project.stats && (
            <div className="grid grid-cols-2 gap-3">
              {project.stats.map((s) => (
                <div key={s.label} className="rounded-2xl bg-slate-950/70 border border-slate-800 p-5 text-center">
                  <p className="text-3xl font-extrabold text-cyan-400">{s.value}</p>
                  <p className="text-xs text-slate-400 mt-1">{s.label}</p>
                </div>
              ))}
            </div>
          )}
          <div className="rounded-2xl bg-slate-950/70 border border-slate-800 p-5">
            <h4 className="text-xs uppercase tracking-wider font-semibold text-slate-400 mb-3 flex items-center gap-1.5">
              <FaCode className="text-cyan-400" /> Tech Stack
            </h4>
            <TechPills technologies={project.technologies} />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function ProfessionalProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      viewport={{ once: true }}
      className="bg-slate-900/90 rounded-3xl border border-slate-800 overflow-hidden hover:border-cyan-500/40 transition-all duration-300 shadow-2xl flex flex-col justify-between"
    >
      <div>
        <div className={`h-1.5 bg-gradient-to-r ${cardColors[index % cardColors.length]}`} />
        <div className="p-7 md:p-8">
          <div className="flex items-center justify-between gap-2 text-xs uppercase tracking-wider text-slate-400 mb-4 pb-3 border-b border-slate-800">
            <span className="flex items-center gap-1.5 text-cyan-400 font-semibold">
              <FaBuilding />
              {project.company}
            </span>
            {project.period && (
              <span className="flex items-center gap-1 text-slate-400">
                <FaCalendarAlt />
                {project.period}
              </span>
            )}
          </div>

          <div className="mb-4">
            <div className="flex flex-wrap gap-2 mb-2">
              <span className="inline-block px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 text-xs font-semibold">
                {project.metrics}
              </span>
              {project.client && (
                <span className="inline-block px-3 py-1 rounded-full bg-purple-500/15 border border-purple-500/30 text-purple-300 text-xs font-semibold">
                  Client: {project.client}
                </span>
              )}
            </div>
            <h3 className="text-2xl font-bold text-white leading-snug">{project.title}</h3>
            <p className="text-sm font-medium text-cyan-400 mt-1">{project.category}</p>
          </div>

          <p className="text-slate-300 text-sm leading-relaxed mb-6">{project.description}</p>

          <div className="bg-slate-950/70 rounded-2xl p-4 border border-slate-800/80 mb-6">
            <h4 className="text-xs uppercase tracking-wider font-semibold text-slate-400 mb-3 flex items-center gap-1.5">
              <FaCode className="text-cyan-400" /> Key Features & Contributions
            </h4>
            <FeatureList features={project.features} />
          </div>
        </div>
      </div>

      <div className="px-7 md:px-8 pb-7 pt-4 border-t border-slate-800/80 mt-auto">
        <TechPills technologies={project.technologies} />
      </div>
    </motion.div>
  );
}

function SubHeading({ children }: { children: ReactNode }) {
  return (
    <h3 className="text-sm uppercase tracking-[4px] font-semibold text-slate-400 mb-6 flex items-center gap-3">
      <span className="h-px w-8 bg-cyan-500/60" />
      {children}
    </h3>
  );
}

export default function Projects() {
  const [openProject, setOpenProject] = useState<Project | null>(null);
  const personal = projectsData.filter((p) => p.kind === "personal");
  const professional = projectsData.filter((p) => p.kind === "professional");

  return (
    <section id="projects" className="section-padding relative overflow-hidden bg-[#050b18]">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 right-0 w-96 h-96 bg-blue-500/10 blur-[150px] rounded-full" />
        <div className="absolute bottom-10 left-0 w-96 h-96 bg-cyan-500/10 blur-[150px] rounded-full" />
      </div>

      <div className="container-max relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="uppercase tracking-[5px] text-cyan-400 text-sm font-semibold mb-2">Portfolio Showcase</p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white">
            Key <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-sky-300 bg-clip-text text-transparent">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto mt-4 rounded-full" />
          <p className="mt-6 text-gray-300 max-w-3xl mx-auto text-base md:text-lg leading-relaxed">
            Enterprise platforms delivered with{" "}
            <span className="text-cyan-400 font-semibold">ASP.NET Core, React.js and SQL databases</span>, plus a SaaS product I designed and built end to end.
          </p>
        </motion.div>

        <div className="mb-16">
          <SubHeading>Professional Work</SubHeading>
          <div className="grid lg:grid-cols-2 gap-8">
            {professional.map((project, index) => (
              <ProfessionalProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
        </div>

        {personal.length > 0 && (
          <div>
            <SubHeading>Personal Project</SubHeading>
            <div className="space-y-8">
              {personal.map((project) => (
                <FeaturedProjectCard key={project.id} project={project} onOpen={() => setOpenProject(project)} />
              ))}
            </div>
          </div>
        )}
      </div>

      <AnimatePresence>
        {openProject && <CaseStudyModal project={openProject} onClose={() => setOpenProject(null)} />}
      </AnimatePresence>
    </section>
  );
}
