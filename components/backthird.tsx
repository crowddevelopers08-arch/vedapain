"use client";
import React, { useEffect, useRef, useState } from 'react';

const CardGrid = () => {
  const cardGridRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  const cards = [
    {
      id: 1,
      title: "Muscle Strain",
      description: "Overstretching or tearing muscles due to lifting or twisting.",
      image: "strain.jpg"
    },
    {
      id: 2,
      title: "Herniated Disc",
      description: "Bulging or ruptured disc pressing on spinal nerves.",
      image: "herniation-compressor.jpg"
    },
    {
      id: 3,
      title: "Degenerative Disc Disease",
      description: "Wear and tear leading to stiffness and pain.",
      image: "degenerative-disc.jpg"
    },
    {
      id: 4,
      title: "Sciatica",
      description: "Irritation of the sciatic nerve causing pain radiating to the legs.",
      image: "sciaticabacka.jpg"
    },
    {
      id: 5,
      title: "Spinal Stenosis",
      description: "Narrowing of the spinal canal putting pressure on nerves.",
      image: "2818393.jpeg"
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      }
    );

    if (cardGridRef.current) {
      observer.observe(cardGridRef.current);
    }

    return () => {
      if (cardGridRef.current) {
        observer.unobserve(cardGridRef.current);
      }
    };
  }, []);

  return (
    <>
      <div 
        ref={cardGridRef} 
        className="w-full px-4 py-8 sm:py-10 lg:py-10"
        style={{fontFamily: "'Outfit', sans-serif" }}
      >
        {/* Header Section */}
        <div className="text-center mb-8 sm:mb-10 lg:mb-10 max-w-6xl mx-auto">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-[#010448] mb-4 sm:mb-6">
            Understanding <span className="text-[#ff5600]">Lower Back Pain & Sciatica</span>
          </h2>
          <p className="text-sm sm:text-base lg:text-lg xl:text-xl text-[#010448] max-w-4xl mx-auto leading-relaxed mb-6 sm:mb-8 px-2 sm:px-0">
            Back pain is one of the most common conditions affecting adults of all ages. 
            It can stem from muscle strain, disc issues, or nerve compression — all of which can limit movement and reduce quality of life.
          </p>
          
          {/* Diagnosis Section */}
          <div className="bg-gradient-to-r from-[#f5deb3] to-[#f8f9fa] rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 max-w-4xl mx-auto border-l-4 border-[#ff5600]">
            <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-[#010448] mb-3 sm:mb-4">
              At Vedaa Pain Clinic
            </h3>
            <p className="text-[#010448] text-sm sm:text-base lg:text-lg mb-3 sm:mb-4">
              We combine clinical examination with advanced imaging to accurately diagnose the cause of Back pain.
            </p>
            <p className="text-[#010448] text-sm sm:text-base lg:text-lg">
              Based on the evaluation, we design customized treatment plans that may involve physiotherapy, 
              guided exercises, targeted injections, and lifestyle modifications to restore mobility and reduce discomfort.
            </p>
          </div>
        </div>

        {/* Common Causes Section */}
        <div className="mb-6 sm:mb-8 lg:mb-12">
          <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-[#010448] text-center">
            Common Causes Include:
          </h3>
        </div>

        {/* Cards Grid - Redesigned without numbers */}
        <div className="flex justify-center">
          <div className="flex flex-wrap justify-center gap-6 sm:gap-8 lg:gap-10 max-w-7xl">
            {cards.map((card, index) => (
              <div
                key={card.id}
                className={`
                  relative overflow-hidden rounded-3xl 
                  transition-all duration-500 cursor-pointer 
                  transform hover:-translate-y-3
                  flex flex-col
                  w-full xs:w-[calc(50%-16px)] sm:w-[calc(50%-24px)] lg:w-[calc(33.333%-32px)] xl:w-[calc(33.333%-32px)]
                  max-w-sm sm:max-w-md
                  ${isVisible 
                    ? 'opacity-100 translate-y-0' 
                    : 'opacity-0 translate-y-8'
                  }
                `}
                style={{
                  transitionDelay: isVisible ? `${index * 100}ms` : '0ms',
                  background: 'linear-gradient(135deg, #ffffff 0%, #f5deb3 100%)',
                  boxShadow: '0 10px 40px rgba(1, 4, 72, 0.15)',
                  border: '2px solid #f79236'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow = '0 20px 60px rgba(255, 86, 0, 0.25)';
                  e.currentTarget.style.background = 'linear-gradient(135deg, #ffffff 0%, #ff5600 100%)';
                  e.currentTarget.style.border = '2px solid #010448';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = '0 10px 40px rgba(1, 4, 72, 0.15)';
                  e.currentTarget.style.background = 'linear-gradient(135deg, #ffffff 0%, #f5deb3 100%)';
                  e.currentTarget.style.border = '2px solid #f79236';
                }}
              >
                {/* Image Container with increased height */}
                <div className="relative overflow-hidden w-full h-56 sm:h-64 lg:h-72">
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#010448]/50 z-10"></div>
                  <img 
                    src={card.image} 
                    alt={card.title}
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                  />
                  {/* Gradient overlay at bottom */}
                  <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#010448] to-transparent z-20"></div>
                </div>
                
                {/* Content Container */}
                <div className="p-6 sm:p-7 lg:p-8 flex-grow flex flex-col relative">
                  {/* Background Pattern */}
                  <div className="absolute inset-0 opacity-5 bg-[#010448]"></div>
                  
                  {/* Title with icon accent */}
                  <div className="relative z-10 mb-4 flex items-center justify-center">
                    <div className="w-3 h-3 bg-[#ff5600] rounded-full mr-3"></div>
                    <h4 className="font-bold text-xl sm:text-2xl lg:text-2xl text-[#010448] text-center leading-tight">
                      {card.title}
                    </h4>
                    <div className="w-3 h-3 bg-[#f79236] rounded-full ml-3"></div>
                  </div>
                  
                  {/* Description */}
                  <p className="text-base sm:text-lg text-[#010448] leading-relaxed text-center flex-grow relative z-10 font-medium">
                    {card.description}
                  </p>

                  {/* Bottom accent line */}
                  <div className="mt-4 relative z-10">
                    <div className="h-1 w-20 mx-auto bg-gradient-to-r from-[#ff5600] to-[#f79236] rounded-full"></div>
                  </div>
                </div>

                {/* Corner accents - simplified */}
                <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-[#ff5600] rounded-tl-3xl"></div>
                <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-[#ff5600] rounded-br-3xl"></div>
              </div>
            ))}
          </div>
        </div>

        <style jsx global>{`
          @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@100..900&display=swap');
          
          /* Custom breakpoint for extra small screens */
          @media (max-width: 475px) {
            .xs\\:w-\\[calc\\(50\\%-16px\\)\\] {
              width: calc(50% - 16px);
            }
          }
        `}</style>
        <style jsx>{`
          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          
          .animate-card {
            animation: fadeInUp 0.6s ease-out forwards;
          }

          /* Responsive adjustments for very small screens */
          @media (max-width: 360px) {
            .flex-wrap > div {
              width: 100%;
              max-width: 300px;
            }
          }
        `}</style>
      </div>
    </>
  );
};

export default CardGrid;