
"use client";import React, { useState } from "react";

const faqLeft = [
  {
    q: "Czym jest dezynsekcja?",
    a: "Dezynsekcja to profesjonalny proces zwalczania owadów, takich jak pluskwy, prusaki czy karaluchy, które mogą pojawiać się w mieszkaniach, domach oraz obiektach użytkowych. Polega na zastosowaniu specjalistycznych metod i preparatów, które skutecznie eliminują szkodniki na różnych etapach ich rozwoju. Usługa dezynsekcji w Stalowej Woli pozwala szybko pozbyć się problemu i ograniczyć ryzyko ponownego pojawienia się owadów.",
  },
  {
    q: "Czy dezynsekcja jest bezpieczna?",
    a: "Tak, używamy certyfikowanych preparatów bezpiecznych po wywietrzeniu.",
  },
  {
    q: "Ile trwa zabieg?",
    a: "Czas trwania dezynsekcji zależy od wielkości mieszkania oraz stopnia infestacji owadów. W większości przypadków zabieg zajmuje od 30 minut do około 2 godzin. Przy większych lokalach lub silnym problemie czas może się nieznacznie wydłużyć, aby dokładnie zabezpieczyć wszystkie newralgiczne miejsca.",
  },
  {
    q: "Czy trzeba opuścić mieszkanie?",
    a: "Tak, na czas wykonywania dezynsekcji należy opuścić mieszkanie, aby zapewnić bezpieczeństwo oraz pełną skuteczność zastosowanych preparatów. Po zakończeniu zabiegu konieczne jest odczekanie kilku godzin i dokładne wywietrzenie pomieszczeń. Dopiero po tym czasie można bezpiecznie wrócić do lokalu i normalnie z niego korzystać.",
  },
  {
    q: "Czy wystarczy jeden zabieg?",
    a: "To, czy wystarczy jeden zabieg, zależy od rodzaju owadów oraz stopnia infestacji – inaczej wygląda sytuacja przy pluskwach, a inaczej przy prusakach czy karaluchach. Każdy przypadek oceniamy indywidualnie, aby dobrać najskuteczniejszą metodę zwalczania. Dzięki temu możemy zapewnić maksymalną skuteczność dezynsekcji.",
  },
  {
    q: "Jak przygotować mieszkanie?",
    a: "Zabezpieczyć całą żywność, naczynia oraz przedmioty codziennego użytku, aby nie miały kontaktu ze środkami chemicznymi. Dodatkowo należy odsłonić listwy przypodłogowe, okolice łóżek oraz inne miejsca, w których mogą ukrywać się owady. Dzięki temu preparat może dotrzeć do wszystkich newralgicznych przestrzeni i zwiększyć skuteczność zabiegu dezynsekcji.",
  },
  {
    q: "Czy pluskwy wracają?",
    a: "Pluskwy nie „wracają same z siebie”, jeśli zostały skutecznie wytępione podczas profesjonalnej dezynsekcji. Problem może pojawić się ponownie tylko wtedy, gdy zostaną ponownie zawleczone do mieszkania, np. z podróży, mebli lub od sąsiadów. Dlatego tak ważne jest nie tylko przeprowadzenie zabiegu, ale też profilaktyka i szybka reakcja przy pierwszych objawach.",
  },
  {
    q: "Czy zabieg działa na jaja?",
    a: "Tak — nowoczesne zabiegi dezynsekcji mogą działać również na jaja owadów, jednak ich skuteczność zależy od użytej metody oraz rodzaju szkodnika. W wielu przypadkach część jaj może być bardziej odporna, dlatego stosuje się preparaty o przedłużonym działaniu lub powtarza zabieg, aby przerwać cały cykl rozwojowy. Dzięki temu możliwe jest pełne i długotrwałe usunięcie problemu.",
  },
  {
    q: "Jak szybko działa dezynsekcja?",
    a: "Efekty dezynsekcji są często widoczne już w ciągu kilku godzin od wykonania zabiegu. Owady zaczynają ginąć stopniowo, w miarę kontaktu z zastosowanym preparatem, dlatego pełny efekt może być zauważalny po 1–3 dniach. W przypadku większej infestacji proces całkowitej eliminacji może potrwać nieco dłużej, w zależności od gatunku szkodnika i warunków w mieszkaniu.",
  },
  {
    q: "Czy można spać po zabiegu?",
    a: "Tak — można spać w mieszkaniu po dezynsekcji, ale dopiero po dokładnym wywietrzeniu pomieszczeń i upływie zalecanego czasu. Zwykle jest to kilka godzin po zakończeniu zabiegu, aby środki mogły się utrwalić i rozproszyć. W przypadku dezynsekcji zawsze warto stosować się do zaleceń wykonawcy, aby zapewnić pełne bezpieczeństwo.",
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