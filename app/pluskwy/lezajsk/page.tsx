import Hero from "@/components/komponenty/lezajsk/Hero";
import Seosection from "@/components/komponenty/lezajsk/seosection";
import Seosection2 from "@/components/komponenty/lezajsk/seosection2";
import Howworks from "@/components/komponenty/lezajsk/Howworks";
import Methods from "@/components/komponenty/lezajsk/Methods";
import Price from "@/components/komponenty/lezajsk/Price";
import Pytania from "@/components/komponenty/lezajsk/Pytania";
import Seosection3 from "@/components/komponenty/lezajsk/Seosection3";
import CTASection from "@/components/komponenty/lezajsk/CTASection";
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