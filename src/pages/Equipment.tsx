import { motion, AnimatePresence } from "motion/react";
import { CheckCircle, ChevronDown } from "lucide-react";
import { useState } from "react";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

export default function Equipment() {
  const [expandedItem, setExpandedItem] = useState<string | null>(null);
  const toggleExpand = (id: string) => setExpandedItem(expandedItem === id ? null : id);

  const equipmentList = [
    {
      id: "10W-TIPPER",
      name: "10 Wheels Tipper",
      image: "/images/10 Wheels Tipper.jpeg",
      specs: [
        { label: "Payload", value: "25 Tons" },
        { label: "Engine", value: "Diesel" },
      ],
      details: "The 10-wheel variant offers an optimal balance of payload capacity and maneuverability, making it ideal for medium to large construction sites.",
      highlight: true,
    },
    {
      id: "12W-TIPPER",
      name: "12 Wheels Tipper",
      image: "/images/12 Wheels Tipper.jpeg",
      specs: [
        { label: "Payload", value: "35 Tons" },
        { label: "Wheelbase", value: "Heavy Duty" },
      ],
      details: "Designed for maximum material transport, the 12-wheel tipper is the workhorse of major infrastructure projects, delivering unparalleled efficiency.",
      highlight: false,
    },
  ];

  const excavators = [
    {
      name: "Kobelco 380",
      series: "Master Series",
      image: "/images/Kobelco 380.jpeg",
      description: "Workhorse for mass excavation and heavy duty prep.",
      specs: [
        { label: "Weight", value: "32,000 KG" },
        { label: "Bucket", value: "1.9 M³" },
        { label: "Power", value: "197 KW" },
      ],
    },
    {
      name: "Kobelco 35 Mini",
      series: "Utility Series",
      image: "/images/Kobelco 35.png",
      description: "Unmatched performance for confined space operations.",
      specs: [
        { label: "Weight", value: "3,500 KG" },
        { label: "Dig Depth", value: "3.1 M" },
        { label: "Swing", value: "Zero Radius" },
      ],
    },
  ];

  return (
    <div>
      {/* Hero — Uniform light hero matching all pages */}
      <section className="pt-28 pb-16 md:pt-40 md:pb-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div initial="hidden" animate="visible" variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.1 } } }}>
            <motion.span variants={fadeIn} className="inline-block text-secondary font-semibold text-xs uppercase tracking-[0.2em] mb-5">
              Industrial Fleet
            </motion.span>
            <motion.h1 variants={fadeIn} className="font-headline font-extrabold text-4xl md:text-5xl lg:text-[3.5rem] text-primary leading-[1.08] tracking-tight mb-6 max-w-3xl">
              Our Equipment Fleet
            </motion.h1>
            <motion.p variants={fadeIn} className="text-on-surface-variant text-base md:text-lg max-w-2xl leading-relaxed">
              Engineering excellence through a robust fleet of high-performance machinery. Precision-maintained and ready for deployment.
            </motion.p>
          </motion.div>
        </div>
      </section>

      <div className="section-divider"></div>

      {/* Equipment Grid */}
      <div className="max-w-7xl mx-auto px-6 space-y-24 md:space-y-32 py-20 md:py-28">
        {/* Tippers */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex flex-col md:flex-row gap-8 md:gap-14 items-start">
            <div className="w-full md:w-1/3 md:sticky md:top-28">
              <span className="text-secondary/20 font-extrabold text-5xl md:text-6xl font-headline block mb-[-0.75rem]">01</span>
              <h2 className="font-headline font-bold text-2xl md:text-3xl text-primary mb-4">Tippers</h2>
              <p className="text-on-surface-variant text-sm md:text-base leading-relaxed mb-6">
                Built for durability and efficiency in large-scale material transport. Our BharatBenz fleet ensures maximum uptime.
              </p>
              <div className="bg-surface p-4 border border-outline-variant/40">
                <span className="block text-[10px] uppercase tracking-widest text-on-surface-variant font-semibold mb-1">Status</span>
                <span className="text-secondary font-semibold flex items-center gap-2 text-sm">
                  <CheckCircle size={14} /> Available for Immediate Rental
                </span>
              </div>
            </div>
            <div className="w-full md:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-6">
              {equipmentList.map((item) => (
                <motion.div
                  key={item.id}
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="group bg-white border border-outline-variant/40 hover:border-secondary/30 hover:shadow-lg transition-all duration-300 overflow-hidden"
                >
                  <div className="h-48 md:h-56 overflow-hidden relative">
                    {item.highlight && (
                      <div className="absolute top-3 left-3 bg-secondary text-white text-[10px] font-semibold px-2.5 py-1 uppercase tracking-wider z-10">Featured</div>
                    )}
                    <img
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                      src={item.image}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="absolute top-3 right-3 bg-primary/80 backdrop-blur-sm text-white px-2 py-0.5 text-[10px] font-semibold z-10">{item.id}</div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-headline font-bold text-lg text-primary mb-2">{item.name}</h3>
                    <div className="space-y-2 mb-5 text-sm">
                      {item.specs.map((spec) => (
                        <div key={spec.label} className="flex justify-between items-center border-b border-outline-variant/20 py-1">
                          <span className="text-on-surface-variant">{spec.label}</span>
                          <span className="font-semibold text-primary">{spec.value}</span>
                        </div>
                      ))}
                    </div>

                    <AnimatePresence>
                      {expandedItem === item.id && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: "easeInOut" }}
                          className="overflow-hidden"
                        >
                          <p className="text-sm text-on-surface-variant leading-relaxed mb-5 pt-2 border-t border-outline-variant/20">
                            {item.details}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <button
                      onClick={() => toggleExpand(item.id)}
                      className="w-full py-2.5 bg-surface text-primary font-semibold text-xs tracking-wide hover:bg-surface-container-high transition-colors flex items-center justify-center gap-1.5"
                    >
                      {expandedItem === item.id ? "HIDE DETAILS" : "VIEW DETAILS"}
                      <ChevronDown size={14} className={`transition-transform duration-300 ${expandedItem === item.id ? "rotate-180" : ""}`} />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Lorry Trucks */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex flex-col md:flex-row gap-8 md:gap-14 items-start">
            <div className="w-full md:w-1/3 md:order-2 md:sticky md:top-28">
              <span className="text-secondary/20 font-extrabold text-5xl md:text-6xl font-headline block mb-[-0.75rem]">02</span>
              <h2 className="font-headline font-bold text-2xl md:text-3xl text-primary mb-4">Lorry Trucks</h2>
              <p className="text-on-surface-variant text-sm md:text-base leading-relaxed mb-6">
                Optimized for efficient local and regional material movement with robust configurations.
              </p>
              <div className="border-l-2 border-secondary pl-4 py-2">
                <p className="text-on-surface-variant italic text-sm">"99% uptime record over the last quarter across all major projects."</p>
              </div>
            </div>
            <div className="w-full md:w-2/3 md:order-1">
              <div className="group relative overflow-hidden aspect-[4/3] md:aspect-video">
                <img
                  alt="6 Wheels Tipper Lorry"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                  src="/images/6 Wheels Lorry.jpeg"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-6 md:p-10">
                  <h3 className="text-white font-headline font-bold text-xl md:text-2xl mb-3">6 Wheels Tipper Lorry</h3>
                  <div className="flex flex-wrap gap-2">
                    <span className="bg-white/15 backdrop-blur-sm text-white px-3 py-1 text-[10px] font-semibold uppercase tracking-widest border border-white/20">Logistics</span>
                    <span className="bg-white/15 backdrop-blur-sm text-white px-3 py-1 text-[10px] font-semibold uppercase tracking-widest border border-white/20">Material Transport</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Excavators */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex flex-col md:flex-row gap-8 md:gap-14 items-start">
            <div className="w-full md:w-1/3 md:sticky md:top-28">
              <span className="text-secondary/20 font-extrabold text-5xl md:text-6xl font-headline block mb-[-0.75rem]">03</span>
              <h2 className="font-headline font-bold text-2xl md:text-3xl text-primary mb-4">Excavators</h2>
              <p className="text-on-surface-variant text-sm md:text-base leading-relaxed">
                Precision Kobelco engineering for superior hydraulic power and fuel efficiency in any terrain.
              </p>
            </div>
            <div className="w-full md:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-6">
              {excavators.map((exc) => (
                <motion.div
                  key={exc.name}
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="group bg-white border border-outline-variant/40 hover:border-secondary/30 hover:shadow-lg transition-all duration-300 overflow-hidden"
                >
                  <div className="relative overflow-hidden h-52 md:h-60">
                    <img
                      alt={exc.name}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                      src={exc.image}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="absolute bottom-3 left-3">
                      <span className={`text-white text-[10px] font-semibold px-2.5 py-1 uppercase tracking-wider ${exc.series === "Master Series" ? "bg-primary" : "bg-secondary"}`}>
                        {exc.series}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-headline font-bold text-lg text-primary mb-1.5">{exc.name}</h3>
                    <p className="text-sm text-on-surface-variant mb-5">{exc.description}</p>
                    <div className="space-y-2 text-xs uppercase tracking-wider text-on-surface-variant">
                      {exc.specs.map((spec) => (
                        <div key={spec.label} className="flex justify-between border-b border-outline-variant/20 pb-1.5">
                          <span>{spec.label}</span>
                          <span className="text-primary font-semibold">{spec.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
}
