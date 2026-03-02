"use client"

import { useEffect, useRef, useState } from "react"
import { useRouter } from "next/navigation"
import { X, Send } from "lucide-react"

interface ConsultationModalProps {
  isOpen: boolean
  onClose: () => void
}

export function KneeconsultationModal({ isOpen, onClose }: ConsultationModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [pageInfo, setPageInfo] = useState({
    url: "",
    title: "",
    referrer: ""
  })
  
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    department: ""
  })
  const contentRef = useRef<HTMLDivElement>(null)
  const router = useRouter()

  // Capture page information when modal opens
  useEffect(() => {
    if (isOpen && typeof window !== "undefined") {
      setPageInfo({
        url: window.location.href,
        title: document.title,
        referrer: document.referrer || "direct"
      })
      console.log("Knee Pain Modal - Page URL captured:", window.location.href)
      
      if (contentRef.current) {
        contentRef.current.scrollTop = 0
      }
    }
  }, [isOpen])

  // Handle body scroll when modal opens/closes
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }

    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    try {
      const response = await fetch('/api/kneepain', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          source: 'vedaa-kneepain-lp',
          consultation_type: 'consultation',
          pageUrl: pageInfo.url,
          pageTitle: pageInfo.title,
          referrer: pageInfo.referrer,
          userAgent: navigator.userAgent,
          timestamp: new Date().toISOString()
        }),
      })

      const result = await response.json()

      if (result.success) {
        onClose()
        router.push('/thankyou-knee')
      } else {
        throw new Error(result.details || 'Submission failed')
      }
    } catch (error) {
      console.error('Modal form submission error:', error)
      onClose()
      router.push('/thankyou-knee')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (!isOpen) return null

  return (
    <>
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@100..900&display=swap');
        
        .consultation-form input,
        .consultation-form select,
        .consultation-form textarea {
          border: 2px solid #e5e7eb;
          border-radius: 8px;
          padding: 12px 16px;
          font-size: 14px;
          transition: all 0.3s ease;
          width: 100%;
          font-family: 'Outfit', sans-serif;
        }
        
        .consultation-form input:focus,
        .consultation-form select:focus,
        .consultation-form textarea:focus {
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
      `}</style>
    
      {/* Backdrop */}
      <div 
        className="fixed inset-0 z-[100] flex items-center justify-center p-2 sm:p-3 md:p-4"
        style={{fontFamily: "'Outfit', sans-serif"}}
      >
        <div 
          className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity duration-300" 
          onClick={onClose} 
        />

        {/* Modal Container */}
        <div className="relative w-full max-w-[90vw] h-auto max-h-[90vh] sm:max-w-md md:max-w-lg bg-white rounded-lg sm:rounded-xl shadow-2xl transform transition-all duration-300 flex flex-col overflow-hidden">
          
          {/* Header */}
          <div className="bg-[#010448] text-white p-4 sm:p-6 rounded-t-lg sm:rounded-t-xl flex-shrink-0">
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1 min-w-0">
                <h2 className="text-xl sm:text-2xl font-bold text-white mb-2 leading-tight">
                  Make an appointment
                </h2>
                <p className="text-sm text-gray-200 leading-relaxed">
                  Get expert care for your knee pain condition
                </p>
              </div>
              <button 
                onClick={onClose} 
                className="flex-shrink-0 text-gray-300 hover:text-white transition-colors duration-200 p-1 rounded-md hover:bg-white/10"
                aria-label="Close modal"
              >
                <X className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>
            </div>
          </div>

          {/* Scrollable Content Area */}
          <div 
            ref={contentRef}
            className="flex-1 overflow-y-auto p-4 sm:p-6"
          >
            <form onSubmit={handleSubmit} className="consultation-form">
              {/* Name Field */}
              <div className="form-group">
                <label htmlFor="name">
                  Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  placeholder="Enter your full name"
                />
              </div>

              {/* Phone Field */}
              <div className="form-group">
                <label htmlFor="phone">
                  Phone
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="Enter your phone number"
                />
              </div>

              {/* Email Field */}
              <div className="form-group">
                <label htmlFor="email">
                  E-mail *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  placeholder="Enter your email address"
                />
              </div>

              {/* Department Selection */}
              <div className="form-group">
                <label htmlFor="department">
                  Select department
                </label>
                <select
                  id="department"
                  name="department"
                  value={formData.department}
                  onChange={handleInputChange}
                  className="w-full"
                >
                  <option value="">Choose a pain condition</option>
                  <option value="Osteoarthritis">Osteoarthritis</option>
                  <option value="Ligament Injuries">Ligament Injuries</option>
                  <option value="Meniscus Tear">Meniscus Tear</option>
                  <option value="Tendonitis">Tendonitis</option>
                  <option value="Bursitis">Bursitis</option>
                  <option value="Sports Knee Injuries">Sports Knee Injuries</option>
                  <option value="Chronic Knee Pain">Chronic Knee Pain</option>
                  <option value="Post-Surgical Knee Pain">Post-Surgical Knee Pain</option>
                  <option value="Other Pain Condition">Other Pain Condition</option>
                </select>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="submit-button"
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
        </div>
      </div>
    </>
  )
}