// Pomoćne funkcije za oblikovanje cena, datuma i pretrage.

// Oblikuje broj u obliku "1.290 RSD"
const formatCene = new Intl.NumberFormat("sr-Latn-RS", {
    maximumFractionDigits: 0
});

// Oblikuje datum u obliku "27.10.2026. 15:13"
const formatDatuma = new Intl.DateTimeFormat("sr-Latn-RS", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
});

export function formatirajCenu(vrednost) {
    return `${formatCene.format(vrednost)} RSD`;
}

export function formatirajDatum(vrednost) {
    return formatDatuma.format(new Date(vrednost));
}

// Uklanja naša slova (š, č, đ i slično) da pretraga radi i bez dijakritika
export function normalizujTekst(vrednost) {
    return vrednost
        .toLowerCase()
        .replaceAll("đ", "d")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
}
