// Osnovni podaci o knjigama, kategorijama i pravilima dostave.

const knjige = [
    {
        id: "mali-princ",
        naslov: "Mali princ",
        autor: "Antoan de Sent Egziperi",
        kategorija: "Klasici",
        cena: 990,
        zaliha: 12,
        prodato: 24,
        korice: "mali-princ",
        opis: "Mala knjiga o velikim stvarima: prijateljstvu, ljubavi i tome šta je zaista važno."
    },
    {
        id: "na-drini-cuprija",
        naslov: "Na Drini ćuprija",
        autor: "Ivo Andrić",
        kategorija: "Klasici",
        cena: 1290,
        zaliha: 7,
        prodato: 31,
        korice: "na-drini-cuprija",
        opis: "Priča o mostu, ljudima i vremenu koje prolazi, ispričana Andrićevim mirnim glasom."
    },
    {
        id: "dervis-i-smrt",
        naslov: "Derviš i smrt",
        autor: "Meša Selimović",
        kategorija: "Savremeno",
        cena: 1490,
        zaliha: 5,
        prodato: 18,
        korice: "dervis-i-smrt",
        opis: "Snažna priča o čoveku, veri i izborima koji ostaju sa nama dugo posle poslednje stranice."
    },
    {
        id: "gorski-vijenac",
        naslov: "Gorski vijenac",
        autor: "Petar II Petrović Njegoš",
        kategorija: "Poezija",
        cena: 890,
        zaliha: 9,
        prodato: 15,
        korice: "gorski-vijenac",
        opis: "Jedan od najvažnijih pesničkih tekstova naše književnosti, u pažljivo opremljenom izdanju."
    },
    {
        id: "necista-krv",
        naslov: "Nečista krv",
        autor: "Borisav Stanković",
        kategorija: "Klasici",
        cena: 1190,
        zaliha: 4,
        prodato: 12,
        korice: "necista-krv",
        opis: "Roman o strasti, slobodi i sudbini jedne žene, klasik koji ne prestaje da uzdrma."
    },
    {
        id: "basta-pepeo",
        naslov: "Bašta, pepeo",
        autor: "Danilo Kiš",
        kategorija: "Savremeno",
        cena: 1390,
        zaliha: 0,
        prodato: 27,
        korice: "basta-pepeo",
        opis: "Dečje sećanje, porodica i nestali svet, ispisani jezikom koji ostaje u mislima."
    }
];

// Kategorije za filtriranje knjiga
const kategorije = ["Sve", "Klasici", "Poezija", "Savremeno"];

// Pravila dostave i popusta
const cenaDostave = 300;
const besplatnaDostavaOd = 3000;
const stopaPopusta = 0.1;

export default knjige;
export { kategorije, cenaDostave, besplatnaDostavaOd, stopaPopusta };
