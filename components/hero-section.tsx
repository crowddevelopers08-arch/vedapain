"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X, Phone, Calendar, Shield, Star, Heart } from "lucide-react"
import { KneeconsultationModal } from "./kneepopupform"

export function Kneehero() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isConsultationOpen, setIsConsultationOpen] = useState(false)

  return (
    <>
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@100..900&display=swap');
        
        @keyframes slide-in {
          0% { opacity: 0; transform: translateY(-10px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
          100% { transform: translateY(0px); }
        }
        
        .mobile-menu-animation {
          animation: slide-in 0.3s ease-out;
        }
        
        .floating-element {
          animation: float 6s ease-in-out infinite;
        }
        
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in {
          animation: fadeIn 0.3s ease-out;
        }
        
        .glass-morphism {
          background: rgba(30, 30, 30, 0.98);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(255, 86, 0, 0.1);
        }
        
        .phone-button {
          position: relative;
          overflow: hidden;
          background: white;
          border: 1px solid rgba(255, 255, 255, 0.1);
          transition: all 0.3s ease;
        }
        
        .phone-button:hover {
          background: white;
        }
        
        .consultation-button {
          background: #ff5600;
          border: 1px solid rgba(255, 255, 255, 0.1);
          position: relative;
          overflow: hidden;
          transition: all 0.3s ease;
        }
        
        .consultation-button:hover {
          background: #ff6a1a;
        }
        
        .consultation-button,
        .phone-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border: none;
          border-radius: 50px;
          cursor: pointer;
          text-decoration: none;
          position: relative;
          overflow: hidden;
          font-family: 'Outfit', sans-serif;
          font-weight: 500;
          color: #fff;
          transition: all 0.3s ease;
          text-align: center;
          gap: 6px;
          white-space: nowrap;
          flex-shrink: 0;
          width: 100%;
        }

        /* Different base colors */
        .consultation-button {
          background: #ff5600;
        }
        
        .consultation-button:hover {
          background: #ff6a1a;
        }

        .phone-button {
          background: white;
          color: #010448;
        }
        
        .phone-button:hover {
          background: white;
        }

        /* Responsive button adjustments */
        .consultation-button,
        .phone-button {
          padding: 12px 20px;
          font-size: 16px;
          min-width: 140px;
        }

        @media (min-width: 375px) {
          .consultation-button,
          .phone-button {
            padding: 12px 22px;
            font-size: 16px;
            min-width: 150px;
          }
        }

        @media (min-width: 480px) {
          .consultation-button,
          .phone-button {
            padding: 12px 24px;
            font-size: 16px;
            min-width: 160px;
          }
        }

        @media (min-width: 640px) {
          .consultation-button,
          .phone-button {
            width: auto;
            min-width: 170px;
          }
        }

        @media (min-width: 768px) {
          .consultation-button,
          .phone-button {
            padding: 13px 26px;
            font-size: 17px;
            min-width: 180px;
          }
        }

        @media (min-width: 1024px) {
          .consultation-button,
          .phone-button {
            padding: 14px 28px;
            font-size: 18px;
            min-width: 190px;
          }
        }

        /* Icon sizes */
        .consultation-button svg,
        .phone-button svg {
          width: 18px;
          height: 18px;
        }

        @media (min-width: 768px) {
          .consultation-button svg,
          .phone-button svg {
            width: 20px;
            height: 20px;
          }
        }

        /* Image styling */
        .hero-image {
          border-radius: 12px;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
          transition: transform 0.3s ease;
          object-fit: cover;
          width: 100%;
          height: auto;
        }

        .hero-image:hover {
          transform: translateY(-5px);
        }

        /* Image container */
        .image-container {
          width: 100%;
          max-width: 500px;
          margin: 0 auto;
        }

        @media (min-width: 768px) {
          .image-container {
            max-width: 550px;
          }
        }

        @media (min-width: 1024px) {
          .image-container {
            max-width: 600px;
          }
        }

        @media (min-width: 1280px) {
          .image-container {
            max-width: 650px;
          }
        }
      `}</style>

      {/* Hero Section with Two Columns */}
      <section className="py-8 md:py-12 lg:py-16 px-4 sm:px-6 lg:px-8 bg-[#010448]" style={{fontFamily: "'Outfit', sans-serif" }}>
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left Content Section */}
            <div className="text-white space-y-6 md:space-y-8 order-2 lg:order-1">
              {/* Header Section */}
              <div className="space-y-4 md:space-y-6">
                <h1 className="text-2xl sm:text-3xl md:text-4xl max-[470px]:pt-14 pt-14 lg:text-5xl font-bold leading-tight text-center lg:text-left">
                  Best Knee Pain Treatment in Hyderabad
                         <span className="text-[#ff5600] block mt-2 text-xl sm:text-2xl md:text-3xl lg:text-4xl">
                    At Vedaa Pain Clinic
                  </span>
                </h1>
                
                <p className="text-base sm:text-lg md:text-xl text-gray-300 leading-relaxed max-w-3xl text-center lg:text-left">
                  We specialize in managing chronic and activity-related knee pain through clinical examination, advanced imaging, and Provide <span className="text-[#ff5600] font-bold"> Non-surgical interventional pain procedures & Radiofrequency Ablation (RFA).</span>
                </p>
              </div>

              {/* Mobile Image - Shows above content on mobile */}
              <div className="lg:hidden flex justify-center max-[470px]:mb-0 pt-4">
                <div className="relative image-container">
                  <img 
                    src="/2023-11-07.jpg" 
                    alt="Vedaa Pain Clinic - Best Knee Pain Treatment in Hyderabad"
                    className="hero-image w-full h-auto"
                  />
                  <div className="absolute -bottom-2 -right-2 w-20 h-20 bg-[#ff5600] rounded-full opacity-20 -z-10"></div>
                  <div className="absolute -top-2 -left-2 w-16 h-16 bg-[#010448] rounded-full opacity-20 -z-10"></div>
                </div>
              </div>

              {/* Features Grid */}
              <div className="space-y-4 md:space-y-6">
                {/* First Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-[470px]:pt-4 md:gap-6">
                  <div className="flex items-center justify-center sm:justify-start">
                    <div className="bg-[#ff5600] rounded-full p-3 mr-4 flex-shrink-0">
                      <Shield className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                    </div>
                    <span className="text-sm sm:text-base md:text-lg">7+ years of expertise</span>
                  </div>
                  
                  <div className="flex items-center justify-center sm:justify-start">
                    <div className="bg-[#f79236] rounded-full p-3 mr-4 flex-shrink-0">
                      <Heart className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                    </div>
                    <span className="text-sm sm:text-base md:text-lg">10,000+ patients treated</span>
                  </div>
                </div>

                {/* Second Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                  <div className="flex items-center justify-center sm:justify-start">
                    <div className="bg-[#010448] rounded-full p-3 mr-4 flex-shrink-0">
                      <Star className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                    </div>
                    <span className="text-sm sm:text-base md:text-lg">Customized treatment plan</span>
                  </div>
                  
                  <div className="flex items-center justify-center sm:justify-start">
                    <div className="bg-[#f5deb3] rounded-full p-3 mr-4 flex-shrink-0">
                      <Shield className="w-5 h-5 sm:w-6 sm:h-6 text-gray-800" />
                    </div>
                    <span className="text-sm sm:text-base md:text-lg">Ethical, patient-centric care</span>
                  </div>
                </div>

              </div>
              
              {/* Call to Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center lg:justify-start">
                <button
                  onClick={() => setIsConsultationOpen(true)}
                  className="consultation-button flex items-center justify-center px-8 py-4 text-base font-semibold"
                >
                  <Calendar className="w-5 h-5 mr-3" />
                  <span>Book Your Consultation</span>
                </button>

                <a
                  href="tel:+918186959697"
                  className="phone-button flex items-center justify-center px-8 py-4 text-base font-semibold"
                >
                  <Phone className="w-5 h-5 mr-3" />
                  <span>Call Now</span>
                </a>
              </div>
            </div>

            {/* Right Image Section - Hidden on mobile, shows on desktop */}
            <div className="hidden lg:flex justify-center lg:justify-end order-1 lg:order-2">
              <div className="relative image-container">
                <img 
                  src="/2023-11-07.jpg" 
                  alt="Vedaa Pain Clinic - Best Knee Pain Treatment in Hyderabad"
                  className="hero-image w-full h-auto"
                />
                <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-[#ff5600] rounded-full opacity-20 -z-10"></div>
                <div className="absolute -top-4 -left-4 w-20 h-20 bg-[#010448] rounded-full opacity-20 -z-10"></div>
                <div className="absolute -bottom-6 -left-6 w-16 h-16 bg-[#f79236] rounded-full opacity-15 -z-10"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <KneeconsultationModal isOpen={isConsultationOpen} onClose={() => setIsConsultationOpen(false)} />
    </>
  )
}