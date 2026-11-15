import Prozor from './Prozor';
import FormaNarudzbine from './FormaNarudzbine';
import UspesnaPorudzbina from './UspesnaPorudzbina';

function ModalPorudzbine({
    knjiga,
    zavrsenaPorudzbina,
    priZatvaranju,
    priSlanju,
    priOtvaranjuIstorije,
}) {

    // Prikaz potvrde kad je porudžbina uspešno poslata
    if (zavrsenaPorudzbina) {
        return (
            <Prozor
                key="porudzbina-uspeh"
                naslov="Porudžbina je primljena"
                podnaslov={`Broj porudžbine: ${zavrsenaPorudzbina.id}`}
                priZatvaranju={priZatvaranju}
            >
                <UspesnaPorudzbina
                    porudzbina={zavrsenaPorudzbina}
                    priZatvaranju={priZatvaranju}
                    priOtvaranjuIstorije={priOtvaranjuIstorije}
                />
            </Prozor>
        );
    }

    // Bez izabrane knjige prozor se ne prikazuje
    if (!knjiga) {
        return null;
    }

    return (
        <Prozor
            key="porudzbina-forma"
            naslov="Naruči knjigu"
            podnaslov="Popuni podatke za dostavu. Plaćanje je pouzećem."
            priZatvaranju={priZatvaranju}
        >
            <FormaNarudzbine
                knjiga={knjiga}
                priSlanju={priSlanju}
                priOtkazivanju={priZatvaranju}
            />
        </Prozor>
    );
}

export default ModalPorudzbine;
