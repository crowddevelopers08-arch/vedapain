"use client";
import React, { useState } from 'react';
import { KneeconsultationModal } from './kneepopupform';

const KneeDoctorProfile = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <div 
        className="relative py-4 px-3 sm:px-4 md:px-6 lg:px-8 min-h-screen w-full"
        style={{ 
          fontFamily: "'Outfit', sans-serif",
          minHeight: '100vh'
        }}
      >
        {/* Background Image for this component only - Fixed while scrolling */}
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url("/1.jpg")',
            opacity: 0.9,
            backgroundAttachment: 'fixed' // This makes the background fixed
          }}
        />
        
        {/* Content - Centered vertically */}
        <div className="relative z-10 max-w-4xl mx-auto h-full flex items-center justify-center py-4 sm:py-6 md:py-8">
          <div className="bg-white rounded-xl sm:rounded-2xl shadow-md border border-gray-200 overflow-hidden w-full mx-2 sm:mx-4 md:mx-6">
            <div className="grid grid-cols-1 md:grid-cols-5">
              {/* Sidebar */}
              <div className="md:col-span-2 bg-[#010448] text-white p-4 sm:p-5 md:p-6">
                <div className="flex flex-col h-full">
                  {/* Image container taking full available height */}
                  <div className="flex-1 flex flex-col">
                    <div className="flex-1 relative rounded-lg sm:rounded-xl overflow-hidden border-2 border-white shadow-md mb-3 sm:mb-4">
                      <img 
                        src="/docveda.jpg" 
                        alt="Dr. K. Karthika Reddy"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    
                  {/* Text content below image */}
                    <div className="text-center">
                      <h3 className="font-bold text-base sm:text-lg md:text-xl mb-1">Dr. K. Karthika Reddy</h3>
                      <p className="text-gray-300 text-xs sm:text-sm md:text-base mb-3 sm:mb-4">MBBS, MD, FIAPM</p>
                      
                      {/* Updated Expertise Text */}
                      <div className="bg-gradient-to-r from-[#ff5600]/20 to-[#ff5600]/10 border border-[#ff5600]/30 rounded-lg p-3 mt-2">
                        <p className="text-xs sm:text-sm leading-relaxed text-[#ff5600] font-medium">
                         

                          By integrating minimally invasive procedures with physiotherapy and personalized diet support, she ensures long-term recovery and improved quality of life.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Main Content */}
              <div className="md:col-span-3 p-4 sm:p-5 md:p-6">
                <div className="space-y-3 sm:space-y-4">
                  {/* Header */}
                  <div className="border-b border-gray-200 pb-2 sm:pb-3">
                    <div className="flex items-center gap-2 mb-1 sm:mb-2">
                      <div className="w-1.5 h-4 sm:h-5 bg-[#ff5600] rounded-full flex-shrink-0"></div>
                      <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 break-words">
                        Founder & Pain Management Specialist
                      </h2>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full flex-shrink-0"></div>
                      <p className="text-gray-600 text-sm sm:text-base font-medium">Vedaa Pain Clinic</p>
                    </div>
                  </div>

                  {/* Description */}
                  <div className="space-y-2 sm:space-y-3">
                    <div className="bg-gray-50 rounded-lg sm:rounded-xl p-3 sm:p-4 border-l-4 border-[#010448] shadow-sm">
                      <p className="text-gray-700 text-xs sm:text-sm leading-relaxed">
                        With over <span className="font-semibold text-[#010448]">7 years of experience</span> and more than <span className="font-semibold text-[#010448]">10,000 patients treated</span>, Dr. Karthika Reddy leads Vedaa Pain Clinic with a commitment to ethical, results-driven care.
                      </p>
                    </div>
                    
                    <div className="bg-gray-50 rounded-lg sm:rounded-xl p-3 sm:p-4 border border-gray-200">
                      <p className="text-gray-700 text-xs sm:text-sm leading-relaxed">
                        Trained in <span className="font-semibold text-[#010448]">Interventional Pain Management </span> with expertise in performing advanced procedures such as <span className="font-semibold text-[#010448]">Radiofrequency Ablation,</span> Nerve Root Blocks, and <span className="font-semibold text-[#010448]">Regenerative Therapies.</span>
                      </p>
                    </div>
                  </div>

                  {/* Approach */}
                  <div className="bg-gray-50 rounded-lg sm:rounded-xl p-3 sm:p-4 border border-gray-200 shadow-sm">
                    <h3 className="font-bold text-gray-900 mb-2 sm:mb-3 text-sm sm:text-base flex items-center gap-2">
                      <span className="w-2 h-2 bg-[#ff5600] rounded-full flex-shrink-0"></span>
                      Full-cycle Treatment Approach
                    </h3>
                    <div className="flex items-center justify-between px-1 sm:px-2">
                      <div className="text-center flex-1 min-w-0">
                        <div className="w-8 h-8 sm:w-10 sm:h-10 bg-white border-2 border-[#010448] rounded-full flex items-center justify-center mx-auto mb-1 sm:mb-2 shadow-sm">
                          <span className="text-[#010448] font-bold text-xs sm:text-sm">1</span>
                        </div>
                        <span className="font-semibold text-gray-900 text-xs sm:text-sm break-words">Diagnosis</span>
                      </div>
                      <div className="text-[#010448] text-sm sm:text-base font-bold mx-1 sm:mx-2 flex-shrink-0">→</div>
                      <div className="text-center flex-1 min-w-0">
                        <div className="w-8 h-8 sm:w-10 sm:h-10 bg-white border-2 border-[#010448] rounded-full flex items-center justify-center mx-auto mb-1 sm:mb-2 shadow-sm">
                          <span className="text-[#010448] font-bold text-xs sm:text-sm">2</span>
                        </div>
                        <span className="font-semibold text-gray-900 text-xs sm:text-sm break-words">Treatment</span>
                      </div>
                      <div className="text-[#010448] text-sm sm:text-base font-bold mx-1 sm:mx-2 flex-shrink-0">→</div>
                      <div className="text-center flex-1 min-w-0">
                        <div className="w-8 h-8 sm:w-10 sm:h-10 bg-white border-2 border-[#010448] rounded-full flex items-center justify-center mx-auto mb-1 sm:mb-2 shadow-sm">
                          <span className="text-[#010448] font-bold text-xs sm:text-sm">3</span>
                        </div>
                        <span className="font-semibold text-gray-900 text-xs sm:text-sm break-words">Rehab</span>
                      </div>
                    </div>
                  </div>

                  {/* CTA Button */}
                  <button 
                    onClick={() => setIsModalOpen(true)}
                    className="w-full bg-[#ff5600] hover:bg-[#e64e00] text-white font-semibold py-2 sm:py-3 px-4 rounded-lg sm:rounded-xl transition-all duration-200 transform hover:scale-[1.02] shadow-md hover:shadow-lg text-sm sm:text-base"
                  >
                    Book Your Consultation
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Consultation Modal */}
      <KneeconsultationModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </>
  );
};

export default KneeDoctorProfile;