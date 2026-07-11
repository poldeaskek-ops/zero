"use client";

import React, { useState } from "react";

const faqLeft = [
  {
    q: "Co to jest dezynsekcja?",
    a: "Dezynsekcja to profesjonalny proces zwalczania owadów takich jak pluskwy, prusaki czy karaluchy, które mogą pojawiać się w mieszkaniach, domach oraz obiektach użytkowych. Polega na zastosowaniu specjalistycznych metod i środków biobójczych, pozwalających skutecznie eliminować szkodniki na różnych etapach ich rozwoju.",
  },
  {
    q: "Czy dezynsekcja jest bezpieczna dla domowników?",
    a: "Stosowane preparaty są dopuszczone do użytku i używane zgodnie z obowiązującymi normami. Po zakończeniu zabiegu przekazujemy zalecenia dotyczące wietrzenia pomieszczeń oraz czasu, po którym można bezpiecznie wrócić do mieszkania.",
  },
  {
    q: "Ile trwa dezynsekcja?",
    a: "Czas wykonania usługi zależy od wielkości obiektu oraz stopnia infestacji. W większości mieszkań zabieg trwa od około 30 minut do 2 godzin.",
  },
  {
    q: "Czy podczas zabiegu trzeba opuścić mieszkanie?",
    a: "Tak. Na czas wykonywania dezynsekcji należy opuścić lokal. Po zakończeniu prac i odpowiednim wywietrzeniu pomieszczeń można bezpiecznie wrócić do normalnego użytkowania mieszkania.",
  },
  {
    q: "Czy jeden zabieg wystarczy?",
    a: "W wielu przypadkach jeden profesjonalnie wykonany zabieg jest wystarczający, jednak wszystko zależy od rodzaju szkodnika oraz skali problemu. Każdy przypadek oceniamy indywidualnie.",
  },
  {
    q: "Jak przygotować mieszkanie do dezynsekcji?",
    a: "Przed zabiegiem należy zabezpieczyć żywność, naczynia oraz przedmioty codziennego użytku. Warto również umożliwić dostęp do listew przypodłogowych, łóżek oraz miejsc, w których mogą ukrywać się owady.",
  },
  {
    q: "Czy pluskwy mogą pojawić się ponownie?",
    a: "Jeżeli pluskwy zostaną ponownie wniesione do mieszkania, np. z podróży lub używanymi meblami, problem może powrócić. Skutecznie wykonana dezynsekcja eliminuje aktualną infestację.",
  },
  {
    q: "Czy zabieg usuwa również jaja pluskiew?",
    a: "Nowoczesne metody zwalczania pozwalają ograniczyć również kolejne stadia rozwoju owadów. W zależności od sytuacji może zostać zalecona kontrola lub dodatkowy zabieg.",
  },
  {
    q: "Kiedy widoczne są efekty?",
    a: "Pierwsze efekty zazwyczaj pojawiają się już w ciągu kilkunastu godzin od wykonania zabiegu, natomiast pełna skuteczność widoczna jest zwykle po kilku dniach.",
  },
  {
    q: "Kiedy można ponownie spać w mieszkaniu?",
    a: "Po upływie zalecanego czasu oraz dokładnym wywietrzeniu pomieszczeń można bezpiecznie korzystać z mieszkania, również z sypialni.",
  },
];

const faqRight = [
  {
    q: "Ile kosztuje usuwanie pluskiew w Tarnobrzegu?",
    a: "Cena zależy od powierzchni mieszkania, rodzaju szkodników oraz stopnia infestacji. Każdą usługę wyceniamy indywidualnie, a przygotowanie wyceny jest całkowicie bezpłatne.",
  },
  {
    q: "Czy prusaki są niebezpieczne?",
    a: "Tak. Prusaki mogą przenosić bakterie i zanieczyszczać żywność oraz powierzchnie użytkowe, dlatego warto jak najszybciej podjąć profesjonalne działania.",
  },
  {
    q: "Jak rozpoznać obecność pluskiew?",
    a: "Najczęściej świadczą o nich swędzące ukąszenia po nocy, niewielkie ślady krwi na pościeli oraz ciemne punkty widoczne na materacu lub w pobliżu łóżka.",
  },
  {
    q: "Czy trzeba wyrzucać meble?",
    a: "Nie. W większości przypadków profesjonalna dezynsekcja pozwala skutecznie usunąć pluskwy z mebli, materacy oraz innych elementów wyposażenia.",
  },
  {
    q: "Jakie metody stosujecie?",
    a: "W zależności od sytuacji wykorzystujemy oprysk ciśnieniowy, zamgławianie ULV, metody termiczne lub połączenie kilku technologii.",
  },
  {
    q: "Czy wykonujecie odpluskwianie w Tarnobrzegu?",
    a: "Tak. Świadczymy usługi profesjonalnego usuwania pluskiew na terenie Tarnobrzega oraz okolicznych miejscowości. Obsługujemy mieszkania, domy, hotele, pensjonaty oraz lokale usługowe.",
  },
  {
    q: "Czy zwalczacie także karaluchy?",
    a: "Tak. Zajmujemy się profesjonalnym usuwaniem karaluchów, prusaków oraz innych owadów biegających i latających.",
  },
  {
    q: "Czy udzielacie gwarancji?",
    a: "W zależności od rodzaju szkodnika i zastosowanej metody możliwe jest udzielenie gwarancji. Szczegółowe warunki przedstawiamy przed wykonaniem usługi.",
  },
  {
    q: "Jak długo utrzymuje się efekt zabiegu?",
    a: "Efekty profesjonalnej dezynsekcji są długotrwałe, o ile nie dojdzie do ponownego zawleczenia owadów do lokalu.",
  },
  {
    q: "Czy realizujecie pilne interwencje w Tarnobrzegu?",
    a: "Tak. W miarę dostępności terminów wykonujemy pilne realizacje na terenie Tarnobrzega i okolic, często jeszcze tego samego dnia.",
  },
];

function AccordionItem({
  q,
  a,
}: {
  q: string;
  a: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-zinc-200 py-4">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex justify-between text-left"
      >
        <span className="font-semibold text-zinc-900">{q}</span>
        <span>{open ? "−" : "+"}</span>
      </button>

      {open && <p className="mt-3 text-sm text-zinc-600">{a}</p>}
    </div>
  );
}

export default function Faq() {
  return (
    <section className="mt-24 pb-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-zinc-900 text-center mb-12">
          FAQ – Najczęściej zadawane pytania
        </h2>

        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            {faqLeft.map((item, i) => (
              <AccordionItem key={i} q={item.q} a={item.a} />
            ))}
          </div>

          <div>
            {faqRight.map((item, i) => (
              <AccordionItem key={i} q={item.q} a={item.a} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}