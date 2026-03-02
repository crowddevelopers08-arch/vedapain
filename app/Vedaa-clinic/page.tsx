import { Vedahero } from "@/components/vedahero";
import { Vedawhy } from "@/components/vedawhy";
import { Vedatreatments } from "@/components/Vedatreatments";
import VedaNavbar from "@/components/avnheader";
import VedaDoctorProfile from "@/components/vedadoctor";
import VedaTreatmentProtocol from "@/components/vedaprotocol";
import VedaTestimonialsSection from "@/components/vedatestimonial";
import VedayoutubePlaylist from "@/components/vedayoutube";
import Vedafaqcomponent from "@/components/vedafaq";
import VedaChatbot from "@/components/vedachatbot";
import VedaFooter from "@/components/vedafooter";

export default function HomePage() {
  return (
    <>
      <main className="min-h-screen">
        <VedaNavbar />
        <Vedahero />
        <Vedawhy />

        <VedaDoctorProfile />
        <section id="services">
          <Vedatreatments />
        </section>
        <section id="treatment">
          <VedaTreatmentProtocol />
        </section>
        <VedaTestimonialsSection />
        {/* <VedayoutubePlaylist /> */}
        {/* <AvnctaSection /> */}
        <section id="faq">
          <Vedafaqcomponent />
        </section>
        <VedaChatbot />
        <VedaFooter />
        {/* <AvnFooter /> */}
        {/* <AvascularNecrosisInfo /> */}
      </main>
    </>
  );
}
