'use client';
import { useState, useEffect, useRef } from 'react';
import { useRouter } from "next/navigation";
import Image from 'next/image';
import { Send } from 'lucide-react';

interface Message {
  type: 'bot' | 'user';
  message: string;
  timestamp: Date;
}

interface FormData {
  name: string;
  phone: string;
  email: string;
  department: string;
}

export default function KneeChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { 
      type: 'bot', 
      message: `Welcome to Vedaa Pain & Regenerative Clinic! 🏥

We specialize in non-surgical knee pain treatments with advanced diagnostic imaging and expert care.

How can I help you today?`, 
      timestamp: new Date() 
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [showQuickActions, setShowQuickActions] = useState(true);
  const [currentStep, setCurrentStep] = useState<'welcome' | 'painCondition' | 'form'>('welcome');
  const [selectedPainCondition, setSelectedPainCondition] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    name: "",
    phone: "",
    email: "",
    department: ""
  });
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  // Quick action options
  const quickActions = [
    { label: 'Knee Pain Treatment', message: 'I need treatment for knee pain' },
    { label: 'Book Appointment', message: 'I want to book a consultation' },
    { label: 'Meet Dr. Karthika', message: 'Tell me about Dr. Karthika Reddy' },
  ];

  // Pain conditions we treat
  const painConditions = [
    'Osteoarthritis',
    'Ligament Injuries',
    'Meniscus Tear',
    'Tendonitis',
    'Bursitis',
    'Sports Knee Injuries',
    'Chronic Knee Pain',
    'Post-Surgical Knee Pain',
    'Other Pain Condition'
  ];

  // Auto-scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleQuickAction = (message: string, actionType?: string) => {
    if (actionType === 'painCondition') {
      setSelectedPainCondition(message);
      setFormData(prev => ({ ...prev, department: message }));
      setMessages(prev => [...prev, { type: 'user', message: message, timestamp: new Date() }]);
      
      setTimeout(() => {
        setCurrentStep('form');
        setMessages(prev => [...prev, { 
          type: 'bot', 
          message: `Thanks for selecting "${message}". Please share your details to book a specialized knee consultation.`, 
          timestamp: new Date() 
        }]);
      }, 500);
      return;
    }

    setInputMessage(message);
    
    // Direct form display for Book Appointment
    if (message.includes('book') || message.includes('appointment') || message.includes('consultation')) {
      setShowQuickActions(false);
      setCurrentStep('form');
      setSelectedPainCondition('Knee Consultation');
      setFormData(prev => ({ ...prev, department: 'Knee Consultation' }));
      
      setMessages(prev => [...prev, { type: 'user', message: message, timestamp: new Date() }]);
      
      setTimeout(() => {
        setMessages(prev => [...prev, { 
          type: 'bot', 
          message: `Great! Let's book your knee consultation. Please share your details and we'll contact you shortly.`, 
          timestamp: new Date() 
        }]);
      }, 500);
      return;
    }

    // Manual chat option
    if (message.includes('manually') || message.includes('chat manually')) {
      setShowQuickActions(false);
      setMessages(prev => [...prev, { type: 'user', message: 'I want to chat manually', timestamp: new Date() }]);
      
      setTimeout(() => {
        setMessages(prev => [...prev, { 
          type: 'bot', 
          message: `Sure! Feel free to ask me anything about:\n\n• Knee pain treatments\n• Appointment booking\n• Doctor information\n• Treatment costs\n• Clinic location & timings\n• Or any other questions you have!`, 
          timestamp: new Date() 
        }]);
      }, 500);
      return;
    }

    setShowQuickActions(false);
    
    if (message.includes('knee pain') || message.includes('treatment for knee')) {
      setCurrentStep('painCondition');
      setMessages(prev => [...prev, { type: 'user', message: message, timestamp: new Date() }]);
      
      setTimeout(() => {
        setMessages(prev => [...prev, { 
          type: 'bot', 
          message: 'Which specific knee condition are you experiencing? We specialize in:', 
          timestamp: new Date() 
        }]);
      }, 500);
    } else {
      handleSendMessage(message);
    }
  };

  const handleSendMessage = (quickMessage?: string) => {
    const messageToSend = quickMessage || inputMessage;
    
    if (!messageToSend.trim()) return;
    
    if (!quickMessage) {
      setInputMessage('');
    }
    
    setShowQuickActions(false);
    
    const userMessage = messageToSend;
    setMessages(prev => [...prev, { type: 'user', message: userMessage, timestamp: new Date() }]);

    // Bot responses
    setTimeout(() => {
      let botResponse = '';
      const lowerMessage = userMessage.toLowerCase();

      if (lowerMessage.includes('treatment') || lowerMessage.includes('knee pain')) {
        botResponse = `**Our Knee Pain Treatment Protocol:**
• Advanced Diagnostic Imaging (X-ray, MRI, Ultrasound)
• Ultrasound-guided injections
• PRP & Regenerative Therapy
• Viscosupplementation
• Advanced Physiotherapy
• Complete Pain Management

Led by Dr. K. Karthika Reddy with 7+ years experience, 10,000+ patients treated.`;
      } else if (lowerMessage.includes('appointment') || lowerMessage.includes('book') || lowerMessage.includes('consultation')) {
        botResponse = `**Book Your Knee Consultation:**
📞 **Call:** 8186959697
📍 **Visit:** Beside Metrocare Hospital, Kukatpally, Hyderabad

**Hours:** Mon-Sat, 10 AM – 8 PM
**Location:** Near JNTU Metro Station

We specialize in non-surgical knee treatments with proven results.`;
      } else if (lowerMessage.includes('contact') || lowerMessage.includes('location')) {
        botResponse = `**Contact Vedaa Pain Clinic:**
📍 Beside Metrocare Hospital, Kukatpally, Hyderabad
📞 8186959697
🕒 Mon-Sat: 10 AM – 8 PM
🚇 Near JNTU Metro Station

**500085** - Best knee pain treatment in Hyderabad`;
      } else if (lowerMessage.includes('doctor') || lowerMessage.includes('karthika')) {
        botResponse = `**Dr. K. Karthika Reddy**
MBBS, MD, FIAPM
Founder & Pain Management Specialist

• 7+ years of knee treatment expertise
• 10,000+ patients treated successfully
• Specialist in regenerative medicine
• Full-cycle approach: Diagnosis → Treatment → Rehab

Leading provider of non-surgical knee pain relief in Hyderabad.`;
      } else if (lowerMessage.includes('cost') || lowerMessage.includes('price')) {
        botResponse = `Knee treatment costs vary based on your specific condition and required therapy. We offer transparent pricing and accept various insurance plans. Call **8186959697** for detailed cost information.`;
      } else if (lowerMessage.includes('insurance')) {
        botResponse = `Yes, Vedaa accepts various types of insurance for knee treatments. Please check with your insurance provider to confirm if your plan is accepted, or call us at **8186959697** for assistance.`;
      } else if (lowerMessage.includes('results') || lowerMessage.includes('improvement')) {
        botResponse = `Most knee pain patients notice significant improvement within 2–3 sessions. We provide regular follow-ups and physiotherapy support to ensure continuous progress throughout your recovery journey.`;
      } else if (lowerMessage.includes('sports') || lowerMessage.includes('acl') || lowerMessage.includes('meniscus')) {
        botResponse = `**Sports & Injury Knee Care:**
• ACL & ligament injury management
• Meniscus tear treatments
• Ultrasound-guided precision therapy
• Sports-specific rehabilitation
• Return-to-sport programming

We help athletes and active individuals recover safely and effectively.`;
      } else if (lowerMessage.includes('arthritis') || lowerMessage.includes('osteoarthritis')) {
        botResponse = `**Osteoarthritis Treatment:**
• Viscosupplementation injections
• PRP therapy for cartilage regeneration
• Pain management strategies
• Joint strengthening exercises
• Lifestyle modifications

We provide comprehensive care for age-related knee degeneration.`;
      } else if (lowerMessage.includes('hi') || lowerMessage.includes('hello') || lowerMessage.includes('hey')) {
        botResponse = `Hello! 👋 I'm here to help you with knee pain treatments, appointments, and any questions about Vedaa Pain Clinic. How can I assist you today?`;
      } else if (lowerMessage.includes('thank')) {
        botResponse = `You're welcome! 😊 Feel free to ask if you have any other questions about knee treatments or book an appointment. We're here to help you achieve pain-free movement!`;
      } else {
        botResponse = `Thank you for your message! For personalized knee pain assistance, call us at **8186959697** or share your specific knee concern. 

You can also:
• Book an appointment directly
• Ask about specific knee conditions
• Learn about our treatment options
• Get doctor information

What would you like to know?`;
      }

      setMessages(prev => [...prev, { type: 'bot', message: botResponse, timestamp: new Date() }]);
      
      // Show quick actions again after bot response for manual chat
      if (!lowerMessage.includes('book') && !lowerMessage.includes('appointment')) {
        setTimeout(() => {
          setShowQuickActions(true);
        }, 1000);
      }
    }, 1000);
  };

  const handleFormChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // Submit to TeleCRM API
      const response = await fetch('/api/kneepain', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          source: 'vedaa-kneepain-lp',
          consultation_type: 'consultation'
        }),
      });

      const result = await response.json();

      if (result.success) {
        // Success message
        setMessages(prev => [...prev, { 
          type: 'user', 
          message: `Knee consultation request for ${formData.department}`, 
          timestamp: new Date() 
        }]);
        
        setTimeout(() => {
          setMessages(prev => [...prev, { 
            type: 'bot', 
            message: `Thank you ${formData.name}! 🙏

We have received your knee consultation request for **${formData.department}**. 

Our knee specialist team will contact you at ${formData.phone || formData.email} within 24 hours to schedule your appointment.

**For immediate knee pain assistance:**
📞 8186959697
📍 Beside Metrocare Hospital, Kukatpally

We look forward to helping you achieve pain-free movement!`, 
            timestamp: new Date() 
          }]);
          
          // Reset form and state
          setFormData({
            name: "",
            phone: "",
            email: "",
            department: ""
          });
          setCurrentStep('welcome');
          setShowQuickActions(true);
          
          // Route to thank you page
          router.push('/thankyou-knee');
        }, 500);
      } else {
        throw new Error(result.details || 'Submission failed');
      }
    } catch (error: any) {
      console.error('Form submission error:', error);
      
      setMessages(prev => [...prev, { 
        type: 'user', 
        message: `Knee consultation request for ${formData.department}`, 
        timestamp: new Date() 
      }]);
      
      setTimeout(() => {
        setMessages(prev => [...prev, { 
          type: 'bot', 
          message: `Thank you ${formData.name}! 🙏

We have received your knee consultation request for **${formData.department}**. 

Due to a technical issue, our system didn't fully process your request. Please call us directly at **8186959697** to confirm your appointment.

Our knee specialist team will be happy to assist you immediately.

📍 Beside Metrocare Hospital, Kukatpally, Hyderabad`, 
          timestamp: new Date() 
        }]);
        
        // Reset form and state even on error
        setFormData({
          name: "",
          phone: "",
          email: "",
          department: ""
        });
        setCurrentStep('welcome');
        setShowQuickActions(true);
        
        // Still route to thank you page
        router.push('/thank-you-veda');
      }, 500);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@100..900&display=swap');
        
        /* Apply Outfit font to all chatbot elements */
        .vedaa-chatbot * {
          font-family: 'Outfit', sans-serif !important;
        }
        
        .consultation-form input,
        .consultation-form select {
          border: 2px solid #e5e7eb;
          border-radius: 8px;
          padding: 12px 16px;
          font-size: 14px;
          transition: all 0.3s ease;
          width: 100%;
          background: white;
          font-family: 'Outfit', sans-serif;
        }
        
        .consultation-form input:focus,
        .consultation-form select:focus {
          outline: none;
          border-color: #010448;
          box-shadow: 0 0 0 3px rgba(1, 4, 72, 0.1);
        }
        
        .consultation-form label {
          display: block;
          margin-bottom: 6px;
          font-weight: 600;
          color: #010448;
          font-size: 14px;
          font-family: 'Outfit', sans-serif;
        }
        
        .submit-button {
          background: #ff5600;
          border: none;
          border-radius: 8px;
          padding: 14px 24px;
          font-size: 16px;
          font-weight: 600;
          color: white;
          cursor: pointer;
          transition: all 0.3s ease;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          width: 100%;
          justify-content: center;
          box-shadow: 0 4px 14px rgba(255, 86, 0, 0.3);
          font-family: 'Outfit', sans-serif;
        }
        
        .submit-button:hover:not(:disabled) {
          background: #e64e00;
          box-shadow: 0 6px 20px rgba(255, 86, 0, 0.4);
          transform: translateY(-2px);
        }
        
        .submit-button:disabled {
          opacity: 0.7;
          cursor: not-allowed;
          transform: none;
        }
        
        .form-group {
          margin-bottom: 20px;
        }

        @media (max-width: 640px) {
          .consultation-form input,
          .consultation-form select {
            padding: 14px 16px;
            font-size: 16px;
          }
        }
      `}</style>

      {/* Chat Button - Responsive with Icon Only */}
      <div className="fixed bottom-16 right-4 sm:bottom-6 sm:right-6 z-50 vedaa-chatbot" style={{fontFamily: "'Outfit', sans-serif" }}>
        <button 
          onClick={() => {
            setIsOpen(!isOpen);
            setShowQuickActions(true);
            setCurrentStep('welcome');
          }} 
          className="w-14 h-14 sm:w-16 sm:h-16 rounded-full text-white shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 flex items-center justify-center border-2 border-white" 
          style={{backgroundColor: '#010448', fontFamily: "'Outfit', sans-serif"}} 
        >
          {isOpen ? (
            <span className="text-xl sm:text-2xl font-bold" style={{fontFamily: "'Outfit', sans-serif"}}>×</span>
          ) : (
            <svg 
              className="w-6 h-6 sm:w-7 sm:h-7" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24" 
              xmlns="http://www.w3.org/2000/svg"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" 
              />
            </svg>
          )}
        </button>
      </div>

      {/* Chat Window - Responsive */}
      {isOpen && (
        <div className="fixed inset-0 sm:inset-auto sm:bottom-20 sm:right-4 sm:left-auto w-full sm:w-96 sm:max-w-[95vw] h-full sm:h-[600px] sm:max-h-[80vh] bg-white sm:rounded-2xl shadow-2xl z-50 flex flex-col border-0 sm:border border-gray-300 overflow-hidden vedaa-chatbot" style={{fontFamily: "'Outfit', sans-serif"}}>
          {/* Header */}
          <div className="p-4 sm:rounded-t-2xl text-white flex items-center justify-between flex-shrink-0" style={{backgroundColor: '#010448', fontFamily: "'Outfit', sans-serif"}}>
            <div className="flex items-center space-x-3">
              {/* Logo Implementation */}
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-full flex items-center justify-center border-2 border-white overflow-hidden">
                <Image
                  src="/logo.png"
                  alt="Vedaa Pain Clinic"
                  width={48}
                  height={48}
                  className="w-full h-full object-contain p-1"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    const parent = target.parentElement;
                    if (parent) {
                      const fallback = document.createElement('span');
                      fallback.className = 'text-base sm:text-lg font-bold';
                      fallback.style.color = '#010448';
                      fallback.style.fontFamily = "'Outfit', sans-serif";
                      fallback.textContent = 'V';
                      parent.appendChild(fallback);
                    }
                  }}
                />
              </div>
              <div>
                <div className="font-bold text-lg sm:text-xl" style={{fontFamily: "'Outfit', sans-serif"}}>Vedaa Pain Clinic</div>
                <div className="text-xs sm:text-sm opacity-90" style={{fontFamily: "'Outfit', sans-serif"}}>Knee Pain Specialists</div>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)} 
              className="text-white hover:text-gray-300 transition-colors text-2xl font-light w-8 h-8 flex items-center justify-center" 
              style={{fontFamily: "'Outfit', sans-serif"}}
            >
              ×
            </button>
          </div>

          {/* Messages Container */}
          <div className="flex-1 p-3 sm:p-4 overflow-y-auto space-y-3 sm:space-y-4 bg-gray-50" style={{fontFamily: "'Outfit', sans-serif"}}>
            {messages.map((msg, index) => (
              <div key={index} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[90%] sm:max-w-[85%] p-3 sm:p-4 rounded-2xl ${
                  msg.type === 'user' 
                    ? 'bg-white text-gray-800 rounded-tr-none shadow-sm border border-gray-200' 
                    : 'text-white rounded-tl-none'
                }`} style={msg.type === 'bot' ? {backgroundColor: '#010448', fontFamily: "'Outfit', sans-serif"} : {fontFamily: "'Outfit', sans-serif"}}>
                  <div className="text-sm sm:text-base whitespace-pre-line leading-relaxed" style={{fontFamily: "'Outfit', sans-serif"}}>{msg.message}</div>
                  <div className={`text-xs mt-1 sm:mt-2 opacity-70 ${msg.type === 'user' ? 'text-right text-gray-500' : 'text-left'}`} style={{fontFamily: "'Outfit', sans-serif"}}>
                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>
              </div>
            ))}

            {/* Quick Actions */}
            {showQuickActions && currentStep === 'welcome' && (
              <div className="space-y-2 sm:space-y-3 mt-2" style={{fontFamily: "'Outfit', sans-serif"}}>
                <div className="text-sm font-medium text-gray-700" style={{fontFamily: "'Outfit', sans-serif"}}>Quick options:</div>
                <div className="grid grid-cols-2 gap-2">
                  {quickActions.map((action, index) => (
                    <button
                      key={index}
                      onClick={() => handleQuickAction(action.message)}
                      className="p-2 sm:p-3 bg-white rounded-xl border border-gray-300 hover:border-gray-400 transition-all duration-200 text-xs sm:text-sm text-gray-800 text-center hover:shadow-md font-medium"
                      style={{fontFamily: "'Outfit', sans-serif"}}
                    >
                      {action.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Pain Condition Selection */}
            {currentStep === 'painCondition' && (
              <div className="space-y-2 sm:space-y-3 mt-2" style={{fontFamily: "'Outfit', sans-serif"}}>
                <div className="text-sm font-medium text-gray-700" style={{fontFamily: "'Outfit', sans-serif"}}>Select your knee condition:</div>
                <div className="grid grid-cols-2 gap-2">
                  {painConditions.map((condition, index) => (
                    <button
                      key={index}
                      onClick={() => handleQuickAction(condition, 'painCondition')}
                      className="p-2 sm:p-3 bg-white rounded-xl border border-gray-300 hover:border-gray-400 transition-all duration-200 text-xs sm:text-sm text-gray-800 text-center hover:shadow-md font-medium"
                      style={{fontFamily: "'Outfit', sans-serif"}}
                    >
                      {condition}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Updated Consultation Form */}
            {currentStep === 'form' && (
              <div className="bg-white rounded-xl border max-[470px]:mb-10 border-gray-300 p-4 sm:p-6 shadow-sm mt-2" style={{fontFamily: "'Outfit', sans-serif"}}>
                <div className="text-sm font-bold text-gray-800 mb-4" style={{color: '#010448', fontFamily: "'Outfit', sans-serif"}}>
                  {selectedPainCondition === 'Other Pain Condition' 
                    ? 'Book Consultation for Other Pain' 
                    : `Book Knee Consultation for ${selectedPainCondition}`}
                </div>
                <form onSubmit={handleFormSubmit} className="consultation-form" style={{fontFamily: "'Outfit', sans-serif"}}>
                  {/* Name Field */}
                  <div className="form-group">
                    <label htmlFor="chat-name" style={{fontFamily: "'Outfit', sans-serif"}}>
                      Name *
                    </label>
                    <input
                      type="text"
                      id="chat-name"
                      name="name"
                      value={formData.name}
                      onChange={(e) => handleFormChange('name', e.target.value)}
                      required
                      placeholder="Enter your full name"
                      style={{fontFamily: "'Outfit', sans-serif"}}
                    />
                  </div>

                  {/* Phone Field */}
                  <div className="form-group">
                    <label htmlFor="chat-phone" style={{fontFamily: "'Outfit', sans-serif"}}>
                      Phone
                    </label>
                    <input
                      type="tel"
                      id="chat-phone"
                      name="phone"
                      value={formData.phone}
                      onChange={(e) => handleFormChange('phone', e.target.value)}
                      placeholder="Enter your phone number"
                      style={{fontFamily: "'Outfit', sans-serif"}}
                    />
                  </div>

                  {/* Email Field */}
                  <div className="form-group">
                    <label htmlFor="chat-email" style={{fontFamily: "'Outfit', sans-serif"}}>
                      E-mail *
                    </label>
                    <input
                      type="email"
                      id="chat-email"
                      name="email"
                      value={formData.email}
                      onChange={(e) => handleFormChange('email', e.target.value)}
                      required
                      placeholder="Enter your email address"
                      style={{fontFamily: "'Outfit', sans-serif"}}
                    />
                  </div>

                  {/* Department Selection */}
                  <div className="form-group">
                    <label htmlFor="chat-department" style={{fontFamily: "'Outfit', sans-serif"}}>
                      Select department
                    </label>
                    <select
                      id="chat-department"
                      name="department"
                      value={formData.department}
                      onChange={(e) => handleFormChange('department', e.target.value)}
                      className="w-full"
                      style={{fontFamily: "'Outfit', sans-serif"}}
                    >
                      <option value="">Choose a pain condition</option>
                      {painConditions.map((condition) => (
                        <option key={condition} value={condition} style={{fontFamily: "'Outfit', sans-serif"}}>{condition}</option>
                      ))}
                    </select>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="submit-button"
                    style={{fontFamily: "'Outfit', sans-serif"}}
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>Submitting...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        <span>Send message</span>
                      </>
                    )}
                  </button>
                </form>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input - Only show when not in form step */}
          {currentStep !== 'form' && (
            <div className="p-3 sm:p-4 border-t border-gray-300 bg-white max-[470px]:mb-14 flex-shrink-0" style={{fontFamily: "'Outfit', sans-serif"}}>
              <div className="flex space-x-2 sm:space-x-3">
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Ask about knee pain treatments..."
                  className="flex-1 px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-full text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-[#010448] focus:border-transparent"
                  style={{fontFamily: "'Outfit', sans-serif"}}
                />
                <button
                  onClick={() => handleSendMessage()}
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-full text-white flex items-center justify-center hover:opacity-95 transition-all duration-200 shadow-md hover:shadow-lg"
                  style={{backgroundColor: '#ff5600', fontFamily: "'Outfit', sans-serif"}}
                  disabled={!inputMessage.trim()}
                >
                  <span className="text-lg font-bold">↑</span>
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </>
  );
}