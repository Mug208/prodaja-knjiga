import { useState } from 'react';
import { Minus, Plus, ShieldCheck, Truck } from 'lucide-react';
import KoriceKnjige from './KoriceKnjige';
import { cenaDostave, besplatnaDostavaOd, stopaPopusta } from '../podaci/knjige';
import { formatirajCenu } from '../alatke/format';

// Provera popunjenosti forme, vraća objekat sa porukama o greškama
function proveriFormu(podaciForme) {

    const greske = {};

    if (podaciForme.ime.trim().length < 2) {
        greske.ime = 'Unesi ime i prezime.';
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(podaciForme.email.trim())) {
        greske.email = 'Unesi ispravnu email adresu.';
    }

    if (podaciForme.telefon.replace(/\D/g, '').length < 6) {
        greske.telefon = 'Unesi ispravan broj telefona.';
    }

    if (podaciForme.adresa.trim().length < 5) {
        greske.adresa = 'Unesi ulicu i broj.';
    }

    if (podaciForme.grad.trim().length < 2) {
        greske.grad = 'Unesi grad.';
    }

    if (!/^\d{5}$/.test(podaciForme.postanskiBroj.trim())) {
        greske.postanskiBroj = 'Poštanski broj ima 5 cifara.';
    }

    return greske;
}

function FormaNarudzbine({ knjiga, priSlanju, priOtkazivanju }) {

    const [ime, setIme] = useState('');
    const [email, setEmail] = useState('');
    const [telefon, setTelefon] = useState('');
    const [adresa, setAdresa] = useState('');
    const [grad, setGrad] = useState('');
    const [postanskiBroj, setPostanskiBroj] = useState('');
    const [kolicina, setKolicina] = useState(1);
    const [prijavaNaNovosti, setPrijavaNaNovosti] = useState(false);
    const [greske, setGreske] = useState({});

    // Brisanje poruke o grešci kad korisnik počne da ispravlja polje
    function obrisiGresku(nazivPolja) {
        setGreske({ ...greske, [nazivPolja]: undefined });
    }

    // Povećanje i smanjenje količine, ograničeno zalihom knjige
    function promeniKolicinu(izmena) {
        const novaKolicina = Math.min(
            knjiga.zaliha,
            Math.max(1, kolicina + izmena),
        );
        setKolicina(novaKolicina);
    }

    // Slanje forme, greške se prikazuju ispod polja
    function obradiSlanje(dogadjaj) {

        dogadjaj.preventDefault();

        const podaciForme = {
            ime: ime,
            email: email,
            telefon: telefon,
            adresa: adresa,
            grad: grad,
            postanskiBroj: postanskiBroj,
            kolicina: kolicina,
            prijavaNaNovosti: prijavaNaNovosti
        };

        const noveGreske = proveriFormu(podaciForme);

        if (Object.keys(noveGreske).length > 0) {
            setGreske(noveGreske);
            return;
        }

        priSlanju(podaciForme);
    }

    // Obračun cene koji se odmah ažurira sa promenom forme
    const medjuzbir = knjiga.cena * kolicina;
    const popust = prijavaNaNovosti
        ? Math.round(medjuzbir * stopaPopusta)
        : 0;
    const medjuzbirSaPopustom = medjuzbir - popust;
    const dostava =
        medjuzbirSaPopustom >= besplatnaDostavaOd ? 0 : cenaDostave;
    const ukupno = medjuzbirSaPopustom + dostava;

    return (
        <form className="order-form" onSubmit={obradiSlanje} noValidate>

            <div className="order-book-summary">
                <KoriceKnjige
                    korice={knjiga.korice}
                    dodatnaKlasa="summary-cover"
                />
                <div>
                    <p className="summary-category">{knjiga.kategorija}</p>
                    <h3>{knjiga.naslov}</h3>
                    <p className="book-author">{knjiga.autor}</p>
                    <p className="summary-stock">Na stanju: {knjiga.zaliha}</p>
                </div>
            </div>

            <div className="quantity-row">
                <span className="field-label" id="oznaka-kolicine">
                    Količina
                </span>
                <div
                    className="quantity-stepper"
                    role="group"
                    aria-labelledby="oznaka-kolicine"
                >
                    <button
                        type="button"
                        className="icon-button"
                        onClick={() => promeniKolicinu(-1)}
                        disabled={kolicina <= 1}
                        aria-label="Smanji količinu"
                    >
                        <Minus size={16} aria-hidden="true" />
                    </button>
                    <output>{kolicina}</output>
                    <button
                        type="button"
                        className="icon-button"
                        onClick={() => promeniKolicinu(1)}
                        disabled={kolicina >= knjiga.zaliha}
                        aria-label="Povećaj količinu"
                    >
                        <Plus size={16} aria-hidden="true" />
                    </button>
                </div>
            </div>

            <fieldset className="form-fieldset">
                <legend>Podaci za dostavu</legend>

                <div className="form-grid">

                    <div className="form-field form-field-wide">
                        <label htmlFor="forma-ime">Ime i prezime</label>
                        <input
                            id="forma-ime"
                            type="text"
                            autoComplete="name"
                            placeholder="Na primer: Milica Petrović"
                            value={ime}
                            onChange={(dogadjaj) => {
                                setIme(dogadjaj.target.value);
                                obrisiGresku('ime');
                            }}
                            aria-invalid={Boolean(greske.ime)}
                            aria-describedby={greske.ime ? 'greska-ime' : undefined}
                        />
                        {greske.ime && (
                            <p className="field-error" id="greska-ime">
                                {greske.ime}
                            </p>
                        )}
                    </div>

                    <div className="form-field">
                        <label htmlFor="forma-email">Email adresa</label>
                        <input
                            id="forma-email"
                            type="email"
                            autoComplete="email"
                            placeholder="milica@primer.com"
                            value={email}
                            onChange={(dogadjaj) => {
                                setEmail(dogadjaj.target.value);
                                obrisiGresku('email');
                            }}
                            aria-invalid={Boolean(greske.email)}
                            aria-describedby={greske.email ? 'greska-email' : undefined}
                        />
                        {greske.email && (
                            <p className="field-error" id="greska-email">
                                {greske.email}
                            </p>
                        )}
                    </div>

                    <div className="form-field">
                        <label htmlFor="forma-telefon">Telefon</label>
                        <input
                            id="forma-telefon"
                            type="tel"
                            autoComplete="tel"
                            placeholder="064 123 4567"
                            value={telefon}
                            onChange={(dogadjaj) => {
                                setTelefon(dogadjaj.target.value);
                                obrisiGresku('telefon');
                            }}
                            aria-invalid={Boolean(greske.telefon)}
                            aria-describedby={greske.telefon ? 'greska-telefon' : undefined}
                        />
                        {greske.telefon && (
                            <p className="field-error" id="greska-telefon">
                                {greske.telefon}
                            </p>
                        )}
                    </div>

                    <div className="form-field form-field-wide">
                        <label htmlFor="forma-adresa">Ulica i broj</label>
                        <input
                            id="forma-adresa"
                            type="text"
                            autoComplete="street-address"
                            placeholder="Na primer: Knez Mihailova 12"
                            value={adresa}
                            onChange={(dogadjaj) => {
                                setAdresa(dogadjaj.target.value);
                                obrisiGresku('adresa');
                            }}
                            aria-invalid={Boolean(greske.adresa)}
                            aria-describedby={greske.adresa ? 'greska-adresa' : undefined}
                        />
                        {greske.adresa && (
                            <p className="field-error" id="greska-adresa">
                                {greske.adresa}
                            </p>
                        )}
                    </div>

                    <div className="form-field">
                        <label htmlFor="forma-grad">Grad</label>
                        <input
                            id="forma-grad"
                            type="text"
                            autoComplete="address-level2"
                            placeholder="Beograd"
                            value={grad}
                            onChange={(dogadjaj) => {
                                setGrad(dogadjaj.target.value);
                                obrisiGresku('grad');
                            }}
                            aria-invalid={Boolean(greske.grad)}
                            aria-describedby={greske.grad ? 'greska-grad' : undefined}
                        />
                        {greske.grad && (
                            <p className="field-error" id="greska-grad">
                                {greske.grad}
                            </p>
                        )}
                    </div>

                    <div className="form-field">
                        <label htmlFor="forma-posta">Poštanski broj</label>
                        <input
                            id="forma-posta"
                            type="text"
                            inputMode="numeric"
                            autoComplete="postal-code"
                            placeholder="11000"
                            maxLength={5}
                            value={postanskiBroj}
                            onChange={(dogadjaj) => {
                                setPostanskiBroj(dogadjaj.target.value);
                                obrisiGresku('postanskiBroj');
                            }}
                            aria-invalid={Boolean(greske.postanskiBroj)}
                            aria-describedby={greske.postanskiBroj ? 'greska-posta' : undefined}
                        />
                        {greske.postanskiBroj && (
                            <p className="field-error" id="greska-posta">
                                {greske.postanskiBroj}
                            </p>
                        )}
                    </div>

                </div>
            </fieldset>

            <label className="newsletter-option">
                <input
                    type="checkbox"
                    checked={prijavaNaNovosti}
                    onChange={(dogadjaj) => setPrijavaNaNovosti(dogadjaj.target.checked)}
                />
                <span>
                    <strong>Prijavi me na novosti i obračunaj 10% popusta.</strong>
                    <small>
                        Povremeno šaljemo preporuke za knjige. Odjava je moguća u svakom
                        trenutku.
                    </small>
                </span>
            </label>

            <div className="order-totals" aria-live="polite">
                <div>
                    <span>Knjige ({kolicina})</span>
                    <span>{formatirajCenu(medjuzbir)}</span>
                </div>
                {popust > 0 && (
                    <div className="discount-line">
                        <span>Popust za novosti</span>
                        <span>-{formatirajCenu(popust)}</span>
                    </div>
                )}
                <div>
                    <span>Dostava</span>
                    <span>{dostava === 0 ? 'Besplatno' : formatirajCenu(dostava)}</span>
                </div>
                <div className="total-line">
                    <span>Za plaćanje</span>
                    <strong>{formatirajCenu(ukupno)}</strong>
                </div>
            </div>

            <div className="form-assurances">
                <span>
                    <Truck size={16} aria-hidden="true" />
                    Dostava 1 do 3 radna dana
                </span>
                <span>
                    <ShieldCheck size={16} aria-hidden="true" />
                    Plaćanje pouzećem
                </span>
            </div>

            <div className="form-actions">
                <button type="button" className="button button-ghost" onClick={priOtkazivanju}>
                    Otkaži
                </button>
                <button type="submit" className="button button-primary">
                    Potvrdi porudžbinu
                </button>
            </div>

        </form>
    );
}

export default FormaNarudzbine;
