import Hero from "@/components/komponenty/nisko/Hero";
import Seosection from "@/components/komponenty/nisko/seosection";
import Seosection2 from "@/components/komponenty/nisko/seosection2";
import Howworks from "@/components/komponenty/nisko/Howworks";
import Methods from "@/components/komponenty/nisko/Methods";
import Price from "@/components/komponenty/nisko/Price";
import Pytania from "@/components/komponenty/nisko/Pytania";
import Seosection3 from "@/components/komponenty/nisko/Seosection3";
import CTASection from "@/components/komponenty/nisko/CTASection";
import Miasta from "@/components//Miasta";
export default function Page() {
  return (
    <main>
      <Hero />
      <Seosection />
      <Seosection2 />
      <Howworks />
      <Methods />
      <Price />
      <Pytania />
      <Seosection3 />
      <Miasta />
      <CTASection />
    </main>
  );
}