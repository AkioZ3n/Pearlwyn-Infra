import { motion, AnimatePresence } from "motion/react";
import { Droplets, Mountain, Layers, Truck, CheckCircle2, ChevronDown } from "lucide-react";
import { useState } from "react";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

export default function Materials() {
  const [expandedItem, setExpandedItem] = useState<string | null>(null);
  const toggleExpand = (title: string) => setExpandedItem(expandedItem === title ? null : title);

  const materials = [
    {
      title: "M-Sand & P-Sand",
      description: "High-quality manufactured sand for concrete and plastering works, ensuring superior strength and finish.",
      icon: <Droplets className="text-secondary" size={28} />,
      image: "/images/m-sand.png",
      features: ["Washed & Sifted", "Zero Impurities", "Optimal Gradation"],
      specs: "Manufactured using advanced VSI crushers. Conforms to IS 383:2016 Zone II grading. Ideal for high-grade concrete (M30 and above) and fine plastering.",
    },
    {
      title: "Aggregates (20mm, 40mm)",
      description: "Crushed stone aggregates sourced from premium quarries, ideal for high-strength concrete mixes.",
      icon: <Mountain className="text-secondary" size={28} />,
      image: "/images/aggregates.png",
      features: ["Cubical Shape", "High Compressive Strength", "Clean Surface"],
      specs: "Machine-crushed, cubical aggregates ensuring better interlocking and higher compressive strength. Free from flaky and elongated particles.",
    },
    {
      title: "Gravel & Soil",
      description: "Premium filling materials including red soil and gravel for landscaping and foundation filling.",
      icon: <Layers className="text-secondary" size={28} />,
      image: "/images/gravel-soil.png",
      features: ["Rich Nutrient Content", "Excellent Compaction", "Sourced Locally"],
      specs: "Screened red soil suitable for agricultural and landscaping use. High-density gravel for robust foundation backfilling and road sub-bases.",
    },
  ];

  return (
    <div>
      {/* Hero — Uniform light hero */}
      <section className="pt-28 pb-16 md:pt-40 md:pb-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div initial="hidden" animate="visible" variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.1 } } }}>
            <motion.span variants={fadeIn} className="inline-block text-secondary font-semibold text-xs uppercase tracking-[0.2em] mb-5">
              Premium Supply
            </motion.span>
            <motion.h1 variants={fadeIn} className="font-headline font-extrabold text-4xl md:text-5xl lg:text-[3.5rem] text-primary leading-[1.08] tracking-tight mb-6 max-w-3xl">
              Premium Construction Materials
            </motion.h1>
            <motion.p variants={fadeIn} className="text-on-surface-variant text-base md:text-lg max-w-2xl leading-relaxed">
              Sourcing and supplying the highest grade materials to ensure the structural integrity of your infrastructure projects.
            </motion.p>
          </motion.div>
        </div>
      </section>

      <div className="section-divider"></div>

      {/* Materials Grid */}
      <section className="py-20 md:py-28 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {materials.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                whileHover={{ y: -4 }}
                transition={{ delay: index * 0.08, duration: 0.4 }}
                className="group bg-white border border-outline-variant/40 hover:border-secondary/30 hover:shadow-lg transition-all duration-300 overflow-hidden flex flex-col"
              >
                <div className="h-48 md:h-56 overflow-hidden relative">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    onError={(e) => {
                      // Fallback if image doesn't exist yet
                      e.currentTarget.src = "/images/materials-delivery.png";
                    }}
                  />
                  <div className="absolute top-4 left-4 w-12 h-12 bg-white/90 backdrop-blur flex items-center justify-center text-secondary shadow-sm">
                    {item.icon}
                  </div>
                </div>
                <div className="p-7 md:p-8 flex flex-col flex-grow">
                  <h3 className="font-headline font-bold text-xl text-primary mb-3">{item.title}</h3>
                  <p className="text-on-surface-variant text-sm leading-relaxed mb-6 flex-grow">{item.description}</p>
                  <ul className="space-y-3 mb-6">
                    {item.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2.5 text-sm font-medium text-primary">
                        <CheckCircle2 size={15} className="text-secondary shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <AnimatePresence>
                    {expandedItem === item.title && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="pt-4 pb-5 border-t border-outline-variant/20">
                          <span className="block text-[10px] font-semibold uppercase tracking-widest text-on-surface-variant/60 mb-2">Technical Specs</span>
                          <p className="text-sm text-on-surface-variant leading-relaxed">{item.specs}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <button
                    onClick={() => toggleExpand(item.title)}
                    className="w-full py-2.5 bg-surface text-primary font-semibold text-xs tracking-wide hover:bg-surface-container-high transition-colors flex items-center justify-center gap-1.5 mt-auto"
                  >
                    {expandedItem === item.title ? "HIDE SPECS" : "VIEW SPECS"}
                    <ChevronDown size={14} className={`transition-transform duration-300 ${expandedItem === item.title ? "rotate-180" : ""}`} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Logistics Section */}
      <section className="py-20 md:py-28 bg-surface px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="order-2 lg:order-1"
          >
            <div className="aspect-[4/3] overflow-hidden shadow-xl">
              <img
                alt="Construction material delivery logistics"
                className="w-full h-full object-cover"
                src="/images/materials-delivery.png"
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
              />
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="order-1 lg:order-2"
          >
            <div className="flex items-center gap-3 mb-6">
              <Truck className="text-secondary" size={20} />
              <span className="font-semibold text-secondary uppercase tracking-[0.2em] text-xs">Logistics Excellence</span>
            </div>
            <h2 className="font-headline font-bold text-3xl md:text-4xl text-primary mb-6 leading-tight tracking-tight">
              Prompt Delivery,<br />Zero Project Delays.
            </h2>
            <p className="text-on-surface-variant text-base md:text-lg mb-10 leading-relaxed">
              We understand that material delays can stall an entire site. Our dedicated logistics fleet ensures that your order reaches you exactly when you need it, regardless of the volume.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div className="border-l-2 border-secondary/30 pl-5">
                <p className="text-3xl md:text-4xl font-extrabold text-primary mb-1 font-headline">24/7</p>
                <p className="text-xs text-on-surface-variant uppercase font-semibold tracking-widest">Supply Support</p>
              </div>
              <div className="border-l-2 border-secondary/30 pl-5">
                <p className="text-3xl md:text-4xl font-extrabold text-primary mb-1 font-headline">100%</p>
                <p className="text-xs text-on-surface-variant uppercase font-semibold tracking-widest">Quality Tested</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
