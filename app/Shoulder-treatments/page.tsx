
import Commonfour from "@/components/commonfour"
import Commonchatbot from "@/components/commonchatbot"
import StackedScrollCards from "@/components/commonthird"
import NeckyoutubePlaylist from "@/components/neckfooter"
import Neckreviews from "@/components/neckreviews"
import { Neckhero } from "@/components/neckhero"
import Neckchatbot from "@/components/neckchatbot"
import NeckcombinedComponent from "@/components/neckcombined"
import Backthird from "@/components/backthird"
import Neckthird, { Neckwhy } from "@/components/neckthird"
import Neckfour from "@/components/neckfour"
import Neckfive from "@/components/neckfive"
import Necksix from "@/components/necksix"
import Neckheader from "@/components/neckheader"
import NecktreatmentPackage from "@/components/neckreviews"
import NecktestimonialSection from "@/components/neckcombined"
import NeckctaSection from "@/components/neckcta"
import Neckfaqcomponent from "@/components/neckfaq"
import { NeckLocationFooter } from "@/components/necklocation"
import NeckFooter from "@/components/neckandshoulderfooter"
import ShoulderFooter from "@/components/neckandshoulderfooter"
import ShoulderChatbot from "@/components/neckchatbot"
import ShoulderFAQComponent from "@/components/neckfaq"
import ShoulderTestimonialsSection from "@/components/neckcombined"
import ShoulderyoutubePlaylist from "@/components/neckfooter"
import ShoulderDoctorProfile from "@/components/necksix"
import ShoulderTreatmentProtocol from "@/components/neckreviews"

export default function HomePage() {
  return (
    <>
    <main className="min-h-screen">
      <Neckheader />
      <Neckhero />
      <Neckwhy />
      <section id="services">
      <Neckfive />
      </section>
            <ShoulderDoctorProfile />
      {/* <Neckfour /> */}
<section id="treatment">
      <ShoulderTreatmentProtocol />
      </section>
      <section id="testimonials">
      <ShoulderTestimonialsSection />
      </section>
      <ShoulderyoutubePlaylist />
      {/* <NeckctaSection /> */}
      <section id="faq">
      <ShoulderFAQComponent />
      </section>
      <ShoulderChatbot />
      {/* <NeckLocationFooter /> */}
      <ShoulderFooter />
    </main>
    </>
  )
}
