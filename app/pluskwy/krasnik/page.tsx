import Hero from "@/components/komponenty/krasnik/Hero";
import Seosection from "@/components/komponenty/krasnik/seosection";
import Seosection2 from "@/components/komponenty/krasnik/seosection2";
import Howworks from "@/components/komponenty/krasnik/Howworks";
import Methods from "@/components/komponenty/krasnik/Methods";
import Price from "@/components/komponenty/krasnik/Price";
import Pytania from "@/components/komponenty/krasnik/Pytania";
import Seosection3 from "@/components/komponenty/krasnik/Seosection3";
import CTASection from "@/components/komponenty/krasnik/CTASection";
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