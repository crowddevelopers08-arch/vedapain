"use client";
import React from 'react';
import Image from 'next/image';

const BackPainReliefCards = () => {
  return (
    <>
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@100..900&display=swap');
        
        .card-hover {
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .card-hover:hover {
          transform: translateY(-8px);
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
        }

        /* Mobile-specific styles */
        @media (max-width: 1024px) {
          .image-container {
            min-height: 250px !important;
            height: 250px !important;
          }
          
          .second-image-mobile-hidden {
            display: none;
          }
          
          .second-image-mobile-visible {
            display: block;
          }
        }

        /* Extra small mobile devices */
        @media (max-width: 470px) {
          .image-container {
            min-height: 260px !important;
            height: 260px !important;
          }
          
          .image-container .relative {
            min-height: 260px !important;
            height: 260px !important;
          }
        }

        /* Desktop - hide second mobile image */
        @media (min-width: 1025px) {
          .second-image-mobile-visible {
            display: none;
          }
        }
      `}</style>
      
      <div className="bg-gray-100 py-10 max-[470px]:py-5 px-4 sm:px-6 lg:px-8" style={{fontFamily: "'Outfit', sans-serif" }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-[470px]:mb-6 mb-12">
            {/* Title */}
            <div className="mb-6 sm:mb-8 text-center">
              <div className="inline-block px-6 sm:px-8 py-4 sm:py-6 rounded-2xl bg-white shadow-lg border border-gray-100">
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#010448]">
                  We <span className="text-[#ff5600]">Can</span> Help
                </h1>
              </div>
            </div>
            
            <p className="text-lg sm:text-xl max-w-3xl mx-auto leading-relaxed" style={{ color: '#010448' }}>
              Each condition is evaluated individually and treated with evidence-based methods for long-term relief and mobility.
            </p>
          </div>

          {/* First Row - 2 Cards on Left, Single Image on Right */}
          <div className="flex flex-col lg:flex-row mb-12 gap-6">
            {/* Left Side - 2 Cards */}
            <div className="w-full lg:w-1/2 flex flex-col gap-6">
              {/* Card 1 - Young Professionals (25–40) */}
              <div className="rounded-2xl overflow-hidden shadow-2xl card-hover" style={{ 
                backgroundColor: '#010448',
                minHeight: '160px'
              }}>
                <div className="p-5 flex flex-col justify-center h-full">
                  <div className="flex items-center mb-3">
                    <h2 className="text-lg sm:text-xl font-bold" style={{ color: '#ff5600' }}>
                      Young Professionals (25–40)
                    </h2>
                  </div>
                  <p className="text-white text-xs sm:text-sm leading-relaxed">
                    Specialized, non-surgical care for posture-related back pain or early-stage sciatica caused by long desk hours, 
                    focused on posture correction and lasting relief.
                  </p>
                </div>
              </div>

              {/* Card 2 - Gym & Fitness Enthusiasts */}
              <div className="rounded-2xl overflow-hidden shadow-2xl card-hover" style={{ 
                backgroundColor: '#010448',
                minHeight: '160px'
              }}>
                <div className="p-5 flex flex-col justify-center h-full">
                  <div className="flex items-center mb-3">
                    <h2 className="text-lg sm:text-xl font-bold" style={{ color: '#ff5600' }}>
                      Gym & Fitness Enthusiasts
                    </h2>
                  </div>
                  <p className="text-white text-xs sm:text-sm leading-relaxed">
                    Precise, non-surgical treatment for spine strain, disc injuries, or sciatica from lifting errors, 
                    helping individuals recover safely and return to fitness.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Side - Single Image */}
            <div className="w-full lg:w-1/2 rounded-2xl overflow-hidden shadow-2xl card-hover image-container" style={{ 
              minHeight: '350px',
              position: 'relative'
            }}>
              <div className="relative w-full h-full min-h-[350px] lg:min-h-[350px]">
                <Image
                  src="/2024-06-16.jpg"
                  alt="Young Professionals and Fitness Enthusiasts Care"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  priority={false}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-60"></div>
              </div>
            </div>
          </div>

          {/* Second Row - Single Image on Left, 2 Cards on Right */}
          <div className="flex flex-col lg:flex-row gap-6">
            {/* Left Side - Single Image (Hidden on mobile) */}
            <div className="w-full lg:w-1/2 rounded-2xl overflow-hidden shadow-2xl card-hover image-container second-image-mobile-hidden" style={{ 
              minHeight: '350px',
              position: 'relative'
            }}>
              <div className="relative w-full h-full min-h-[350px] lg:min-h-[350px]">
                <Image
                  src="/kneevev.jpg"
                  alt="Trauma Recovery and Older Adults Care"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  priority={false}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-60"></div>
              </div>
            </div>

            {/* Right Side - 2 Cards */}
            <div className="w-full lg:w-1/2 flex flex-col gap-6">
              {/* Card 3 - Trauma & Accident Recovery */}
              <div className="rounded-2xl overflow-hidden shadow-2xl card-hover" style={{ 
                backgroundColor: '#010448',
                minHeight: '160px'
              }}>
                <div className="p-5 flex flex-col justify-center h-full">
                  <div className="flex items-center mb-3">
                    <h2 className="text-lg sm:text-xl font-bold" style={{ color: '#ff5600' }}>
                      Trauma & Accident Recovery
                    </h2>
                  </div>
                  <p className="text-white text-xs sm:text-sm leading-relaxed">
                    Personalized, non-surgical rehabilitation for back pain or nerve issues following past injuries or accidents, 
                    improving mobility and long-term comfort.
                  </p>
                </div>
              </div>

              {/* Card 4 - Older Adults (50+) */}
              <div className="rounded-2xl overflow-hidden shadow-2xl card-hover" style={{ 
                backgroundColor: '#010448',
                minHeight: '160px'
              }}>
                <div className="p-5 flex flex-col justify-center h-full">
                  <div className="flex items-center mb-3">
                    <h2 className="text-lg sm:text-xl font-bold" style={{ color: '#ff5600' }}>
                      Older Adults (50+)
                    </h2>
                  </div>
                  <p className="text-white text-xs sm:text-sm leading-relaxed">
                    Gentle, non-surgical solutions for age-related degeneration and sciatica, relieving nerve compression 
                    and restoring flexibility for daily movement.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Second Image - Visible only on mobile at the bottom */}
          <div className="second-image-mobile-visible mt-8 lg:mt-0">
            <div className="w-full rounded-2xl overflow-hidden shadow-2xl card-hover image-container" style={{ 
              minHeight: '250px',
              position: 'relative'
            }}>
              <div className="relative w-full h-full min-h-[250px]">
                <Image
                  src="/kneevev.jpg"
                  alt="Trauma Recovery and Older Adults Care"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority={false}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-60"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default BackPainReliefCards;