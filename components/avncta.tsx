"use client"

import { useState } from "react"
import { AvnconsultationModal } from "./avnpopupform";

const AvnctaSection = () => {
  const [isModalOpen, setIsModalOpen] = useState(false)

  const openModal = () => setIsModalOpen(true)
  const closeModal = () => setIsModalOpen(false)

  return (
    <>
       <style jsx global>{`
      @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@100..900&display=swap');
      `}</style>
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 py-10 max-[470px]:py-5 lg:px-8" style={{fontFamily: "'Outfit', sans-serif" }}>
        <div className="bg-[#114520] rounded-3xl p-4 sm:p-8 md:p-10 lg:p-12 text-center">
          {/* Header Section */}
          <div className="max-w-2xl mx-auto mb-6 sm:mb-8 lg:mb-10">
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight mb-3 sm:mb-4 px-2">
              Get FREE Tele-Consultation for AVN
            </h2>
            <p className="text-sm sm:text-base text-[#80c141] leading-relaxed max-w-xl mx-auto px-2 sm:px-0">
              Provide your basic details & pick a suitable date and time for your consultation. Speak directly with our Specialist and get a customized recovery roadmap.
            </p>
          </div>

          {/* Combined CTA and Phone Section */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 lg:gap-6 mb-6 sm:mb-8 lg:mb-10 w-full max-w-2xl mx-auto">
            {/* Button 1 */}
            <button
              onClick={openModal}
              className="shiny-button"
            >
              Book Free Teleconsultation
            </button>

            {/* Button 2 (Phone Number) */}
            <div className="w-full sm:w-auto flex-1 sm:flex-initial">
              <a href="tel:+91 8186959697">
                <div className="shiny-button text-lg sm:text-xl lg:text-2xl font-bold">
                  Call Now
                </div>
              </a>
            </div>
          </div>

          {/* Features List */}
          <div className="max-w-3xl mx-auto">
            <ul className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3 lg:gap-4 text-xs sm:text-sm font-medium text-white">
              <li className="flex items-center justify-center gap-2 sm:gap-3 p-2 sm:p-3 bg-white/5 rounded-lg">
                <div className="bg-[#88be22]/20 p-1.5 sm:p-2 rounded-full flex-shrink-0">
                  <svg
                    aria-hidden="true"
                    className="h-3 w-3 sm:h-4 sm:w-4 text-[#80c141]"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="currentColor"
                    viewBox="0 0 256 256"
                  >
                    <path d="M176.49,95.51a12,12,0,0,1,0,17l-56,56a12,12,0,0,1-17,0l-24-24a12,12,0,1,1,17-17L112,143l47.51-47.52A12,12,0,0,1,176.49,95.51ZM236,128A108,108,0,1,1,128,20,108.12,108.12,0,0,1,236,128Zm-24,0a84,84,0,1,0-84,84A84.09,84.09,0,0,0,212,128Z" />
                  </svg>
                </div>
                <span className="font-semibold text-xs sm:text-sm text-center sm:text-left">100% Free</span>
              </li>
              
              <li className="flex items-center justify-center gap-2 sm:gap-3 p-2 sm:p-3 bg-white/5 rounded-lg">
                <div className="bg-[#88be22]/20 p-1.5 sm:p-2 rounded-full flex-shrink-0">
                  <svg
                    aria-hidden="true"
                    className="h-3 w-3 sm:h-4 sm:w-4 text-[#80c141]"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="currentColor"
                    viewBox="0 0 256 256"
                  >
                    <path d="M176.49,95.51a12,12,0,0,1,0,17l-56,56a12,12,0,0,1-17,0l-24-24a12,12,0,1,1,17-17L112,143l47.51-47.52A12,12,0,0,1,176.49,95.51ZM236,128A108,108,0,1,1,128,20,108.12,108.12,0,0,1,236,128Zm-24,0a84,84,0,1,0-84,84A84.09,84.09,0,0,0,212,128Z" />
                  </svg>
                </div>
                <span className="font-semibold text-xs sm:text-sm text-center sm:text-left">Pan-India</span>
              </li>
              
              <li className="flex items-center justify-center gap-2 sm:gap-3 p-2 sm:p-3 bg-white/5 rounded-lg xs:col-span-2 sm:col-span-1">
                <div className="bg-[#88be22]/20 p-1.5 sm:p-2 rounded-full flex-shrink-0">
                  <svg
                    aria-hidden="true"
                    className="h-3 w-3 sm:h-4 sm:w-4 text-[#80c141]"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="currentColor"
                    viewBox="0 0 256 256"
                  >
                    <path d="M176.49,95.51a12,12,0,0,1,0,17l-56,56a12,12,0,0,1-17,0l-24-24a12,12,0,1,1,17-17L112,143l47.51-47.52A12,12,0,0,1,176.49,95.51ZM236,128A108,108,0,1,1,128,20,108.12,108.12,0,0,1,236,128Zm-24,0a84,84,0,1,0-84,84A84.09,84.09,0,0,0,212,128Z" />
                  </svg>
                </div>
                <span className="font-semibold text-xs sm:text-sm text-center sm:text-left">Multilingual Support</span>
              </li>
            </ul>
          </div>

          {/* Additional Benefits Section */}
          <div className="max-w-4xl mx-auto mt-8 sm:mt-10 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            <div className="bg-white/5 rounded-xl p-4 sm:p-6">
              <div className="text-[#80c141] font-bold text-lg sm:text-xl mb-2">Identify your AVN stage</div>
              <p className="text-white text-sm">through symptoms and reports</p>
            </div>
            <div className="bg-white/5 rounded-xl p-4 sm:p-6">
              <div className="text-[#80c141] font-bold text-lg sm:text-xl mb-2">Know if non-surgical recovery</div>
              <p className="text-white text-sm">is possible</p>
            </div>
            <div className="bg-white/5 rounded-xl p-4 sm:p-6">
              <div className="text-[#80c141] font-bold text-lg sm:text-xl mb-2">Receive a personalized treatment plan</div>
              <p className="text-white text-sm">before visiting in person</p>
            </div>
          </div>
        </div>
      </div>

      {/* Consultation Modal */}
      <AvnconsultationModal 
        isOpen={isModalOpen} 
        onClose={closeModal} 
      />
    </>
  );
};

export default AvnctaSection;