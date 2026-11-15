import { ArrowDown, ArrowRight, Leaf, PackageCheck, Truck } from 'lucide-react';
import KoriceKnjige from './KoriceKnjige';

function Uvod() {
    return (
        <section className="hero" id="pocetna">
            <div className="container hero-grid">

                <div className="hero-copy">
                    <p className="eyebrow">
                        <Leaf size={15} aria-hidden="true" />
                        Mala knjižara, velike priče
                    </p>
                    <h1>
                        Priče koje ostaju <em>uz tebe.</em>
                    </h1>
                    <p className="hero-lead">
                        Pažljivo birani klasici i savremeni naslovi. Izaberi knjigu,
                        naruči za par klikova i sačekaj je na svojoj adresi.
                    </p>

                    <div className="hero-actions">
                        <a className="button button-primary" href="#knjige">
                            Istraži knjige
                            <ArrowDown size={18} aria-hidden="true" />
                        </a>
                        <a className="button button-ghost" href="#kako-naruciti">
                            Kako naručiti
                            <ArrowRight size={18} aria-hidden="true" />
                        </a>
                    </div>

                    <ul className="hero-perks" aria-label="Prednosti kupovine">
                        <li>
                            <Truck size={17} aria-hidden="true" />
                            Dostava na adresu
                        </li>
                        <li>
                            <PackageCheck size={17} aria-hidden="true" />
                            Plaćanje pouzećem
                        </li>
                    </ul>
                </div>

                {/* Ukrasna ilustracija sa knjigama, čitači ekrana je preskaču */}
                <div className="hero-art" aria-hidden="true">
                    <div className="hero-sun" />
                    <div className="hero-leaf hero-leaf-one">
                        <Leaf size={64} strokeWidth={1.4} />
                    </div>
                    <div className="hero-leaf hero-leaf-two">
                        <Leaf size={42} strokeWidth={1.4} />
                    </div>
                    <div className="hero-book hero-book-back">
                        <KoriceKnjige korice="gorski-vijenac" />
                    </div>
                    <div className="hero-book hero-book-mid">
                        <KoriceKnjige korice="na-drini-cuprija" />
                    </div>
                    <div className="hero-book hero-book-front">
                        <KoriceKnjige korice="mali-princ" />
                    </div>
                    <div className="hero-sticker">
                        <span className="sticker-value">10%</span>
                        <span className="sticker-text">popusta uz prijavu na novosti</span>
                    </div>
                </div>

            </div>
        </section>
    );
}

export default Uvod;
