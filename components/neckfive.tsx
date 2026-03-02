"use client";
import React, { useEffect, useRef, useState } from 'react';
import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";

const CardGrid = () => {
  const cardGridRef = useRef(null);
  const isInView = useInView(cardGridRef, { once: true, margin: "-100px" });

  const cards = [
    {
      id: 1,
      title: "Frozen Shoulder",
      description: "Stiffness and pain from inflammation in the shoulder capsule.",
      image: "proliance.jpg"
    },
    {
      id: 2,
      title: "Supraspinatus Tear",
      description: "Partial or full tear of the shoulder tendon, causing pain during overhead activity.",
      image: "suppoo.jpg"
    },
    {
      id: 3,
      title: "Rotator Cuff Injury",
      description: "Muscle or tendon damage reducing shoulder strength and motion.",
      image: "rotator-cuff-tear.jpg"
    },
    {
      id: 4,
      title: "Bursitis",
      description: "Inflammation of the shoulder bursa leading to restricted movement.",
      image: "bursitisshoulde.jpg"
    },
    {
      id: 5,
      title: "Tendonitis",
      description: "Overuse injury from repetitive lifting or arm motion.",
      image: "bicepstendo.jpg"
    }
  ];

  const helpCards = [
    {
      id: 1,
      title: "Diabetic & Frozen Shoulder Patients",
      description: "Non-surgical, diabetic-friendly treatments to reduce stiffness and restore shoulder flexibility. Our approach combines physiotherapy and safe targeted injection."
    },
    {
      id: 2,
      title: "Sports & Repetitive Strain Cases",
      description: "For athletes and professionals with muscle strain or tendon injuries. We focus on accurate diagnosis & Treatment with guided exercises, and lifestyle modification to restore full range of motion."
    },
    {
      id: 3,
      title: "Post-Trauma & Accident Recovery",
      description: "Shoulder pain after injury or impact is managed through personalized treatment plans that improve mobility and reduce long-term discomfort."
    },
    {
      id: 4,
      title: "Age-Related Shoulder Degeneration",
      description: "Gentle, non-surgical solutions for arthritis or tendon wear, designed to reduce chronic pain and improve day-to-day movement."
    }
  ];

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { 
      opacity: 0, 
      y: 30 
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15
      }
    }
  };

  const titleVariants = {
    hidden: { 
      opacity: 0, 
      y: 20 
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15
      }
    }
  };

  function BentoCard({ title, description, className = "", image }: { title: string; description: string; className?: string; image?: string }) {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: "-50px" })

    return (
      <motion.div
        ref={ref}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={itemVariants}
        whileHover={{ 
          scale: 1.02,
          transition: { type: "spring", stiffness: 400, damping: 25 }
        }}
        className="h-full"
      >
        <Card className={`border-[#010448]/30 p-1 backdrop-blur transition-all duration-300 hover:shadow-2xl hover:shadow-[#ff5600]/20 h-full ${className}`}>
          <div className="rounded-xl border border-[#010448]/20 p-4 sm:p-5 h-full flex flex-col items-center justify-center">
            {image && (
              <div className="relative w-full h-64 mb-4 rounded-lg overflow-hidden">
                <img 
                  src={image} 
                  alt={title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#010448]/20"></div>
              </div>
            )}
            <div className="flex items-center gap-3 w-full justify-center mb-3">
              <div className="w-2 h-2 bg-[#f79236] rounded-full flex-shrink-0"></div>
              <h3 className="text-base sm:text-lg font-semibold text-center text-[#010448]">{title}</h3>
              <div className="w-2 h-2 bg-[#ff5600] rounded-full flex-shrink-0"></div>
            </div>
            <p className="text-sm text-[#010448] text-center leading-relaxed">{description}</p>
          </div>
        </Card>
      </motion.div>
    )
  }

  function NumberedBentoCard({ title, description, number, className = "" }: { title: string; description: string; number: number; className?: string }) {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: "-50px" })

    return (
      <motion.div
        ref={ref}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={itemVariants}
        whileHover={{ 
          scale: 1.02,
          transition: { type: "spring", stiffness: 400, damping: 25 }
        }}
        className="h-full"
      >
        <Card className={`border-[#010448]/30 p-1 backdrop-blur transition-all duration-300 hover:shadow-2xl hover:shadow-[#ff5600]/20 h-full ${className}`}>
          <div className="rounded-xl border border-[#010448]/20 p-4 sm:p-5 h-full flex flex-col items-center justify-center">
            <div className="w-10 h-10 bg-gradient-to-r from-[#ff5600] to-[#f79236] rounded-full flex items-center justify-center mb-4">
              <span className="text-white font-bold text-sm">{number}</span>
            </div>
            <h3 className="text-base sm:text-lg font-semibold text-center text-[#010448] mb-3">{title}</h3>
            <p className="text-sm text-[#010448] text-center leading-relaxed">{description}</p>
          </div>
        </Card>
      </motion.div>
    )
  }

  return (
    <>
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@100..900&display=swap');
      `}</style>
      <div 
        ref={cardGridRef} 
        className="w-full px-4 py-8 sm:py-10 lg:py-10 overflow-hidden"
        style={{fontFamily: "'Outfit', sans-serif" }}
      >
        {/* Header Section */}
        <motion.div 
          className="text-center mb-8 sm:mb-10 lg:mb-10 max-w-6xl mx-auto"
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={titleVariants}
        >
          <motion.div
            className="inline-block px-6 sm:px-8 py-4 sm:py-6 rounded-2xl bg-white shadow-lg border border-gray-100 mb-6"
            whileHover={{ 
              scale: 1.02,
              boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
            }}
            transition={{ duration: 0.3 }}
          >
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#010448]">
              Understanding <span className="text-[#ff5600]">Shoulder Pain</span>
            </h1>
          </motion.div>
          
          <p className="text-sm sm:text-base lg:text-lg xl:text-xl text-[#010448] max-w-4xl mx-auto leading-relaxed mb-6 sm:mb-8 px-2 sm:px-0">
            Shoulder pain can arise from inflammation, muscle strain, tendon injury, or nerve compression — 
            limiting your ability to lift, reach, or even sleep comfortably.
          </p>
          
          {/* Diagnosis Section */}
          <motion.div 
            className="bg-gradient-to-r from-[#f5deb3] to-[#f8f9fa] rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 max-w-4xl mx-auto border-l-4 border-[#ff5600]"
            variants={itemVariants}
          >
            <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-[#010448] mb-3 sm:mb-4">
              At Vedaa Pain Clinic
            </h3>
            <p className="text-[#010448] text-sm sm:text-base lg:text-lg">
              We combine clinical examination with advanced imaging to accurately diagnose the cause of Shoulder pain. 
              Based on the evaluation, we design customized treatment plans that may involve physiotherapy, 
              guided exercises, targeted injections, and lifestyle modifications to restore mobility and reduce discomfort.
            </p>
          </motion.div>
        </motion.div>

        {/* Common Causes Section */}
        <motion.div 
          className="mb-6 sm:mb-8 lg:mb-12 text-center"
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={titleVariants}
        >
          <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-[#010448]">
            Common Causes Include:
          </h3>
        </motion.div>

        {/* Causes Cards Grid - Updated to use flex for centering */}
        <motion.div 
          className="flex justify-center mb-8 sm:mb-12 lg:mb-12"
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={containerVariants}
        >
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6 max-w-7xl">
            {cards.map((card) => (
              <div key={card.id} className="w-full sm:w-[calc(50%-24px)] lg:w-[calc(33.333%-32px)] max-w-sm">
                <BentoCard
                  title={card.title}
                  description={card.description}
                  image={card.image}
                />
              </div>
            ))}
          </div>
        </motion.div>

        {/* We Can Help Section */}
        <motion.div 
          className="text-center mb-8 sm:mb-10 lg:mb-12"
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={titleVariants}
        >
          <motion.div
            className="inline-block px-6 sm:px-8 py-4 sm:py-6 rounded-2xl bg-white shadow-lg border border-gray-100 mb-6"
            whileHover={{ 
              scale: 1.02,
              boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
            }}
            transition={{ duration: 0.3 }}
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#010448]">
              We Can <span className="text-[#ff5600]">Help</span>
            </h2>
          </motion.div>
          <p className="text-sm sm:text-base lg:text-lg xl:text-xl text-[#010448] max-w-4xl mx-auto leading-relaxed mb-6 sm:mb-8 px-2 sm:px-0">
            Each condition is evaluated individually and treated with evidence-based methods for long-term relief and mobility.
          </p>
        </motion.div>

        {/* Help Cards Grid - Updated to use flex for centering */}
        <motion.div 
          className="flex justify-center"
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={containerVariants}
        >
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6 max-w-7xl">
            {helpCards.map((card) => (
              <div key={card.id} className="w-full sm:w-[calc(50%-24px)] lg:w-[calc(50%-32px)] max-w-lg">
                <NumberedBentoCard
                  title={card.title}
                  description={card.description}
                  number={card.id}
                />
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </>
  );
};

export default CardGrid;