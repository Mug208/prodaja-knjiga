import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

function Prozor({
    naslov,
    podnaslov,
    priZatvaranju,
    children: sadrzaj,
    sirok = false,
}) {

    const refPanela = useRef(null);

    useEffect(() => {
        // Zabrani skrolovanje stranice dok je prozor otvoren
        const prethodnoPrelivanje = document.body.style.overflow;
        document.body.style.overflow = 'hidden';

        // Zatvori prozor tasterom Escape
        function obradiPritisakTastera(dogadjaj) {
            if (dogadjaj.key === 'Escape') {
                priZatvaranju();
            }
        }

        document.addEventListener('keydown', obradiPritisakTastera);

        // Postavi fokus na prvo polje forme prilikom otvaranja
        const prvoPolje = refPanela.current?.querySelector('input, select, textarea');
        prvoPolje?.focus({ preventScroll: true });

        return () => {
            document.body.style.overflow = prethodnoPrelivanje;
            document.removeEventListener('keydown', obradiPritisakTastera);
        };
    }, [priZatvaranju]);

    // Klik na tamnu pozadinu takođe zatvara prozor
    function klikNaPozadinu(dogadjaj) {
        if (dogadjaj.target === dogadjaj.currentTarget) {
            priZatvaranju();
        }
    }

    return (
        <div className="modal-overlay" onMouseDown={klikNaPozadinu}>
            <div
                className={sirok ? 'modal-panel modal-wide' : 'modal-panel'}
                role="dialog"
                aria-modal="true"
                aria-labelledby="naslov-prozora"
                ref={refPanela}
            >
                <div className="modal-header">
                    <div>
                        <h2 id="naslov-prozora">{naslov}</h2>
                        {podnaslov && <p className="modal-subtitle">{podnaslov}</p>}
                    </div>
                    <button
                        type="button"
                        className="icon-button"
                        onClick={priZatvaranju}
                        aria-label="Zatvori prozor"
                    >
                        <X size={20} aria-hidden="true" />
                    </button>
                </div>
                <div className="modal-body">{sadrzaj}</div>
            </div>
        </div>
    );
}

export default Prozor;
