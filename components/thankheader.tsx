"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { AvnconsultationModal } from "./avnpopupform";

export default function Navbar() {
  const [navScrolled, setNavScrolled] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setNavScrolled(window.scrollY > 50);
    };
    
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", checkMobile);
    
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", checkMobile);
    };
  }, []);

  const handleOpenConsultation = () => {
    setIsConsultationOpen(true);
  };

  const handleCloseConsultation = () => {
    setIsConsultationOpen(false);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
        className={`fixed top-0 w-full z-50 flex justify-between items-center px-4 sm:px-6 md:px-16 py-3 md:py-4 transition-all duration-500 ${
          navScrolled
            ? "bg-[#f5deb3] backdrop-blur-md shadow-md"
            : "bg-transparent"
        }`}
      >
        {/* Left Logo */}
        <div className="flex items-center gap-4 md:gap-10">
          <Image
            src="/logo.png"
            alt="alora logo"
            width={isMobile ? 120 : 200}
            height={isMobile ? 45 : 40}
            className="object-contain"
          />
        </div>
        
        {/* Right Section */}
        <div className="flex items-center gap-4">
          {/* Desktop: Call Now Button */}
          {!isMobile && (
            <a
              href="tel:+918186959697"
              className="bg-[#010448] hover:bg-[#010448] text-white px-5 py-2 rounded-full font-medium transition text-base whitespace-nowrap"
            >
              Call Now +91 8186959697 
            </a>
          )}
          
          {/* Mobile: Call Now Button */}
          {isMobile && (
            <a
              href="tel:+918186959697"
              className="bg-[#010448] hover:bg-[#010448] text-white px-4 py-2 rounded-full font-medium transition text-sm whitespace-nowrap"
            >
              Call Now
            </a>
          )}
        </div>
      </motion.nav>

      {/* Consultation Modal */}
      <AvnconsultationModal 
        isOpen={isConsultationOpen} 
        onClose={handleCloseConsultation} 
      />
    </>
  );
}