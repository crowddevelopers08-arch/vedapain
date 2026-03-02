"use client";
import React, { useState } from 'react';
import { ShoulderConsultationModal } from './neckpopup';

const   ShoulderFooter = () => {
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);

  const openConsultationModal = () => {
    setIsConsultationOpen(true);
  };

  const closeConsultationModal = () => {
    setIsConsultationOpen(false);
  };

  return (
    <>
      <footer className="bg-[#010448] text-white relative overflow-hidden">
        {/* Top Border */}
        <div className="absolute top-0 left-0 right-0 h-2 bg-[#ff5600]"></div>
        
        {/* Wave Pattern */}
        <div className="absolute top-0 left-0 w-full opacity-10">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-12">
            <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z" fill="currentColor" className="text-[#f79236]"></path>
          </svg>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Main Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            
            {/* Clinic Information */}
            <div className="lg:col-span-2 space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-[#ff5600] rounded-xl flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2">Vedaa Pain & Regenerative Clinic</h3>
                  <p className="text-gray-300 text-lg">Expert Pain Management Care</p>
                </div>
              </div>

              {/* Contact Details */}
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <svg className="w-5 h-5 text-[#f79236] mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  </svg>
                  <p className="text-gray-300 leading-relaxed">
                    Beside Metrocare Hospital, near JNTU College Metro Station,<br />
                    Vasant Nagar, Kukatpally, Hyderabad – 500085
                  </p>
                </div>

                <div className="flex items-center space-x-4">
                  <svg className="w-5 h-5 text-[#f79236] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <a 
                    href="tel:08186959697" 
                    className="text-xl font-semibold text-white hover:text-[#f79236] transition-colors duration-200"
                  >
                    8186959697
                  </a>
                </div>

                <div className="flex items-start space-x-4">
                  <svg className="w-5 h-5 text-[#f79236] mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div className="text-gray-300">
                    <div className="flex space-x-4">
                      <span className="font-medium text-white w-24">Mon–Sat:</span>
                      <span>10 AM – 8 PM</span>
                    </div>
                    <div className="flex space-x-4 mt-1">
                      <span className="font-medium text-white w-24">Sunday:</span>
                      <span>Closed</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="space-y-6">
              <h4 className="text-lg font-semibold text-white border-b border-gray-700 pb-2">Quick Links</h4>
              <div className="space-y-3">
                <a href="/about-us" className="block text-gray-300 hover:text-[#f79236] hover:translate-x-2 transition-all duration-200 text-base">
                  About Us
                </a>
                <a href="#services" className="block text-gray-300 hover:text-[#f79236] hover:translate-x-2 transition-all duration-200 text-base">
                  Our Services
                </a>
                <a href="#treatment" className="block text-gray-300 hover:text-[#f79236] hover:translate-x-2 transition-all duration-200 text-base">
                  Treatments
                </a>
                <button 
                  onClick={openConsultationModal}
                  className="block text-gray-300 hover:text-[#f79236] hover:translate-x-2 transition-all duration-200 text-base text-left w-full"
                >
                  Contact Us
                </button>
                <a href="/privacy-policy-shoulder" className="block text-gray-300 hover:text-[#f79236] hover:translate-x-2 transition-all duration-200 text-base">
                  Privacy policy
                </a>
              </div>
            </div>

            {/* Map Section */}
            <div className="space-y-6">
              <h4 className="text-lg font-semibold text-white border-b border-gray-700 pb-2">Our Location</h4>
              <div className="bg-[#010448] rounded-xl overflow-hidden shadow-lg border border-gray-700">
                <div className="h-48">
                 <iframe src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d14467.649025239405!2d78.387518!3d17.498447!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb916d4e56de85%3A0x859f536a69f9e1a5!2sVedaa%20Pain%20Clinic%20-%20Kukatpally%2C%20hyderabad!5e1!3m2!1sen!2sin!4v1762244301236!5m2!1sen!2sin"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Vedaa Pain & Regenerative Clinic Location"
                  />
                </div>
              </div>
              <a 
                href="https://maps.app.goo.gl/aFYmzJF9VxB6Sm7e6"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-full px-4 py-3 bg-[#010448] hover:bg-[#ff5600] text-white font-medium rounded-lg transition-all duration-200 border border-gray-600 hover:border-[#ff5600] text-sm"
              >
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
                Get Directions
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar with Wave */}
        <div className="relative border-t border-gray-700 bg-[#010448]">
          {/* Bottom Wave */}
          <div className="absolute -top-6 left-0 w-full opacity-5">
            <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-6 transform rotate-180">
              <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z" fill="currentColor" className="text-[#f79236]"></path>
            </svg>
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-3 md:space-y-0">
              <div className="text-gray-300 text-sm text-center md:text-left">
                © {new Date().getFullYear()} Vedaa Pain & Regenerative Clinic. All rights reserved.
              </div>
              <div className="text-gray-400 text-sm flex items-center space-x-2">
                <div className="w-1 h-1 bg-[#ff5600] rounded-full"></div>
                <span>Professional Pain Management Services</span>
              </div>
            </div>
          </div>

          {/* Mobile Fixed Bottom Bar */}
          <div className="lg:hidden max-[470px]:flex fixed bottom-0 left-0 right-0 z-50 w-full">
            <a 
              href="tel:8186959697" 
              className="flex-1 flex items-center justify-center gap-2 py-4 bg-[#ff5600] text-white font-bold text-base transition-all duration-300 active:translate-y-px"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="white">
                <path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56-.35-.12-.74-.03-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z"/>
              </svg>
              81869 59697
            </a>

            {/* Book Now button */}
            <button 
              onClick={openConsultationModal}
              className="flex-1 flex items-center justify-center gap-2 py-4 bg-[#010448] text-white font-bold text-base transition-all duration-300 active:translate-y-px"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="white">
                <path d="M17 3H7c-1.1 0-2 .9-2 2v16l7-3 7 3V5c0-1.1-.9-2-2-2zm0 15l-5-2.18L7 18V5h10v13z"/>
              </svg>
              Book Now
            </button>
          </div>
        </div>
      </footer>

      {/* Consultation Modal */}
      <ShoulderConsultationModal 
        isOpen={isConsultationOpen} 
        onClose={closeConsultationModal} 
      />
    </>
  );
};

export default ShoulderFooter;