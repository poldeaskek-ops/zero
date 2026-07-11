import Hero from "@/components/komponenty/lublin/Hero";
import Seosection from "@/components/komponenty/lublin/seosection";
import Seosection2 from "@/components/komponenty/lublin/seosection2";
import Howworks from "@/components/komponenty/lublin/Howworks";
import Methods from "@/components/komponenty/lublin/Methods";
import Price from "@/components/komponenty/lublin/Price";
import Pytania from "@/components/komponenty/lublin/Pytania";
import Seosection3 from "@/components/komponenty/lublin/Seosection3";
import CTASection from "@/components/komponenty/lublin/CTASection";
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