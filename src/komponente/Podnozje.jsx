import { Leaf } from 'lucide-react';

// Godina za prikaz u podnožju
const tekucaGodina = new Date().getFullYear();

function Podnozje() {

    return (
        <footer className="site-footer">
            <div className="container footer-inner">

                <a className="brand footer-brand" href="#pocetna">
                    <span className="brand-mark" aria-hidden="true">
                        <Leaf size={20} strokeWidth={2.2} />
                    </span>
                    <span className="brand-text">List.</span>
                </a>

                <nav className="footer-nav" aria-label="Navigacija u podnožju">
                    <a href="#pocetna">Početna</a>
                    <a href="#knjige">Knjige</a>
                    <a href="#kako-naruciti">Kako naručiti</a>
                </nav>

                <p className="footer-note">
                    © {tekucaGodina} List knjižara. Školski React projekat.
                </p>

            </div>
        </footer>
    );
}

export default Podnozje;
