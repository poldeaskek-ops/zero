import Hero from "@/components/komponenty/stalowawola/Hero";
import Seosection from "@/components/komponenty/stalowawola/seosection";
import Seosection2 from "@/components/komponenty/stalowawola/seosection2";
import Howworks from "@/components/komponenty/stalowawola/Howworks";
import Methods from "@/components/komponenty/stalowawola/Methods";
import Price from "@/components/komponenty/stalowawola/Price";
import Pytania from "@/components/komponenty/stalowawola/Pytania";
import Seosection3 from "@/components/komponenty/stalowawola/Seosection3";
import CTASection from "@/components/komponenty/stalowawola/CTASection";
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