import Hero from "@/components/komponenty/ostrowiecswietokrzyski/Hero";
import Seosection from "@/components/komponenty/ostrowiecswietokrzyski/seosection";
import Seosection2 from "@/components/komponenty/ostrowiecswietokrzyski/seosection2";
import Howworks from "@/components/komponenty/ostrowiecswietokrzyski/Howworks";
import Methods from "@/components/komponenty/ostrowiecswietokrzyski/Methods";
import Price from "@/components/komponenty/ostrowiecswietokrzyski/Price";
import Pytania from "@/components/komponenty/ostrowiecswietokrzyski/Pytania";
import Seosection3 from "@/components/komponenty/ostrowiecswietokrzyski/Seosection3";
import CTASection from "@/components/komponenty/ostrowiecswietokrzyski/CTASection";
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