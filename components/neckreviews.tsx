"use client";

import { motion, useInView } from "framer-motion";
import { ClipboardCheck, Users, FileText, Search, Activity } from "lucide-react";
import { useRef } from "react";
import { FaWheelchair } from "react-icons/fa";

export default function ShoulderTreatmentProtocol() {
    const items = [
    {
      icon: <ClipboardCheck className="w-10 h-10 text-[#010448]" />,
      title: "Advanced Diagnostic Imaging",
      desc: "We use state-of-the-art imaging tools to get a clear and accurate view of your condition, helping us plan the best possible treatment for faster relief.",
    },
    {
      icon: <Activity className="w-10 h-10 text-[#010448]" />,
      title: "Targeted Treatment Strategy",
      desc: "Our treatments are evidence-based and minimally invasive, designed to reduce pain effectively and help you get back to your normal routine quickly.",
    },
    {
      icon: <FaWheelchair className="w-10 h-10 text-[#010448]" />,
      title: "Integrated Recovery Support",
      desc: "We combine rehabilitation, physiotherapy, and lifestyle guidance to ensure lasting recovery and prevent future pain.",
    },
    {
      icon: <Users className="w-10 h-10 text-[#010448]" />,
      title: "Expertise Consultation",
      desc: "Consult with our experienced pain specialists for a detailed assessment and expert guidance on the most suitable treatment options.",
    },
    {
      icon: <FileText className="w-10 h-10 text-[#010448]" />,
      title: "Comprehensive Case Review",
      desc: "We carefully study your medical reports, history, and symptoms to understand your condition completely before beginning treatment.",
    },
    {
      icon: <Search className="w-10 h-10 text-[#010448]" />,
      title: "Precise Root Cause Analysis",
      desc: "Our team identifies the exact reason behind your pain — not just the symptoms — ensuring a more effective and lasting solution.",
    },
    {
      icon: <ClipboardCheck className="w-10 h-10 text-[#010448]" />,
      title: "Personalized Care",
      desc: "Every treatment plan is tailored to your unique condition and needs, giving you focused care and better results.",
    },
  ];

  const titleVariants = {
    hidden: { 
      opacity: 0, 
      y: 20 
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15
      }
    }
  }

  const titleRef = useRef(null)
  const isInView = useInView(titleRef, { once: true, margin: "-50px" })

  return (
    <section
      className="py-10 max-[470px]:py-5 bg-white flex flex-col items-center justify-center"
      style={{ fontFamily: "'Outfit', sans-serif" }}
    >
      {/* Animated Title */}
      <motion.div 
        ref={titleRef}
        className="mb-6 sm:mb-8 text-center"
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={titleVariants}
      >
        <motion.div
          className="inline-block px-6 sm:px-8 py-4 sm:py-6 rounded-2xl bg-white shadow-lg border border-gray-100"
          whileHover={{ 
            scale: 1.02,
            boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
          }}
          transition={{ duration: 0.3 }}
        >
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#010448]">
            Our <span className="text-[#ff5600]">Treatment</span> Protocol
          </h1>
        </motion.div>
        <motion.h4 
  className="mt-4 text-[20px] sm:text-xl text-gray-700 font-semibold max-w-3xl mx-auto leading-normal"
  initial={{ opacity: 0, y: 20 }}
  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
  transition={{ delay: 0.3, duration: 0.6 }}
>
  Interventional Procedures for Chronic Pain
</motion.h4>

<motion.p 
  className="mt-4 text-base sm:text-lg text-gray-600 max-w-3xl mx-auto leading-normal"
  initial={{ opacity: 0, y: 20 }}
  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
  transition={{ delay: 0.3, duration: 0.6 }}
>
  We specialize in <span className="text-black">non-surgical </span> pain treatments like 
  <span className="text-black"> Nerve Blocks, Epidural Injections, and RFA </span>
  <br className="max-[470px]:block hidden" />
  <span className="leading-[2] block">Precisely Targeting Pain for Lasting Relief.</span>
</motion.p>
      </motion.div>

      {/* Row 1: 3 cards */}
      <div className="flex justify-center flex-wrap gap-10 mb-12">
        {items.slice(0, 3).map((item, index) => (
          <div
            key={index}
            className="flex flex-col items-center justify-center text-center w-72 px-4"
          >
            <div className="flex items-center justify-center mb-4 w-16 h-16 bg-[#f79236] rounded-full">
              {item.icon}
            </div>
            <h3 className="font-semibold text-lg text-[#010448] mb-2">
              {item.title}
            </h3>
            <p className="text-gray-600 leading-relaxed text-[15px] max-w-xs">
              {item.desc}
            </p>
          </div>
        ))}
      </div>

      {/* Row 2: 4 cards */}
      <div className="flex justify-center flex-wrap gap-10">
        {items.slice(3).map((item, index) => (
          <div
            key={index + 3}
            className="flex flex-col items-center justify-center text-center w-72 px-4"
          >
            <div className="flex items-center justify-center mb-4 w-16 h-16 bg-[#f79236] rounded-full">
              {item.icon}
            </div>
            <h3 className="font-semibold text-lg text-[#010448] mb-2">
              {item.title}
            </h3>
            <p className="text-gray-600 leading-relaxed text-[15px] max-w-xs">
              {item.desc}
            </p>
          </div>
        ))}
      </div>

      <style jsx global>{`
        @import url("https://fonts.googleapis.com/css2?family=Outfit:wght@100..900&display=swap");
      `}</style>
    </section>
  );
}