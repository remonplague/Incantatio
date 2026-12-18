# Incantatio

Skin e script del forum **Incantatio** (incantatiogdr.forumfree.it), GDR play by forum di Harry Potter
ambientato nella Gran Bretagna magica del 1986, con personaggi originali e il sistema **W.A.N.D.S.**
(*Wands & Wizards*, adattamento 5e di Murphen44).

## "Il Pensatoio" (cartella `pensatoio/`)

La skin rifatta dal prototipo (remonplague/Prototipi, `incantatio-pensatoio`): bianco e nero con un solo rosso,
la home è un Pensatoio con dieci ampolle, ognuna un ricordo del forum (il castello, la Gazzetta, posta e camino,
la Mappa del Malandrino, lo Schedario, ritratti e Coppa, il Cappello, l'archivio, il Compendio).
Le sezioni di gioco hanno porte e scene, le discussioni di gioco l'ordine dei turni, i dadi e la busta per rispondere;
le schede diventano il fascicolo del Ministero. In fondo a ogni pagina: forum partner, crediti, piè di pagina
di ForumFree e, per ultimo, "Ti potrebbero interessare".

- `pensatoio/pz-boot.js`: tema (Nox/Lumos) e ingresso riservato a chi ha un account.
- `pensatoio/pz.css`, `pensatoio/pz.js`: grafica e script (il motore della v10 più l'app del prototipo).
- I dati del Compendio restano in `inc-data.js`, nella cartella principale.
- I forum partner si scrivono nel riquadro "in fondo" (`forumfree/4-in-fondo.html`).
- Per tornare alla v10 "Il Castello vivo" basta rimettere `forumfree/1-in-cima-v10.html` nel riquadro "in cima".

## v5 "Inchiostro"

Tutto il forum come una gazzetta magica in bianco e nero: testata gotica, filetti tipografici, fotografie
che si muovono piano come quelle dei maghi. Due edizioni: **Nox** (inchiostro chiaro su nero, predefinita)
e **Lumos** (inchiostro nero su carta), si cambia con la bacchetta nella barra di navigazione.

- **Homepage**: tre colonne uguali in testa (Dalla Gufiera, il Camino con la tagboard, Ultime attività),
  la prima pagina con il censimento, la Sala dei Trofei con le targhe e la Coppa delle Case a clessidre,
  la carta dei luoghi di gioco.
- **Schedario**: le schede in revisione stanno nella sezione stessa; sotto ci sono Approvate, Cimitero e PNG.
  Il registro dei personaggi (con filtri) e la panoramica a destra sono nella pagina dello Schedario.
- **Con chi entri?**: entrando in una sezione di gioco si sceglie il personaggio; i post di gioco cominciano
  con il codice `[pg:NUMERO]` (il numero della scheda), che la skin nasconde mostrando il ritratto.
- **Cercasi**: legami platonici, romantici, famiglia, nemici e rivali, impaginati come piccoli annunci.
- **Compendio**: incantesimi, pozioni, erbologia, bestiario, razze e doni, mercato. Sono discussioni del
  Manuale che contengono il segno `#compendio:nome`; i dati stanno in `inc-data.js`.

## v6 "Inchiostro e candela" e v7 "Gli strumenti della redazione"

La gazzetta diventa calda: la scrivania al lume di candela (Nox) o la carta ingiallita del mattino (Lumos),
oro antico per ornamenti e numeri, foto virate al seppia. Poi gli strumenti, tutti disegnati per Incantatio:

- **La barra del Ministero** (al posto del menu di ForumFree): data del 1986, luna, ora nelle Highlands,
  Gufi (posta), Discussioni, Avvisi, Pannello, Albo e il tuo account con i tuoi personaggi.
- **I segnalibri**: le linguette sul bordo destro, una per sezione e una per ogni regione di gioco (I-V),
  più il taccuino, l'archivio, Nox/Lumos e "torna su".
- **Il taccuino**: *Tocca a te* (le giocate in cui il prossimo turno è di un tuo personaggio, calcolato
  dall'ordine dei post e dal codice `[pg:N]`), le giocate in attesa degli altri e i tuoi personaggi.
- **Il giro**: in ogni giocata, la striscia con l'ordine dei personaggi e a chi tocca.
- **L'archivio**: la ricerca su personaggi, compendio, luoghi e titoli delle discussioni.
- **Il bollettino** (al posto delle statistiche): chi c'è adesso, chi è passato nelle ultime 24 ore,
  la redazione, i numeri della gazzetta.
- **La tessera** (profilo), **l'albo degli iscritti**, **chi c'è al castello**, **la posta** (Messenger)
  e **il fascicolo** (pannello utente) ridisegnati; le finestre di ForumFree (notifiche) prendono la carta.

## File

| File | Cosa contiene | Dove viene caricato |
|---|---|---|
| `inc-boot.js` | Avvio: tema Nox/Lumos e ingresso riservato (il muro di mattoni) | Riquadro "in cima", per primo |
| `inc.css` | Tutta la grafica | Riquadro "in cima" |
| `inc-data.js` | Il compendio: incantesimi, pozioni, piante, creature, razze, botteghe | Riquadro "in cima" |
| `inc.js` | Il motore | Riquadro "in cima" |
| `forumfree/` | Il codice dei riquadri HTML di ForumFree e la base di emergenza di "Colori e stili" | — |

Nel riquadro "in cima" l'oggetto `window.INC` indica le discussioni del compendio (`COMP`), il modello di
scheda (`MODELLO`) e i prestavolti (`PRESTAVOLTI`). Il riquadro della homepage contiene i testi della prima
pagina, della Gufiera, delle targhe e i punti delle Case.

## La scheda

Il primo messaggio di una discussione nello Schedario, con righe `Campo: valore` e parti del racconto in
grassetto su righe proprie (`[b]Aspetto[/b]`, `[b]Carattere[/b]`, `[b]Storia[/b]`, `[b]Magia[/b]`,
`[b]Legami[/b]`). Campi letti: Nome, Ritratto, Soprannome, Casa, Ruolo, Anno, Occupazione, Sangue, Età,
Nascita, Morte, Residenza, Stile, Scuola di magia, Background, Livello, PF, CA, Forza, Destrezza,
Costituzione, Intelligenza, Saggezza, Carisma, Competenze, Talenti, Doni, Razza, Bacchetta, Patronus,
Molliccio, Amortentia, Corruzione, Borsellino, Inventario, Citazione, Volto, Interpretato da, Moodboard.

Le descrizioni del compendio sono riassunti in italiano scritti per il forum; per le regole complete vale
il manuale originale di W.A.N.D.S. Harry Potter è © J.K. Rowling e Warner Bros.: gioco amatoriale senza
scopo di lucro.
