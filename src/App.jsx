import { useState } from 'react';

import Zaglavlje from './komponente/Zaglavlje';
import Uvod from './komponente/Uvod';
import Katalog from './komponente/Katalog';
import KakoNaruciti from './komponente/KakoNaruciti';
import Podnozje from './komponente/Podnozje';
import ModalPorudzbine from './komponente/ModalPorudzbine';
import IstorijaPorudzbina from './komponente/IstorijaPorudzbina';

import knjigePodaci from './podaci/knjige';
import { cenaDostave, besplatnaDostavaOd, stopaPopusta } from './podaci/knjige';
import { normalizujTekst } from './alatke/format';
import './App.css';

function App() {

    const [knjige, setKnjige] = useState(knjigePodaci);
    const [porudzbine, setPorudzbine] = useState([]);
    const [izabranaKnjigaId, setIzabranaKnjigaId] = useState(null);
    const [zavrsenaPorudzbina, setZavrsenaPorudzbina] = useState(null);
    const [istorijaOtvorena, setIstorijaOtvorena] = useState(false);
    const [pretraga, setPretraga] = useState("");
    const [kategorija, setKategorija] = useState("Sve");
    const [sortiranje, setSortiranje] = useState("preporuceno");

    // Knjiga koja je trenutno izabrana za poručivanje
    const izabranaKnjiga =
        knjige.find((knjiga) => knjiga.id === izabranaKnjigaId) || null;

    // Filtriranje i sortiranje knjiga na osnovu pretrage i kategorije
    const prikazaneKnjige = knjige
        .filter((knjiga) => {

            const pojam = normalizujTekst(pretraga.trim());

            const odgovaraPretrazi =
                pojam === "" ||
                normalizujTekst(knjiga.naslov).includes(pojam) ||
                normalizujTekst(knjiga.autor).includes(pojam);

            const odgovaraKategoriji =
                kategorija === "Sve" || knjiga.kategorija === kategorija;

            return odgovaraPretrazi && odgovaraKategoriji;
        })
        .sort((prvaKnjiga, drugaKnjiga) => {

            if (sortiranje === "cena-rastuce") {
                return prvaKnjiga.cena - drugaKnjiga.cena;
            }

            if (sortiranje === "cena-opadajuce") {
                return drugaKnjiga.cena - prvaKnjiga.cena;
            }

            if (sortiranje === "naziv") {
                return prvaKnjiga.naslov.localeCompare(drugaKnjiga.naslov, "sr-Latn");
            }

            return 0;
        });

    // Otvaranje forme za poručivanje izabrane knjige
    function otvoriFormuPorudzbine(idKnjige) {
        setZavrsenaPorudzbina(null);
        setIzabranaKnjigaId(idKnjige);
    }

    // Zatvaranje prozora za poručivanje
    function zatvoriModalPorudzbine() {
        setIzabranaKnjigaId(null);
        setZavrsenaPorudzbina(null);
    }

    // Prihvat porudžbine posle popunjene forme
    function obradiSlanjePorudzbine(podaciForme) {

        const knjiga = knjige.find((stavka) => stavka.id === izabranaKnjigaId);
        const kolicina = Number(podaciForme.kolicina);

        if (!knjiga || kolicina < 1 || kolicina > knjiga.zaliha) {
            return;
        }

        const medjuzbir = knjiga.cena * kolicina;
        const popust = podaciForme.prijavaNaNovosti
            ? Math.round(medjuzbir * stopaPopusta)
            : 0;
        const medjuzbirSaPopustom = medjuzbir - popust;
        const dostava =
            medjuzbirSaPopustom >= besplatnaDostavaOd ? 0 : cenaDostave;

        const porudzbina = {
            id: `LST-${Date.now().toString().slice(-6)}`,
            datum: new Date().toISOString(),
            idKnjige: knjiga.id,
            naslovKnjige: knjiga.naslov,
            autorKnjige: knjiga.autor,
            korice: knjiga.korice,
            kolicina: kolicina,
            cenaPoKomadu: knjiga.cena,
            medjuzbir: medjuzbir,
            popust: popust,
            dostava: dostava,
            ukupno: medjuzbirSaPopustom + dostava,
            kupac: {
                ime: podaciForme.ime.trim(),
                email: podaciForme.email.trim(),
                telefon: podaciForme.telefon.trim(),
                adresa: podaciForme.adresa.trim(),
                grad: podaciForme.grad.trim(),
                postanskiBroj: podaciForme.postanskiBroj.trim()
            },
            prijavaNaNovosti: podaciForme.prijavaNaNovosti,
            status: "Primljeno"
        };

        // Smanjenje zalihe i povećanje broja prodatih primeraka
        const azuriraneKnjige = knjige.map((stavka) => {

            if (stavka.id === knjiga.id) {
                return {
                    ...stavka,
                    zaliha: stavka.zaliha - kolicina,
                    prodato: stavka.prodato + kolicina
                };
            }

            return stavka;
        });

        setKnjige(azuriraneKnjige);

        // Nova porudžbina se dodaje na početak liste
        setPorudzbine([porudzbina, ...porudzbine]);

        setIzabranaKnjigaId(null);
        setZavrsenaPorudzbina(porudzbina);
    }

    // Otvaranje istorije porudžbina
    function otvoriIstoriju() {
        zatvoriModalPorudzbine();
        setIstorijaOtvorena(true);
    }

    // Povratak na sve knjige bez filtera
    function resetujFiltere() {
        setPretraga("");
        setKategorija("Sve");
        setSortiranje("preporuceno");
    }

    return (
        <div className="app">
            <Zaglavlje
                brojPorudzbina={porudzbine.length}
                priOtvaranjuIstorije={otvoriIstoriju}
            />

            <main>
                <Uvod />

                <Katalog
                    knjige={prikazaneKnjige}
                    ukupanBrojKnjiga={knjige.length}
                    pretraga={pretraga}
                    kategorija={kategorija}
                    sortiranje={sortiranje}
                    priPromeniPretrage={setPretraga}
                    priPromeniKategorije={setKategorija}
                    priPromeniSortiranja={setSortiranje}
                    priResetovanjuFiltera={resetujFiltere}
                    priPorucivanju={otvoriFormuPorudzbine}
                />

                <KakoNaruciti />
            </main>

            <Podnozje />

            <ModalPorudzbine
                knjiga={izabranaKnjiga}
                zavrsenaPorudzbina={zavrsenaPorudzbina}
                priZatvaranju={zatvoriModalPorudzbine}
                priSlanju={obradiSlanjePorudzbine}
                priOtvaranjuIstorije={otvoriIstoriju}
            />

            <IstorijaPorudzbina
                otvoreno={istorijaOtvorena}
                porudzbine={porudzbine}
                priZatvaranju={() => setIstorijaOtvorena(false)}
            />
        </div>
    );
}

export default App;
