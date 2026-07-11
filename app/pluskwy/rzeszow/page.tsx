import Hero from "@/components/komponenty/rzeszow/Hero";
import Seosection from "@/components/komponenty/rzeszow/seosection";
import Seosection2 from "@/components/komponenty/rzeszow/seosection2";
import Howworks from "@/components/komponenty/rzeszow/Howworks";
import Methods from "@/components/komponenty/rzeszow/Methods";
import Price from "@/components/komponenty/rzeszow/Price";
import Pytania from "@/components/komponenty/rzeszow/Pytania";
import Seosection3 from "@/components/komponenty/rzeszow/Seosection3";
import CTASection from "@/components/komponenty/rzeszow/CTASection";
import Miasta from "@/components/Miasta";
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