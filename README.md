# Prodaja knjiga(W.I.P.)

Školski React projekat: mala knjižara sa pretragom, filtriranjem, poručivanjem i istorijom porudžbina.

## Pokretanje projekta

```bash
npm install
npm run dev
```

## Struktura projekta

```
src/
  App.jsx              glavna komponenta sa stanjem cele aplikacije
  main.jsx             ulazna tačka React aplikacije
  podaci/knjige.js     podaci o knjigama, kategorijama i pravilima dostave
  alatke/format.js     pomoćne funkcije za cene, datume i pretragu
  komponente/
    Zaglavlje.jsx      gornja traka sa navigacijom i dugmetom za porudžbine
    Uvod.jsx           uvodna sekcija sa ilustracijom knjiga
    Katalog.jsx        pretraga, kategorije, sortiranje i spisak knjiga
    SpisakKnjiga.jsx   mreža kartica knjiga
    KarticaKnjige.jsx  jedna kartica sa cenom, zalihom i dugmetom Naruči
    KoriceKnjige.jsx   crtež korica knjige u obliku SVG slike
    KakoNaruciti.jsx   sekcija sa objašnjenjem koraka poručivanja
    Podnozje.jsx       podnožje stranice
    Prozor.jsx         iskačući prozor (modal) sa zatvaranjem na Escape
    FormaNarudzbine.jsx  forma sa količinom, podacima za dostavu i obračunom cene
    ModalPorudzbine.jsx  povezuje formu i potvrdu uspešne porudžbine
    UspesnaPorudzbina.jsx  prikaz posle potvrđene porudžbine
    IstorijaPorudzbina.jsx  spisak svih porudžbina
```

## Funkcionalnosti

- Pretraga knjiga po naslovu i autoru, radi i bez naših slova (š, č, đ)
- Filtriranje po kategorijama i sortiranje po ceni ili naslovu
- Poručivanje sa ograničenjem količine na raspoloživu zalihu
- Automatski obračun popusta (10% uz prijavu na novosti) i dostave
- Ažuriranje zalihe i broja prodatih primeraka posle porudžbine
- Istorija porudžbina sa datumom, adresom i ukupnom cenom
- Iskačući prozori se zatvaraju tasterom Escape ili klikom na pozadinu
