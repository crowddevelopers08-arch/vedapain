"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion, useInView } from "framer-motion"

// Register ScrollTrigger
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

// Animation variants for the title
const titleVariants = {
  hidden: { 
    opacity: 0, 
    y: 50,
    scale: 0.95
  },
  visible: { 
    opacity: 1, 
    y: 0,
    scale: 1,
    transition: {
      duration: 0.8,
      ease: [0.25, 0.46, 0.45, 0.94]
    }
  }
}

function ConditionCard({ 
  image, 
  title, 
  desc, 
  index
}: { 
  image: string; 
  title: string; 
  desc: string;
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const boxRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(cardRef.current,
        {
          y: 80,
          opacity: 0,
          scale: 0.9
        },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: cardRef.current,
            start: "top 80%",
            end: "bottom top",
            toggleActions: "play none none reverse",
          },
          delay: index * 0.2
        }
      )

      // Animate the box when it appears
      if (boxRef.current) {
        gsap.fromTo(boxRef.current,
          {
            scale: 0.8,
            opacity: 0,
            y: 20
          },
          {
            scale: 1,
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: "back.out(1.7)",
            delay: 0.5 + index * 0.1,
            scrollTrigger: {
              trigger: cardRef.current,
              start: "top 70%",
              end: "bottom top",
              toggleActions: "play none none reverse",
            }
          }
        )
      }

      // Image parallax effect on hover
      const image = imageRef.current
      if (image) {
        const handleMouseMove = (e: MouseEvent) => {
          const rect = cardRef.current?.getBoundingClientRect()
          if (rect) {
            const x = e.clientX - rect.left
            const y = e.clientY - rect.top
            
            const centerX = rect.width / 2
            const centerY = rect.height / 2
            
            const rotateX = (y - centerY) / 25
            const rotateY = (centerX - x) / 25
            
            gsap.to(cardRef.current, {
              rotationX: rotateX,
              rotationY: rotateY,
              transformPerspective: 1000,
              duration: 0.5,
              ease: "power2.out"
            })
            
            gsap.to(image, {
              scale: 1.1,
              duration: 0.5,
              ease: "power2.out"
            })

            // Also animate the box on hover
            if (boxRef.current) {
              gsap.to(boxRef.current, {
                scale: 1.05,
                duration: 0.3,
                ease: "power2.out"
              })
            }
          }
        }

        const handleMouseLeave = () => {
          gsap.to(cardRef.current, {
            rotationX: 0,
            rotationY: 0,
            duration: 0.7,
            ease: "elastic.out(1, 0.5)"
          })
          
          gsap.to(image, {
            scale: 1,
            duration: 0.7,
            ease: "power2.out"
          })

          // Reset box scale
          if (boxRef.current) {
            gsap.to(boxRef.current, {
              scale: 1,
              duration: 0.3,
              ease: "power2.out"
            })
          }
        }

        cardRef.current?.addEventListener('mousemove', handleMouseMove)
        cardRef.current?.addEventListener('mouseleave', handleMouseLeave)

        return () => {
          cardRef.current?.removeEventListener('mousemove', handleMouseMove)
          cardRef.current?.removeEventListener('mouseleave', handleMouseLeave)
        }
      }
    }, cardRef)

    return () => ctx.revert()
  }, [index])

  return (
    <div 
      ref={cardRef}
      className="group overflow-hidden rounded-2xl border border-gray-200 bg-[#010448] cursor-pointer transform-gpu hover:shadow-2xl transition-shadow duration-300 flex flex-col h-full"
      style={{
        transformStyle: 'preserve-3d'
      }}
    >
      {/* Image Container - Fixed Height */}
      <div ref={imageRef} className="relative aspect-[4/3] overflow-hidden flex-shrink-0">
        <Image 
          src={image || "/placeholder.svg"} 
          alt={title} 
          fill 
          className="object-cover transition-transform duration-700"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-70 group-hover:opacity-30 transition-opacity duration-500" />
      </div>
      
      {/* Content Container - Flexible Height */}
      <div ref={contentRef} className="p-6 relative z-10 flex flex-col flex-grow">
        <h3 className="text-lg text-white font-semibold mb-3 transform-gpu line-clamp-2">{title}</h3>
        <p className="text-sm leading-relaxed text-gray-300 transform-gpu flex-grow line-clamp-3">{desc}</p>
        
        {/* Treatment Methods Box - Now for ALL cards */}
        <div 
          ref={boxRef}
          className="mt-4 p-3 bg-gradient-to-r from-[#ff5600]/10 to-[#ff5600]/5 border border-[#ff5600]/30 rounded-lg transform-gpu hover:shadow-lg transition-all duration-300 group-hover:border-[#ff5600]/50 group-hover:from-[#ff5600]/15 group-hover:to-[#ff5600]/10"
        >
          <div className="flex flex-col space-y-2">
            {/* Item 1 */}
            <div className="flex items-start space-x-2">
              <div className="flex-shrink-0 mt-0.5">
                <svg className="w-4 h-4 text-[#ff5600]" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <p className="text-xs leading-relaxed text-[#ff5600] font-medium">
                Non-Surgical Injection & Interventional Pain techniques.
              </p>
            </div>

            {/* Item 2 */}
            <div className="flex items-start space-x-2">
              <div className="flex-shrink-0 mt-0.5">
                <svg className="w-4 h-4 text-[#ff5600]" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <p className="text-xs leading-relaxed text-[#ff5600] font-medium">
                Physiotherapy & Life Style Guidance.
              </p>
            </div>
          </div>

          {/* Box corner accents */}
          <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-[#ff5600]/50 rounded-tl"></div>
          <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-[#ff5600]/50 rounded-tr"></div>
          <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-[#ff5600]/50 rounded-bl"></div>
          <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-[#ff5600]/50 rounded-br"></div>
        </div>
        
        {/* Hover indicator */}
        <div className="mt-4 pt-4 border-t border-gray-700/50">
          <div className="absolute bottom-0 left-0 w-0 h-1 bg-[#ff5600] transition-all duration-500 group-hover:w-full" />
        </div>
      </div>
      
      {/* Shine effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
    </div>
  )
}

export function Vedatreatments() {
  const sectionRef = useRef<HTMLElement>(null)
  const headingRef = useRef<HTMLDivElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLDivElement>(null)
  
  // Use useInView hook to detect when title is in viewport
  const isInView = useInView(titleRef, { 
    once: true, 
    margin: "-50px" 
  })

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate heading
      gsap.fromTo(headingRef.current,
        {
          y: 60,
          opacity: 0
        },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: headingRef.current,
            start: "top 80%",
            end: "bottom top",
            toggleActions: "play none none reverse",
          }
        }
      )

      // Animate grid container
      gsap.fromTo(gridRef.current,
        {
          opacity: 0
        },
        {
          opacity: 1,
          duration: 0.8,
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 85%",
            end: "bottom top",
            toggleActions: "play none none reverse",
          }
        }
      )

      // Background elements animation
      gsap.fromTo(".condition-bg-element",
        {
          scale: 0,
          opacity: 0
        },
        {
          scale: 1,
          opacity: 0.05,
          duration: 1.5,
          ease: "elastic.out(1, 0.8)",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            toggleActions: "play none none reverse",
          },
          stagger: 0.3
        }
      )

    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const conditionsData = [
    {
      image: "/kneevev.jpg",
      title: "Knee Pain",
      desc: "At Vedaa Pain Clinic, we provide comprehensive, non-surgical care for patients experiencing knee pain, ensuring a personalized approach for every individual."
    },
    {
      image: "/lowerrr.jpeg",
      title: "Lower Back Pain",
      desc: "At Vedaa Pain Clinic, we provide specialized, non-surgical treatments for lower back pain tailored to each patient's needs."
    },
    {
      image: "/sciatic_pain_.jpeg",
      title: "Sciatica",
      desc: "At Vedaa Pain Clinic, we provide specialized, non-surgical care for sciatica tailored to each patient's condition."
    },
    {
      image: "/neckd.jpg",
      title: "Neck Pain",
      desc: "At Vedaa Pain Clinic, we offer advanced, non-surgical treatments for neck pain, personalized to each patient's needs."
    },
    {
      image: "/cervical.jpg",
      title: "Cervical Spondylosis",
      desc: "At Vedaa Pain Clinic, we provide specialized, non-surgical treatments for cervical spondylosis that are tailored to each patient's needs."
    },
    {
      image: "/shoulder1.jpg",
      title: "Shoulder Pain",
      desc: "At Vedaa Pain Clinic, we provide specialized, non-surgical care for shoulder pain, personalized to each patient's condition."
    },
    {
      image: "/hip.jpeg",
      title: "Hip Pain",
      desc: "At Vedaa Pain Clinic, we provide advanced, non-surgical care for hip pain tailored to each patient's condition."
    },
    {
      image: "/ACL.png",
      title: "ACL Tear",
      desc: "At Vedaa Pain Clinic, we provide specialized, non-surgical care for ACL injuries, tailored to each patient's needs."
    }
  ]

  return (
    <section 
      ref={sectionRef} 
      id="conditions" 
      className="relative mx-auto max-w-7xl px-4 sm:px-6 py-10 md:py-10 lg:py-10 overflow-hidden bg-white"
      style={{fontFamily: "'Outfit', sans-serif"}}
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="condition-bg-element absolute -top-20 -left-20 w-64 h-64 bg-[#ff5600] rounded-full mix-blend-multiply filter blur-3xl opacity-5"></div>
        <div className="condition-bg-element absolute -bottom-20 -right-20 w-64 h-64 bg-[#f79236] rounded-full mix-blend-multiply filter blur-3xl opacity-5"></div>
        <div className="condition-bg-element absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-[#010448] rounded-full mix-blend-multiply filter blur-3xl opacity-5"></div>
      </div>

      {/* Animated Title */}
      <motion.div 
        ref={titleRef}
        className="mb-8 sm:mb-12 text-center"
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={titleVariants}
      >
        <motion.div
          className="inline-block px-6 sm:px-8 py-4 sm:py-6 rounded-2xl bg-white shadow-lg border border-gray-100"
          whileHover={{ 
            scale: 1.02,
            boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
          }}
          transition={{ duration: 0.3 }}
        >
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-[#010448]">
            Pain <span className="text-[#ff5600]">Conditions</span> We Treat
          </h1>
        </motion.div>
        <motion.p 
          className="mt-4 text-base sm:text-lg text-gray-600 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          Comprehensive non-surgical treatments for various pain conditions
        </motion.p>
      </motion.div>

      {/* Animated Grid - Equal Height Cards */}
      <div 
        ref={gridRef} 
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 relative z-10 items-stretch"
      >
        {conditionsData.map((item, index) => (
          <ConditionCard
            key={index}
            image={item.image}
            title={item.title}
            desc={item.desc}
            index={index}
          />
        ))}
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-[#ff5600] rounded-full opacity-20"
            initial={{ 
              y: 0,
              x: Math.random() * 100
            }}
            animate={{
              y: [0, -30, 0],
              x: [Math.random() * 100, Math.random() * 100 + 10, Math.random() * 100]
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: i * 0.5,
              ease: "easeInOut"
            }}
            style={{
              top: `${10 + i * 12}%`,
              left: `${5 + i * 15}%`,
            }}
          />
        ))}
      </div>

      {/* Add custom CSS for equal height and text clamping */}
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@100..900&display=swap');
        
        /* Ensure all cards have equal height */
        .grid {
          align-items: stretch;
        }
        
        /* Text clamping utilities */
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        
        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        
        /* Flexbox for card content alignment */
        .flex-grow {
          flex-grow: 1;
        }
        
        .flex-shrink-0 {
          flex-shrink: 0;
        }
      `}</style>
    </section>
  )
}