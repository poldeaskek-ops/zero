
"use client";import React, { useState } from "react";

const faqLeft = [
  {
    q: "Co to jest dezynsekcja?",
    a: "Dezynsekcja to profesjonalny proces zwalczania owadów takich jak pluskwy, prusaki czy karaluchy, które mogą pojawiać się w mieszkaniach, domach oraz obiektach użytkowych. Polega na zastosowaniu specjalistycznych metod i środków biobójczych, pozwalających skutecznie eliminować szkodniki na różnych etapach ich rozwoju.",
  },
  {
    q: "Czy dezynsekcja jest bezpieczna dla domowników??",
    a: "Stosowane preparaty są dopuszczone do użytku i używane w kontrolowanych dawkach, tak aby skutecznie eliminować szkodniki, a jednocześnie minimalizować ryzyko dla domowników i zwierząt. Po wykonaniu zabiegu specjalista zawsze przekazuje zalecenia dotyczące wietrzenia pomieszczeń oraz ewentualnego czasowego opuszczenia lokalu..",
  },
  {
    q: "Ile to może trwać?",
    a: "Czas trwania dezynsekcji uzależniony jest od wielkości mieszkania oraz stopnia zaawansowania infestacji owadów. W większości przypadków zabieg zajmuje od około 30 minut do 2 godzin.",
  },
  {
    q: "Czy trzeba wyjść z domu?",
    a: "Tak, na czas wykonywania dezynsekcji należy opuścić mieszkanie, aby zapewnić bezpieczeństwo oraz maksymalną skuteczność zastosowanych preparatów. Po zakończeniu zabiegu konieczne jest odczekanie kilku godzin oraz dokładne wywietrzenie pomieszczeń. Dopiero po tym czasie można bezpiecznie wrócić do lokalu i normalnie z niego korzystać..",
  },
  {
    q: "Czy wystarczy jeden zabieg?",
    a: "To, czy wystarczy jeden zabieg, zależy od rodzaju owadów oraz stopnia infestacji — inaczej wygląda to w przypadku pluskiew, a inaczej przy prusakach czy karaluchach. Każdy przypadek analizujemy indywidualnie, aby dobrać najskuteczniejszą metodę zwalczania. Dzięki temu możliwe jest osiągnięcie maksymalnej skuteczności dezynsekcji.",
  },
  {
    q: "Jak przygotować mieszkanie do dezynsekcji?",
    a: "Zabezpiecz całą żywność, naczynia oraz przedmioty codziennego użytku tak, aby nie miały kontaktu ze stosowanymi środkami chemicznymi. Następnie należy odsłonić listwy przypodłogowe, okolice łóżek oraz inne miejsca, w których mogą ukrywać się owady.",
  },
  {
    q: "Pluskwy – czy istnieje ryzyko nawrotu?",
    a: "Pluskwy nie „wracają same z siebie”, jeśli zostały skutecznie usunięte podczas profesjonalnej dezynsekcji. Problem może pojawić się ponownie jedynie w sytuacji, gdy zostaną ponownie zawleczone do mieszkania – na przykład z podróży, wraz z używanymi meblami lub od sąsiadów.",
  },
  {
    q: "Czy dezynsekcja działa na jaja pluskiew?",
    a: "Tak — nowoczesne metody dezynsekcji mogą oddziaływać również na jaja owadów, jednak ich skuteczność zależy od zastosowanej technologii oraz rodzaju szkodnika. W niektórych przypadkach jaja mogą być bardziej odporne na działanie preparatów, dlatego wykorzystuje się środki o przedłużonym działaniu lub wykonuje zabieg powtórny.",
  },
  {
    q: "Kiedy zacznie działać?",
    a: "Efekty dezynsekcji często są zauważalne już w ciągu kilku godzin od wykonania zabiegu. Owady zaczynają stopniowo ginąć w wyniku kontaktu z zastosowanymi preparatami, dlatego pełny efekt może być widoczny po 1–3 dniach.",
  },
  {
    q: "Czy mogę spać w mieszkaniu?",
    a: "Tak — w mieszkaniu można przebywać i spać po dezynsekcji, jednak dopiero po dokładnym wywietrzeniu pomieszczeń oraz odczekaniu zalecanego czasu. Najczęściej jest to kilka godzin po zakończeniu zabiegu, aby zastosowane środki mogły się odpowiednio rozproszyć i zadziałać.",
  },
];

const faqRight = [
  {
    q: "Ile kosztuje dezynsekcja?",
    a: "Koszt dezynsekcji zależy od rodzaju szkodnika, wielkości lokalu oraz stopnia infestacji. Najczęściej ceny zaczynają się od około 200–300 zł za podstawowy zabieg w małych mieszkaniach. W przypadku większych powierzchni lub bardziej zaawansowanego problemu cena może być wyższa, ponieważ wymaga to zastosowania dodatkowych metod i większej ilości preparatu.",
  },
  {
    q: "Czy prusaki są groźne?",
    a: "Tak — prusaki mogą stanowić zagrożenie dla zdrowia, ponieważ przenoszą bakterie, wirusy oraz zanieczyszczenia. Poruszając się po różnych powierzchniach, mogą skażać żywność i miejsca przygotowywania posiłków. Dlatego w przypadku ich pojawienia się w mieszkaniu zaleca się szybką i profesjonalną dezynsekcję.",
  },
  {
    q: "Jak rozpoznać pluskwy?",
    a: "Obecność pluskiew można rozpoznać przede wszystkim po swędzących ukąszeniach pojawiających się na skórze po nocy. Charakterystyczne są również drobne plamki krwi na pościeli oraz ciemne ślady odchodów na materacu lub w okolicach łóżka. W przypadku podejrzenia pluskiew warto jak najszybciej przeprowadzić dokładną inspekcję i podjąć działania dezynsekcyjne.",
  },
  {
    q: "Czy trzeba wyrzucać meble?",
    a: "Zwykle nie ma potrzeby wyrzucania mebli przy obecności pluskiew lub innych owadów. Profesjonalna dezynsekcja pozwala skutecznie dotrzeć do szczelin, materacy i konstrukcji mebli, gdzie ukrywają się szkodniki.",
  },
  {
    q: "Czy stosujecie oprysk?",
    a: "Tak, oprysk i zamgławianie.",
  },
  {
    q: "Czy odpluskiwanie w Stalowej Woli jest możliwe?",
    a: "Tak — odpluskwianie w Stalowej Woli jest jak najbardziej możliwe i normalnie wykonywane. Firmy DDD działające w mieście m.in nasz ZeroPluskiew.pl oferują profesjonalne zwalczanie pluskiew (czyli odpluskwianie) w mieszkaniach, domach, hotelach i lokalach użytkowych.",
  },
  {
    q: "Czy zwalczacie karaluchy?",
    a: "Tak.",
  },
  {
    q: "Czy jest gwarancja?",
    a: "W większości przypadków udzielana jest gwarancja skuteczności zabiegu, szczególnie gdy dezynsekcja zostanie wykonana zgodnie z zaleceniami oraz przy zastosowaniu odpowiedniej metody. Warunki gwarancji mogą się jednak różnić w zależności od rodzaju szkodnika, stopnia infestacji oraz sytuacji w obiekcie. W praktyce oznacza to, że w razie potrzeby możliwa jest kontrola lub dodatkowa interwencja.",
  },
  {
    q: "Jak długo działa efekt?",
    a: "Efekt dezynsekcji utrzymuje się długoterminowo, pod warunkiem że nie dojdzie do ponownego zawleczenia owadów do mieszkania. Zastosowane preparaty często działają również przez pewien czas po zabiegu, tworząc barierę ochronną w miejscach aplikacji. Trwałość efektu zależy głównie od higieny, otoczenia oraz ewentualnego kontaktu z zainfekowanymi miejscami.",
  },
  {
    q: "Czy jest pilna pomoc?",
    a: "Tak, oferujemy interwencje.",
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

      {open && (
        <p className="mt-3 text-sm text-zinc-600">{a}</p>
      )}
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