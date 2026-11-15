import { PackageOpen } from 'lucide-react';
import Prozor from './Prozor';
import KoriceKnjige from './KoriceKnjige';
import { formatirajDatum, formatirajCenu } from '../alatke/format';

function IstorijaPorudzbina({ otvoreno, porudzbine, priZatvaranju }) {

    // Istorija se ne prikazuje dok je prozor zatvoren
    if (!otvoreno) {
        return null;
    }

    return (
        <Prozor
            naslov="Moje porudžbine"
            podnaslov={
                porudzbine.length === 0
                    ? 'Još uvek nema porudžbina.'
                    : `Ukupno porudžbina: ${porudzbine.length}`
            }
            priZatvaranju={priZatvaranju}
            sirok
        >
            {porudzbine.length === 0 ? (
                <div className="empty-state">
                    <PackageOpen size={34} aria-hidden="true" />
                    <h3>Korpa je još prazna</h3>
                    <p>Kada naručiš knjigu, ovde će se pojaviti detalji porudžbine.</p>
                    <a className="button button-primary" href="#knjige" onClick={priZatvaranju}>
                        Idi na knjige
                    </a>
                </div>
            ) : (
                <ul className="order-history-list">
                    {porudzbine.map((porudzbina) => (
                        <li className="order-history-item" key={porudzbina.id}>
                            <KoriceKnjige
                                korice={porudzbina.korice}
                                dodatnaKlasa="history-cover"
                            />
                            <div className="history-main">
                                <div className="history-topline">
                                    <span className="order-id">{porudzbina.id}</span>
                                    <span className="status-badge">{porudzbina.status}</span>
                                </div>
                                <h3>{porudzbina.naslovKnjige}</h3>
                                <p className="book-author">{porudzbina.autorKnjige}</p>
                                <p className="history-meta">
                                    {formatirajDatum(porudzbina.datum)} | Količina: {porudzbina.kolicina}
                                </p>
                                <p className="history-address">
                                    {porudzbina.kupac.adresa}, {porudzbina.kupac.postanskiBroj}{' '}
                                    {porudzbina.kupac.grad}
                                </p>
                                {porudzbina.prijavaNaNovosti && (
                                    <p className="history-discount">
                                        Prijavljeno na novosti, popust {formatirajCenu(porudzbina.popust)}
                                    </p>
                                )}
                            </div>
                            <strong className="history-total">{formatirajCenu(porudzbina.ukupno)}</strong>
                        </li>
                    ))}
                </ul>
            )}
        </Prozor>
    );
}

export default IstorijaPorudzbina;
