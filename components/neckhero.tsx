"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X, Phone, Calendar, Shield, Star, Heart, ChevronLeft, ChevronRight } from "lucide-react"
import gsap from "gsap"
import { ShoulderConsultationModal } from "./neckpopup"

export function Neckhero() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isConsultationOpen, setIsConsultationOpen] = useState(false)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  
  const marqueeRef = useRef(null)
  const mobileCarouselRef = useRef(null)

  const images = [
    "/shoulban1.jpeg",
    "/SHOULDER.jpg",
    "/b2ap3.jpg",
  ];

  useEffect(() => {
    // GSAP Marquee Animation for Desktop
    if (marqueeRef.current) {
      const marquee = marqueeRef.current;
      const content = marquee.querySelector('.marquee-content');
      const contentWidth = content.scrollWidth;
      const duration = 10;
      
      // Duplicate content for seamless loop
      content.innerHTML += content.innerHTML;
      
      gsap.to(content, {
        x: -contentWidth / 2,
        duration: duration,
        ease: "none",
        repeat: -1,
      });
    }
  }, [])

  // Mobile carousel navigation
  const nextImage = () => {
    setCurrentImageIndex((prevIndex) => 
      prevIndex === images.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prevIndex) => 
      prevIndex === 0 ? images.length - 1 : prevIndex - 1
    );
  };

  // Auto-advance carousel on mobile
  useEffect(() => {
    const carouselInterval = setInterval(() => {
      if (window.innerWidth < 1024) {
        nextImage();
      }
    }, 4000);

    return () => clearInterval(carouselInterval);
  }, []);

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
          background: rgba(1, 4, 72, 0.95);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(255, 86, 0, 0.1);
        }
        
        /* Marquee Styles for Desktop */
        .marquee-container {
          width: 100%;
          overflow: hidden;
        }
        
        .marquee-content {
          display: flex;
          gap: 1.5rem;
          padding: 2rem 0;
        }
        
        .marquee-image {
          flex-shrink: 0;
          width: 15rem;
          height: 20rem;
          border-radius: 0.75rem;
          overflow: hidden;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
          transition: all 0.3s ease;
        }
        
        .marquee-image:hover {
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4);
          transform: translateY(-5px);
        }
        
        .marquee-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }
        
        .marquee-image:hover img {
          transform: scale(1.05);
        }
        
        /* Mobile Carousel Styles */
        .mobile-carousel {
          position: relative;
          width: 100%;
          height: 300px;
          overflow: hidden;
          border-radius: 0.75rem;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
        }
        
        .carousel-track {
          display: flex;
          transition: transform 0.5s ease-in-out;
          height: 100%;
        }
        
        .carousel-slide {
          flex: 0 0 100%;
          height: 100%;
        }
        
        .carousel-slide img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        
        .carousel-nav {
          position: absolute;
          bottom: 1rem;
          left: 0;
          right: 0;
          display: flex;
          justify-content: center;
          gap: 0.5rem;
          z-index: 10;
        }
        
        .carousel-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.5);
          transition: all 0.3s ease;
          cursor: pointer;
        }
        
        .carousel-dot.active {
          background: #ff5600;
          transform: scale(1.2);
        }
        
        .carousel-arrow {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          background: rgba(1, 4, 72, 0.7);
          border: 1px solid rgba(255, 86, 0, 0.3);
          color: white;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          z-index: 10;
          transition: all 0.3s ease;
        }
        
        .carousel-arrow:hover {
          background: rgba(255, 86, 0, 0.8);
        }
        
        .carousel-arrow.prev {
          left: 1rem;
        }
        
        .carousel-arrow.next {
          right: 1rem;
        }
        
        @media (min-width: 768px) {
          .marquee-image {
            width: 20rem;
            height: 25rem;
          }
          
          .mobile-carousel {
            height: 400px;
          }
        }
        
        @media (min-width: 1024px) {
          .mobile-carousel {
            display: none;
          }
        }
      `}</style>

      {/* Hero Section with Marquee Animation */}
      <section className="pt-16 min-h-[80vh] md:pt-24 lg:pt-32 pb-12 md:pb-16 lg:pb-20 bg-gradient-to-b from-[#010448] to-black px-4 sm:px-6 lg:px-8" style={{fontFamily: "'Outfit', sans-serif" }}>
        <div className="container mx-auto flex flex-col lg:grid lg:grid-cols-2 gap-10 md:gap-8 lg:gap-12 items-center">
          {/* Content Section */}
          <div className="text-white space-y-5 md:space-y-6 order-1 lg:order-1">
            <h1 className="text-[40px] max-[470px]:text-[24px] max-[470px]:pt-[20px] max-[470px]:text-center sm:text-4xl md:text-5xl lg:text-[40px] font-bold leading-tight">
              Best Shoulder Pain Treatment in Hyderabad
              <span className="text-[#ff5600] block">At Vedaa Pain Clinic</span>
            </h1>
            
            <div className="bg-[#010448] border-l-4 border-[#ff5600] p-4 rounded-r-lg mb-6 max-[470px]:mb-10">
              <p className="text-[#f5deb3] italic max-[470px]:text-center text-lg">
                We specialize in diagnosing and treating shoulder pain through thorough clinical examination, 
                advanced imaging, and personalized non-surgical treatments.
              </p>
            </div>

            {/* Mobile Carousel Section */}
            <div className="relative w-full order-2 lg:order-2 block lg:hidden mt-8">
              <div className="mobile-carousel">
                <div 
                  className="carousel-track"
                  style={{ transform: `translateX(-${currentImageIndex * 100}%)` }}
                >
                  {images.map((image, index) => (
                    <div key={index} className="carousel-slide">
                      <img 
                        src={image} 
                        alt={`Gallery image ${index + 1}`}
                      />
                    </div>
                  ))}
                </div>
                
                <button 
                  className="carousel-arrow prev"
                  onClick={prevImage}
                  aria-label="Previous image"
                >
                  <ChevronLeft size={20} />
                </button>
                
                <button 
                  className="carousel-arrow next"
                  onClick={nextImage}
                  aria-label="Next image"
                >
                  <ChevronRight size={20} />
                </button>
                
                <div className="carousel-nav">
                  {images.map((_, index) => (
                    <button
                      key={index}
                      className={`carousel-dot ${index === currentImageIndex ? 'active' : ''}`}
                      onClick={() => setCurrentImageIndex(index)}
                      aria-label={`Go to image ${index + 1}`}
                    />
                  ))}
                </div>
              </div>
              
              <div className="flex items-center justify-center mt-4 space-x-4">
                <div className="text-sm text-[#f5deb3]">
                  {currentImageIndex + 1} / {images.length}
                </div>
              </div>
            </div>

            <p className="text-base text-[19px] max-[470px]:text-center sm:text-lg md:text-[19px] text-[#f5deb3] leading-relaxed">
              Our focus is on restoring mobility, reducing inflammation, and helping patients regain full arm function — with safe, evidence-based care.
            </p>

            <div className="space-y-3 md:space-y-4">
              <div className="flex items-start">
                <div className="bg-[#ff5600] rounded-full p-2 mr-3 flex-shrink-0 mt-1">
                  <Shield className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                </div>
                <span className="text-base sm:text-lg text-white">7+ years of experience</span>
              </div>
              
              <div className="flex items-start">
                <div className="bg-[#ff5600] rounded-full p-2 mr-3 flex-shrink-0 mt-1">
                  <Heart className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                </div>
                <span className="text-base sm:text-lg text-white">10,000+ patients treated</span>
              </div>
              
              <div className="flex items-start">
                <div className="bg-[#ff5600] rounded-full p-2 mr-3 flex-shrink-0 mt-1">
                  <Star className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                </div>
                <span className="text-base sm:text-lg text-white">Advanced imaging & guided therapy</span>
              </div>
              
              <div className="flex items-start">
                <div className="bg-[#ff5600] rounded-full p-2 mr-3 flex-shrink-0 mt-1">
                  <Shield className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                </div>
                <span className="text-base sm:text-lg text-white">Ethical, patient-centered care</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-4">
              <a 
                href="tel:8186959697" 
                className="flex items-center justify-center bg-[#ff5600] text-white font-medium py-3 px-5 sm:px-6 rounded-full transition-colors text-sm sm:text-base hover:bg-[#e64e00]"
              >
                <Phone className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                <span className="font-semibold">Call Now</span>
              </a>
             
              <button
                onClick={() => setIsConsultationOpen(true)}
                className="flex items-center justify-center bg-[#ff5600] text-white font-semibold py-3 px-5 sm:px-8 rounded-full transition-colors text-sm sm:text-base hover:bg-[#e64e00]"
              >
                <Calendar className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                Book Your Consultation
              </button>
            </div>
          </div>
          
          {/* Marquee Animation Section for Desktop */}
          <div className="relative w-full order-2 lg:order-2 hidden lg:block">
            <div className="flex flex-col items-center justify-center overflow-hidden h-full">
              <div 
                ref={marqueeRef}
                className="marquee-container"
              >
                <div className="marquee-content">
                  {images.map((image, index) => (
                    <div 
                      key={index} 
                      className="marquee-image"
                    >
                      <img 
                        src={image} 
                        alt={`Gallery image ${index + 1}`}
                      />
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="flex items-center justify-end mt-4 space-x-4">
                <div className="w-16 h-1 rounded-full bg-[#ff5600]"></div>
                <div className="w-16 h-1 rounded-full bg-[#010448]"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Consultation Modal */}
      <ShoulderConsultationModal 
        isOpen={isConsultationOpen} 
        onClose={() => setIsConsultationOpen(false)} 
      />
    </>
  )
}