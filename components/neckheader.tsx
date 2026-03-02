"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ShoulderConsultationModal } from "./neckpopup";

interface NavbarProps {
  onToggleMobileMenu: () => void;
}

export default function Neckheader({ onToggleMobileMenu }: NavbarProps) {
  const [navScrolled, setNavScrolled] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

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
    setIsMobileMenuOpen(false);
  };

  const handleCloseConsultation = () => {
    setIsConsultationOpen(false);
  };

  const handleToggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleCloseMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const handleWhatsAppClick = () => {
    window.open("https://wa.me/918186959697", "_blank");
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
            : "bg-[#f5deb3]"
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

        {/* Center Navigation Menu - Hidden on mobile */}
        <div className="hidden md:flex bg-white rounded-full items-center gap-6 px-6 py-2 shadow-sm border border-gray-200">
          <a
            href="#services"
            className="relative text-[#1c1c1c] font-medium hover:text-[#ff5600] transition-colors whitespace-nowrap group"
          >
            Services
            <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#ff5600] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center"></span>
          </a>
          
          <div className="h-6 w-px bg-gray-300" aria-hidden="true"></div>
          
          <a
            href="#treatment"
            className="relative text-[#1c1c1c] font-medium hover:text-[#ff5600] transition-colors whitespace-nowrap group"
          >
            Treatments
            <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#ff5600] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center"></span>
          </a>
          
          <div className="h-6 w-px bg-gray-300" aria-hidden="true"></div>
          
          <a
            href="#faq"
            className="relative text-[#1c1c1c] font-medium hover:text-[#ff5600] transition-colors whitespace-nowrap group"
          >
            FAQ
            <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#ff5600] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center"></span>
          </a>
          
          <div className="h-6 w-px bg-gray-300" aria-hidden="true"></div>
          
          <a
            href="#testimonials"
            className="relative text-[#1c1c1c] font-medium hover:text-[#ff5600] transition-colors whitespace-nowrap group"
          >
            Testimonials
            <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#ff5600] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center"></span>
          </a>
        </div>

        {/* Right Section - Different for mobile and desktop */}
        <div className="flex items-center gap-4">
          {/* Desktop: Call to Action and Book Now Buttons */}
          {!isMobile && (
            <>
              <a
                href="tel:+918186959697"
                className="bg-[#010448] hover:bg-[#010448] text-white px-5 py-2 rounded-full font-medium transition text-base whitespace-nowrap"
              >
                Call Now +91 8186959697 
              </a>
              <button 
                className="bg-[#f79236] hover:bg-[#f79236] text-white px-5 py-2 rounded-full font-medium transition text-base whitespace-nowrap"
                onClick={handleOpenConsultation}
              >
                Book Now
              </button>
            </>
          )}
          
          {/* Mobile: WhatsApp Button and Hamburger Menu */}
          {isMobile && (
            <div className="flex items-center gap-2">
              {/* WhatsApp Chatbot Button */}
              <motion.button
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleWhatsAppClick}
                className="bg-green-500 hover:bg-green-600 text-white p-2 rounded-full shadow-lg transition-all duration-200 flex items-center justify-center"
                aria-label="Chat on WhatsApp"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893-.001-3.189-1.262-6.209-3.553-8.485"/>
                </svg>
              </motion.button>
              
              {/* Hamburger Menu */}
              <button 
                className="p-2 rounded-lg text-white hover:bg-white/20 transition-colors"
                onClick={handleToggleMobileMenu}
                aria-label="Open menu"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          )}
        </div>
      </motion.nav>

      {/* Mobile Menu Popup */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 bg-black/40 z-40"
              onClick={handleCloseMobileMenu}
            />
            
            {/* Mobile Menu Content - Full Screen Slides from right to left */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ 
                type: "spring", 
                damping: 30, 
                stiffness: 300
              }}
              className="fixed top-0 right-0 h-full w-full z-50 bg-white shadow-xl"
            >
              {/* Header Section */}
              <div className="bg-[#f5deb3] p-6 text-white">
                <div className="flex justify-between items-center">
                  {/* Increased Logo Size in Mobile Menu */}
                  <div className="flex items-center">
                    <Image
                      src="/logo.png"
                      alt="alora logo"
                      width={180}  // Increased from 120
                      height={60}  // Increased from 45
                      className="object-contain"
                    />
                  </div>
                  
                  {/* Close Button */}
                  <button
                    onClick={handleCloseMobileMenu}
                    className="p-3 hover:bg-white/20 rounded-full transition-colors flex items-center justify-center"
                    aria-label="Close menu"
                  >
                    <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Content Container */}
              <div className="p-6 h-full flex flex-col overflow-y-auto">
                {/* Contact Info */}
                <div className="bg-white rounded-2xl p-6 border border-gray-200 mb-8 shadow-lg">
                  <div className="space-y-4">
                    {/* Call to Action Button */}
                    <div 
                      className="bg-[#010448] rounded-xl p-4 text-white hover:bg-[#1a1a5e] transition-all duration-300 shadow-lg cursor-pointer"
                      onClick={() => {
                        window.open('tel:+918186959697');
                        handleCloseMobileMenu();
                      }}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                          </svg>
                        </div>
                        <div>
                          <div className="font-bold text-lg">Request a Call Back</div>
                        </div>
                      </div>
                    </div>

                    {/* Book Appointment Button */}
                    <button 
                      className="w-full bg-[#f79236] hover:bg-[#ff5600] text-white py-4 px-4 rounded-xl font-bold transition-all duration-300 shadow-lg text-lg flex items-center justify-center gap-3"
                      onClick={handleOpenConsultation}
                    >
                      <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                      </div>
                      Book Appointment
                    </button>

                    {/* Timing Information */}
                    <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl border border-gray-200">
                      <div className="w-12 h-12 bg-[#f79236] rounded-full flex items-center justify-center flex-shrink-0">
                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <div className="flex-1">
                        <div className="text-sm text-gray-600 mb-2">Working Hours</div>
                        <div className="font-semibold text-[#010448] mb-1">Saturday - Sunday</div>
                        <div className="font-bold text-[#f79236] text-lg mb-2">10:00 AM - 8:00 PM</div>
                        <div className="text-xs text-green-600 font-medium flex items-center gap-1">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          Open on Weekends
                        </div>
                      </div>
                    </div>

                    {/* WhatsApp Button */}
                    <a
                      href="https://wa.me/918186959697"
                      className="flex items-center justify-center gap-3 bg-green-500 hover:bg-green-600 text-white py-3 px-4 rounded-lg font-semibold transition-all duration-300 shadow-lg"
                      onClick={handleCloseMobileMenu}
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893-.001-3.189-1.262-6.209-3.553-8.485"/>
                      </svg>
                      <span className="text-base">Chat on WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Consultation Modal */}
      <ShoulderConsultationModal 
        isOpen={isConsultationOpen} 
        onClose={handleCloseConsultation} 
      />
    </>
  );
}