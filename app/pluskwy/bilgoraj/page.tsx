import Hero from "@/components/komponenty/bilgoraj/Hero";
import Seosection from "@/components/komponenty/bilgoraj/seosection";
import Seosection2 from "@/components/komponenty/bilgoraj/seosection2";
import Howworks from "@/components/komponenty/bilgoraj/Howworks";
import Methods from "@/components/komponenty/bilgoraj/Methods";
import Price from "@/components/komponenty/bilgoraj/Price";
import Pytania from "@/components/komponenty/bilgoraj/Pytania";
import Seosection3 from "@/components/komponenty/bilgoraj/Seosection3";
import CTASection from "@/components/komponenty/bilgoraj/CTASection";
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