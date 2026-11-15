import { ArrowRight, ClipboardList, Leaf, PackageCheck, Search } from 'lucide-react';

// Koraci za naručivanje knjige
const koraci = [
    {
        broj: '01',
        ikonica: Search,
        naslov: 'Izaberi knjigu',
        opis: 'Pregledaj policu, proveri cenu i zalihu, pa klikni na dugme Naruči.',
    },
    {
        broj: '02',
        ikonica: ClipboardList,
        naslov: 'Popuni formu',
        opis: 'Unesi podatke za dostavu. Ako želiš, prijavi se na novosti i dobij 10% popusta.',
    },
    {
        broj: '03',
        ikonica: PackageCheck,
        naslov: 'Porudžbina je primljena',
        opis: 'Aplikacija odmah smanjuje zalihu, povećava broj prodatih knjiga i čuva porudžbinu.',
    },
];

function KakoNaruciti() {

    return (
        <section className="how section" id="kako-naruciti">
            <div className="container">

                <div className="section-heading">
                    <div>
                        <p className="eyebrow">Jednostavno kao listanje</p>
                        <h2>Kako naručiti</h2>
                    </div>
                </div>

                <div className="steps-grid">
                    {koraci.map((korak) => {

                        const Ikonica = korak.ikonica;

                        return (
                            <article className="step-card" key={korak.broj}>
                                <span className="step-number">{korak.broj}</span>
                                <span className="step-icon" aria-hidden="true">
                                    <Ikonica size={24} />
                                </span>
                                <h3>{korak.naslov}</h3>
                                <p>{korak.opis}</p>
                            </article>
                        );
                    })}
                </div>

                <aside className="discount-banner">
                    <span className="discount-icon" aria-hidden="true">
                        <Leaf size={28} />
                    </span>
                    <div>
                        <h3>Mali podsticaj za čitanje</h3>
                        <p>
                            U formi za porudžbinu označi prijavu na novosti i cena knjiga se
                            smanjuje za 10%. Preko 3.000 RSD dostava je besplatna.
                        </p>
                    </div>
                    <a className="button button-dark" href="#knjige">
                        Izaberi knjigu
                        <ArrowRight size={17} aria-hidden="true" />
                    </a>
                </aside>

            </div>
        </section>
    );
}

export default KakoNaruciti;
