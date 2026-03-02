"use client"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { X, Phone } from "lucide-react"

// Consultation Modal Component
interface ConsultationModalProps {
  isOpen: boolean
  onClose: () => void
}

export function HipconsultationModal({ isOpen, onClose }: ConsultationModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const contentRef = useRef<HTMLDivElement>(null)
  const zohoFormRef = useRef<HTMLDivElement>(null)

  // Auto-scroll to top when form opens and handle body scroll
  useEffect(() => {
    if (isOpen) {
      // Prevent background scroll
      document.body.style.overflow = 'hidden'
      
      if (contentRef.current) {
        contentRef.current.scrollTop = 0
      }
    } else {
      // Re-enable background scroll
      document.body.style.overflow = 'unset'
    }

    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  // Load Zoho form script when modal opens
  useEffect(() => {
    if (isOpen) {
      const loadZohoForm = () => {
        const script = document.createElement('script')
        script.type = 'text/javascript'
        script.innerHTML = `
          (function() {
            try{
              var f = document.createElement("iframe");
              
              var ifrmSrc = 'https://forms.zohopublic.in/org60008244182/form/Hiptreatments/formperma/UoQ315YAFQQyof_NV3LsQVwbwNVG1A7nDMq3ORrOITs?zf_rszfm=1';
              
              try{
                if ( typeof ZFAdvLead != "undefined" && typeof zfutm_zfAdvLead != "undefined" ) {
                  for( var prmIdx = 0 ; prmIdx < ZFAdvLead.utmPNameArr.length ; prmIdx ++ ) {
                    var utmPm = ZFAdvLead.utmPNameArr[ prmIdx ];
                    utmPm = ( ZFAdvLead.isSameDomian && ( ZFAdvLead.utmcustPNameArr.indexOf(utmPm) == -1 ) ) ? "zf_" + utmPm : utmPm;
                    var utmVal = zfutm_zfAdvLead.zfautm_gC_enc( ZFAdvLead.utmPNameArr[ prmIdx ] );
                    if ( typeof utmVal !== "undefined" ) {
                      if ( utmVal != "" ) {
                        if(ifrmSrc.indexOf('?') > 0){
                             ifrmSrc = ifrmSrc+'&'+utmPm+'='+utmVal;
                        }else{
                            ifrmSrc = ifrmSrc+'?'+utmPm+'='+utmVal;
                        }
                      }
                    }
                  }
                }
                if ( typeof ZFLead !== "undefined" && typeof zfutm_zfLead !== "undefined" ) {
                  for( var prmIdx = 0 ; prmIdx < ZFLead.utmPNameArr.length ; prmIdx ++ ) {
                    var utmPm = ZFLead.utmPNameArr[ prmIdx ];
                    var utmVal = zfutm_zfLead.zfutm_gC_enc( ZFLead.utmPNameArr[ prmIdx ] );
                    if ( typeof utmVal !== "undefined" ) {
                      if ( utmVal != "" ){
                        if(ifrmSrc.indexOf('?') > 0){
                          ifrmSrc = ifrmSrc+'&'+utmPm+'='+utmVal;
                        }else{
                          ifrmSrc = ifrmSrc+'?'+utmPm+'='+utmVal;
                        }
                      }
                    }
                  }
                }
              }catch(e){}
              
              f.src = ifrmSrc;
              f.style.border="none";
              f.style.height="1034px";
              f.style.width="100%";
              f.style.transition="all 0.5s ease";
              f.setAttribute("aria-label", 'Hip-treatments');
              
              var d = document.getElementById("zf_div_UoQ315YAFQQyof_NV3LsQVwbwNVG1A7nDMq3ORrOITs");
              if (d) {
                d.innerHTML = '';
                d.appendChild(f);
              }
              window.addEventListener('message', function (){
                var evntData = event.data;
                if( evntData && evntData.constructor == String ){
                  var zf_ifrm_data = evntData.split("|");
                  if ( zf_ifrm_data.length == 2 || zf_ifrm_data.length == 3 ) {
                    var zf_perma = zf_ifrm_data[0];
                    var zf_ifrm_ht_nw = ( parseInt(zf_ifrm_data[1], 10) + 15 ) + "px";
                    var iframe = document.getElementById("zf_div_UoQ315YAFQQyof_NV3LsQVwbwNVG1A7nDMq3ORrOITs")?.getElementsByTagName("iframe")[0];
                    if ( iframe && (iframe.src).indexOf('formperma') > 0 && (iframe.src).indexOf(zf_perma) > 0 ) {
                      var prevIframeHeight = iframe.style.height;
                      var zf_tout = false;
                      if( zf_ifrm_data.length == 3 ) {
                          iframe.scrollIntoView();
                          zf_tout = true;
                      }

                      if ( prevIframeHeight != zf_ifrm_ht_nw ) {
                        if( zf_tout ) {
                            setTimeout(function(){
                                iframe.style.height = zf_ifrm_ht_nw;
                            },500);
                        } else {
                            iframe.style.height = zf_ifrm_ht_nw;
                        }
                      }
                    }
                  }
                }
              }, false);
            }catch(e){}
          })();
        `
        document.body.appendChild(script)
        
        return () => {
          if (script.parentNode) {
            script.parentNode.removeChild(script)
          }
        }
      }

      const cleanup = loadZohoForm()
      return cleanup
    }
  }, [isOpen])

  if (!isOpen) return null

  return (
    <>
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@100..900&display=swap');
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
        <div className="relative w-full max-w-[90vw] h-[85vh] sm:max-w-[85vw] sm:h-[80vh] md:max-w-[80vw] md:h-[75vh] lg:max-w-[750px] lg:h-auto lg:max-h-[80vh] overflow-hidden bg-white rounded-lg sm:rounded-xl shadow-2xl transform transition-all duration-300 flex flex-col">
          
          {/* Header - Sticky for mobile scrolling */}
          <div className="sticky top-0 bg-[#f05623] text-white p-3 sm:p-4 md:p-5 rounded-t-lg sm:rounded-t-xl z-20 flex-shrink-0">
            <div className="flex items-start justify-between gap-2 sm:gap-3">
              <div className="flex-1 min-w-0">
                <h2 className="text-base sm:text-lg md:text-xl font-bold text-[white] mb-1 sm:mb-2 leading-tight">
                  Book Your Consultation
                </h2>
                <p className="text-xs text-gray-200 leading-relaxed">
                  Get expert care for your hip pain
                </p>
              </div>
              <button 
                onClick={onClose} 
                className="flex-shrink-0 text-gray-300 hover:text-white transition-colors duration-200 p-1 rounded-md hover:bg-white/10"
                aria-label="Close modal"
              >
                <X className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </div>
          </div>

          {/* Scrollable Content Area */}
          <div 
            ref={contentRef}
            className="flex-1 overflow-y-auto p-3 sm:p-4 md:p-5"
          >
            {/* Zoho Form */}
            <div className="h-full flex flex-col">
            
              <div 
                id="zf_div_UoQ315YAFQQyof_NV3LsQVwbwNVG1A7nDMq3ORrOITs"
                ref={zohoFormRef}
                className="flex-1 min-h-[400px]"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  )
}