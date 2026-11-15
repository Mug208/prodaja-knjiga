import { ArrowRight, BookOpen, Check, PackageX } from 'lucide-react';
import KoriceKnjige from './KoriceKnjige';
import { formatirajCenu } from '../alatke/format';

// Određuje oznaku i ikonicu na osnovu broja knjiga na stanju
function dohvatiPodatkeOZalihi(zaliha) {

    if (zaliha === 0) {
        return { oznaka: 'Nema na stanju', klasa: 'stock-out', ikonica: PackageX };
    }

    if (zaliha <= 5) {
        return { oznaka: `Još ${zaliha} na stanju`, klasa: 'stock-low', ikonica: BookOpen };
    }

    return { oznaka: 'Na stanju', klasa: 'stock-in', ikonica: Check };
}

function KarticaKnjige({ knjiga, priPorucivanju }) {

    const podaciOZalihi = dohvatiPodatkeOZalihi(knjiga.zaliha);
    const IkonicaZalihe = podaciOZalihi.ikonica;
    const dostupna = knjiga.zaliha > 0;

    return (
        <article className={dostupna ? 'book-card' : 'book-card unavailable'}>

            <div className="book-card-cover">
                <span className="category-tag">{knjiga.kategorija}</span>
                <KoriceKnjige korice={knjiga.korice} />
            </div>

            <div className="book-card-body">

                <div className="book-card-heading">
                    <h3>{knjiga.naslov}</h3>
                    <p className="book-author">{knjiga.autor}</p>
                </div>

                <p className="book-description">{knjiga.opis}</p>

                <div className="book-card-meta">
                    <span className={`stock-badge ${podaciOZalihi.klasa}`}>
                        <IkonicaZalihe size={14} aria-hidden="true" />
                        {podaciOZalihi.oznaka}
                    </span>
                    <span className="sold-count">Prodato: {knjiga.prodato}</span>
                </div>

                <div className="book-card-footer">
                    <strong className="book-price">{formatirajCenu(knjiga.cena)}</strong>
                    <button
                        type="button"
                        className="button button-primary button-small"
                        onClick={() => priPorucivanju(knjiga.id)}
                        disabled={!dostupna}
                    >
                        {dostupna ? 'Naruči' : 'Rasprodato'}
                        {dostupna && <ArrowRight size={16} aria-hidden="true" />}
                    </button>
                </div>

            </div>
        </article>
    );
}

export default KarticaKnjige;
