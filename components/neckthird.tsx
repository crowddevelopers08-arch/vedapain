"use client"

import Image from "next/image"
import { Card } from "@/components/ui/card"
import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { CheckCircle } from "lucide-react"

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3
    }
  }
}

const itemVariants = {
  hidden: { 
    opacity: 0, 
    y: 30 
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

const imageVariants = {
  hidden: { 
    opacity: 0, 
    scale: 1.1,
    x: 30 
  },
  visible: {
    opacity: 1,
    scale: 1,
    x: 0,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 15,
      delay: 0.5
    }
  }
}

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

const iconVariants = {
  hidden: { 
    opacity: 0, 
    scale: 0.8,
    rotate: -180 
  },
  visible: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: {
      type: "spring",
      stiffness: 200,
      damping: 15,
      duration: 0.6
    }
  },
  hover: {
    scale: 1.2,
    rotate: 5,
    transition: {
      type: "spring",
      stiffness: 400,
      damping: 10
    }
  }
}

function BentoFeature({ title, className = "" }: { title: string; className?: string }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={itemVariants}
      whileHover={{ 
        scale: 1.02,
        transition: { type: "spring", stiffness: 400, damping: 25 }
      }}
      className="h-full"
    >
      <Card className={`border-[#010448]/30 p-1 backdrop-blur transition-all duration-300 hover:shadow-2xl hover:shadow-[#ff5600]/20 h-full ${className}`}>
        <div className="rounded-xl border border-[#010448]/20 p-4 sm:p-5 h-full flex items-center justify-center">
          <div className="flex items-center gap-3 w-full justify-center">
            <motion.div
              variants={iconVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              whileHover="hover"
            >
              <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6 text-[#f79236] flex-shrink-0" />
            </motion.div>
            <h3 className="text-base sm:text-lg font-semibold text-center text-[#010448]">{title}</h3>
          </div>
        </div>
      </Card>
    </motion.div>
  )
}

export function Neckwhy() {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })

  return (
    <>
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@100..900&display=swap');
      `}</style>
      <div className="overflow-hidden" style={{fontFamily: "'Outfit', sans-serif"}}>
        <section 
          ref={sectionRef}
          id="why" 
          data-animate="section" 
          className="mx-auto max-w-7xl px-4 sm:px-6 py-6 max-[470px]:py-6 sm:py-6 md:py-6"
        >
          {/* Animated Title */}
          <motion.div 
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
                Why Choose <span className="text-[#ff5600]">Vedaa</span> Pain Clinic?
              </h1>
            </motion.div>
          </motion.div>

          {/* Mobile Image - Only visible under 470px */}
          <motion.div 
            className="max-[470px]:block hidden mb-6 relative overflow-hidden rounded-xl border border-[#010448]/30 min-h-[250px]"
            variants={imageVariants}
            whileHover={{
              scale: 1.03,
              transition: { duration: 0.4 }
            }}
          >
            <Image
              src="/2023-11-28.jpg"
              alt="Vedaa Pain Clinic - Advanced Pain Management"
              fill
              className="object-cover"
              placeholder="blur"
              blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R"
            />
            <div className="absolute inset-0 bg-[#010448]/10 opacity-0 hover:opacity-100 transition-opacity duration-300" />
          </motion.div>
          
          {/* Main Content Grid */}
          <motion.div 
            className="flex flex-col xl:flex-row gap-4 sm:gap-6"
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={containerVariants}
          >
            {/* Left side - First 2 cards */}
            <div className="w-full xl:w-[35%] grid grid-cols-1 gap-4 sm:gap-6">
              <BentoFeature
                title="Clinical examination with advanced imaging (X-ray, MRI, Ultrasound)"
              />
              <BentoFeature
                title="Specialized in Expert in Non-Surgical Interventional Pain Procedures & Radiofrequency Ablation (RFA)"
              />
            </div>

            {/* Center - Image - Hidden on mobile under 470px */}
            <motion.div 
              className="w-full xl:w-[30%] relative overflow-hidden rounded-xl sm:rounded-2xl border border-[#010448]/30 min-h-[300px] sm:min-h-[350px] md:min-h-[400px] xl:min-h-0 xl:h-auto max-[470px]:hidden"
              variants={imageVariants}
              whileHover={{
                scale: 1.03,
                transition: { duration: 0.4 }
              }}
            >
              <Image
                src="/2023-11-28.jpg"
                alt="Vedaa Pain Clinic - Advanced Pain Management"
                fill
                className="object-cover"
                data-parallax="y"
                placeholder="blur"
                blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R"
              />
              {/* Solid overlay for better text readability */}
              <div className="absolute inset-0 bg-[#010448]/10 opacity-0 hover:opacity-100 transition-opacity duration-300" />
            </motion.div>

            {/* Right side - Last 2 cards */}
            <div className="w-full xl:w-[35%] grid grid-cols-1 gap-4 sm:gap-6">
              <BentoFeature
                title="Led by Experienced Doctor & Team"
              />
              <BentoFeature
                title="Complete care: Diagnosis → Treatment → Recovery"
              />
            </div>
          </motion.div>

          {/* Bottom full-width card */}
          <motion.div 
            className="mt-4 sm:mt-6"
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={itemVariants}
          >
            <BentoFeature
              title="Convenient Kukatpally location near Metro Station"
            />
          </motion.div>
        </section>
      </div>
    </>
  )
}