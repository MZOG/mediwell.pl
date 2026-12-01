import type { LucideIcon } from "lucide-react";
import {
  Apple,
  Brain,
  Building2,
  Dog,
  HandHeart,
  Smile,
  Sparkles,
  Stethoscope,
} from "lucide-react";

export type Industry = {
  slug: string;
  name: string;
  /** np. „dla fizjoterapeutów” */
  forWho: string;
  short: string;
  icon: LucideIcon;
  lead: string;
  patientQuestions: string[];
  features: { title: string; text: string }[];
  note?: string;
};

export const industries: Industry[] = [
  {
    slug: "stomatologia",
    forWho: "dla gabinetów stomatologicznych",
    name: "Stomatologia",
    short: "Gabinety i kliniki stomatologiczne, ortodonci, implantolodzy.",
    icon: Smile,
    lead: "Pacjent szuka dentysty, gdy coś boli albo gdy planuje leczenie za kilka tysięcy złotych. W obu przypadkach decyduje strona: czy łatwo się umówić i czy wiadomo, czego się spodziewać.",
    patientQuestions: [
      "Czy przyjmiecie mnie dziś z bólem zęba?",
      "Ile kosztuje implant albo leczenie kanałowe?",
      "Czy leczycie dzieci i pacjentów z dentofobią?",
    ],
    features: [
      {
        title: "Cennik bez niedomówień",
        text: "Przejrzyste widełki cen dla najczęstszych zabiegów, z informacją, od czego zależy końcowy koszt.",
      },
      {
        title: "Ścieżka „ostry ból”",
        text: "Widoczny numer i godziny przyjęć w trybie pilnym, dostępne jednym kciukiem na telefonie.",
      },
      {
        title: "Opisy zabiegów",
        text: "Implanty, ortodoncja, endodoncja - każdy zabieg z własną podstroną, która odpowiada na pytania i pracuje na SEO.",
      },
      {
        title: "Zespół i sprzęt",
        text: "Sylwetki lekarzy i zaplecze gabinetu opisane rzeczowo, tak jak pozwalają przepisy.",
      },
    ],
    note: "Strony lekarzy dentystów projektujemy jako informacyjne, zgodnie z art. 14 ustawy o zawodach lekarza i lekarza dentysty.",
  },
  {
    slug: "psychologia",
    forWho: "dla psychologów i psychoterapeutów",
    name: "Psycholodzy i psychoterapeuci",
    short: "Gabinety psychologiczne, psychoterapia, terapia par i dzieci.",
    icon: Brain,
    lead: "Do psychologa trudno zadzwonić. Strona musi zrobić pierwszy krok za pacjenta: uspokoić, wyjaśnić, jak wygląda konsultacja, i pozwolić umówić się bez rozmowy telefonicznej.",
    patientQuestions: [
      "Jak wygląda pierwsza wizyta i czy muszę się do niej przygotować?",
      "W jakim nurcie pracuje terapeuta i czy to coś zmienia?",
      "Czy mogę umówić się online, bez dzwonienia?",
    ],
    features: [
      {
        title: "Spokojny, ciepły design",
        text: "Stonowane kolory, dużo powietrza, język bez żargonu. Strona, na której łatwiej odetchnąć.",
      },
      {
        title: "Rezerwacja online",
        text: "Integracja z kalendarzem (np. Booksy, ZnanyLekarz, Calendly) - pacjent wybiera termin sam.",
      },
      {
        title: "Sesje online i stacjonarne",
        text: "Jasny podział form pracy, cen i zasad odwoływania wizyt.",
      },
      {
        title: "Dyskrecja w formularzach",
        text: "Minimum pól, szyfrowane połączenie i klauzula RODO napisana ludzkim językiem.",
      },
    ],
  },
  {
    slug: "fizjoterapia",
    forWho: "dla fizjoterapeutów",
    name: "Fizjoterapia",
    short: "Gabinety fizjoterapii, rehabilitacja, osteopatia.",
    icon: HandHeart,
    lead: "Pacjent fizjoterapeuty wie, co go boli, ale nie wie, czego potrzebuje. Dobra strona prowadzi od problemu („ból kręgosłupa”, „po zerwaniu ACL”) do konkretnej usługi i terminu.",
    patientQuestions: [
      "Czy potrzebuję skierowania?",
      "Czy pomożecie przy bólu pleców po pracy przy biurku?",
      "Ile wizyt zwykle trwa terapia?",
    ],
    features: [
      {
        title: "Usługi według problemu",
        text: "Nawigacja od dolegliwości, nie od nazw metod - tak, jak pacjenci szukają w Google.",
      },
      {
        title: "Pakiety i karnety",
        text: "Czytelna prezentacja pakietów wizyt i cennika terapii.",
      },
      {
        title: "Lokalne SEO",
        text: "„Fizjoterapeuta + miasto” to jedna z najczęściej wyszukiwanych fraz. Projektujemy pod nią od początku.",
      },
      {
        title: "Wizyty domowe",
        text: "Obszar dojazdu, zasady i osobny formularz zgłoszenia.",
      },
    ],
  },
  {
    slug: "gabinety-lekarskie",
    forWho: "dla gabinetów lekarskich",
    name: "Gabinety lekarskie",
    short:
      "Prywatne praktyki lekarzy specjalistów: ginekolodzy, dermatolodzy, pediatrzy, ortopedzi.",
    icon: Stethoscope,
    lead: "Lekarz w prywatnej praktyce nie może się reklamować, ale może, i powinien - rzetelnie informować. Projektujemy strony, które robią to dobrze: konkretnie, aktualnie i zgodnie z przepisami.",
    patientQuestions: [
      "Jakie badania wykonuje się na miejscu?",
      "Gdzie dokładnie przyjmuje lekarz i w jakie dni?",
      "Jak przygotować się do wizyty?",
    ],
    features: [
      {
        title: "Strona informacyjna, nie reklama",
        text: "Treści zgodne z art. 14 ustawy o zawodach lekarza i lekarza dentysty - bez superlatyw i obietnic efektów.",
      },
      {
        title: "Kilka miejsc przyjęć",
        text: "Harmonogram i mapa dla każdej lokalizacji, jeśli lekarz przyjmuje w kilku gabinetach.",
      },
      {
        title: "Przygotowanie do wizyty",
        text: "Podstrony z instrukcjami dla pacjentów - mniej telefonów, lepiej przygotowane wizyty.",
      },
      {
        title: "Spójność z profilem w Google",
        text: "Dane kontaktowe i godziny zsynchronizowane z wizytówką Google i profilami w serwisach rezerwacyjnych.",
      },
    ],
    note: "Każdą stronę lekarską weryfikujemy pod kątem zakazu reklamy usług lekarskich.",
  },
  {
    slug: "medycyna-estetyczna",
    forWho: "dla klinik medycyny estetycznej",
    name: "Medycyna estetyczna",
    short: "Kliniki medycyny estetycznej i kosmetologii.",
    icon: Sparkles,
    lead: "To branża, w której wygląd strony jest częścią usługi. Pacjentka porównuje kilka klinik naraz - wygrywa ta, która wygląda profesjonalnie i najprościej wyjaśnia zabieg.",
    patientQuestions: [
      "Ile trwa rekonwalescencja po zabiegu?",
      "Kto wykonuje zabieg - lekarz czy kosmetolog?",
      "Ile to kosztuje i czy są przeciwwskazania?",
    ],
    features: [
      {
        title: "Estetyka premium",
        text: "Dopracowana typografia, zdjęcia i detale, które budują poczucie jakości.",
      },
      {
        title: "Karty zabiegów",
        text: "Wskazania, przeciwwskazania, przebieg, rekonwalescencja i cena w jednym, powtarzalnym układzie.",
      },
      {
        title: "Kwalifikacje zespołu",
        text: "Jasna informacja, kto wykonuje który zabieg - ważne dla zaufania i dla przepisów.",
      },
      {
        title: "Gotowa pod kampanie",
        text: "Landing page’e pod konkretne zabiegi i sezonowe kampanie w social media.",
      },
    ],
  },
  {
    slug: "dietetyka",
    forWho: "dla dietetyków",
    name: "Dietetycy",
    short: "Gabinety dietetyczne, dietetyka kliniczna i sportowa.",
    icon: Apple,
    lead: "Dietetyk często pracuje online z pacjentami z całej Polski. Strona to jego gabinet, sklep i wizytówka naraz - musi sprzedawać konsultacje bez wciskania czegokolwiek.",
    patientQuestions: [
      "Jak wygląda współpraca online?",
      "Czy pomagacie przy insulinooporności albo Hashimoto?",
      "Co dostanę po konsultacji?",
    ],
    features: [
      {
        title: "Pakiety współpracy",
        text: "Porównanie pakietów z jasnym zakresem: konsultacje, jadłospisy, kontakt między wizytami.",
      },
      {
        title: "Płatności online",
        text: "Opłacenie konsultacji przy rezerwacji - mniej nieodwołanych wizyt.",
      },
      {
        title: "Blog ekspercki",
        text: "Wygodny system do publikowania artykułów, które ściągają ruch z Google.",
      },
      {
        title: "Zapis na newsletter",
        text: "Integracja z MailerLite lub podobnym narzędziem do budowania własnej listy pacjentów.",
      },
    ],
  },
  {
    slug: "weterynaria",
    forWho: "dla gabinetów weterynaryjnych",
    name: "Weterynaria",
    short: "Przychodnie i gabinety weterynaryjne.",
    icon: Dog,
    lead: "Właściciel zwierzęcia szuka weterynarza w pośpiechu i w stresie. Najważniejsze informacje - godziny, dyżury, telefon, dojazd - muszą być widoczne w trzy sekundy.",
    patientQuestions: [
      "Czy macie dziś dyżur w nocy albo w weekend?",
      "Czy leczycie zwierzęta egzotyczne?",
      "Ile kosztuje szczepienie albo kastracja?",
    ],
    features: [
      {
        title: "Dyżury na pierwszym planie",
        text: "Pasek z aktualnym statusem: otwarte / dyżur / zamknięte, z numerem alarmowym.",
      },
      {
        title: "Usługi według gatunku",
        text: "Psy, koty, zwierzęta egzotyczne - każdy właściciel szybko znajduje swoją ścieżkę.",
      },
      {
        title: "Rezerwacja wizyt",
        text: "Umawianie szczepień i kontroli online, z przypomnieniami.",
      },
      {
        title: "Lokalne SEO",
        text: "Optymalizacja pod frazy typu „weterynarz całodobowy + dzielnica”.",
      },
    ],
  },
  {
    slug: "przychodnie-i-kliniki",
    forWho: "dla przychodni i klinik",
    name: "Przychodnie i kliniki",
    short: "Wielospecjalistyczne centra medyczne, przychodnie, diagnostyka.",
    icon: Building2,
    lead: "Wiele specjalizacji, wielu lekarzy, kilka lokalizacji. Tu strona to już system informacyjny - musi być uporządkowana i łatwa do aktualizowania przez rejestrację.",
    patientQuestions: [
      "Który lekarz przyjmuje w czwartek po południu?",
      "Czy przyjmujecie na NFZ, czy tylko prywatnie?",
      "Jakie badania mogę wykonać bez skierowania?",
    ],
    features: [
      {
        title: "Wyszukiwarka lekarzy",
        text: "Filtrowanie po specjalizacji, lokalizacji i formie wizyty (NFZ / prywatnie).",
      },
      {
        title: "Panel dla rejestracji",
        text: "Wygodny CMS - harmonogramy, cenniki i komunikaty zmienia rejestracja, bez programisty.",
      },
      {
        title: "Dostępność WCAG",
        text: "Strona czytelna dla seniorów i osób z niepełnosprawnościami - zgodna z WCAG 2.1 AA.",
      },
      {
        title: "Integracje",
        text: "Połączenie z systemem rejestracji (np. mMedica, Medfile) lub zewnętrznym kalendarzem.",
      },
    ],
  },
];

export function getIndustry(slug: string) {
  return industries.find((i) => i.slug === slug);
}
