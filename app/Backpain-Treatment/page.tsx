import { Backhero } from "@/components/backhero";
import Backreviews from "@/components/backreviews";
import Backthird from "@/components/backthird";
import BackcombinedComponent from "@/components/CTASection";
import Backcenterimg from "@/components/backcenterimg";
import Backfour from "@/components/backfour";
import { Backwhy } from "@/components/backsix";
import WhatSetsUsApart from "@/components/Backfaq";
import Backchatbot from "@/components/backchatbot";
import Backheader from "@/components/backheader";
import Backfaqcomponent from "@/components/Backfaq";
import CTASection from "@/components/CTASection";
import BackFooter from "@/components/backfooter";;
import TreatmentPackage from "@/components/backnine";
import BackyoutubePlaylist from "@/components/backyoutube";
import { BackLocationFooter } from "@/components/backlocation";
import Backtreatment from "@/components/backthird";
import BackDoctorProfile from "@/components/backfour";
import BackTreatmentProtocol from "@/components/backnine";
import BackPainReliefCards from "@/components/backcenterimg";
import BackPainChatbot from "@/components/backchatbot";

export default function HomePage() {
  return (
    <>
      <main className="min-h-screen">
        <Backheader />
        <Backhero />

        <Backwhy />
                <BackDoctorProfile />
        <section id="services">
          <Backtreatment />
        </section>
<section id="treatment">
 <BackTreatmentProtocol />
 </section>
        <BackPainReliefCards />
       
        <section id="reviews">
          <Backreviews />
        </section>
        {/* <BackyoutubePlaylist /> */}
        {/* <section id="contacts">
          <CTASection />
        </section> */}
        <section id="faq">
        <Backfaqcomponent />
        </section>
        <BackPainChatbot />
        {/* <BackLocationFooter /> */}
        <BackFooter />
      </main>
    </>
  );
}
