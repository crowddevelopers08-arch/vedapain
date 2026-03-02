"use client";

import React from "react";
import { Phone, Shield, Lock, Eye, Mail, MapPin, Clock } from "lucide-react";
import Thankheader from "@/components/thankheader";

const PrivacyPolicyVedaa: React.FC = () => {
  return (
    <>
    <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@100..900&display=swap');
      `}</style>
     <Thankheader />
      <div className="bg-white pt-15 max-[470px]:pt-10 min-h-screen"  style={{ fontFamily: "'Outfit', sans-serif" }}>
   
        {/* Main Content */}
        <section className="w-full max-w-4xl mx-auto px-4 py-8">
          {/* Title Section */}
          <div className="text-center mb-12">
            <div className="bg-[#010448] inline-flex items-center justify-center w-16 h-16 rounded-full mb-6">
              <Shield className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Privacy Policy
            </h1>
            <p className="text-gray-600 text-lg">Last updated: {new Date().toLocaleDateString()}</p>
          </div>

          {/* Intro Card */}
          <div className="bg-[#f79236] border border-[#f79236] rounded-xl p-8 mb-12">
            <div className="flex items-start gap-4">
              <div className="bg-white p-3 rounded-lg flex-shrink-0">
                <Eye className="w-6 h-6 text-[#010448]" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-white mb-3">
                  Our Commitment to Your Privacy
                </h2>
                <p className="text-white leading-relaxed">
                  At <span className="font-semibold text-[#010448]">Vedaa Pain & Regenerative Clinic</span>, 
                  we are dedicated to protecting your personal and medical information with the highest standards 
                  of confidentiality and security. This Privacy Policy outlines how we collect, use, and safeguard 
                  your data throughout your shoulder treatment journey with us.
                </p>
              </div>
            </div>
          </div>

          {/* Information We Collect */}
          <div className="mb-12">
            <div className="flex items-center gap-4 mb-6">
              <div className="bg-[#010448] p-3 rounded-lg">
                <Eye className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-2xl font-semibold text-gray-900">
                1. Information We Collect
              </h2>
            </div>
            
            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <p className="text-gray-700 mb-6">
                To provide you with the highest quality shoulder pain treatment and regenerative care, we collect:
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center gap-3 p-3 bg-[#f79236] rounded-lg">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span className="text-white">Personal Identification Details</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-[#f79236] rounded-lg">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span className="text-white">Shoulder Medical History & Condition Details</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-[#f79236] rounded-lg">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span className="text-white">Shoulder Diagnostic Reports (X-ray, MRI, Ultrasound)</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-[#f79236] rounded-lg">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span className="text-white">Shoulder Treatment Progress & Therapy Notes</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-[#f79236] rounded-lg">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span className="text-white">Shoulder Physiotherapy Session Records</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-[#f79236] rounded-lg">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span className="text-white">Insurance & Billing Information</span>
                </div>
              </div>
            </div>
          </div>

          {/* How We Use Your Information */}
          <div className="mb-12">
            <div className="flex items-center gap-4 mb-6">
              <div className="bg-[#010448] p-3 rounded-lg">
                <Mail className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-2xl font-semibold text-gray-900">
                2. How We Use Your Informations
              </h2>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-4 p-4 bg-white border border-gray-200 rounded-xl">
                <div className="bg-[#f79236] p-2 rounded-lg flex-shrink-0">
                  <div className="w-3 h-3 bg-white rounded-full"></div>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Personalized Shoulder Treatment Plans</h3>
                  <p className="text-gray-700">Create customized shoulder pain management and regenerative therapy plans based on your specific shoulder condition, diagnostic imaging, and mobility assessment.</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 bg-white border border-gray-200 rounded-xl">
                <div className="bg-[#f79236] p-2 rounded-lg flex-shrink-0">
                  <div className="w-3 h-3 bg-white rounded-full"></div>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Shoulder Treatment Coordination</h3>
                  <p className="text-gray-700">Schedule and manage your shoulder consultations, injection therapies, physiotherapy sessions, and follow-up appointments efficiently.</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 bg-white border border-gray-200 rounded-xl">
                <div className="bg-[#f79236] p-2 rounded-lg flex-shrink-0">
                  <div className="w-3 h-3 bg-white rounded-full"></div>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Shoulder Clinical Communication</h3>
                  <p className="text-gray-700">Share important shoulder health updates, treatment progress, exercise recommendations, and clinical findings throughout your recovery journey.</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 bg-white border border-gray-200 rounded-xl">
                <div className="bg-[#f79236] p-2 rounded-lg flex-shrink-0">
                  <div className="w-3 h-3 bg-white rounded-full"></div>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Shoulder Treatment Quality & Outcome Improvement</h3>
                  <p className="text-gray-700">Enhance our shoulder treatment protocols and patient experience through careful analysis of shoulder pain treatment outcomes and recovery patterns.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Data Protection & Security */}
          <div className="mb-12">
            <div className="flex items-center gap-4 mb-6">
              <div className="bg-[#010448] p-3 rounded-lg">
                <Lock className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-2xl font-semibold text-gray-900">
                3. Data Protection & Security
              </h2>
            </div>

            <div className="bg-[#f79236] border border-[#f79236] rounded-xl p-6">
              <div className="flex items-start gap-4">
                <div className="bg-white p-2 rounded-lg flex-shrink-0 mt-1">
                  <Shield className="w-5 h-5 text-[#010448]" />
                </div>
                <div>
                  <p className="text-white leading-relaxed">
                    We implement comprehensive security measures including encrypted medical records, 
                    secure access controls, and regular security audits to protect your sensitive shoulder 
                    treatment data. Your shoulder medical information is stored securely using encrypted systems 
                    and is <strong className="text-[#010448]"> never shared or sold</strong> to third parties without 
                    your explicit consent, except as required by healthcare regulations or law.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Third-Party Services */}
          <div className="mb-12">
            <div className="flex items-center gap-4 mb-6">
              <div className="bg-[#010448] p-3 rounded-lg">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-2xl font-semibold text-gray-900">
                4. Third-Party Services
              </h2>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <p className="text-gray-700">
                We collaborate with trusted third-party services for shoulder diagnostic imaging centers, 
                physiotherapy partners, appointment scheduling platforms, and medical billing services. 
                All partners are carefully vetted for compliance with healthcare privacy standards 
                (HIPAA equivalent) and data protection regulations. Your shoulder treatment information 
                remains confidential and is shared only with your explicit consent for treatment purposes.
              </p>
            </div>
          </div>

          {/* Your Rights & Choices */}
          <div className="mb-12">
            <div className="flex items-center gap-4 mb-6">
              <div className="bg-[#010448] p-3 rounded-lg">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2"></path>
                </svg>
              </div>
              <h2 className="text-2xl font-semibold text-gray-900">
                5. Your Rights & Choices
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white border border-gray-200 rounded-xl p-5">
                <h3 className="font-semibold text-gray-900 mb-2">Shoulder Medical Data Access & Control</h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-[#ff5600] rounded-full"></div>
                    Access your shoulder treatment records and diagnostic reports
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-[#ff5600] rounded-full"></div>
                    Update or correct personal and shoulder medical information
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-[#ff5600] rounded-full"></div>
                    Request data portability for shoulder specialist consultations
                  </li>
                </ul>
              </div>

              <div className="bg-white border border-gray-200 rounded-xl p-5">
                <h3 className="font-semibold text-gray-900 mb-2">Shoulder Treatment Communication</h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-[#ff5600] rounded-full"></div>
                    Manage shoulder appointment and therapy session reminders
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-[#ff5600] rounded-full"></div>
                    Choose preferred communication channels
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-[#ff5600] rounded-full"></div>
                    Control shoulder follow-up and progress update communications
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="mb-12">
            <div className="flex items-center gap-4 mb-6">
              <div className="bg-[#010448] p-3 rounded-lg">
                <Phone className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-2xl font-semibold text-gray-900">
                6. Contact Us
              </h2>
            </div>

            <div className="bg-[#f79236] border border-[#f79236] rounded-xl p-6">
              <p className="text-white mb-6">
                For any questions about your privacy, to exercise your rights regarding your shoulder treatment data, 
                or for concerns about your personal medical information, please contact us:
              </p>

              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="bg-white p-3 rounded-lg">
                    <Phone className="w-5 h-5 text-[#010448]" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">8186959697</p>
                    <p className="text-sm text-white">Call for shoulder pain consultations or privacy inquiries</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="bg-white p-3 rounded-lg">
                    <MapPin className="w-5 h-5 text-[#010448]" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Kukatpally Clinic Location</p>
                    <p className="text-sm text-white">
                      Beside Metrocare Hospital, near JNTU College Metro Station,<br />
                      Vasant Nagar, Kukatpally, Hyderabad – 500085
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="bg-white p-3 rounded-lg">
                    <Clock className="w-5 h-5 text-[#010448]" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Shoulder Treatment Hours</p>
                    <p className="text-sm text-white">Monday - Saturday: 10:00 AM - 8:00 PM</p>
                    <p className="text-sm text-white">Sunday: Closed</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Final Note */}
          <div className="bg-[#010448] border border-[#010448] rounded-xl p-6 text-center">
            <p className="text-white">
              <strong>Thank you for trusting Vedaa Pain & Regenerative Clinic with your shoulder care.</strong><br />
              We are committed to protecting your privacy while providing exceptional shoulder pain management and regenerative treatments.
            </p>
          </div>
        </section>
      </div>
    </>
  );
};

export default PrivacyPolicyVedaa;