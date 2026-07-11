import Hero from "@/components/komponenty/tarnobrzeg/Hero";
import Seosection from "@/components/komponenty/tarnobrzeg/seosection";
import Seosection2 from "@/components/komponenty/tarnobrzeg/seosection2";
import Howworks from "@/components/komponenty/tarnobrzeg/Howworks";
import Methods from "@/components/komponenty/tarnobrzeg/Methods";
import Price from "@/components/komponenty/tarnobrzeg/Price";
import Pytania from "@/components/komponenty/tarnobrzeg/Pytania";
import Seosection3 from "@/components/komponenty/tarnobrzeg/Seosection3";
import CTASection from "@/components/komponenty/tarnobrzeg/CTASection";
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