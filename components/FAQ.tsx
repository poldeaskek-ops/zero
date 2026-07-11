"use client";
import React, { useState } from "react";

const faqLeft = [
  {
    q: "Czym jest dezynsekcja?",
    a: "Dezynsekcja to profesjonalny proces zwalczania owadów i insektów bytujących w budynkach mieszkalnych, usługowych oraz przemysłowych. Najczęściej dotyczy takich szkodników jak pluskwy, prusaki, karaluchy, mrówki czy pchły. Zabieg polega na zastosowaniu specjalistycznych metod chemicznych lub fizycznych, które mają na celu nie tylko eliminację dorosłych osobników, ale również ograniczenie rozwoju populacji poprzez działanie na jaja i larwy. Dzięki temu możliwe jest skuteczne przerwanie cyklu rozwojowego szkodników.",
  },
  {
    q: "Czy dezynsekcja jest bezpieczna?",
    a: "Tak, prawidłowo przeprowadzona dezynsekcja jest w pełni bezpieczna dla ludzi oraz zwierząt domowych. Wykorzystujemy wyłącznie certyfikowane preparaty biobójcze dopuszczone do użytku profesjonalnego. Po wykonaniu zabiegu należy odpowiednio wywietrzyć pomieszczenia zgodnie z zaleceniami, co pozwala na szybki i bezpieczny powrót do normalnego użytkowania przestrzeni. Dodatkowo każdorazowo dobieramy metodę tak, aby zminimalizować wpływ na otoczenie.",
  },
  {
    q: "Ile trwa zabieg?",
    a: "Czas trwania dezynsekcji zależy od kilku czynników, takich jak powierzchnia obiektu, stopień infestacji oraz zastosowana metoda zwalczania. Standardowo zabieg trwa od 30 minut do około 2 godzin. W przypadku większych obiektów lub silnego namnażania się szkodników czas ten może się nieznacznie wydłużyć, aby zapewnić pełną skuteczność działania preparatów.",
  },
  {
    q: "Czy trzeba opuścić mieszkanie?",
    a: "Tak, podczas wykonywania zabiegu dezynsekcji konieczne jest opuszczenie mieszkania przez wszystkich domowników oraz zwierzęta. Zaleca się również pozostanie poza lokalem przez kilka godzin po zakończeniu prac, aż do momentu pełnego przewietrzenia pomieszczeń. Takie działanie gwarantuje maksymalne bezpieczeństwo oraz skuteczność zastosowanych środków.",
  },
  {
    q: "Czy wystarczy jeden zabieg?",
    a: "W wielu przypadkach jeden profesjonalnie wykonany zabieg jest wystarczający do całkowitej eliminacji problemu. Jednak w sytuacjach, gdy infestacja jest zaawansowana lub dotyczy pluskiew, często zaleca się wykonanie serii 2–3 zabiegów w określonych odstępach czasu. Pozwala to na skuteczne wyeliminowanie również osobników, które mogły wykluć się po pierwszej interwencji.",
  },
  {
    q: "Jak przygotować mieszkanie?",
    a: "Przed dezynsekcją należy odpowiednio przygotować mieszkanie, aby zwiększyć skuteczność zabiegu. Zaleca się zabezpieczenie żywności, wyniesienie lub szczelne zamknięcie naczyń oraz odsunięcie mebli od ścian. Ważne jest również odsłonięcie miejsc potencjalnego bytowania owadów, takich jak listwy przypodłogowe, okolice łóżek, szafek i szczelin. Dzięki temu preparat może dotrzeć do wszystkich kluczowych miejsc.",
  },
  {
    q: "Czy pluskwy wracają?",
    a: "Pluskwy mogą pojawić się ponownie, jednak wyłącznie w przypadku ich ponownego zawleczenia z zewnątrz, np. podczas podróży, w bagażu, ubraniach lub używanych meblach. Sam proces dezynsekcji skutecznie eliminuje istniejącą populację, jednak nie chroni przed nowym kontaktem z insektami. Dlatego ważne jest również stosowanie działań profilaktycznych.",
  },
  {
    q: "Czy zabieg działa na jaja?",
    a: "Tak, nowoczesne metody dezynsekcji są opracowane w taki sposób, aby działały nie tylko na dorosłe owady, ale również na ich jaja oraz larwy. Dzięki temu możliwe jest przerwanie całego cyklu rozwojowego szkodników, co znacząco zwiększa skuteczność zabiegu i ogranicza ryzyko nawrotu problemu.",
  },
  {
    q: "Jak szybko działa dezynsekcja?",
    a: "Pierwsze efekty działania preparatów można zauważyć już w ciągu kilku godzin od wykonania zabiegu. Pełny efekt następuje zazwyczaj w ciągu kilku dni, kiedy preparat działa na wszystkie stadia rozwojowe owadów. W przypadku niektórych gatunków proces ten może być stopniowy, co jest całkowicie normalne i świadczy o skuteczności działania.",
  },
  {
    q: "Czy można spać po zabiegu?",
    a: "Tak, po zakończeniu zabiegu i dokładnym wywietrzeniu pomieszczeń można bezpiecznie wrócić do normalnego użytkowania, w tym również do spania. Przestrzeń jest wówczas wolna od oparów i bezpieczna dla domowników, zgodnie z zaleceniami stosowania preparatów.",
  },
];

const faqRight = [
  {
    q: "Ile kosztuje dezynsekcja?",
    a: "Koszt dezynsekcji zależy od wielu czynników, takich jak rodzaj szkodnika, powierzchnia obiektu oraz stopień infestacji. Standardowe ceny zaczynają się od około 200–300 zł za podstawowe interwencje. W przypadku większych obiektów lub zaawansowanych problemów wycena ustalana jest indywidualnie po analizie sytuacji.",
  },
  {
    q: "Czy prusaki są groźne?",
    a: "Tak, prusaki stanowią realne zagrożenie sanitarne, ponieważ mogą przenosić bakterie, wirusy oraz zanieczyszczać żywność. Ich obecność w pomieszczeniach często wiąże się z ryzykiem rozprzestrzeniania chorób oraz pogorszeniem higieny otoczenia.",
  },
  {
    q: "Jak rozpoznać pluskwy?",
    a: "Obecność pluskiew można rozpoznać po charakterystycznych objawach, takich jak swędzące ukąszenia pojawiające się po nocy, drobne plamki krwi na pościeli oraz ciemne ślady odchodów w okolicach łóżka i materaca. Często można również zauważyć same owady w szczelinach mebli.",
  },
  {
    q: "Czy trzeba wyrzucać meble?",
    a: "W większości przypadków nie ma konieczności wyrzucania mebli. Odpowiednio przeprowadzony zabieg dezynsekcji pozwala skutecznie oczyścić wyposażenie i zlikwidować szkodniki nawet w trudno dostępnych miejscach, takich jak szczeliny czy wnętrza konstrukcji mebli.",
  },
  {
    q: "Czy stosujecie oprysk?",
    a: "Tak, stosujemy różne metody zwalczania szkodników, w tym oprysk chemiczny oraz zamgławianie ULV. Dobór metody zawsze zależy od rodzaju problemu oraz warunków panujących w danym obiekcie, co pozwala osiągnąć maksymalną skuteczność.",
  },
  {
    q: "Czy działa od razu?",
    a: "Działanie preparatów rozpoczyna się natychmiast po aplikacji, jednak pełen efekt widoczny jest w czasie. Część owadów ginie od razu, natomiast pozostałe eliminowane są stopniowo w ciągu kolejnych godzin i dni.",
  },
  {
    q: "Czy zwalczacie karaluchy?",
    a: "Tak, skutecznie zwalczamy karaluchy oraz inne owady biegające. Stosujemy metody dostosowane do ich biologii i miejsc bytowania, co pozwala na trwałe usunięcie problemu nawet w trudno dostępnych przestrzeniach.",
  },
  {
    q: "Czy jest gwarancja?",
    a: "W wielu przypadkach oferujemy gwarancję skuteczności wykonanej usługi. Warunki gwarancji zależą od rodzaju szkodnika oraz zakresu wykonanych prac i są ustalane indywidualnie przed zabiegiem.",
  },
  {
    q: "Jak długo działa efekt?",
    a: "Efekt dezynsekcji utrzymuje się długoterminowo, pod warunkiem braku ponownego zawleczenia szkodników. Dodatkowo zastosowane preparaty mogą działać ochronnie przez pewien czas po wykonaniu zabiegu.",
  },
  {
    q: "Czy jest pilna pomoc?",
    a: "Tak, oferujemy również szybkie interwencje w nagłych przypadkach, szczególnie przy silnej infestacji pluskiew lub karaluchów. Staramy się realizować zgłoszenia w możliwie najkrótszym czasie.",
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

      {open && (
        <p className="mt-3 text-sm text-zinc-600 leading-relaxed">
          {a}
        </p>
      )}
    </div>
  );
}

export default function Faq() {
  return (
    <section className="mt-24 pb-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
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