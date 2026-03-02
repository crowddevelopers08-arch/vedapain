"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X, Phone, Calendar, Shield, Star, Heart } from "lucide-react"
import { BackconsultationModal } from "./backpopupform"

export function Backhero() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isConsultationOpen, setIsConsultationOpen] = useState(false)

  return (
    <>
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@100..900&display=swap');
        
        @keyframes pulse-grow {
          0% { transform: scale(1); }
          50% { transform: scale(1.05); }
          100% { transform: scale(1); }
        }
        
        @keyframes slide-in {
          0% { opacity: 0; transform: translateY(-10px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
          100% { transform: translateY(0px); }
        }
        
        .btn-animation:hover {
          animation: pulse-grow 0.5s ease-in-out;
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
        
        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.05);
          }
        }
        
        @keyframes shimmer {
          0% {
            background-position: -200px 0;
          }
          100% {
            background-position: calc(200px + 100%) 0;
          }
        }
        
        .animate-fade-in {
          animation: fadeIn 0.3s ease-out;
        }
        
        .animate-pulse-slow {
          animation: pulse 2s ease-in-out infinite;
        }
        
        .shimmer-effect {
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 86, 0, 0.1),
            transparent
          );
          background-size: 200px 100%;
          animation: shimmer 2s infinite;
        }
        
        .glass-morphism {
          background: rgba(1, 4, 72, 0.98);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(255, 86, 0, 0.1);
        }
        
        .phone-button {
          position: relative;
          overflow: hidden;
          background: linear-gradient(135deg, #ff5600, #e64a00);
          border: 1px solid rgba(255, 255, 255, 0.1);
          box-shadow: 0 4px 15px rgba(255, 86, 0, 0.3);
          transition: all 0.3s ease;
        }
        
        .phone-button::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
          transition: left 0.5s ease;
        }
        
        .phone-button:hover::before {
          left: 100%;
        }
        
        .phone-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(255, 86, 0, 0.4);
        }
        
        .consultation-button {
          background: linear-gradient(135deg, #ff5600, #e64a00);
          border: 1px solid rgba(255, 255, 255, 0.1);
          box-shadow: 0 4px 15px rgba(255, 86, 0, 0.2);
          position: relative;
          overflow: hidden;
          transition: all 0.3s ease;
        }
        
        .consultation-button::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(45deg, transparent 30%, rgba(255, 255, 255, 0.1) 50%, transparent 70%);
          transform: translateX(-100%);
          transition: transform 0.6s ease;
        }
        
        .consultation-button:hover::after {
          transform: translateX(100%);
        }
        
        .consultation-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(255, 86, 0, 0.3);
        }
      `}</style>

      {/* Hero Section with Updated Content */}
      <section className="pt-16 min-h-[80vh] md:pt-24 lg:pt-32 pb-12 md:pb-16 lg:pb-20 bg-gradient-to-b from-[#010448] to-black px-4 sm:px-6 lg:px-8" style={{fontFamily: "'Outfit', sans-serif" }}>
        <div className="container mx-auto flex flex-col md:grid md:grid-cols-2 gap-10 md:gap-8 lg:gap-12 items-center">
          {/* Content Section */}
          <div className="text-white space-y-5 md:space-y-6 order-1 md:order-1">
            <h1 className="text-[50px] max-[470px]:text-[24px] max-[470px]:pt-[20px] max-[470px]:text-center sm:text-4xl md:text-5xl lg:text-[50px] font-bold leading-tight">
              Best Lower Back Pain 
              <span className="text-[#ff5600]"> Treatment in Hyderabad</span>
            </h1>
            
            <p className="text-base max-[470px]:text-center sm:text-lg md:text-xl text-gray-300 leading-relaxed">
              At Vedaa Pain Clinic, we specialize in diagnosing and treating chronic back pain and sciatica through clinical examination, advanced imaging, and personalized non-surgical Procedures.
            </p>

            {/* Image Section - Mobile Only */}
            <div className="relative mb-6 md:mb-0 order-2 md:order-2 block md:hidden">
              <div className="floating-element relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-96 lg:h-96 xl:w-[500px] xl:h-[500px] mx-auto">
                {/* Main circular image */}
                <div className="absolute inset-0 rounded-full overflow-hidden border-4 border-white/20 shadow-2xl">
                  <img 
                    src="bakk.jpg" 
                    alt="Back pain treatment" 
                    className="w-full h-full object-cover"
                  />
                </div>
                
                {/* Floating circular element 1 */}
                <div className="absolute -top-2 -right-2 sm:-top-3 sm:-right-3 md:-top-2 md:-right-2 lg:top-4 lg:right-2 bg-[#ff5600] rounded-full w-16 h-16 sm:w-18 sm:h-18 md:w-20 md:h-20 lg:w-24 lg:h-24 xl:w-28 xl:h-28 flex items-center justify-center shadow-xl floating-element" style={{animationDelay: '1s'}}>
                  <div className="text-white text-center">
                    <span className="block text-xs sm:text-sm md:text-base lg:text-lg font-bold">7+</span>
                    <span className="block text-[10px] sm:text-xs">Years Experience</span>
                  </div>
                </div>
                
                {/* Floating circular element 2 */}
                <div className="absolute -bottom-4 -left-2 sm:-bottom-5 sm:-left-3 md:-bottom-4 md:-left-2 lg:-bottom-2 lg:left-2 bg-[#f5deb3] rounded-full w-18 h-18 sm:w-20 sm:h-20 md:w-22 md:h-22 lg:w-28 lg:h-28 xl:w-32 xl:h-32 flex items-center justify-center shadow-xl floating-element" style={{animationDelay: '2s'}}>
                  <div className="text-[#010448] text-center">
                    <span className="block text-xs sm:text-sm md:text-base lg:text-lg font-bold">10K+</span>
                    <span className="block text-[10px] sm:text-xs">Patients Treated</span>
                  </div>
                </div>
                
                {/* Floating circular element 3 */}
                <div className="absolute bottom-12 -right-6 sm:bottom-14 sm:-right-7 md:bottom-16 md:-right-8 lg:bottom-24 lg:-right-4 xl:bottom-32 xl:-right-4 bg-[#010448] rounded-full w-14 h-14 sm:w-16 sm:h-16 md:w-18 md:h-18 lg:w-20 lg:h-20 xl:w-24 xl:h-24 flex items-center justify-center shadow-xl border-2 border-[#ff5600] floating-element" style={{animationDelay: '3s'}}>
                  <div className="text-white text-center">
                    <span className="block text-xs sm:text-sm font-bold">100%</span>
                    <span className="block text-[10px] sm:text-xs">Customized Plans</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-3 md:space-y-4">
              <div className="flex items-start">
                <div className="bg-[#ff5600] rounded-full p-2 mr-3 flex-shrink-0 mt-1">
                  <Shield className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                </div>
                <span className="text-base sm:text-lg">7+ years of experience in pain management</span>
              </div>
              
              <div className="flex items-start">
                <div className="bg-[#ff5600] rounded-full p-2 mr-3 flex-shrink-0 mt-1">
                  <Heart className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                </div>
                <span className="text-base sm:text-lg">10,000+ patients treated successfully</span>
              </div>
              
              <div className="flex items-start">
                <div className="bg-[#ff5600] rounded-full p-2 mr-3 flex-shrink-0 mt-1">
                  <Star className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                </div>
                <span className="text-base sm:text-lg">Fully customized treatment plans for each patient</span>
              </div>
              
              <div className="flex items-start">
                <div className="bg-[#ff5600] rounded-full p-2 mr-3 flex-shrink-0 mt-1">
                  <Shield className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                </div>
                <span className="text-base sm:text-lg">Ethical, patient-centric care approach</span>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-4">
              <a 
                href="tel:8186959697" 
                className="btn-animation flex items-center justify-center bg-[#ff5600] hover:bg-[#e64a00] text-white font-medium py-3 px-5 sm:px-6 rounded-full transition-all duration-300 shadow-md hover:shadow-lg text-sm sm:text-base"
              >
                <Phone className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                <span className="font-semibold">Call Now</span>
              </a>
             
              <button
                onClick={() => setIsConsultationOpen(true)}
                className="bg-transparent cursor-pointer hover:bg-[#ff5600] text-white border border-[#ff5600] hover:border-transparent text-center font-semibold py-3 px-5 sm:px-8 rounded-full transition-colors text-sm sm:text-base"
              >
                Book Your Consultation
              </button>
            </div>
          </div>
          
          {/* Image Section - Desktop Only */}
          <div className="relative mb-6 md:mb-0 order-2 md:order-2 max-[470px]:hidden">
            <div className="floating-element relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-96 lg:h-96 xl:w-[500px] xl:h-[500px] mx-auto">
              {/* Main circular image */}
              <div className="absolute inset-0 rounded-full overflow-hidden border-4 border-white/20 shadow-2xl">
                <img 
                  src="bakk.jpg" 
                  alt="Back pain treatment" 
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Floating circular element 1 */}
              <div className="absolute -top-2 -right-2 sm:-top-3 sm:-right-3 md:-top-2 md:-right-2 lg:top-4 lg:right-2 bg-[#ff5600] rounded-full w-16 h-16 sm:w-18 sm:h-18 md:w-20 md:h-20 lg:w-24 lg:h-24 xl:w-28 xl:h-28 flex items-center justify-center shadow-xl floating-element" style={{animationDelay: '1s'}}>
                <div className="text-white text-center">
                  <span className="block text-xs sm:text-sm md:text-base lg:text-lg font-bold">7+</span>
                  <span className="block text-[10px] sm:text-xs">Years Experience</span>
                </div>
              </div>
              
              {/* Floating circular element 2 */}
              <div className="absolute -bottom-4 -left-2 sm:-bottom-5 sm:-left-3 md:-bottom-4 md:-left-2 lg:-bottom-2 lg:left-2 bg-[#f5deb3] rounded-full w-18 h-18 sm:w-20 sm:h-20 md:w-22 md:h-22 lg:w-28 lg:h-28 xl:w-32 xl:h-32 flex items-center justify-center shadow-xl floating-element" style={{animationDelay: '2s'}}>
                <div className="text-[#010448] text-center">
                  <span className="block text-xs sm:text-sm md:text-base lg:text-lg font-bold">10K+</span>
                  <span className="block text-[10px] sm:text-xs">Patients Treated</span>
                </div>
              </div>
              
              {/* Floating circular element 3 */}
              <div className="absolute bottom-12 -right-6 sm:bottom-14 sm:-right-7 md:bottom-16 md:-right-8 lg:bottom-24 lg:-right-4 xl:bottom-32 xl:-right-4 bg-[#010448] rounded-full w-14 h-14 sm:w-16 sm:h-16 md:w-18 md:h-18 lg:w-20 lg:h-20 xl:w-24 xl:h-24 flex items-center justify-center shadow-xl border-2 border-[#ff5600] floating-element" style={{animationDelay: '3s'}}>
                <div className="text-white text-center">
                  <span className="block text-xs sm:text-sm font-bold">100%</span>
                  <span className="block text-[10px] sm:text-xs">Customized Plans</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <BackconsultationModal isOpen={isConsultationOpen} onClose={() => setIsConsultationOpen(false)} />
    </>
  )
}