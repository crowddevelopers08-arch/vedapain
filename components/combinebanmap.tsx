"use client";

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';
import { Button } from '@/components/ui/button';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    id: 1,
    name: 'S. Ramesh',
    career: '58, Retired Government Employee',
    review: 'I had been suffering from severe knee pain for over a year, and walking even short distances became difficult. After consulting at Vedaa Pain Clinic, the doctor explained my condition clearly and started a non-surgical treatment plan with targeted therapy and physiotherapy. Within a few sessions, the pain reduced drastically, and I can now move around comfortably.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Keerthi Raj',
    career: '36, IT Professional',
    review: "My mother was struggling with knee stiffness due to arthritis. We tried several medications earlier but saw no real change. At Vedaa, they performed a detailed clinical assessment and customized the treatment. The improvement was visible within weeks — she can now climb stairs without support.",
    rating: 5,
  },
  {
    id: 3,
    name: 'Naveen',
    career: '29, Fitness Trainer',
    review: "As a sports enthusiast, I had recurring knee pain after a ligament strain. The Vedaa team handled it with precision — from imaging to targeted injections and rehab exercises. Their physiotherapy guidance helped me regain strength and stability. I'm now back to my daily runs, pain-free.",
    rating: 5,
  },
  {
    id: 4,
    name: 'Kavitha',
    career: '42, Homemaker',
    review: "Being overweight had caused persistent knee pain that affected my daily life. Vedaa's doctors helped me understand the root cause and treated it through a combination of injections, physiotherapy, and lifestyle advice. The pain has reduced significantly, and I'm more active now.",
    rating: 5,
  },
];

export default function KneeTestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const testimonialRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  // Section animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.testimonial-header', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          toggleActions: 'play none none reverse',
        },
        y: 60,
        opacity: 0,
        duration: 1,
        ease: 'power4.out',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const animateTestimonialChange = (newIndex: number, direction: 'next' | 'prev') => {
    if (isAnimating) return;
    setIsAnimating(true);

    const timeline = gsap.timeline({
      onComplete: () => {
        setCurrentIndex(newIndex);
        setIsAnimating(false);
      }
    });

    const currentElements = {
      rating: testimonialRef.current?.querySelector('.rating-stars'),
      text: testimonialRef.current?.querySelector('.testimonial-text'),
      name: testimonialRef.current?.querySelector('.testimonial-name'),
      career: testimonialRef.current?.querySelector('.testimonial-career'),
    };

    timeline.to(Object.values(currentElements), {
      y: -30,
      opacity: 0,
      duration: 0.4,
      stagger: 0.1,
      ease: 'power2.in',
    });

    timeline.add(() => {
      setCurrentIndex(newIndex);
    });

    timeline.fromTo(Object.values(currentElements),
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.5,
        stagger: 0.1,
        ease: 'power2.out',
      },
      "+=0.2"
    );
  };

  const nextTestimonial = () => {
    const newIndex = (currentIndex + 1) % testimonials.length;
    animateTestimonialChange(newIndex, 'next');
  };

  const prevTestimonial = () => {
    const newIndex = (currentIndex - 1 + testimonials.length) % testimonials.length;
    animateTestimonialChange(newIndex, 'prev');
  };

  // Auto-rotation
  useEffect(() => {
    const interval = setInterval(() => {
      if (!isAnimating) nextTestimonial();
    }, 5000);
    return () => clearInterval(interval);
  }, [currentIndex, isAnimating]);

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="py-12 bg-fixed bg-cover bg-center relative overflow-hidden"
      style={{
        fontFamily: "'Outfit', sans-serif",
        backgroundImage: "url('/hhhh.jpg')",
        backgroundAttachment: "fixed",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Background overlay with reduced opacity */}
      <div className="absolute inset-0 bg-white/30"></div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="testimonial-header text-center mb-8">
          <h1 className="text-2xl sm:text-4xl font-bold text-[#010448]">
            What Our Patients Say
          </h1>
          <p className="text-base text-gray-600 mt-2">Patient Testimonials – Quote Carousel</p>
        </div>

        <div className="testimonial-content max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl p-6 border-2 border-[#ff5600]/30 relative overflow-hidden shadow-lg">
            <Quote className="absolute top-4 left-4 w-8 h-8 text-[#ff5600]/30" />
            <Quote className="absolute bottom-4 right-4 w-8 h-8 text-[#ff5600]/30 rotate-180" />

            <div ref={testimonialRef} className="relative z-10 text-center">
              <div className="rating-stars flex justify-center mb-4">
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-[#f79236] text-[#f79236] mx-0.5"
                  />
                ))}
              </div>

              <p className="testimonial-text text-base sm:text-lg text-gray-800 mb-4 leading-relaxed font-medium">
                "{testimonials[currentIndex].review}"
              </p>

              <div className="mb-6">
                <h4 className="testimonial-name text-lg font-bold text-[#010448] mb-1">
                  – {testimonials[currentIndex].name}
                </h4>
                <p className="testimonial-career text-[#ff5600] font-medium text-sm">
                  {testimonials[currentIndex].career}
                </p>
              </div>

              <div className="flex items-center justify-center gap-3">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={prevTestimonial}
                  disabled={isAnimating}
                  className="rounded-full border-[#ff5600] text-[#ff5600] hover:bg-[#ff5600] hover:text-white transition-all duration-300 w-8 h-8"
                >
                  <ChevronLeft className="w-4 h-4" />
                </Button>

                <div className="flex gap-2 mx-4">
                  {testimonials.map((_, index) => (
                    <button
                      key={index}
                      onClick={() =>
                        !isAnimating && animateTestimonialChange(index, index > currentIndex ? 'next' : 'prev')
                      }
                      disabled={isAnimating}
                      className={`rounded-full transition-all duration-300 ${
                        index === currentIndex ? 'bg-[#ff5600] w-4' : 'bg-gray-300 w-2 hover:bg-gray-400'
                      } h-2`}
                    />
                  ))}
                </div>

                <Button
                  variant="outline"
                  size="icon"
                  onClick={nextTestimonial}
                  disabled={isAnimating}
                  className="rounded-full border-[#ff5600] text-[#ff5600] hover:bg-[#ff5600] hover:text-white transition-all duration-300 w-8 h-8"
                >
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@100..900&display=swap');
      `}</style>
    </section>
  );
}