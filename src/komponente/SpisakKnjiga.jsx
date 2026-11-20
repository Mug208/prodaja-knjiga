import KarticaKnjige from './KarticaKnjige';

function SpisakKnjiga({ knjige, priPorucivanju }) {

    return (
        <div className="book-grid">

            {}
            {knjige.map((knjiga) => (
                <KarticaKnjige
                    key={knjiga.id}
                    knjiga={knjiga}
                    priPorucivanju={priPorucivanju}
                />
            ))}

        </div>
    );
}

export default SpisakKnjiga;
