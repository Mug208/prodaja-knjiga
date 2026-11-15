import { useState } from 'react';
import { Leaf, ShoppingBag } from 'lucide-react';

// Veze u glavnoj navigaciji
const veze = [
    { identifikator: 'pocetna', naziv: 'Početna', adresa: '#pocetna' },
    { identifikator: 'knjige', naziv: 'Knjige', adresa: '#knjige' },
    { identifikator: 'kako-naruciti', naziv: 'Kako naručiti', adresa: '#kako-naruciti' },
];

function Zaglavlje({ brojPorudzbina, priOtvaranjuIstorije }) {

    const [aktivnaVeza, postaviAktivnuVezu] = useState('pocetna');

    return (
        <header className="site-header">
            <div className="container header-inner">

                <a
                    className="brand"
                    href="#pocetna"
                    onClick={() => postaviAktivnuVezu('pocetna')}
                    aria-label="List knjižara, početna"
                >
                    <span className="brand-mark" aria-hidden="true">
                        <Leaf size={22} strokeWidth={2.2} />
                    </span>
                    <span className="brand-text">
                        List<span className="brand-dot">.</span>
                    </span>
                </a>

                <nav className="main-nav" aria-label="Glavna navigacija">
                    {veze.map((veza) => (
                        <a
                            key={veza.identifikator}
                            href={veza.adresa}
                            className={aktivnaVeza === veza.identifikator ? 'nav-link active' : 'nav-link'}
                            onClick={() => postaviAktivnuVezu(veza.identifikator)}
                        >
                            {veza.naziv}
                        </a>
                    ))}
                </nav>

                <button
                    type="button"
                    className="orders-button"
                    onClick={priOtvaranjuIstorije}
                    aria-label={`Porudžbine, ukupno ${brojPorudzbina}`}
                >
                    <ShoppingBag size={18} aria-hidden="true" />
                    <span>Porudžbine</span>
                    <span className="order-count">
                        {brojPorudzbina}
                    </span>
                </button>

            </div>
        </header>
    );
}

export default Zaglavlje;
