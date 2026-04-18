import { motion, AnimatePresence } from "motion/react";
import { Mail, Phone, MapPin, Send, Clock, ChevronDown } from "lucide-react";
import React, { useState } from "react";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    inquiryType: "Equipment Rental",
    details: "",
    requestCallback: false,
    callbackTime: "",
  });
  const [errors, setErrors] = useState({
    fullName: "",
    phone: "",
    email: "",
    details: "",
    callbackTime: "",
  });
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs = [
    {
      question: "What areas do you currently serve?",
      answer: "We primarily serve the Palakkad region and surrounding areas within a 100km radius for equipment rental and material supply.",
    },
    {
      question: "Do you provide operators with the heavy equipment?",
      answer: "Yes, all our heavy machinery rentals come with highly trained and certified operators to ensure safety and maximum efficiency on your site.",
    },
    {
      question: "What is the minimum rental period for equipment?",
      answer: "Our minimum rental period is typically one full shift (8 hours). However, we offer flexible daily, weekly, and monthly rental packages tailored to your project timeline.",
    },
    {
      question: "How quickly can construction materials be delivered?",
      answer: "For standard materials like M-Sand and Aggregates, we typically ensure delivery within 24-48 hours of order confirmation, subject to volume and site accessibility.",
    },
    {
      question: "What happens if a machine breaks down on site?",
      answer: "We have a dedicated 24/7 mobile maintenance team. In the rare event of a breakdown, our technicians will be dispatched immediately to repair the equipment or provide a replacement to minimize your downtime.",
    },
  ];

  const validateField = (name: string, value: string | boolean, currentData: typeof formData) => {
    let error = "";
    const strValue = typeof value === "string" ? value : "";
    switch (name) {
      case "fullName":
        if (!strValue.trim()) error = "Full Name is required";
        else if (strValue.trim().length < 3) error = "Full Name must be at least 3 characters";
        break;
      case "phone":
        if (!strValue.trim()) error = "Phone Number is required";
        else if (!/^\+?[0-9\s\-()]{7,15}$/.test(strValue)) error = "Please enter a valid phone number";
        break;
      case "email":
        if (!strValue.trim()) error = "Email Address is required";
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(strValue)) error = "Please enter a valid email address";
        break;
      case "details":
        if (!strValue.trim()) error = "Project Details are required";
        else if (strValue.trim().length < 10) error = "Please provide more details (at least 10 characters)";
        break;
      case "callbackTime":
        if (currentData.requestCallback && !strValue.trim()) error = "Preferred callback time is required";
        break;
      default:
        break;
    }
    return error;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const target = e.target as HTMLInputElement;
    const { name, value, type, checked } = target;
    const newValue = type === "checkbox" ? checked : value;

    setFormData((prev) => {
      const newData = { ...prev, [name]: newValue };
      const error = validateField(name, newValue, newData);
      setErrors((prevErrors) => {
        const newErrors = { ...prevErrors, [name]: error };
        if (name === "requestCallback" && !newValue) newErrors.callbackTime = "";
        return newErrors;
      });
      return newData;
    });
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const target = e.target as HTMLInputElement;
    const { name, value, type, checked } = target;
    const newValue = type === "checkbox" ? checked : value;
    const error = validateField(name, newValue, formData);
    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors = {
      fullName: validateField("fullName", formData.fullName, formData),
      phone: validateField("phone", formData.phone, formData),
      email: validateField("email", formData.email, formData),
      details: validateField("details", formData.details, formData),
      callbackTime: validateField("callbackTime", formData.callbackTime, formData),
    };
    setErrors(newErrors);
    if (Object.values(newErrors).some((err) => err !== "")) return;

    setIsSubmitting(true);
    const scriptUrl = "https://script.google.com/macros/s/AKfycbzIM98TdNMz4xryJ-E7toAkQgO9rnPVWb2Yq-WI1KofL4_4BRCeR3ZC2th5wOPMGn0c/exec";
    
    const submitData = new FormData();
    Object.entries(formData).forEach(([key, value]) => {
      submitData.append(key, value.toString());
    });

    try {
      await fetch(scriptUrl, {
        method: "POST",
        body: submitData,
        mode: "no-cors",
      });
      setSubmitted(true);
    } catch (error) {
      console.error("Error submitting form:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClassName = (field: keyof typeof errors) =>
    `w-full bg-surface border ${errors[field] ? "border-red-400" : "border-outline-variant/60 focus:border-secondary"} outline-none px-4 py-3 text-sm font-body transition-colors`;

  return (
    <div>
      {/* Hero — Uniform light hero */}
      <section className="pt-28 pb-16 md:pt-40 md:pb-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div initial="hidden" animate="visible" variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.1 } } }}>
            <motion.span variants={fadeIn} className="inline-block text-secondary font-semibold text-xs uppercase tracking-[0.2em] mb-5">
              Reach Out
            </motion.span>
            <motion.h1 variants={fadeIn} className="font-headline font-extrabold text-4xl md:text-5xl lg:text-[3.5rem] text-primary leading-[1.08] tracking-tight mb-6 max-w-3xl">
              Get in <span className="text-secondary">Touch</span>
            </motion.h1>
            <motion.p variants={fadeIn} className="text-on-surface-variant text-base md:text-lg max-w-2xl leading-relaxed">
              Have a project in mind? Our experts are ready to help you with equipment selection and material procurement.
            </motion.p>
          </motion.div>
        </div>
      </section>

      <div className="section-divider"></div>

      {/* Contact Content */}
      <section className="py-20 md:py-28 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 md:gap-16">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            <div className="space-y-7 mb-10">
              <div className="flex gap-4 group">
                <div className="w-11 h-11 bg-surface flex items-center justify-center shrink-0 group-hover:bg-secondary/10 transition-colors">
                  <Phone className="text-secondary" size={18} />
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-widest text-on-surface-variant mb-1">Call Us</p>
                  <p className="text-base font-semibold text-primary">+91 94464 84509</p>
                </div>
              </div>
              <div className="flex gap-4 group">
                <div className="w-11 h-11 bg-surface flex items-center justify-center shrink-0 group-hover:bg-secondary/10 transition-colors">
                  <Mail className="text-secondary" size={18} />
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-widest text-on-surface-variant mb-1">Email Us</p>
                  <p className="text-base font-semibold text-primary">contact@pearlwyninfra.com</p>
                </div>
              </div>
              <div className="flex gap-4 group">
                <div className="w-11 h-11 bg-surface flex items-center justify-center shrink-0 group-hover:bg-secondary/10 transition-colors">
                  <MapPin className="text-secondary" size={18} />
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-widest text-on-surface-variant mb-1">Visit Us</p>
                  <p className="text-base font-semibold text-primary">Mannarkkad, Palakkad, Kerala, India</p>
                </div>
              </div>
            </div>

            <div className="p-6 bg-primary text-white border border-outline-variant/20">
              <div className="flex items-center gap-3 mb-5">
                <Clock className="text-secondary" size={18} />
                <h4 className="font-headline font-semibold text-base">Business Hours</h4>
              </div>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <span className="text-slate-300">Mon – Sat</span>
                  <span className="font-semibold text-white">8:00 AM – 8:00 PM</span>
                </div>
                <div className="flex justify-between pt-1">
                  <span className="text-slate-300">Sunday</span>
                  <span className="font-semibold text-secondary">Emergency Only</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <div className="bg-white p-8 md:p-10 border border-outline-variant/40 border-t-[3px] border-t-secondary">
              {submitted ? (
                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-12">
                  <div className="w-16 h-16 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto mb-5">
                    <Send size={32} />
                  </div>
                  <h3 className="font-headline font-bold text-2xl text-primary mb-3">Request Received!</h3>
                  <p className="text-on-surface-variant text-sm">Our team will contact you within 60 minutes with a detailed quote.</p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ fullName: "", phone: "", email: "", inquiryType: "Equipment Rental", details: "", requestCallback: false, callbackTime: "" });
                      setErrors({ fullName: "", phone: "", email: "", details: "", callbackTime: "" });
                    }}
                    className="mt-6 text-secondary font-semibold text-sm underline underline-offset-2"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-semibold uppercase tracking-widest text-on-surface-variant">Full Name</label>
                      <input required type="text" name="fullName" value={formData.fullName} onChange={handleChange} onBlur={handleBlur} className={inputClassName("fullName")} placeholder="John Doe" />
                      {errors.fullName && <p className="text-red-500 text-xs">{errors.fullName}</p>}
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-semibold uppercase tracking-widest text-on-surface-variant">Phone Number</label>
                      <input required type="tel" name="phone" value={formData.phone} onChange={handleChange} onBlur={handleBlur} className={inputClassName("phone")} placeholder="+91 00000 00000" />
                      {errors.phone && <p className="text-red-500 text-xs">{errors.phone}</p>}
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-semibold uppercase tracking-widest text-on-surface-variant">Email Address</label>
                    <input required type="email" name="email" value={formData.email} onChange={handleChange} onBlur={handleBlur} className={inputClassName("email")} placeholder="john@example.com" />
                    {errors.email && <p className="text-red-500 text-xs">{errors.email}</p>}
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-semibold uppercase tracking-widest text-on-surface-variant">Inquiry Type</label>
                    <select name="inquiryType" value={formData.inquiryType} onChange={handleChange} onBlur={handleBlur} className="w-full bg-surface border border-outline-variant/60 focus:border-secondary outline-none px-4 py-3 text-sm font-body transition-colors">
                      <option>Equipment Rental</option>
                      <option>Material Supply</option>
                      <option>Project Consultation</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div className="space-y-3">
                    <label className="flex items-center gap-3 cursor-pointer group w-fit">
                      <div className="relative flex items-center justify-center">
                        <input
                          type="checkbox"
                          name="requestCallback"
                          checked={formData.requestCallback}
                          onChange={handleChange}
                          className="peer appearance-none w-4.5 h-4.5 border-2 border-outline-variant checked:bg-secondary checked:border-secondary transition-colors cursor-pointer"
                        />
                        <svg className="absolute w-2.5 h-2.5 text-white opacity-0 peer-checked:opacity-100 pointer-events-none transition-opacity" viewBox="0 0 14 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M1 5L4.5 8.5L13 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </div>
                      <span className="text-sm font-medium text-primary">Request a Callback</span>
                    </label>

                    <AnimatePresence>
                      {formData.requestCallback && (
                        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                          <div className="space-y-1.5 pt-2">
                            <label className="text-[10px] font-semibold uppercase tracking-widest text-on-surface-variant">Preferred Callback Time</label>
                            <input required={formData.requestCallback} type="datetime-local" name="callbackTime" value={formData.callbackTime} onChange={handleChange} onBlur={handleBlur} className={inputClassName("callbackTime")} />
                            {errors.callbackTime && <p className="text-red-500 text-xs">{errors.callbackTime}</p>}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-semibold uppercase tracking-widest text-on-surface-variant">Project Details</label>
                    <textarea required rows={4} name="details" value={formData.details} onChange={handleChange} onBlur={handleBlur} className={`${inputClassName("details")} resize-none`} placeholder="Tell us about your project requirements..." />
                    {errors.details && <p className="text-red-500 text-xs">{errors.details}</p>}
                  </div>

                  <button type="submit" disabled={isSubmitting} className="w-full bg-primary text-white py-3.5 font-headline font-semibold text-sm hover:bg-primary-container transition-colors flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed">
                    {isSubmitting ? "Submitting..." : (
                      <>Submit Request <Send size={16} /></>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 md:py-28 px-6 bg-surface">
        <div className="max-w-4xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="font-headline font-bold text-3xl md:text-4xl text-primary mb-4 tracking-tight">Frequently Asked Questions</h2>
            <p className="text-on-surface-variant text-sm md:text-base">Find quick answers to common questions about our services.</p>
          </motion.div>
          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="border border-outline-variant/40 bg-white overflow-hidden hover:border-secondary/30 transition-colors"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full flex items-center justify-between p-5 text-left"
                >
                  <span className="font-headline font-semibold text-base text-primary pr-6">{faq.question}</span>
                  <ChevronDown className={`text-secondary shrink-0 transition-transform duration-300 ${openFaq === index ? "rotate-180" : ""}`} size={18} />
                </button>
                <motion.div
                  initial={false}
                  animate={{ height: openFaq === index ? "auto" : 0, opacity: openFaq === index ? 1 : 0 }}
                  className="overflow-hidden"
                >
                  <p className="px-5 pb-5 text-on-surface-variant text-sm leading-relaxed border-t border-outline-variant/20 pt-4">
                    {faq.answer}
                  </p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
