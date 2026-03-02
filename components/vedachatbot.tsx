// components/VedaChatbot.tsx
'use client'

import { useState, useEffect, useRef } from 'react'
import { useRouter } from "next/navigation"
import Image from 'next/image'

interface Message {
  type: 'bot' | 'user'
  message: string
  timestamp: Date
}

interface FormData {
  name: string
  phone: string
  email: string
  department: string
}

export default function VedaChatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([{
    type: 'bot',
    message: `Welcome to Vedaa Pain & Regenerative Clinic! 🏥

We specialize in non-surgical pain treatments with advanced diagnostic imaging and expert care.

How can I help you today?`,
    timestamp: new Date()
  }])
  const [inputMessage, setInputMessage] = useState('')
  const [showQuickActions, setShowQuickActions] = useState(true)
  const [currentStep, setCurrentStep] = useState<'welcome' | 'painCondition' | 'form'>('welcome')
  const [selectedPainCondition, setSelectedPainCondition] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [formData, setFormData] = useState<FormData>({ name: "", phone: "", email: "", department: "" })
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const router = useRouter()

  const quickActions = [
    { label: 'I have Pain', message: 'I am suffering from pain and need treatment' },
    { label: 'Contact Info', message: 'What are your contact details?' },
    { label: 'Meet the Doctor', message: 'Tell me about Dr. Karthika Reddy' }
  ]

  const painConditions = [
    'Knee Pain','Back Pain','Shoulder Pain','Neck Pain','Headache/Migraine','Hip Pain','Sciatica','Cervical Spondylosis','ACL Tear','Other Pain'
  ]

  const scrollToBottom = () => messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  useEffect(scrollToBottom, [messages])

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
      setFormData({ name: "", phone: "", email: "", department: "" })
      setSubmitError(null)
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => { document.body.style.overflow = 'unset' }
  }, [isOpen])

  const handleQuickAction = (message: string, actionType?: string) => {
    if (actionType === 'painCondition') {
      setSelectedPainCondition(message)
      setFormData(prev => ({ ...prev, department: message }))
      setMessages(prev => [...prev, { type: 'user', message, timestamp: new Date() }])
      setTimeout(() => {
        setCurrentStep('form')
        setMessages(prev => [...prev, { type: 'bot', message: `Thanks for selecting "${message}". Please share your details to book an appointment.`, timestamp: new Date() }])
      }, 500)
      return
    }

    setInputMessage(message)
    setShowQuickActions(false)
    if (message.includes('suffering from pain')) {
      setCurrentStep('painCondition')
      setMessages(prev => [...prev, { type: 'user', message, timestamp: new Date() }])
      setTimeout(() => {
        setMessages(prev => [...prev, { type: 'bot', message: 'Which area is causing you pain? We treat various conditions including:', timestamp: new Date() }])
      }, 500)
    } else {
      handleSendMessage(message)
    }
  }

  const handleSendMessage = (quickMessage?: string) => {
    const messageToSend = quickMessage || inputMessage
    if (!messageToSend.trim()) return
    if (!quickMessage) setInputMessage('')
    setShowQuickActions(false)

    setMessages(prev => [...prev, { type: 'user', message: messageToSend, timestamp: new Date() }])

    setTimeout(() => {
      const m = messageToSend.toLowerCase()
      let reply = 'Thank you for your message! For personalized assistance, call us at **8186959697** or share your specific pain concern.'
      if (m.includes('treatment') || m.includes('pain')) reply = `**Our Treatment Protocol:**
• Advanced Diagnostic Imaging (X-ray, MRI, Ultrasound)
• Targeted Injection Therapy
• PRP & Regenerative Medicine
• Physiotherapy & Rehabilitation
• Complete Pain Management

Led by Dr. K. Karthika Reddy with 7+ years experience, 10,000+ patients treated.`
      else if (m.includes('knee')) reply = `**Knee Pain Treatment:**
• Ultrasound-guided injections
• PRP therapy
• Viscosupplementation
• Advanced physiotherapy
• Joint strengthening`
      else if (m.includes('back') || m.includes('sciatica')) reply = `**Back Pain & Sciatica Treatment:**
• Epidural injections
• Nerve blocks
• Radiofrequency ablation
• Specialized physiotherapy
• Spinal decompression`
      else if (m.includes('neck') || m.includes('cervical')) reply = `**Neck Pain & Cervical Spondylosis:**
• Cervical epidural injections
• Facet joint injections
• Postural correction
• Neck rehabilitation`
      else if (m.includes('shoulder')) reply = `**Shoulder Pain Treatment:**
• Ultrasound-guided injections
• PRP therapy
• Physical therapy
• Range of motion exercises`
      else if (m.includes('hip')) reply = `**Hip Pain Treatment:**
• Diagnostic injections
• PRP therapy
• Physical therapy
• Mobility exercises`
      else if (m.includes('appointment') || m.includes('book')) reply = `**Book Your Consultation:**
📞 **Call:** 8186959697
📍 **Visit:** Beside Metrocare Hospital, Kukatpally, Hyderabad
🕒 Mon–Sat, 10 AM – 8 PM`
      else if (m.includes('contact') || m.includes('location')) reply = `**Contact Vedaa Pain Clinic:**
📍 Beside Metrocare Hospital, Kukatpally, Hyderabad
📞 8186959697
🕒 Mon–Sat: 10 AM – 8 PM
🚇 Near JNTU Metro Station`
      else if (m.includes('doctor') || m.includes('karthika')) reply = `**Dr. K. Karthika Reddy**
MBBS, MD, FIAPM — Founder & Pain Management Specialist`
      else if (m.includes('cost') || m.includes('price')) reply = `Costs vary by condition. Call **8186959697** for detailed pricing.`
      else if (m.includes('insurance')) reply = `Yes, we accept various insurance plans. Call **8186959697** for assistance.`
      else if (m.includes('results') || m.includes('improvement')) reply = `Many patients notice improvement within 2–3 sessions, depending on the condition.`

      setMessages(prev => [...prev, { type: 'bot', message: reply, timestamp: new Date() }])
    }, 800)
  }

  const handleFormChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    if (submitError) setSubmitError(null)
  }

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitError(null)

    try {
      if (!formData.name.trim() || !formData.phone.trim()) {
        throw new Error('Name and phone are required fields')
      }

      const leadData = {
        name: formData.name.trim(),
        phone: formData.phone.trim(),
        email: formData.email.trim(),
        department: formData.department,
        source: 'vedaa-common-lp'
      }

      const res = await fetch('/api/vedaapain', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(leadData),
      })
      const result = await res.json()
      if (!res.ok || !result.success) throw new Error(result?.error || result?.details || 'Submission failed')

      setMessages(prev => [
        ...prev,
        { type: 'user', message: `Appointment request for ${formData.department}`, timestamp: new Date() }
      ])

      setTimeout(() => {
        setMessages(prev => [
          ...prev,
          {
            type: 'bot',
            message: `Thank you ${formData.name}! 🙏

We received your appointment request for **${formData.department || 'Pain Consultation'}**.
Our team will contact you at ${formData.phone || formData.email} within 24 hours.

**For immediate assistance:** 8186959697`,
            timestamp: new Date()
          }
        ])
        setFormData({ name: "", phone: "", email: "", department: "" })
        setCurrentStep('welcome')
        setShowQuickActions(true)
        setTimeout(() => router.push('/thank-you-vedaa'), 500)
      }, 400)
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Failed to submit form. Please try again.')
      setMessages(prev => [...prev, { type: 'bot', message: `Sorry, there was an issue submitting your request. Please try again or call **8186959697**.`, timestamp: new Date() }])
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <>
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@100..900&display=swap');
        .vedaa-chatbot * { font-family: 'Outfit', sans-serif !important; }
        .consultation-form input, .consultation-form select {
          border: 1.5px solid #e5e7eb; border-radius: 8px; padding: 10px 12px; font-size: 14px; transition: all .3s ease; width: 100%; background: white;
        }
        .consultation-form input:focus, .consultation-form select:focus { outline:none; border-color:#010448; box-shadow:0 0 0 2px rgba(1,4,72,.1); }
        .submit-button { background:#ff5600; border:none; border-radius:8px; padding:12px 20px; font-size:14px; font-weight:600; color:white; cursor:pointer; transition:all .3s ease; display:inline-flex; align-items:center; gap:8px; width:100%; justify-content:center; box-shadow:0 2px 8px rgba(255,86,0,.3); }
        .submit-button:hover:not(:disabled) { background:#e64e00; box-shadow:0 4px 12px rgba(255,86,0,.4); transform: translateY(-1px); }
        .submit-button:disabled { opacity:.7; cursor:not-allowed; transform:none; }
        .form-group { margin-bottom:16px; }
        .error-message { background:#fef2f2; border:1px solid #fecaca; color:#dc2626; padding:10px 12px; border-radius:8px; margin-bottom:16px; font-size:13px; text-align:center; }
        @media (max-width: 640px) { .consultation-form input, .consultation-form select { padding: 12px 14px; font-size: 16px; } }
      `}</style>

      {/* Floating toggle button */}
      <div className="fixed bottom-16 right-4 sm:bottom-6 sm:right-6 z-50 vedaa-chatbot">
        <button
          onClick={() => { setIsOpen(!isOpen); setShowQuickActions(true); setCurrentStep('welcome') }}
          className="w-14 h-14 sm:w-16 sm:h-16 rounded-full text-white shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 flex items-center justify-center border-2 border-white"
          style={{ backgroundColor: '#010448' }}
        >
          {isOpen ? <span className="text-xl sm:text-2xl font-bold">×</span> : (
            <svg className="w-6 h-6 sm:w-7 sm:h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/>
            </svg>
          )}
        </button>
      </div>

      {/* Chat window */}
      {isOpen && (
        <div className="fixed inset-0 sm:inset-auto sm:bottom-20 sm:right-4 sm:left-auto w-full sm:w-96 sm:max-w-[95vw] h-full sm:h-[500px] sm:max-h-[80vh] bg-white sm:rounded-2xl shadow-2xl z-50 flex flex-col border-0 sm:border border-gray-300 overflow-hidden vedaa-chatbot">
          {/* Header */}
          <div className="p-4 text-white flex items-center justify-between flex-shrink-0" style={{ backgroundColor: '#010448' }}>
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-full flex items-center justify-center border-2 border-white overflow-hidden">
                <Image src="/logo.png" alt="Vedaa Pain Clinic" width={48} height={48} className="w-full h-full object-contain p-1" />
              </div>
              <div>
                <div className="font-bold text-lg sm:text-xl">Vedaa Pain Clinic</div>
                <div className="text-xs sm:text-sm opacity-90">Pain & Regenerative Clinic</div>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-white hover:text-gray-300 transition-colors text-2xl font-light w-8 h-8 flex items-center justify-center" disabled={isSubmitting}>×</button>
          </div>

          {/* Messages */}
          <div className="flex-1 p-3 sm:p-4 overflow-y-auto space-y-3 sm:space-y-4 bg-gray-50">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[90%] sm:max-w-[85%] p-3 sm:p-4 rounded-2xl ${m.type === 'user' ? 'bg-white text-gray-800 rounded-tr-none shadow-sm border border-gray-200' : 'text-white rounded-tl-none'}`} style={m.type === 'bot' ? { backgroundColor: '#010448' } : {}}>
                  <div className="text-sm sm:text-base whitespace-pre-line leading-relaxed">{m.message}</div>
                  <div className={`text-xs mt-1 sm:mt-2 opacity-70 ${m.type === 'user' ? 'text-right text-gray-500' : 'text-left'}`}>
                    {m.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>
              </div>
            ))}

            {submitError && (
              <div className="flex justify-start">
                <div className="max-w-[85%] p-3 rounded-2xl rounded-tl-none error-message">{submitError}</div>
              </div>
            )}

            {/* Quick actions */}
            {showQuickActions && currentStep === 'welcome' && (
              <div className="space-y-2 sm:space-y-3 mt-2">
                <div className="text-sm font-medium text-gray-700">Quick options:</div>
                <div className="grid grid-cols-2 gap-2">
                  {quickActions.map((a, i) => (
                    <button key={i} onClick={() => handleQuickAction(a.message)} className="p-2 sm:p-3 bg-white rounded-xl border border-gray-300 hover:border-gray-400 transition-all duration-200 text-xs sm:text-sm text-gray-800 text-center hover:shadow-md font-medium" disabled={isSubmitting}>
                      {a.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Pain selection */}
            {currentStep === 'painCondition' && (
              <div className="space-y-2 sm:space-y-3 mt-2">
                <div className="text-sm font-medium text-gray-700">Select your pain area:</div>
                <div className="grid grid-cols-2 gap-2">
                  {painConditions.map((c, i) => (
                    <button key={i} onClick={() => handleQuickAction(c, 'painCondition')} className="p-2 sm:p-3 bg-white rounded-xl border border-gray-300 hover:border-gray-400 transition-all duration-200 text-xs sm:text-sm text-gray-800 text-center hover:shadow-md font-medium" disabled={isSubmitting}>
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Form */}
            {currentStep === 'form' && (
              <div className="bg-white rounded-xl border max-[470px]:mb-10 border-gray-300 p-3 sm:p-4 shadow-sm mt-2">
                <div className="text-sm font-bold text-gray-800 mb-3" style={{ color: '#010448' }}>
                  Make an appointment for {selectedPainCondition}
                </div>
                <form onSubmit={handleFormSubmit} className="consultation-form">
                  <div className="form-group">
                    <label htmlFor="chat-name">Name *</label>
                    <input id="chat-name" value={formData.name} onChange={e => handleFormChange('name', e.target.value)} required disabled={isSubmitting} placeholder="Enter your full name" />
                  </div>

                  <div className="form-group">
                    <label htmlFor="chat-phone">Phone *</label>
                    <input id="chat-phone" value={formData.phone} onChange={e => handleFormChange('phone', e.target.value)} required disabled={isSubmitting} placeholder="Enter your phone number" />
                  </div>

                  <div className="form-group">
                    <label htmlFor="chat-email">E-mail</label>
                    <input id="chat-email" type="email" value={formData.email} onChange={e => handleFormChange('email', e.target.value)} disabled={isSubmitting} placeholder="Enter your email address" />
                  </div>

                  <div className="form-group">
                    <label htmlFor="chat-department">Select department</label>
                    <select id="chat-department" value={formData.department} onChange={e => handleFormChange('department', e.target.value)} className="w-full" disabled={isSubmitting}>
                      <option value="">Choose a pain condition</option>
                      {painConditions.map(c => (<option key={c} value={c}>{c}</option>))}
                    </select>
                  </div>

                  <button type="submit" disabled={isSubmitting} className="submit-button">
                    {isSubmitting ? (<><div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /><span>Submitting...</span></>) : (<span>Send message</span>)}
                  </button>
                </form>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Text input (hidden during form step) */}
          {currentStep !== 'form' && (
            <div className="p-3 sm:p-4 border-t border-gray-300 max-[470px]:mb-14 bg-white flex-shrink-0">
              <div className="flex space-x-2 sm:space-x-3">
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Type your message here..."
                  className="flex-1 px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-full text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-[#010448] focus:border-transparent"
                  disabled={isSubmitting}
                />
                <button
                  onClick={() => handleSendMessage()}
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-full text-white flex items-center justify-center hover:opacity-95 transition-all duration-200 shadow-md hover:shadow-lg"
                  style={{ backgroundColor: '#ff5600' }}
                  disabled={!inputMessage.trim() || isSubmitting}
                >
                  <span className="text-lg font-bold">↑</span>
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </>
  )
}
