import Hero from "@/components/komponenty/sandomierz/Hero";
import Seosection from "@/components/komponenty/sandomierz/seosection";
import Seosection2 from "@/components/komponenty/sandomierz/seosection2";
import Howworks from "@/components/komponenty/sandomierz/Howworks";
import Methods from "@/components/komponenty/sandomierz/Methods";
import Price from "@/components/komponenty/sandomierz/Price";
import Pytania from "@/components/komponenty/sandomierz/Pytania";
import Seosection3 from "@/components/komponenty/sandomierz/Seosection3";
import CTASection from "@/components/komponenty/sandomierz/CTASection";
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