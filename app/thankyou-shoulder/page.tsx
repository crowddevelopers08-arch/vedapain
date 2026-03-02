"use client";

import React from "react";
import { CheckCircle, Phone, Calendar, MapPin, Star, Award, Users, Stethoscope } from "lucide-react";
import Link from "next/link";
import Thankheader from "@/components/thankheader";
import Script from "next/script";

const ThankYouPage: React.FC = () => {
  return (
    <>
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@100..900&display=swap');
      `}</style>
      
      {/* Google Ads Conversion Tracking for Shoulder Pain Leads */}
      <Script
        id="google-ads-shoulder-conversion"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            gtag('event', 'conversion', {'send_to': 'AW-17684522723/SXfMCJur378bEOPN0fBB'});
          `,
        }}
      />
      
      <Thankheader />

      <section className="flex flex-col items-center justify-center min-h-screen px-4 pt-15 py-8 bg-gray-50 text-gray-900 text-center"  style={{ fontFamily: "'Outfit', sans-serif" }}>
        {/* Success Icon with Animation */}
        <div className="mb-8 relative">
          <div className="absolute inset-0 bg-[#f79236] rounded-full opacity-20 animate-ping"></div>
          <div className="relative z-10 bg-white p-4 rounded-full shadow-lg">
            <CheckCircle className="w-24 h-24 text-[#ff5600]" />
          </div>
        </div>

        {/* Main Heading */}
        <h1 className="text-4xl md:text-5xl font-bold mb-6 text-[#010448]">
          Consultation Request Received!
        </h1>

        {/* Success Message */}
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-2xl mb-8 border border-gray-200">
          <p className="text-lg md:text-xl text-gray-700 mb-6 leading-relaxed">
            Thank you for choosing <strong>Vedaa Pain & Regenerative Clinic</strong> for your shoulder pain treatment. 
            We've received your inquiry and our team will contact you within{" "}
            <span className="font-bold text-[#ff5600]">2 hours</span> to schedule your consultation.
          </p>
          
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
            <p className="text-[#010448] font-semibold">
              📞 Expect a call from: <span className="text-[#ff5600]">8186959697</span>
            </p>
          </div>
        </div>

        {/* Clinic Highlights */}
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-4xl w-full mb-8 border border-gray-200">
          <h2 className="text-2xl md:text-3xl font-bold mb-8 text-[#010448] text-center">
            Why Patients Trust Vedaa Pain Clinic for Shoulder Treatment
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left Column */}
            <div className="space-y-6">
              <div className="flex items-start gap-4 p-4 bg-blue-50 rounded-xl border-l-4 border-[#010448]">
                <Users className="w-6 h-6 text-[#010448] mt-1 flex-shrink-0" />
                <div className="text-left">
                  <h3 className="font-bold text-gray-900">10,000+ Patients Treated</h3>
                  <p className="text-gray-600 text-sm">Proven track record of successful shoulder pain outcomes</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4 p-4 bg-orange-50 rounded-xl border-l-4 border-[#f79236]">
                <Award className="w-6 h-6 text-[#f79236] mt-1 flex-shrink-0" />
                <div className="text-left">
                  <h3 className="font-bold text-gray-900">7+ Years Expertise</h3>
                  <p className="text-gray-600 text-sm">Led by experienced shoulder pain management specialists</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4 p-4 bg-blue-50 rounded-xl border-l-4 border-[#010448]">
                <Stethoscope className="w-6 h-6 text-[#010448] mt-1 flex-shrink-0" />
                <div className="text-left">
                  <h3 className="font-bold text-gray-900">Advanced Shoulder Diagnostics</h3>
                  <p className="text-gray-600 text-sm">X-ray, MRI & Ultrasound guided shoulder treatments</p>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-6">
              <div className="flex items-start gap-4 p-4 bg-orange-50 rounded-xl border-l-4 border-[#f79236]">
                <div className="w-6 h-6 text-[#f79236] mt-1 flex-shrink-0 text-center">🎯</div>
                <div className="text-left">
                  <h3 className="font-bold text-gray-900">Personalized Shoulder Care</h3>
                  <p className="text-gray-600 text-sm">Customized treatment for frozen shoulder, rotator cuff injuries</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4 p-4 bg-red-50 rounded-xl border-l-4 border-[#ff5600]">
                <div className="w-6 h-6 text-[#ff5600] mt-1 flex-shrink-0 text-center">⚡</div>
                <div className="text-left">
                  <h3 className="font-bold text-gray-900">Non-Surgical Solutions</h3>
                  <p className="text-gray-600 text-sm">Effective shoulder pain relief without surgery</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4 p-4 bg-blue-50 rounded-xl border-l-4 border-[#010448]">
                <Star className="w-6 h-6 text-[#010448] mt-1 flex-shrink-0" />
                <div className="text-left">
                  <h3 className="font-bold text-gray-900">Integrated Recovery</h3>
                  <p className="text-gray-600 text-sm">Treatment + Physiotherapy + Diet Guidance for shoulder health</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <a
            href="tel:8186959697"
            className="inline-flex items-center justify-center gap-3 bg-[#ff5600] text-white px-8 py-4 rounded-xl font-bold text-lg hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl hover:bg-[#e64e00]"
          >
            <Phone className="w-5 h-5" />
            Call Now: 8186959697
          </a>
          <Link
            href="/Shoulder-treatments"
            className="inline-flex items-center justify-center gap-3 bg-[#010448] text-white px-8 py-4 rounded-xl font-bold text-lg hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl hover:bg-[#02055a]"
          >
            <span>←</span>
            Back to Home
          </Link>
        </div>

        {/* Clinic Info */}
        <div className="bg-white rounded-xl shadow-lg p-6 max-w-md w-full border border-gray-200">
          <div className="space-y-4">
            <div className="flex items-center justify-center gap-3 text-gray-700">
              <MapPin className="w-5 h-5 text-[#ff5600]" />
              <span className="text-sm font-medium">
                Beside Metrocare Hospital, Kukatpally, Hyderabad
              </span>
            </div>
            
            <div className="flex items-center justify-center gap-3 text-gray-700">
              <Calendar className="w-5 h-5 text-[#010448]" />
              <span className="text-sm font-medium">
                Mon-Sat: 10 AM - 8 PM | Sunday Closed
              </span>
            </div>
            
            <div className="pt-4 border-t border-gray-200">
              <div className="flex items-center justify-center gap-2 text-amber-600">
                <Star className="w-4 h-4 fill-[#f79236]" />
                <Star className="w-4 h-4 fill-[#f79236]" />
                <Star className="w-4 h-4 fill-[#f79236]" />
                <Star className="w-4 h-4 fill-[#f79236]" />
                <Star className="w-4 h-4 fill-[#f79236]" />
                <span className="text-sm font-bold text-gray-700">4.8/5 Rating</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Note */}
        <div className="mt-8 text-center">
          <p className="text-sm text-gray-600 mb-2">
            Your shoulder health journey starts here. We're committed to helping you regain pain-free movement and arm function.
          </p>
          <p className="text-xs text-gray-500">
            &copy; {new Date().getFullYear()} Vedaa Pain & Regenerative Clinic. All rights reserved.
          </p>
        </div>
      </section>
    </>
  );
};

export default ThankYouPage;