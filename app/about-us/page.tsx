"use client";

import React from "react";
import { Phone, MapPin, Clock, Award, Users, Target, Stethoscope } from "lucide-react";
import Thankheader from "@/components/thankheader";

const AboutVedaa: React.FC = () => {
  return (
    <>
    <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@100..900&display=swap');
      `}</style>
      <Thankheader />
      <div className="bg-white pt-15 max-[470px]:pt-10 min-h-screen"  style={{ fontFamily: "'Outfit', sans-serif" }}>
   
        {/* Hero Section */}
        <section className="w-full max-w-6xl mx-auto px-4 py-12">
          <div className="text-center mb-12">
            <div className="bg-[#010448] inline-flex items-center justify-center w-16 h-16 rounded-full mb-6">
              <Stethoscope className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              About Vedaa Pain & Regenerative Clinic
            </h1>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto">
              At Vedaa Pain Clinic, we focus on accurate diagnosis and effective care through 
              advanced diagnostic imaging and expert evaluation. Our goal is to relieve chronic 
              and acute pain, restore movement, and improve quality of life — all with a patient-first approach.
            </p>
          </div>

          {/* Highlights Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
            <div className="bg-white border border-gray-200 rounded-xl p-6 text-center">
              <div className="bg-[#f79236] w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">7+ Years Expertise</h3>
              <p className="text-gray-600 text-sm">Years of specialized pain management experience</p>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-6 text-center">
              <div className="bg-[#f79236] w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">10,000+ Patients</h3>
              <p className="text-gray-600 text-sm">Successfully treated patients</p>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-6 text-center">
              <div className="bg-[#f79236] w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Customized Plans</h3>
              <p className="text-gray-600 text-sm">Personalized treatment for each patient</p>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-6 text-center">
              <div className="bg-[#f79236] w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <Stethoscope className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Ethical Care</h3>
              <p className="text-gray-600 text-sm">Patient-centric approach</p>
            </div>
          </div>

          {/* Why Choose Us Section */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">
              Why Choose Vedaa Pain Clinic
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white border border-gray-200 rounded-xl p-6">
                <h3 className="font-semibold text-gray-900 mb-4">Complete Diagnostic Approach</h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-[#f79236] rounded-full"></div>
                    Clinical examination with advanced imaging (X-ray, MRI, Ultrasound)
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-[#f79236] rounded-full"></div>
                    Non-surgical treatments with Physiotherapy & Diet guidance
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-[#f79236] rounded-full"></div>
                    Led by Experienced Doctor & Team
                  </li>
                </ul>
              </div>

              <div className="bg-white border border-gray-200 rounded-xl p-6">
                <h3 className="font-semibold text-gray-900 mb-4">Comprehensive Care Journey</h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-[#f79236] rounded-full"></div>
                    Complete care: Diagnosis → Treatment → Recovery
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-[#f79236] rounded-full"></div>
                    Convenient Kukatpally location near Metro Station
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-[#f79236] rounded-full"></div>
                    Full-cycle approach for long-term recovery
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Doctor Profile */}
          <div className="bg-[#f8f9fa] border border-gray-200 rounded-xl p-8 mb-16">
            <div className="flex flex-col md:flex-row gap-8 items-center">
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  Dr. K. Karthika Reddy (MBBS, MD, FIAPM)
                </h2>
                <p className="text-lg text-gray-700 mb-4 font-semibold">
                  Founder & Pain Management Specialist
                </p>
                <p className="text-gray-700 mb-4">
                  With over 7 years of experience and more than 10,000 patients treated, 
                  Dr. Karthika Reddy leads Vedaa Pain Clinic with a commitment to ethical, 
                  results-driven care. Her expertise focuses on detailed diagnosis, targeted 
                  injections, and regenerative therapies that address the root cause of pain 
                  and provide effective relief.
                </p>
                <p className="text-gray-700">
                  By integrating minimally invasive procedures with physiotherapy and 
                  personalized diet support, she ensures long-term recovery and improved 
                  quality of life for her patients.
                </p>
              </div>
              <div className="bg-[#010448] text-white rounded-xl p-6 text-center">
                <h3 className="font-semibold mb-4">Full-cycle Approach</h3>
                <p>Diagnosis → Treatment → Rehab</p>
              </div>
            </div>
          </div>

          {/* Treatment Protocol */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">
              Our Treatment Protocol
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-white border border-gray-200 rounded-xl p-6">
                <h3 className="font-semibold text-gray-900 mb-3">Advanced Diagnostics</h3>
                <p className="text-gray-700">Precise assessment with X-ray, MRI, or ultrasound</p>
              </div>

              <div className="bg-white border border-gray-200 rounded-xl p-6">
                <h3 className="font-semibold text-gray-900 mb-3">Targeted Therapy</h3>
                <p className="text-gray-700">Minimally invasive, image-guided pain relief</p>
              </div>

              <div className="bg-white border border-gray-200 rounded-xl p-6">
                <h3 className="font-semibold text-gray-900 mb-3">Integrated Recovery</h3>
                <p className="text-gray-700">Physiotherapy and lifestyle guidance</p>
              </div>

              <div className="bg-white border border-gray-200 rounded-xl p-6">
                <h3 className="font-semibold text-gray-900 mb-3">Expert Consultation</h3>
                <p className="text-gray-700">Specialist-led evaluation</p>
              </div>

              <div className="bg-white border border-gray-200 rounded-xl p-6">
                <h3 className="font-semibold text-gray-900 mb-3">Comprehensive Review</h3>
                <p className="text-gray-700">Medical history and reports analyzed</p>
              </div>

              <div className="bg-white border border-gray-200 rounded-xl p-6">
                <h3 className="font-semibold text-gray-900 mb-3">Root Cause Analysis</h3>
                <p className="text-gray-700">Addressing the origin of pain</p>
              </div>
            </div>
          </div>

          {/* FAQ Section */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">
              Frequently Asked Questions
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white border border-gray-200 rounded-xl p-6">
                <h3 className="font-semibold text-gray-900 mb-3">
                  Does Vedaa provide any support beyond the treatment sessions?
                </h3>
                <p className="text-gray-700">
                  Yes, we offer regular follow-ups for every patient to ensure continuous progress 
                  and personalized guidance throughout the recovery journey.
                </p>
              </div>

              <div className="bg-white border border-gray-200 rounded-xl p-6">
                <h3 className="font-semibold text-gray-900 mb-3">
                  What makes Vedaa different from other pain clinics?
                </h3>
                <p className="text-gray-700">
                  Our treatments are efficient and non-surgical, requiring no hospital stays. 
                  Each plan is personalized to help patients achieve faster, long-term relief with complete comfort.
                </p>
              </div>

              <div className="bg-white border border-gray-200 rounded-xl p-6">
                <h3 className="font-semibold text-gray-900 mb-3">
                  When will I see results?
                </h3>
                <p className="text-gray-700">
                  Many patients notice improvement within 2–3 sessions, depending on the condition.
                </p>
              </div>

              <div className="bg-white border border-gray-200 rounded-xl p-6">
                <h3 className="font-semibold text-gray-900 mb-3">
                  Are the procedures safe?
                </h3>
                <p className="text-gray-700">
                  Yes. They're minimally invasive and performed under sterile conditions by specialists.
                </p>
              </div>
            </div>
          </div>

          {/* Contact Section */}
          <div className="bg-[#010448] border border-[#010448] rounded-xl p-8">
            <h2 className="text-2xl font-bold text-white text-center mb-8">
              Contact & Location
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex items-center gap-4">
                <div className="bg-white p-3 rounded-lg">
                  <Phone className="w-5 h-5 text-[#010448]" />
                </div>
                <div>
                  <p className="font-semibold text-white">8186959697</p>
                  <p className="text-sm text-gray-300">Call for appointments</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-white p-3 rounded-lg">
                  <MapPin className="w-5 h-5 text-[#010448]" />
                </div>
                <div>
                  <p className="font-semibold text-white">Clinic Location</p>
                  <p className="text-sm text-gray-300">
                    Beside Metrocare Hospital, near JNTU College Metro Station,
                    Vasant Nagar, Kukatpally, Hyderabad – 500085
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-white p-3 rounded-lg">
                  <Clock className="w-5 h-5 text-[#010448]" />
                </div>
                <div>
                  <p className="font-semibold text-white">Operating Hours</p>
                  <p className="text-sm text-gray-300">Mon–Sat: 10 AM – 8 PM</p>
                  <p className="text-sm text-gray-300">Sunday: Closed</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default AboutVedaa;