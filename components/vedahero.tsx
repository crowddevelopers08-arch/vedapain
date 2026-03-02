"use client"

import { useState, useEffect } from "react"
import { Phone, Calendar, Users, Target, Heart, Award, Stethoscope, ThumbsUp, GraduationCap, UserPlus, Zap } from "lucide-react"
import { AvnconsultationModal } from "./avnpopupform"

export function Vedahero() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isConsultationOpen, setIsConsultationOpen] = useState(false)
  const [currentImage, setCurrentImage] = useState(0)

  const backgroundImages = [
    "2023-11-28.jpg",
    "hhhh.jpg",
    "2025-10-10.jpg"
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % backgroundImages.length)
    }, 4000)

    return () => clearInterval(interval)
  }, [])

  return (
    <>
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@100..900&display=swap');
        
        @keyframes fadeInOut {
          0% { opacity: 0; }
          15% { opacity: 0.4; }
          30% { opacity: 0.4; }
          45% { opacity: 0; }
          100% { opacity: 0; }
        }
        
        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .background-slideshow {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: -1;
        }
        
        .background-image {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          opacity: 0;
          animation: fadeInOut 12s infinite;
        }
        
        .background-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(
            135deg,
            rgba(0, 0, 0, 0.92) 0%,
            rgba(0, 0, 0, 0.85) 50%,
            rgba(0, 0, 0, 0.92) 100%
          );
          z-index: -1;
        }
        
        .consultation-button {
          background: #ff5600;
          border: none;
          border-radius: 50px;
          padding: 14px 28px;
          font-size: 18px;
          font-weight: 600;
          color: white;
          cursor: pointer;
          transition: all 0.3s ease;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          box-shadow: 0 4px 14px rgba(255, 86, 0, 0.3);
        }

        .consultation-button:hover {
          background: #e64e00;
          box-shadow: 0 6px 20px rgba(255, 86, 0, 0.4);
          transform: translateY(-2px);
        }

        .phone-button {
          background: #010448;
          border: none;
          border-radius: 50px;
          padding: 14px 28px;
          font-size: 18px;
          font-weight: 600;
          color: white;
          cursor: pointer;
          transition: all 0.3s ease;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          box-shadow: 0 4px 14px rgba(1, 4, 72, 0.3);
        }

        .phone-button:hover {
          background: #02066b;
          box-shadow: 0 6px 20px rgba(1, 4, 72, 0.4);
          transform: translateY(-2px);
        }

        .animate-fade-in {
          animation: slideInUp 0.8s ease-out;
        }

        .feature-item {
          animation: slideInUp 0.8s ease-out;
        }

        .feature-item:nth-child(1) { animation-delay: 0.1s; }
        .feature-item:nth-child(2) { animation-delay: 0.2s; }
        .feature-item:nth-child(3) { animation-delay: 0.3s; }
        .feature-item:nth-child(4) { animation-delay: 0.4s; }

        .text-shadow {
          text-shadow: 0 2px 4px rgba(0, 0, 0, 0.8);
        }
        
        .text-shadow-lg {
          text-shadow: 0 4px 8px rgba(0, 0, 0, 0.9);
        }

        .stat-icon-1 {
          border-color: #ff5600;
        }
        .stat-icon-1:hover {
          background: #ff5600;
        }

        .stat-icon-2 {
          border-color: #010448;
        }
        .stat-icon-2:hover {
          background: #010448;
        }

        .stat-icon-3 {
          border-color: #ff5600;
        }
        .stat-icon-3:hover {
          background: #ff5600;
        }

        .stat-icon-4 {
          border-color: #010448;
        }
        .stat-icon-4:hover {
          background: #010448;
        }

        .expert-box {
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 16px;
          padding: 20px;
          margin: 24px auto;
          max-width: 600px;
          text-align: center;
          animation: slideInUp 0.8s ease-out;
          animation-delay: 0.3s;
          animation-fill-mode: both;
        }

        .expert-text {
          color: #ffffff;
          font-size: 18px;
          font-weight: 600;
          line-height: 1.5;
          margin: 0;
          text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);
        }

        .expert-highlight {
          color: #ff5600;
          font-weight: 700;
        }

        @media (max-width: 768px) {
          .consultation-button,
          .phone-button {
            padding: 12px 24px;
            font-size: 16px;
            width: 100%;
            max-width: 280px;
          }
          
          .expert-box {
            margin: 20px auto;
            padding: 16px;
          }
          
          .expert-text {
            font-size: 16px;
          }
        }
      `}</style>

      {/* Hero Section with Background Slideshow */}
      <section
        className="relative py-16 md:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 flex items-center justify-center overflow-hidden"
        style={{ fontFamily: "'Outfit', sans-serif" }}
      >
        {/* Background Slideshow */}
        <div className="background-slideshow">
          <div className="background-overlay"></div>
          {backgroundImages.map((image, index) => (
            <img
              key={index}
              src={image}
              alt={`Background ${index + 1}`}
              className="background-image"
              style={{
                animationDelay: `${index * 4}s`,
                opacity: index === currentImage ? 0.4 : 0
              }}
            />
          ))}
        </div>

        {/* Centered Content */}
        <div className="container mx-auto">
          <div className="text-center max-w-4xl mx-auto">
            <div className="text-white space-y-8">
              {/* Main Heading */}
              <div className="animate-fade-in">
                <h1 className="text-3xl md:text-4xl lg:text-5xl pt-10 max-[470px]:pt-0 font-bold leading-tight text-shadow-lg mb-6">
                  Vedaa Pain & Regenerative Clinic
                </h1>
                <p className="text-xl md:text-2xl text-gray-200 leading-relaxed text-shadow max-w-3xl mx-auto">
                 At Vedaa Pain Clinic, we focus on accurate diagnosis and effective care through advanced diagnostic imaging and expert evaluation.
                </p>
              </div>

              {/* Expert Box */}
              <div className="expert-box">
                <p className="expert-text">
                  Expert in <span className="expert-highlight text-[#ff5600]">Non-Surgical Interventional Pain Procedures</span> & 
                  <span className="expert-highlight text-[#ff5600]"> Radiofrequency Ablation (RFA)</span> for long-term relief.
                </p>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 max-w-4xl mx-auto max-[470px]:pt-0 pt-8">
                <div className="feature-item text-center group">
                  <div className="stat-icon-1 border-2 bg-[#ff5600] rounded-full p-3 w-16 h-16 mx-auto mb-4 flex items-center justify-center transition-all duration-300 group-hover:scale-110">
                    <GraduationCap className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-white bg">
                    <div className="text-2xl md:text-3xl font-bold">7+</div>
                    <div className="text-sm md:text-base text-gray-300">Years Expertise</div>
                  </div>
                </div>

                <div className="feature-item text-center group">
                  <div className="stat-icon-2 bg-[#010448] border-2 rounded-full p-3 w-16 h-16 mx-auto mb-4 flex items-center justify-center transition-all duration-300 group-hover:scale-110">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-white">
                    <div className="text-2xl md:text-3xl font-bold">10K+</div>
                    <div className="text-sm md:text-base text-gray-300">Patients Helped</div>
                  </div>
                </div>

                <div className="feature-item text-center group">
                  <div className="stat-icon-3 bg-[#ff5600] border-2 rounded-full p-3 w-16 h-16 mx-auto mb-4 flex items-center justify-center transition-all duration-300 group-hover:scale-110">
                    <ThumbsUp className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-white">
                    <div className="text-2xl md:text-3xl font-bold">98%</div>
                    <div className="text-sm md:text-base text-gray-300">Quality Care</div>
                  </div>
                </div>

            <div className="feature-item text-center group">
  <div className="stat-icon-4 bg-[#010448] border-2 rounded-full p-3 w-16 h-16 mx-auto mb-4 flex items-center justify-center transition-all duration-300 group-hover:scale-110">
    {/* Replace with an integration/connection themed icon */}
    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
    </svg>
  </div>
  <div className="text-white">
    <div className="text-lg md:text-xl font-bold">Multi Integration</div>
    <div className="text-sm md:text-base text-gray-300">Therapy</div>
  </div>
</div>
              </div>

              <div 
                className="flex flex-col sm:flex-row gap-4 pt-6 max-[470px]:pt-2 justify-center items-center animate-fade-in"
                style={{ animationDelay: '0.5s' }}
              >
                <button
                  onClick={() => setIsConsultationOpen(true)}
                  className="consultation-button flex justify-center items-center text-center"
                >
                  <span>Book Your Consultation</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <AvnconsultationModal isOpen={isConsultationOpen} onClose={() => setIsConsultationOpen(false)} />
    </>
  )
}