// Boje i tekstovi koriča za svaku knjigu
const stiloviKorica = {
    'mali-princ': {
        pozadina: '#f4d35e',
        hrbat: '#d9b93f',
        mastilo: '#1f4d3a',
        naglasak: '#e8795a',
        naslov: ['MALI', 'PRINC'],
        autor: 'A. D. SENT EGZIPERI',
    },
    'na-drini-cuprija': {
        pozadina: '#1f4d3a',
        hrbat: '#153729',
        mastilo: '#f7f1df',
        naglasak: '#7fb3d5',
        naslov: ['NA DRINI', 'ĆUPRIJA'],
        autor: 'IVO ANDRIĆ',
    },
    'dervis-i-smrt': {
        pozadina: '#e8795a',
        hrbat: '#c9603f',
        mastilo: '#243029',
        naglasak: '#f4d35e',
        naslov: ['DERVIŠ', 'I SMRT'],
        autor: 'MEŠA SELIMOVIĆ',
    },
    'gorski-vijenac': {
        pozadina: '#7fb3d5',
        hrbat: '#5d92b5',
        mastilo: '#173f31',
        naglasak: '#f7f1df',
        naslov: ['GORSKI', 'VIJENAC'],
        autor: 'P. P. NJEGOŠ',
    },
    'necista-krv': {
        pozadina: '#f7f1df',
        hrbat: '#ddd2b8',
        mastilo: '#1f4d3a',
        naglasak: '#c94f4f',
        naslov: ['NEČISTA', 'KRV'],
        autor: 'BORISAV STANKOVIĆ',
    },
    'basta-pepeo': {
        pozadina: '#dce8d8',
        hrbat: '#b9cdb2',
        mastilo: '#1f4d3a',
        naglasak: '#e8795a',
        naslov: ['BAŠTA,', 'PEPEO'],
        autor: 'DANILO KIŠ',
    },
};

// Crtež na koricama za svaku knjigu
function IlustracijaKorica({ korice, naglasak, mastilo }) {

    switch (korice) {
        case 'mali-princ':
            return (
                <g>
                    <circle cx="120" cy="205" r="46" fill={naglasak} />
                    <circle cx="104" cy="192" r="7" fill={mastilo} opacity="0.25" />
                    <circle cx="135" cy="218" r="10" fill={mastilo} opacity="0.2" />
                    <path d="M120 148l4 10 11 1-8 7 2 11-9-6-9 6 2-11-8-7 11-1z" fill={mastilo} />
                    <path d="M70 160l3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1z" fill={mastilo} opacity="0.7" />
                    <path d="M172 172l2 5 6 1-4 4 1 6-5-3-5 3 1-6-4-4 6-1z" fill={mastilo} opacity="0.7" />
                </g>
            );
        case 'na-drini-cuprija':
            return (
                <g>
                    <path d="M40 226h160v18H40z" fill={naglasak} />
                    <path d="M40 210h160v12H40z" fill={mastilo} opacity="0.9" />
                    <path d="M52 222a18 18 0 0 1 36 0zM102 222a18 18 0 0 1 36 0zM152 222a18 18 0 0 1 36 0z" fill={naglasak} />
                    <path d="M40 252c20-8 40 8 60 0s40 8 60 0 40 8 40 0" fill="none" stroke={naglasak} strokeWidth="4" strokeLinecap="round" />
                    <circle cx="168" cy="160" r="16" fill={naglasak} />
                </g>
            );
        case 'dervis-i-smrt':
            return (
                <g>
                    <path d="M70 260v-70a50 50 0 0 1 100 0v70z" fill={mastilo} />
                    <path d="M86 260v-62a34 34 0 0 1 68 0v62z" fill={naglasak} />
                    <circle cx="150" cy="158" r="14" fill={naglasak} />
                    <path d="M158 150a14 14 0 1 0 0 16 11 11 0 0 1 0-16z" fill={mastilo} />
                </g>
            );
        case 'gorski-vijenac':
            return (
                <g>
                    <circle cx="160" cy="160" r="18" fill={naglasak} />
                    <path d="M36 260l52-84 34 50 26-36 56 70z" fill={mastilo} />
                    <path d="M88 176l14 22-14 8-12-10z" fill={naglasak} />
                    <path d="M148 190l12 18-14 6-10-8z" fill={naglasak} />
                </g>
            );
        case 'necista-krv':
            return (
                <g>
                    <path d="M120 260v-70" stroke={mastilo} strokeWidth="5" strokeLinecap="round" />
                    <path d="M120 214c-18-4-28-16-26-30 16 0 26 12 26 30zM120 228c18-4 28-16 26-30-16 0-26 12-26 30z" fill={mastilo} />
                    <circle cx="120" cy="176" r="18" fill={naglasak} />
                    <circle cx="102" cy="164" r="14" fill={naglasak} />
                    <circle cx="138" cy="164" r="14" fill={naglasak} />
                    <circle cx="108" cy="188" r="14" fill={naglasak} />
                    <circle cx="132" cy="188" r="14" fill={naglasak} />
                    <circle cx="120" cy="176" r="7" fill={mastilo} />
                </g>
            );
        case 'basta-pepeo':
            return (
                <g>
                    <path d="M120 260v-80" stroke={mastilo} strokeWidth="6" strokeLinecap="round" />
                    <path d="M120 210l-26-24M120 224l28-26" stroke={mastilo} strokeWidth="5" strokeLinecap="round" />
                    <circle cx="94" cy="176" r="22" fill={mastilo} />
                    <circle cx="120" cy="158" r="26" fill={mastilo} />
                    <circle cx="148" cy="178" r="22" fill={mastilo} />
                    <circle cx="108" cy="196" r="18" fill={naglasak} />
                    <circle cx="138" cy="198" r="16" fill={naglasak} />
                    <path d="M70 258h100" stroke={mastilo} strokeWidth="4" strokeLinecap="round" opacity="0.5" />
                </g>
            );
        default:
            return null;
    }
}

function KoriceKnjige({ korice, dodatnaKlasa = '' }) {

    const stil = stiloviKorica[korice] || stiloviKorica['mali-princ'];

    return (
        <svg
            className={`book-cover ${dodatnaKlasa}`}
            viewBox="0 0 240 320"
            role="img"
            aria-label={`Korice knjige ${stil.naslov.join(' ')}`}
            xmlns="http://www.w3.org/2000/svg"
        >
            <rect x="8" y="10" width="224" height="304" rx="6" fill="#1d2a22" opacity="0.18" />
            <rect x="4" y="4" width="224" height="304" rx="6" fill={stil.pozadina} />
            <rect x="4" y="4" width="18" height="304" rx="6" fill={stil.hrbat} />
            <rect x="20" y="4" width="3" height="304" fill={stil.mastilo} opacity="0.12" />
            <text
                x="124"
                y="64"
                textAnchor="middle"
                fill={stil.mastilo}
                fontFamily="'Fraunces Variable', Georgia, serif"
                fontSize="27"
                fontWeight="700"
                letterSpacing="0.5"
            >
                {stil.naslov.map((red, indeks) => (
                    <tspan key={red} x="124" dy={indeks === 0 ? 0 : 30}>
                        {red}
                    </tspan>
                ))}
            </text>
            <text
                x="124"
                y="124"
                textAnchor="middle"
                fill={stil.mastilo}
                fontFamily="'DM Sans Variable', Arial, sans-serif"
                fontSize="10"
                fontWeight="600"
                letterSpacing="1.4"
                opacity="0.85"
            >
                {stil.autor}
            </text>
            <IlustracijaKorica
                korice={korice}
                naglasak={stil.naglasak}
                mastilo={stil.mastilo}
            />
            <rect x="4" y="4" width="224" height="304" rx="6" fill="none" stroke={stil.mastilo} strokeOpacity="0.12" />
        </svg>
    );
}

export default KoriceKnjige;
