# Incantatio

Skin e script del forum **Incantatio** (incantatiogdr.forumfree.it), un GDR play by forum di Harry Potter
nella Gran Bretagna magica del **1986**: cinque anni dopo la caduta di Tu-Sai-Chi, con personaggi originali,
tra Hogwarts, Londra magica, il Ministero, i villaggi magici e il mondo babbano. Si seguono, piu' o meno,
i grandi eventi del canone. Sistema di gioco: **W.A.N.D.S. – Wands & Wizards**, adattamento fan di Harry Potter
per la 5e (Murphen44, GM Binder, non ufficiale).

Il motore (barra in alto, pannelli, il Baule con piu' personaggi per account, "Chi scrive?", Tocca a te,
calendario delle giocate, schede, profilo, il Camino) deriva da quello di Excelsior e di Oltre la Foschia;
identita' grafica, homepage, scheda e funzioni magiche sono nuove.

## File

| File | Cosa contiene | Dove viene caricato |
|---|---|---|
| `inc-boot.js` | Avvio: dati salvati, tema Nox/Lumos, ingresso riservato (il muro di mattoni che si apre) | Riquadro "in cima", per primo |
| `inc.css` | Tutta la grafica del forum (Nox e Lumos), homepage compresa | Riquadro "in cima" |
| `inc.js` | Tutti gli script | Riquadro "in cima" |
| `forumfree/` | Il codice da incollare nei riquadri di ForumFree e in "Colori e stili" | — |

`forumfree/colori-e-stili.css` e' una base di emergenza: vale solo se i file di GitHub non arrivano e
nelle pagine di errore, dove ForumFree non carica i riquadri HTML.

## L'identita'

- **Nox** (notte, predefinito): verde bottiglia quasi nero, carta da parati vittoriana a righe, ottone e
  pergamena; il verde della Metropolvere e' l'unica luce viva. **Lumos** (giorno): pergamena e inchiostro.
  Il pulsante con la bacchetta, in alto a destra, accende e spegne la luce.
- La barra in alto ha una bacchetta lunga quanto lo schermo, con la punta che brilla.
- I gruppi di sezioni sono **insegne appese**, come nelle vie magiche; le sezioni sono **fotografie magiche**
  (seppia verde a riposo, a colori e in movimento quando le guardi).
- I ritratti stanno in **cornici d'oro ad arco**, come i quadri dello scalone, e si muovono appena.
- Caratteri: Libre Caslon Display (titoli), Libre Caslon Text (racconto), Spectral (testo), Josefin Sans
  (etichette), Courier Prime (timbri e date), Pinyon Script (qualche firma).
- Foto da Unsplash; castello, cometa, clessidre, bacchetta, sigilli e simboli delle case sono disegnati in codice.

## La homepage

La volta stellata con la cometa del 1986 e il castello sul lago; l'**Almanacco** (la data di gioco, con la
fase della luna vera di quel giorno, il trimestre e il cielo sopra Hogsmeade); le **clessidre delle Case**
(i punti si cambiano nel riquadro homepage, attributo `data-inc-cup`); la gufiera; le ultime attivita'; le
**impronte** di chi e' online; lo staff; i nuovi ritratti.

La data di gioco e' quella di oggi, quarant'anni fa (`data-inc-years="40"` nel riquadro homepage).

## Le schede

Una scheda e' il primo messaggio di una discussione in Schede approvate (o in revisione), con righe
`Campo: valore`. Campi letti: Nome, Ritratto, Casa, Ruolo, Anno, Occupazione, Sangue, Età, Residenza,
Soprannome, Stile, Scuola di magia, Background, Livello, PF, CA, Forza, Destrezza, Costituzione,
Intelligenza, Saggezza, Carisma, Competenze, Talenti, Bacchetta (legno, nucleo, lunghezza, flessibilita'),
Patronus, Molliccio, Amortentia, Corruzione, Citazione, Volto, Interpretato da, Moodboard.
Parti del racconto (in grassetto): Aspetto, Carattere, Storia, Magia, Legami, Moodboard.

Il bonus di competenza si calcola dal livello; l'anno di scuola degli studenti si ricava dal livello se
manca il campo Anno (tabella di W.A.N.D.S.); la corruzione mostra il suo grado (Puro di cuore, Pragmatico,
Subdolo, Spietato, Ignobile).

Ogni account puo' avere fino a **6 personaggi** (`pgLimit` in `WG_CONFIG`). Le case stanno in `inc.js`
(blocco `VILL`: nome, iniziale, colore, simbolo originale); le sezioni in `WG_CONFIG.sections`.

## Aggiornare

I file arrivano al forum tramite jsDelivr con il codice di un commit fisso (per esempio `@1a2b3c...`).
Una modifica qui diventa visibile sul forum solo quando si scrive il codice del nuovo commit nel riquadro
"in cima" di ForumFree (tre volte, piu' una per inc-boot.js).

## Regole

- Solo codice: niente immagini o file pesanti in questo progetto.
- Niente password, chiavi o dati privati: il progetto e' pubblico.
- Le pubblicita' e i crediti di ForumFree non vengono toccati.
- Niente stemmi o loghi ufficiali: i simboli delle case sono disegni originali.
- Nessun testo dei libri o del manuale copiato: tutto e' scritto con parole nostre.
- Foto da Unsplash (licenza Unsplash).

Codice di Skylark. Tutti i diritti riservati.
