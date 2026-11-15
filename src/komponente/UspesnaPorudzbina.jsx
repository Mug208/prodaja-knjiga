import { Check, MapPin, ReceiptText } from 'lucide-react';
import KoriceKnjige from './KoriceKnjige';
import { formatirajCenu } from '../alatke/format';

function UspesnaPorudzbina({ porudzbina, priZatvaranju, priOtvaranjuIstorije }) {

    return (
        <div className="order-success">
            <div className="success-icon" aria-hidden="true">
                <Check size={30} strokeWidth={2.5} />
            </div>
            <h3>Porudžbina je primljena</h3>
            <p className="success-lead">
                Hvala, {porudzbina.kupac.ime.split(' ')[0]}. Knjiga je spremna za slanje.
            </p>

            <div className="success-card">
                <div className="success-book">
                    <KoriceKnjige
                        korice={porudzbina.korice}
                        dodatnaKlasa="summary-cover"
                    />
                    <div>
                        <h4>{porudzbina.naslovKnjige}</h4>
                        <p className="book-author">{porudzbina.autorKnjige}</p>
                        <p>Količina: {porudzbina.kolicina}</p>
                    </div>
                </div>

                <dl className="success-details">
                    <div>
                        <dt>
                            <ReceiptText size={15} aria-hidden="true" />
                            Broj porudžbine
                        </dt>
                        <dd>{porudzbina.id}</dd>
                    </div>
                    <div>
                        <dt>
                            <MapPin size={15} aria-hidden="true" />
                            Adresa
                        </dt>
                        <dd>
                            {porudzbina.kupac.adresa}, {porudzbina.kupac.postanskiBroj}{' '}
                            {porudzbina.kupac.grad}
                        </dd>
                    </div>
                    {porudzbina.popust > 0 && (
                        <div>
                            <dt>Popust</dt>
                            <dd>-{formatirajCenu(porudzbina.popust)}</dd>
                        </div>
                    )}
                    <div>
                        <dt>Dostava</dt>
                        <dd>{porudzbina.dostava === 0 ? 'Besplatno' : formatirajCenu(porudzbina.dostava)}</dd>
                    </div>
                    <div className="success-total">
                        <dt>Za plaćanje</dt>
                        <dd>{formatirajCenu(porudzbina.ukupno)}</dd>
                    </div>
                </dl>
            </div>

            <p className="success-note">
                Zaliha je ažurirana. Porudžbinu možeš da pogledaš u sekciji Porudžbine.
            </p>

            <div className="form-actions">
                <button type="button" className="button button-ghost" onClick={priOtvaranjuIstorije}>
                    Moje porudžbine
                </button>
                <button type="button" className="button button-primary" onClick={priZatvaranju}>
                    Nastavi kupovinu
                </button>
            </div>
        </div>
    );
}

export default UspesnaPorudzbina;
