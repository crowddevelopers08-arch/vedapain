"use client"

import { useEffect, useRef, useState } from "react"
import { useRouter } from "next/navigation"
import { X, Send } from "lucide-react"

interface ConsultationModalProps {
  isOpen: boolean
  onClose: () => void
}

export function AvnconsultationModal({ isOpen, onClose }: ConsultationModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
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
      console.log("Common Pain Modal - Page URL captured:", window.location.href)
      
      setFormData({ name: "", phone: "", email: "", department: "" })
      setSubmitError(null)
      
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
    return () => { document.body.style.overflow = 'unset' }
  }, [isOpen])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (submitError) setSubmitError(null)
  }

  const handleSubmit = async (e: React.FormEvent) => {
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
        source: 'vedaa-common-lp',
        pageUrl: pageInfo.url,
        pageTitle: pageInfo.title,
        referrer: pageInfo.referrer,
        userAgent: navigator.userAgent,
        timestamp: new Date().toISOString()
      }

      const res = await fetch('/api/vedaapain', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(leadData),
      })
      const result = await res.json()

      if (!res.ok || !result.success) {
        throw new Error(result?.error || result?.details || 'Failed to submit form')
      }

      onClose()
      router.push('/thank-you-vedaa')
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Failed to submit form. Please try again.')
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
          border: 2px solid #e5e7eb; border-radius: 8px; padding: 12px 16px; font-size: 14px; transition: all .3s ease; width: 100%;
        }
        .consultation-form input:focus,
        .consultation-form select:focus,
        .consultation-form textarea:focus {
          outline: none; border-color: #010448; box-shadow: 0 0 0 3px rgba(1,4,72,.1);
        }
        .consultation-form label { display:block; margin-bottom:6px; font-weight:600; color:#010448; font-size:14px; }
        .submit-button { background:#ff5600; border:none; border-radius:8px; padding:14px 24px; font-size:16px; font-weight:600; color:white; cursor:pointer; transition:all .3s ease; display:inline-flex; align-items:center; gap:8px; width:100%; justify-content:center; box-shadow:0 4px 14px rgba(255,86,0,.3); }
        .submit-button:hover:not(:disabled){ background:#e64e00; box-shadow:0 6px 20px rgba(255,86,0,.4); transform:translateY(-2px); }
        .submit-button:disabled { opacity:.7; cursor:not-allowed; transform:none; }
        .form-group { margin-bottom:20px; }
        .error-message { background:#fef2f2; border:1px solid #fecaca; color:#dc2626; padding:12px 16px; border-radius:8px; margin-bottom:20px; font-size:14px; text-align:center; }
      `}</style>

      <div className="fixed inset-0 z-[100] flex items-center justify-center p-2 sm:p-3 md:p-4" style={{fontFamily: "'Outfit', sans-serif"}}>
        <div className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity duration-300" onClick={onClose} />
        <div className="relative w-full max-w-[90vw] h-auto max-h-[90vh] sm:max-w-md md:max-w-lg bg-white rounded-lg sm:rounded-xl shadow-2xl transform transition-all duration-300 flex flex-col overflow-hidden">
          <div className="bg-[#010448] text-white p-4 sm:p-6 rounded-t-lg sm:rounded-t-xl flex-shrink-0">
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1 min-w-0">
                <h2 className="text-xl sm:text-2xl font-bold text-white mb-2 leading-tight">Make an appointment</h2>
                <p className="text-sm text-gray-200 leading-relaxed">Get expert care for your pain condition</p>
              </div>
              <button onClick={onClose} className="flex-shrink-0 text-gray-300 hover:text-white transition-colors duration-200 p-1 rounded-md hover:bg-white/10" aria-label="Close modal" disabled={isSubmitting}>
                <X className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>
            </div>
          </div>

          <div ref={contentRef} className="flex-1 overflow-y-auto p-4 sm:p-6">
            {submitError && <div className="error-message">{submitError}</div>}

            <form onSubmit={handleSubmit} className="consultation-form">
              <div className="form-group">
                <label htmlFor="name">Name *</label>
                <input id="name" name="name" value={formData.name} onChange={handleInputChange} required disabled={isSubmitting} placeholder="Enter your full name" />
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone *</label>
                <input id="phone" name="phone" value={formData.phone} onChange={handleInputChange} required disabled={isSubmitting} placeholder="Enter your phone number" />
              </div>

              <div className="form-group">
                <label htmlFor="email">E-mail</label>
                <input id="email" name="email" type="email" value={formData.email} onChange={handleInputChange} disabled={isSubmitting} placeholder="Enter your email address" />
              </div>

              <div className="form-group">
                <label htmlFor="department">Select department</label>
                <select id="department" name="department" value={formData.department} onChange={handleInputChange} disabled={isSubmitting}>
                  <option value="">Choose a pain condition</option>
                  <option value="Knee Pain">Knee Pain</option>
                  <option value="Lower Back Pain">Lower Back Pain</option>
                  <option value="Sciatica">Sciatica</option>
                  <option value="Neck Pain">Neck Pain</option>
                  <option value="Cervical Spondylosis">Cervical Spondylosis</option>
                  <option value="Shoulder Pain">Shoulder Pain</option>
                  <option value="Hip Pain">Hip Pain</option>
                  <option value="ACL Tear">ACL Tear</option>
                </select>
              </div>

              <button type="submit" disabled={isSubmitting} className="submit-button">
                {isSubmitting ? (<><div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /><span>Submitting...</span></>) : (<><Send className="w-5 h-5" /><span>Send message</span></>)}
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  )
}