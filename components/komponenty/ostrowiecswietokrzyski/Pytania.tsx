"use client";
import React, { useState } from "react";

const faqLeft = [
  {
    q: "Co to jest dezynsekcja?",
    a: "Dezynsekcja to profesjonalny proces zwalczania owadów takich jak pluskwy, prusaki czy karaluchy, które mogą pojawiać się w mieszkaniach, domach oraz obiektach użytkowych w Ostrowcu Świętokrzyskim i okolicach. Polega na zastosowaniu specjalistycznych metod i środków biobójczych.",
  },
  {
    q: "Czy dezynsekcja jest bezpieczna dla domowników?",
    a: "Stosowane preparaty są dopuszczone do użytku i używane w kontrolowanych dawkach, aby skutecznie eliminować szkodniki przy jednoczesnym zachowaniu bezpieczeństwa domowników i zwierząt. Po zabiegu zawsze przekazywane są zalecenia dotyczące wietrzenia pomieszczeń.",
  },
  {
    q: "Ile trwa dezynsekcja?",
    a: "Czas trwania dezynsekcji zależy od wielkości lokalu oraz stopnia infestacji. W większości przypadków zabieg w Ostrowcu Świętokrzyskim trwa od 30 minut do około 2 godzin.",
  },
  {
    q: "Czy trzeba opuścić mieszkanie?",
    a: "Tak, na czas wykonywania dezynsekcji należy opuścić lokal. Po zakończeniu zabiegu konieczne jest odczekanie kilku godzin i dokładne wywietrzenie pomieszczeń przed powrotem.",
  },
  {
    q: "Czy wystarczy jeden zabieg?",
    a: "To zależy od rodzaju owadów oraz skali problemu. W przypadku pluskiew często wystarczy jeden zabieg, jednak w bardziej zaawansowanych infestacjach może być konieczna kontrola lub powtórzenie procesu.",
  },
  {
    q: "Jak przygotować mieszkanie do dezynsekcji?",
    a: "Należy zabezpieczyć żywność, naczynia i przedmioty codziennego użytku oraz odsłonić miejsca, w których mogą ukrywać się owady, takie jak listwy przypodłogowe czy okolice łóżek.",
  },
  {
    q: "Czy pluskwy mogą wrócić?",
    a: "Pluskwy nie pojawiają się same ponownie, jeśli zostały skutecznie usunięte. Mogą jednak zostać ponownie zawleczone np. z podróży lub od sąsiadów w budynkach wielorodzinnych w Ostrowcu Świętokrzyskim.",
  },
  {
    q: "Czy dezynsekcja działa na jaja pluskiew?",
    a: "Nowoczesne metody dezynsekcji mogą działać również na jaja, jednak w niektórych przypadkach stosuje się preparaty o przedłużonym działaniu lub zaleca kontrolę po zabiegu.",
  },
  {
    q: "Kiedy widać efekty?",
    a: "Pierwsze efekty dezynsekcji są widoczne często już po kilku godzinach, natomiast pełny rezultat może pojawić się w ciągu 1–3 dni od wykonania zabiegu.",
  },
  {
    q: "Czy można spać w mieszkaniu po zabiegu?",
    a: "Tak, ale dopiero po odczekaniu zalecanego czasu i dokładnym wywietrzeniu pomieszczeń. Zwykle jest to możliwe tego samego dnia wieczorem.",
  },
];

const faqRight = [
  {
    q: "Ile kosztuje dezynsekcja w Ostrowcu Świętokrzyskim?",
    a: "Koszt zależy od rodzaju szkodników, wielkości lokalu oraz stopnia infestacji. Ceny zwykle zaczynają się od około 200–300 zł, a dokładna wycena ustalana jest indywidualnie.",
  },
  {
    q: "Czy prusaki są groźne?",
    a: "Tak, prusaki mogą przenosić bakterie i zanieczyszczenia, stanowiąc zagrożenie sanitarne, szczególnie w kuchniach i miejscach przechowywania żywności.",
  },
  {
    q: "Jak rozpoznać pluskwy?",
    a: "Najczęstsze oznaki to swędzące ukąszenia po nocy, plamki krwi na pościeli oraz ciemne ślady odchodów w okolicach łóżka i materaca.",
  },
  {
    q: "Czy trzeba wyrzucać meble?",
    a: "Zazwyczaj nie ma takiej potrzeby. Profesjonalna dezynsekcja pozwala skutecznie oczyścić meble i szczeliny, gdzie ukrywają się owady.",
  },
  {
    q: "Czy stosujecie oprysk?",
    a: "Tak — stosujemy zarówno oprysk ciśnieniowy, jak i zamgławianie ULV, w zależności od sytuacji i skali infestacji.",
  },
  {
    q: "Czy zwalczacie karaluchy?",
    a: "Tak, skutecznie zwalczamy karaluchy, prusaki oraz inne owady biegające w mieszkaniach i lokalach usługowych.",
  },
  {
    q: "Czy jest gwarancja?",
    a: "W wielu przypadkach oferujemy gwarancję skuteczności zabiegu, zależnie od rodzaju szkodnika i warunków w obiekcie.",
  },
  {
    q: "Jak długo działa efekt dezynsekcji?",
    a: "Efekt utrzymuje się długoterminowo, o ile nie dojdzie do ponownego zawleczenia owadów do lokalu.",
  },
  {
    q: "Czy oferujecie pilną pomoc?",
    a: "Tak, realizujemy również szybkie interwencje w Ostrowcu Świętokrzyskim w nagłych przypadkach.",
  },
];

function AccordionItem({ q, a }: { q: string; a: string }) {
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
          FAQ – Ostrowiec Świętokrzyski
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