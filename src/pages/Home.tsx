import { motion } from "motion/react";
import { Verified, Calendar, HardHat, Clock, CreditCard, ArrowRight, Shield } from "lucide-react";
import { Link } from "react-router-dom";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.15 } }
};

const equipmentCards = [
  {
    name: "Heavy-Duty Tippers",
    tag: "10 & 12 Wheel",
    description: "High-capacity tippers designed for heavy-duty transport. Available for daily and monthly rental.",
    specs: [
      { label: "Payload", value: "25–35 Tons" },
      { label: "Type", value: "Heavy-Duty" },
    ],
    image: "/images/12 Wheels Tipper.jpeg",
  },
  {
    name: "Kobelco Excavators",
    tag: "Kobelco 380",
    description: "Advanced excavators for deep excavation, trenching, and heavy earthmoving work.",
    specs: [
      { label: "Efficiency", value: "Tier-4 Engines" },
      { label: "Reach", value: "Deep Trenching" },
    ],
    image: "/images/Kobelco 380.jpeg",
  },
  {
    name: "6 Wheels Tipper Lorry",
    tag: "Urban Pro",
    description: "Compact tippers ideal for tight spaces and urban projects requiring precision logistics.",
    specs: [
      { label: "Capacity", value: "10–15 Tons" },
      { label: "Type", value: "Compact" },
    ],
    image: "/images/6 Wheels Lorry.jpeg",
  },
];

const stats = [
  { value: "10+", label: "Years of Excellence" },
  { value: "500+", label: "Projects Completed" },
  { value: "100+", label: "Machinery Units" },
  { value: "50+", label: "Expert Operators" },
];

const advantages = [
  {
    icon: <Verified size={22} />,
    title: "Reliable Fleet",
    desc: "Every machine undergoes a 50-point safety check before deployment.",
  },
  {
    icon: <Calendar size={22} />,
    title: "Flexible Rental Plans",
    desc: "Daily, Weekly, or Monthly plans tailored to your budget.",
  },
  {
    icon: <HardHat size={22} />,
    title: "Experienced Operators",
    desc: "Skilled certified professionals to handle complex terrains.",
  },
];

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <header className="pt-28 pb-16 md:pt-40 md:pb-28 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.span variants={fadeIn} className="inline-block text-secondary font-semibold text-xs uppercase tracking-[0.2em] mb-5">
              Established Reliability
            </motion.span>
            <motion.h1 variants={fadeIn} className="font-headline font-extrabold text-4xl md:text-5xl lg:text-[3.5rem] text-primary leading-[1.08] tracking-tight mb-6">
              Reliable Heavy Equipment.{" "}
              <span className="text-secondary">Stronger Foundations.</span>
            </motion.h1>
            <motion.p variants={fadeIn} className="text-on-surface-variant text-base md:text-lg max-w-lg mb-8 leading-relaxed">
              Pearlwyn Infra delivers high-performance construction equipment and premium materials for projects of every scale.
            </motion.p>
            <motion.div variants={fadeIn} className="flex flex-wrap gap-3">
              <Link to="/equipment" className="bg-primary text-white px-7 py-3 font-headline font-semibold text-sm hover:bg-primary-container transition-colors">
                View Equipment
              </Link>
              <Link to="/contact" className="border border-outline text-primary px-7 py-3 font-headline font-semibold text-sm hover:border-primary hover:bg-surface transition-all">
                Get a Quote
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="relative"
          >
            <div className="aspect-[4/3] overflow-hidden shadow-2xl">
              <img
                src="/images/hero-construction.png"
                alt="Aerial view of an active construction site"
                className="w-full h-full object-cover"
                loading="eager"
                decoding="sync"
              />
            </div>
            <div className="absolute -bottom-5 -left-5 bg-white p-4 shadow-lg border border-outline-variant/30 hidden lg:flex items-center gap-3">
              <div className="w-10 h-10 bg-secondary/10 flex items-center justify-center">
                <Shield className="text-secondary" size={18} />
              </div>
              <div>
                <p className="font-headline font-bold text-sm text-primary">50+ Units Deployed</p>
                <p className="text-xs text-on-surface-variant">Active across Kerala</p>
              </div>
            </div>
          </motion.div>
        </div>
      </header>

      {/* Stats Strip */}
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

      {/* Equipment Highlights */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
        className="py-20 md:py-28 bg-white px-6"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-14 md:mb-16 gap-4">
            <div>
              <h2 className="font-headline font-bold text-3xl md:text-4xl text-primary tracking-tight">Equipment Highlights</h2>
              <div className="h-0.5 w-12 bg-secondary mt-4"></div>
            </div>
            <p className="text-on-surface-variant text-sm md:text-base max-w-sm leading-relaxed">
              Our fleet is meticulously maintained to ensure zero downtime on your project site.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {equipmentCards.map((card) => (
              <motion.div
                key={card.name}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="group bg-white border border-outline-variant/40 hover:border-secondary/30 hover:shadow-lg transition-all duration-300"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={card.image}
                    alt={card.name}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="font-headline font-bold text-lg text-primary">{card.name}</h3>
                    <span className="bg-surface text-on-surface-variant text-[10px] font-semibold px-2 py-0.5 uppercase tracking-wider shrink-0 ml-2">{card.tag}</span>
                  </div>
                  <p className="text-on-surface-variant text-sm leading-relaxed mb-5">{card.description}</p>
                  <div className="flex gap-6 border-t border-outline-variant/30 pt-4">
                    {card.specs.map((spec) => (
                      <div key={spec.label} className="flex flex-col">
                        <span className="text-[10px] font-semibold text-on-surface-variant/60 uppercase tracking-widest mb-0.5">{spec.label}</span>
                        <span className="text-sm font-semibold text-primary">{spec.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Why Choose Us */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
        className="py-20 md:py-28 bg-surface px-6"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-14 md:gap-20 items-start">
          <div>
            <span className="text-secondary font-semibold text-xs uppercase tracking-[0.2em] mb-4 block">The Advantage</span>
            <h2 className="font-headline font-bold text-3xl md:text-4xl text-primary mb-10 tracking-tight leading-tight">
              Why Construction Leaders Choose Us
            </h2>
            <div className="space-y-8">
              {advantages.map((item) => (
                <div key={item.title} className="flex gap-5">
                  <div className="w-11 h-11 shrink-0 bg-primary text-white flex items-center justify-center">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-headline font-semibold text-base text-primary mb-1">{item.title}</h4>
                    <p className="text-on-surface-variant text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="bg-white p-7 border border-outline-variant/40 border-l-2 border-l-secondary">
              <Clock className="text-secondary mb-4" size={24} />
              <h4 className="font-headline font-semibold text-base text-primary mb-2">On-Time Service</h4>
              <p className="text-on-surface-variant text-sm leading-relaxed">Punctuality is our promise. No more site delays due to logistics.</p>
            </div>
            <div className="bg-white p-7 border border-outline-variant/40 border-l-2 border-l-secondary sm:mt-6">
              <CreditCard className="text-secondary mb-4" size={24} />
              <h4 className="font-headline font-semibold text-base text-primary mb-2">Competitive Pricing</h4>
              <p className="text-on-surface-variant text-sm leading-relaxed">Premium equipment at rates that keep your project profitable.</p>
            </div>
          </div>
        </div>
      </motion.section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-white px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-headline font-bold text-2xl md:text-3xl text-primary mb-4 tracking-tight">Need Equipment Today?</h2>
          <p className="text-on-surface-variant text-base md:text-lg mb-8">
            Speak with our rental experts for a custom quote within 60 minutes.
          </p>
          <Link to="/contact" className="inline-flex items-center gap-2 bg-secondary text-white px-8 py-3.5 font-headline font-semibold text-sm hover:bg-secondary-container transition-colors">
            Contact Us Now <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}
