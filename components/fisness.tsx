"use client";
import React, { useEffect, useRef, useState } from 'react';

const CardGrid = () => {
  const cardGridRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  const cards = [
    {
      id: 1,
      title: "Osteoarthritis",
      description: "Gradual cartilage wear leading to joint stiffness and swelling.",
      image: "file.avif"
    },
    {
      id: 2,
      title: "Ligament Injuries",
      description: "Sprains or tears in ligaments such as the ACL or PCL.",
      image: "istockphoto.jpg"
    },
    {
      id: 3,
      title: "Meniscus Tear",
      description: "Damage to the cartilage cushioning the knee joint.",
      image: "Meniscus-Tear.jpg"
    },
    {
      id: 4,
      title: "Tendonitis",
      description: "Inflammation of tendons around the knee, usually from overuse.",
      image: "patellar-tendon.jpg"
    },
    {
      id: 5,
      title: "Bursitis",
      description: "Swelling of the fluid-filled sacs that cushion knee movement.",
      image: "goosefootbursitis.jpg"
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
            Understanding <span className="text-[#ff5600]">Knee Pain</span>
          </h2>
          <p className="text-sm sm:text-base lg:text-lg xl:text-xl text-[#010448] max-w-4xl mx-auto leading-relaxed mb-6 sm:mb-8 px-2 sm:px-0">
            Knee pain is a common condition that can affect people of all ages — from athletes to older adults. 
            It may result from degeneration, injury, or inflammation, each causing pain, stiffness, and limited movement.
          </p>
          
          {/* Diagnosis Section */}
          <div className="bg-[#f5deb3] rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 max-w-4xl mx-auto">
            <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-[#010448] mb-3 sm:mb-4">
              At Vedaa Pain Clinic
            </h3>
            <p className="text-[#010448] text-sm sm:text-base lg:text-lg mb-3 sm:mb-4">
              We combine clinical examination with advanced imaging to accurately diagnose the cause of knee pain.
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

        {/* Cards Grid - Using Flex for perfect centering */}
        <div className="flex justify-center">
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6 lg:gap-8 max-w-7xl">
            {cards.map((card, index) => (
              <div
                key={card.id}
                className={`
                  relative overflow-hidden rounded-xl sm:rounded-2xl 
                  transition-all duration-500 cursor-pointer bg-white
                  border-2 border-[#f79236]
                  transform hover:-translate-y-2 sm:hover:-translate-y-3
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
                  boxShadow: '0 4px 20px rgba(247, 146, 54, 0.15)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow = '0 12px 40px rgba(255, 86, 0, 0.25)';
                  e.currentTarget.style.borderColor = '#ff5600';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = '0 4px 20px rgba(247, 146, 54, 0.15)';
                  e.currentTarget.style.borderColor = '#f79236';
                }}
              >
                {/* Orange accent bar */}
                <div className="absolute top-0 left-0 right-0 h-1 sm:h-2 bg-[#ff5600]"></div>
                
                {/* Image Container */}
                <div className="overflow-hidden w-full">
                  <img 
                    src={card.image} 
                    alt={card.title}
                    className="w-full h-48 sm:h-48 lg:h-52 xl:h-56 object-cover transition-transform duration-500 hover:scale-110"
                  />
                </div>
                
                {/* Content Container */}
                <div className="p-4 sm:p-5 lg:p-6 xl:p-7 flex-grow flex flex-col">
                  {/* Title with decorative element */}
                  <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                    <div className="w-1.5 h-5 sm:h-6 lg:h-7 bg-[#ff5600] rounded-full flex-shrink-0"></div>
                    <h4 className="font-bold text-base sm:text-lg lg:text-xl xl:text-2xl text-[#010448] leading-tight transition-colors duration-300 hover:text-[#ff5600]">
                      {card.title}
                    </h4>
                  </div>
                  
                  <p className="text-xs sm:text-sm lg:text-base text-[#010448] leading-relaxed opacity-90 flex-grow">
                    {card.description}
                  </p>
                </div>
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