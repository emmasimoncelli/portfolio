# Portfolio di Emma Simoncelli — istruzioni per Claude Code

Sito statico del portfolio di Emma Simoncelli, graphic designer (Riccione).
Online su GitHub Pages: https://emmasimoncelli.github.io/portfolio/ (repository `emmasimoncelli/portfolio`, ramo `main`).

## Come lavorare con Emma
- Parla in **italiano**, in modo semplice. Emma è una designer, non una programmatrice: spiega cosa hai fatto senza gergo tecnico.
- Le domande falle sempre **a risposta multipla**.
- Cambia **solo** quello che Emma chiede. "Troppi spazi" vuol dire ridurre i margini, non cambiare i colori.
- **Testi dei progetti**: li ha scritti Emma, vanno usati parola per parola. Se serve cambiarli, proponi prima il testo nuovo e aspetta il suo ok.
- **Proposte grafiche nuove**: mostrale prima (screenshot o anteprima locale) e pubblica solo dopo il suo ok.
- **Non eliminare mai niente** dalle cartelle di Emma sul suo computer e chiedi sempre il consenso prima di toccare file suoi.
- Foto di Emma: chiedi prima di modificarla.
- Dopo ogni modifica approvata: commit e `git push` su `main` (GitHub Pages pubblica da solo in 1-2 minuti).

## Regole del sito
- Responsive obbligatorio: ogni immagine mostra il soggetto intero, il testo non si sovrappone mai alle immagini.
- Le animazioni partono **sempre**, anche con "Riduci movimento" attivo (scelta di Emma).
- Il sito si apre sempre dall'inizio: niente `#progetti` negli indirizzi. I link "Progetti/CV/Contatti" dalle pagine progetto salvano la destinazione in `sessionStorage('vai')` (`progetti`, `percorso`, `contatti`) e portano a `index.html` pulito.
- Menu in alto (testata e barra che ricompare): Progetti · CV · Contatti. "CV" porta al catalogo CV (`#percorso`).
- Niente numero di telefono di Emma sul sito.
- Tutte le pagine progetto sono coordinate: testata con titolo, breve descrizione, riga info, pulsante "Approfondisci +", sotto le immagini del progetto, poi le sezioni (etichetta + testo + immagini), in fondo "Progetto successivo".
- Tema chiaro di base (#EEF0F2, testo #141414) con interruttore chiaro/scuro (classe `scuro` su `<html>`, salvato in `localStorage('tema')`).
- Viola del sito: stella #8C5CFF; barra che ricompare scorrendo in su #4B1F8F; catalogo CV dorsi #4B1F8F, contenuto aperto #6236C4.

## Fonti e diciture (da rispettare)
- **Underground**: "Pub a San Marino" (MAI "cliente reale" né "amico"). Logo 2025, sito web 2026: riga info "Pub a San Marino · 2025–2026 · Logo e sito web". Emma ha fatto anche il web design del sito del pub: https://emmasimoncelli.github.io/underground/ (repository separato).
- **Mind**: centro estetico e olistico, sempre "Mind" con la maiuscola, NON nominare la proprietaria. Riga info "Centro estetico e olistico · 2026 · Logo, linee guida e sito web". Emma ha fatto anche il sito (https://emmasimoncelli.github.io/mind/) e le linee guida del brand (https://emmasimoncelli.github.io/mind-brand/); i file originali sono in `~/Desktop/Progetti/Centro Mind`.
- **Acito** ed **Edicola 518**: progetti universitari con Marco Bruni e Riccardo Giordani, Laboratorio di comunicazione 3, UniRSM, A.A. 2024-2025, prof.ssa Lucia Roscini con Sara Guazzarini. Il temporary store di Edicola 518 c'è stato davvero (21 febbraio 2025).
- **Leave the Spikes to the Punks**: workshop con Antonio Colomboni.

## Struttura dei file
| File | Cosa contiene |
|---|---|
| `index.html` | About me: caricamento con stella, nastro di anteprime animate e trascinabili, foto, testo, indice progetti, catalogo CV (Work, Education, Software, Skills), contatti |
| `underground.html` | Underground (brand identity & web design): in testata due video di navigazione finta del sito vero del pub dentro computer e telefono (niente "clicca per provarlo", scelta di Emma; mai pittogramma e scritta insieme), "Visita il sito" in versione grande (classe `grande7`), pittogramma col ghiaccio che gira nel bicchiere (clic = gira più forte), lettering tra griglia dei moduli e neon, testo del sito con "Visita il sito", "Le icone" del sito (giochi e cane: solo "La base" e "Il neon", niente griglie, scelta di Emma; si muovono al passaggio), foto "Nel locale". Tracciati originali del logo (Loghi/SVG) nella classe JavaScript |
| `tesi.html` | Let's stop trying to make all the edges smooth (tesi, editorial) |
| `mind.html` | Mind (brand identity & web design): pittogramma in grana che respira, logo che diventa pittogramma, 16 icone, colori, foto prima/dopo, due video di navigazione finta del sito dentro gli schermi (partono quando arrivano in vista) e "Visita il sito" grande (`grande7`), linee guida NON navigabili nella pagina (scelta di Emma): solo il mazzo di pagine che si sfogliano da sole, senza sfondo né pulsante (il link è nel testo sopra), biglietto che si gira. I riquadri colorati (pittogramma in alto, logo, icone, colori) arrivano ai bordi dello schermo (classe `pienoM`) |
| `grani.js` | Motore della grana di Mind (copiato dalle linee guida di Mind, con le animazioni sempre attive) e tracciati originali di logo e pittogramma. Usato da `mind.html` e dal nastro in `index.html` |
| `mind-icone.js` | Le 16 icone di Mind con i tracciati originali di Emma (copia di `Centro Mind/Brand guidelines/icone.js`) |
| `leave-the-spikes.html` | Leave the Spikes to the Punks (poster) |
| `acito.html` | Acito (editorial) |
| `edicola518.html` | Edicola 518 (poster design & visuals) |
| `dc.js` | Piccolo motore che fa funzionare le pagine (vedi sotto) |
| `a/` | Immagini e video, con nomi in codice. `a/ELENCO.md` dice da quale file originale viene ciascuno e dove è usato |
| `Emma_Simoncelli_CV.pdf` | Il CV di Emma, scaricabile da "Scarica il CV" (prima riga dei contatti, in viola). Copia di `Portfolio/Emma_Simoncelli_CV.pdf`: se Emma aggiorna il CV, ricopiarlo qui |
| `favicon.svg`, `favicon-180.png`, `og.png` | Icona e immagine di condivisione |

Ordine dei progetti (indice e "Progetto successivo"): Underground → Tesi → Mind → Leave the Spikes → Acito → Edicola 518 → di nuovo Underground.

## Com'è fatto il codice
Le pagine sono nate da una tela di design e poi esportate. Ogni pagina `.html` contiene:
- un blocco `<style>` con tutto il CSS della pagina;
- un template con segnaposto `{{nome}}` e cicli `<sc-for>`;
- una classe `Component extends DCLogic` con lo stato (`this.state`), i dati (liste di immagini, testi dell'indice ecc.) e `renderVals()` che restituisce i valori per il template e avvia le animazioni.
`dc.js` legge il template, lo riempie con i valori e lo ridisegna quando cambia lo stato (`this.setState(...)`).

Quindi: i testi fissi e il CSS si cambiano direttamente nell'HTML; liste e dati (indice progetti, foto dei nastri, voci del CV) stanno nella classe JavaScript in fondo alla pagina.

## Video dei siti negli schermi
Sono registrati dal sito vero con Chrome senza finestra (cursore finto, clic e scorrimento automatici), 30 fotogrammi al secondo, H.264 senza audio: computer 1440×900/1600×1000, telefono 600×1298. Se il sito di Underground o di Mind cambia, vanno registrati di nuovo e sostituiti in `a/` (e in `a/ELENCO.md`).

## Anteprima in locale
```
python3 -m http.server 8000
```
poi apri http://localhost:8000/ (e per esempio http://localhost:8000/underground.html). Controlla sempre sia la larghezza da computer sia quella da telefono (circa 390 px) prima di pubblicare.

## Pubblicare
```
git add -A
git commit -m "descrizione breve in italiano"
git push origin main
```
