import { motion, AnimatePresence } from "motion/react";
import { ShieldCheck, Users, Target, Award, HardHat, ChevronDown } from "lucide-react";
import { useState } from "react";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

export default function About() {
  const [expandedSection, setExpandedSection] = useState<string | null>(null);
  const toggleExpand = (section: string) => setExpandedSection(expandedSection === section ? null : section);

  const stats = [
    { value: "10+", label: "Years Excellence" },
    { value: "500+", label: "Projects Completed" },
    { value: "100+", label: "Machinery Units" },
    { value: "50+", label: "Expert Operators" },
  ];

  const values = [
    {
      icon: <ShieldCheck size={32} />,
      title: "Safety First",
      description: "We prioritize the safety of our operators and your site above all else.",
    },
    {
      icon: <Users size={32} />,
      title: "Client Centric",
      description: "Your project goals are our goals. We adapt to your specific needs.",
    },
    {
      icon: <HardHat size={32} />,
      title: "Operational Excellence",
      description: "Meticulous maintenance and skilled operation define our daily work.",
    },
  ];

  return (
    <div>
      {/* Hero — Uniform light hero */}
      <section className="pt-28 pb-16 md:pt-40 md:pb-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div initial="hidden" animate="visible" variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.1 } } }}>
            <motion.span variants={fadeIn} className="inline-block text-secondary font-semibold text-xs uppercase tracking-[0.2em] mb-5">
              Our Legacy
            </motion.span>
            <motion.h1 variants={fadeIn} className="font-headline font-extrabold text-4xl md:text-5xl lg:text-[3.5rem] text-primary leading-[1.08] tracking-tight mb-6 max-w-4xl mx-auto">
              Building the Infrastructure of Tomorrow.
            </motion.h1>
            <motion.p variants={fadeIn} className="text-on-surface-variant text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
              Pearlwyn Infra is a premier name in heavy equipment rental and construction material supply. With a focus on reliability, safety, and efficiency, we empower developers to execute complex projects with confidence.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="bg-primary py-12 md:py-14 px-6"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((s) => (
            <div key={s.label}>
              <p className="text-3xl md:text-4xl font-extrabold text-white mb-1.5 font-headline">{s.value}</p>
              <p className="text-[11px] text-slate-400 font-medium uppercase tracking-widest">{s.label}</p>
            </div>
          ))}
        </div>
      </motion.section>

      {/* Mission & Vision */}
      <section className="py-20 md:py-28 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="group bg-white p-8 md:p-10 border border-outline-variant/40 border-l-[3px] border-l-primary hover:shadow-lg transition-all duration-300 flex flex-col"
          >
            <Target className="text-secondary mb-6" size={36} />
            <h2 className="font-headline font-bold text-2xl text-primary mb-4">Our Mission</h2>
            <p className="text-on-surface-variant text-sm md:text-base leading-relaxed flex-grow">
              To provide the construction industry with the most reliable equipment and high-quality materials, backed by exceptional service, to ensure every project is built on a foundation of excellence.
            </p>

            <AnimatePresence>
              {expandedSection === "mission" && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <div className="pt-5 mt-5 border-t border-outline-variant/20">
                    <p className="text-sm text-on-surface-variant leading-relaxed">
                      We achieve this by maintaining a rigorous maintenance schedule for all our machinery, sourcing materials only from certified and ethical suppliers, and continuously training our workforce to meet the highest industry standards. Our goal is to be an extension of your team, anticipating needs and solving problems before they impact your timeline.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <button
              onClick={() => toggleExpand("mission")}
              className="mt-6 text-xs font-semibold uppercase tracking-widest text-primary hover:text-secondary transition-colors flex items-center gap-1.5 self-start"
            >
              {expandedSection === "mission" ? "Read Less" : "Read More"}
              <ChevronDown size={14} className={`transition-transform duration-300 ${expandedSection === "mission" ? "rotate-180" : ""}`} />
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="group bg-white p-8 md:p-10 border border-outline-variant/40 border-l-[3px] border-l-secondary hover:shadow-lg transition-all duration-300 flex flex-col"
          >
            <Award className="text-primary mb-6" size={36} />
            <h2 className="font-headline font-bold text-2xl text-primary mb-4">Our Vision</h2>
            <p className="text-on-surface-variant text-sm md:text-base leading-relaxed flex-grow">
              To be the most trusted infrastructure partner in India, recognized for our commitment to safety, innovation, and the seamless delivery of construction solutions.
            </p>

            <AnimatePresence>
              {expandedSection === "vision" && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <div className="pt-5 mt-5 border-t border-outline-variant/20">
                    <p className="text-sm text-on-surface-variant leading-relaxed">
                      We envision a future where Pearlwyn Infra is synonymous with sustainable and efficient construction practices. We aim to expand our footprint across the nation, integrating smart technologies into our fleet management and material logistics, thereby setting new benchmarks for quality and reliability in the infrastructure sector.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <button
              onClick={() => toggleExpand("vision")}
              className="mt-6 text-xs font-semibold uppercase tracking-widest text-primary hover:text-secondary transition-colors flex items-center gap-1.5 self-start"
            >
              {expandedSection === "vision" ? "Read Less" : "Read More"}
              <ChevronDown size={14} className={`transition-transform duration-300 ${expandedSection === "vision" ? "rotate-180" : ""}`} />
            </button>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 md:py-28 px-6 bg-surface">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-headline font-bold text-3xl md:text-4xl text-primary text-center mb-14 md:mb-16 tracking-tight"
          >
            Our Core Values
          </motion.h2>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
          >
            {values.map((v) => (
              <motion.div
                key={v.title}
                variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="text-center px-6 py-10 bg-white border border-outline-variant/40 hover:border-secondary/30 hover:shadow-lg transition-all duration-300 group"
              >
                <div className="w-16 h-16 bg-surface flex items-center justify-center mx-auto mb-6 group-hover:bg-secondary/10 transition-colors duration-300">
                  <div className="text-primary group-hover:text-secondary transition-colors duration-300">{v.icon}</div>
                </div>
                <h4 className="font-headline font-bold text-xl text-primary mb-3">{v.title}</h4>
                <p className="text-on-surface-variant text-sm leading-relaxed">{v.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
