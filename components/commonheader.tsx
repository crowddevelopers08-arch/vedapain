"use client";
import React, { useState } from 'react';
import { Phone, Calendar } from 'lucide-react';
import { HipconsultationModal } from './Hippopup';

export default function Hipheader() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <>
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@100..900&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Rubik:wght@400;500;600&display=swap');
        
        .contact-button-global {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 8px 16px;
          background: #f05623;
          color: #fff;
          font-size: 14px;
          font-weight: 500;
          font-family: 'Rubik', sans-serif;
          border: none;
          border-radius: 50px;
          cursor: pointer;
          text-decoration: none;
          position: relative;
          overflow: hidden;
          box-shadow: 0 4px 14px rgba(237, 95, 33, 0.3);
          transition: all 0.3s ease;
          min-width: auto;
          text-align: center;
          gap: 6px;
          white-space: nowrap;
          flex-shrink: 0;
        }

        .contact-button-global::before {
          content: '';
          position: absolute;
          top: 0;
          left: -75%;
          width: 50%;
          height: 100%;
          background: linear-gradient(
            120deg,
            rgba(255, 255, 255, 0.7) 0%,
            rgba(255, 255, 255, 0.2) 60%,
            rgba(255, 255, 255, 0) 100%
          );
          transform: skewX(-20deg);
          pointer-events: none;
          animation: shine-effect 2s linear infinite;
        }

        @keyframes shine-effect {
          0% { left: -75%; }
          100% { left: 120%; }
        }

        .contact-button-global:hover,
        .contact-button-global:focus {
          background: #d4561d;
          box-shadow: 0 6px 20px rgba(237, 95, 33, 0.4);
          transform: translateY(-1px);
        }

        .consultation-button-global {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 8px 16px;
          background: #f05623;
          color: #fff;
          font-size: 14px;
          font-weight: 500;
          font-family: 'Rubik', sans-serif;
          border: none;
          border-radius: 50px;
          cursor: pointer;
          text-decoration: none;
          position: relative;
          overflow: hidden;
          box-shadow: 0 4px 14px rgba(237, 95, 33, 0.3);
          transition: all 0.3s ease;
          min-width: auto;
          text-align: center;
          gap: 6px;
          white-space: nowrap;
          flex-shrink: 0;
        }

        .consultation-button-global::before {
          content: '';
          position: absolute;
          top: 0;
          left: -75%;
          width: 50%;
          height: 100%;
          background: linear-gradient(
            120deg,
            rgba(255, 255, 255, 0.7) 0%,
            rgba(255, 255, 255, 0.2) 60%,
            rgba(255, 255, 255, 0) 100%
          );
          transform: skewX(-20deg);
          pointer-events: none;
          animation: shine-effect 2s linear infinite;
        }

        .consultation-button-global:hover,
        .consultation-button-global:focus {
          background: #d4561d;
          box-shadow: 0 6px 20px rgba(237, 95, 33, 0.4);
          transform: translateY(-1px);
        }

        /* Mobile First Styles */
        @media (min-width: 375px) {
          .contact-button-global,
          .consultation-button-global {
            padding: 9px 18px;
            font-size: 14px;
            gap: 6px;
          }
        }

        @media (min-width: 480px) {
          .contact-button-global,
          .consultation-button-global {
            padding: 10px 20px;
            font-size: 15px;
            gap: 7px;
          }
        }

        @media (min-width: 640px) {
          .contact-button-global,
          .consultation-button-global {
            padding: 11px 22px;
            font-size: 15px;
            gap: 8px;
          }
        }

        @media (min-width: 768px) {
          .contact-button-global,
          .consultation-button-global {
            padding: 12px 24px;
            font-size: 16px;
            min-width: 160px;
          }
        }

        @media (min-width: 1024px) {
          .contact-button-global,
          .consultation-button-global {
            padding: 12px 26px;
            font-size: 16px;
          }
        }

        @media (min-width: 1280px) {
          .contact-button-global,
          .consultation-button-global {
            padding: 13px 28px;
            font-size: 17px;
          }
        }

        /* Icon sizes */
        .contact-button-global svg,
        .consultation-button-global svg {
          width: 16px;
          height: 16px;
        }

        @media (min-width: 480px) {
          .contact-button-global svg,
          .consultation-button-global svg {
            width: 17px;
            height: 17px;
          }
        }

        @media (min-width: 768px) {
          .contact-button-global svg,
          .consultation-button-global svg {
            width: 18px;
            height: 18px;
          }
        }
      `}</style>
      
      <header 
        className="w-full flex flex-row items-center justify-between px-4 py-3 bg-white shadow-sm"
        style={{fontFamily: "'Outfit', sans-serif" }}
      >
        {/* Logo Section */}
        <div className="flex-shrink-0">
          <img 
            className="w-auto h-20 max-[470px]:h-10 max-[350px]:w-[170px] object-contain" 
            src="AVN-logo.png" 
            alt="Ayush Ortho Logo" 
          />
        </div>

        {/* Buttons Container */}
        <div className="flex items-center gap-2">
          {/* Contact Button - Always visible */}
          <div className="flex-shrink-0">
            <a
              href="tel:95002 92220"
              className="contact-button-global"
            >
              <Phone className="text-white" />
              <span className="hidden xs:inline">+91 8186959697</span>
              <span className="xs:hidden">Call Now</span>
            </a>
          </div>

          {/* Book Consultation Button - Hidden on mobile */}
          <div className="hidden sm:flex flex-shrink-0">
            <button
              onClick={openModal}
              className="consultation-button-global"
            >
              <Calendar className="text-white" />
              <span>Book Consultation</span>
            </button>
          </div>
        </div>

        {/* Consultation Modal */}
        <HipconsultationModal
          isOpen={isModalOpen} 
          onClose={closeModal} 
        />
      </header>
    </>
  );
}