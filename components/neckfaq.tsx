"use client";
import { motion, useInView } from 'framer-motion';
import React, { useRef, useState } from 'react';

interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

interface FAQComponentProps {
  faqs?: FAQItem[];
}

const ShoulderFAQComponent: React.FC<FAQComponentProps> = ({ 
  faqs = [
    {
      id: 1,
      question: "Does Vedaa provide any support beyond the treatment sessions?",
      answer: "Yes, we offer regular follow-ups for every patient to ensure continuous progress and personalized guidance throughout the recovery journey."
    },
    {
      id: 2,
      question: "What makes Vedaa different from other pain clinics?",
      answer: "Our treatments are efficient and non-surgical, requiring no hospital stays. Each plan is personalized to help patients achieve faster, long-term relief with complete comfort."
    },
    {
      id: 3,
      question: "When will I see results?",
      answer: "Many patients notice improvement within 2–3 sessions, depending on the condition."
    },
    {
      id: 4,
      question: "Are the procedures safe?",
      answer: "Yes. They're minimally invasive and performed under sterile conditions by specialists."
    },
    {
      id: 5,
      question: "Does Vedaa Pain & Regenerative Clinic accept insurance?",
      answer: "Yes, Vedaa accepts various types of insurance. Please check with your insurance provider to confirm if your plan is accepted."
    },
    {
      id: 6,
      question: "How can I make an appointment at Vedaa Pain & Regenerative Clinic?",
      answer: "You can book an appointment by calling our clinic directly or using the online booking system available on this page."
    }
  ]
}) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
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
  }

  const titleRef = useRef(null)
  const isInView = useInView(titleRef, { once: true, margin: "-50px" })

  return (
    <>
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@100..900&display=swap');
      `}</style>
      
      <div className="w-full px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto py-10 lg:py-10 bg-white" style={{fontFamily: "'Outfit', sans-serif" }}>

        {/* Animated Title */}
        <motion.div 
          ref={titleRef}
          className="mb-12 sm:mb-16 text-center"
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
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#010448]">
              Frequently <span className="text-[#ff5600]">Asked</span> Questions
            </h1>
          </motion.div>
        </motion.div>

        {/* FAQ Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {faqs.map((faq, index) => (
            <div 
              key={faq.id}
              className={`group relative bg-white rounded-2xl border-2 transition-all duration-500 hover:shadow-xl hover:-translate-y-1 ${
                activeIndex === index 
                  ? 'border-[#ff5600] shadow-lg' 
                  : 'border-gray-200 hover:border-[#f79236]'
              }`}
            >
              {/* Background Pattern */}
              <div className="absolute inset-0 rounded-2xl bg-gray-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              {/* Content */}
              <div className="relative z-10">
                {/* Question Button */}
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-6 py-6 text-left flex items-start justify-between gap-4 group"
                >
                  <div className="flex items-start space-x-4 flex-1">
                    {/* Icon */}
                    <div className={`flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 ${
                      activeIndex === index
                        ? 'bg-[#ff5600] text-white scale-110'
                        : 'bg-gray-100 text-gray-700 group-hover:bg-[#f79236] group-hover:text-white'
                    }`}>
                      <svg 
                        className="w-6 h-6" 
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path 
                          strokeLinecap="round" 
                          strokeLinejoin="round" 
                          strokeWidth={2} 
                          d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" 
                        />
                      </svg>
                    </div>

                    {/* Question Text */}
                    <div className="flex-1 text-left">
                      <h3 className={`text-lg font-semibold leading-relaxed transition-colors duration-300 ${
                        activeIndex === index 
                          ? 'text-[#010448]' 
                          : 'text-[#010448] group-hover:text-[#010448]'
                      }`}>
                        {faq.question}
                      </h3>
                    </div>
                  </div>

                  {/* Animated Chevron */}
                  <div className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-500 ${
                    activeIndex === index 
                      ? 'bg-[#ff5600] text-white rotate-180 scale-110' 
                      : 'bg-gray-100 text-[#010448] group-hover:bg-[#ff5600] group-hover:text-white'
                  }`}>
                    <svg
                      className="w-4 h-4 transition-transform duration-500"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={3}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </div>
                </button>

                {/* Answer Section */}
                <div
                  className={`transition-all duration-700 ease-out overflow-hidden ${
                    activeIndex === index 
                      ? 'max-h-48 opacity-100' 
                      : 'max-h-0 opacity-0'
                  }`}
                >
                  <div className="px-6 pb-6">
                    <div className="flex space-x-4">
                      <div className="flex-1">
                        <div className="bg-[#f5deb3] rounded-xl p-5 border border-[#f79236]">
                          <div className="flex items-start">
                            <div className="flex-shrink-0 w-1 h-full bg-[#ff5600] rounded-full mr-4 mt-1"></div>
                            <p className="text-[#010448] leading-relaxed font-medium flex-1 text-base">
                              {faq.answer}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Hover Effect */}
              <div className="absolute inset-0 rounded-2xl bg-[#010448] opacity-0 group-hover:opacity-5 transition-opacity duration-500 -z-10"></div>
            </div>
          ))}
        </div>

      </div>
    </>
  );
};

export default ShoulderFAQComponent;