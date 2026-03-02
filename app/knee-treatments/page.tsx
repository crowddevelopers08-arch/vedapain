
import { Kneehero } from "@/components/hero-section"
import KneeFooter from "@/components/footer"
import Kneeheader from "@/components/kneeheader"
import KneenewFeatures, { Kneewhy } from "@/components/about-section"
import KneeCardGrid from "@/components/fisness"
import KneedoctorProfile from "@/components/consultation-section"
import KneeInsurancePartners from "@/components/scrollstak"
import KneeTreatmentPackage from "@/components/expertssection"
import KneeTestimonialSection from "@/components/combinebanmap"
import KneeyoutubePlaylist from "@/components/kneeyoutube"
import KneeCTASection from "@/components/kneecta"
import Kneefaqcomponent from "@/components/Kneefaq"
import Kneechatbot from "@/components/chatbot"
import { KneeLocationFooter } from "@/components/kneelocation"
import KneeDoctorProfile from "@/components/consultation-section"
import KneeTreatmentProtocol from "@/components/scrollstak"
import KneeTestimonialsSection from "@/components/combinebanmap"
import KneeChatbot from "@/components/chatbot"



export default function HomePage() {
  return (
    <>
    <main className="min-h-screen">
        <Kneeheader />
      <Kneehero />
      <Kneewhy />
      <KneeDoctorProfile />
      <section id="services">
      <KneeCardGrid />
      </section>
      <section id="treatment">
      <KneeTreatmentProtocol />
      </section>
      <KneeTreatmentPackage />
      <KneeTestimonialsSection />
      {/* <KneeyoutubePlaylist /> */}
      {/* <KneeCTASection /> */}
      <section id="faq">
      <Kneefaqcomponent />
      </section>
      <KneeChatbot />
      {/* <KneeLocationFooter /> */}
     <KneeFooter />
    </main>
    </>
  )
}
