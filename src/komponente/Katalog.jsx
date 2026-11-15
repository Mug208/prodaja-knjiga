import { Search, SlidersHorizontal, X } from 'lucide-react';
import SpisakKnjiga from './SpisakKnjiga';
import { kategorije } from '../podaci/knjige';

function Katalog({
    knjige,
    ukupanBrojKnjiga,
    pretraga,
    kategorija,
    sortiranje,
    priPromeniPretrage,
    priPromeniKategorije,
    priPromeniSortiranja,
    priResetovanjuFiltera,
    priPorucivanju,
}) {
    return (
        <section className="catalog section" id="knjige">
            <div className="container">

                <div className="section-heading">
                    <div>
                        <p className="eyebrow">Naša polica</p>
                        <h2>Knjige koje vredi imati</h2>
                    </div>
                    <p className="section-note">
                        Prikazano {knjige.length} od {ukupanBrojKnjiga} knjiga
                    </p>
                </div>

                {/* Polje za pretragu i izbor sortiranja */}
                <div className="catalog-toolbar">
                    <div className="search-field">
                        <Search size={18} aria-hidden="true" />
                        <label className="sr-only" htmlFor="pretraga-knjiga">
                            Pretraži knjige
                        </label>
                        <input
                            id="pretraga-knjiga"
                            type="search"
                            placeholder="Pretraži po naslovu ili autoru"
                            value={pretraga}
                            onChange={(dogadjaj) => priPromeniPretrage(dogadjaj.target.value)}
                        />
                        {pretraga && (
                            <button
                                type="button"
                                className="search-clear"
                                onClick={() => priPromeniPretrage('')}
                                aria-label="Obriši pretragu"
                            >
                                <X size={16} aria-hidden="true" />
                            </button>
                        )}
                    </div>

                    <div className="sort-field">
                        <SlidersHorizontal size={17} aria-hidden="true" />
                        <label className="sr-only" htmlFor="sortiranje-knjiga">
                            Sortiraj knjige
                        </label>
                        <select
                            id="sortiranje-knjiga"
                            value={sortiranje}
                            onChange={(dogadjaj) => priPromeniSortiranja(dogadjaj.target.value)}
                        >
                            <option value="preporuceno">Preporučeno</option>
                            <option value="cena-rastuce">Cena: niža prvo</option>
                            <option value="cena-opadajuce">Cena: viša prvo</option>
                            <option value="naziv">Naslov: A do Š</option>
                        </select>
                    </div>
                </div>

                {/* Dugmad za izbor kategorije */}
                <div className="category-pills" role="group" aria-label="Kategorije knjiga">
                    {kategorije.map((stavka) => (
                        <button
                            key={stavka}
                            type="button"
                            className={kategorija === stavka ? 'pill active' : 'pill'}
                            onClick={() => priPromeniKategorije(stavka)}
                            aria-pressed={kategorija === stavka}
                        >
                            {stavka}
                        </button>
                    ))}
                </div>

                {knjige.length > 0 ? (
                    <SpisakKnjiga knjige={knjige} priPorucivanju={priPorucivanju} />
                ) : (
                    <div className="empty-state">
                        <Search size={32} aria-hidden="true" />
                        <h3>Nema rezultata</h3>
                        <p>Probaj drugi naslov, autora ili kategoriju.</p>
                        <button type="button" className="button button-secondary" onClick={priResetovanjuFiltera}>
                            Prikaži sve knjige
                        </button>
                    </div>
                )}

            </div>
        </section>
    );
}

export default Katalog;
