# laBaroudeuse.cg · traveling words

Sito web di laBaroudeuse.cg, fatto con **Next.js** e pronto per essere pubblicato gratis su **Vercel**.
Lingue incluse: italiano, francese e inglese (selettore IT · FR · EN in alto a destra).

---

## 1. Pubblicare il sito (senza usare git)

Ti servono un account GitHub e un account Vercel (piano gratuito "Hobby").

### A. Crea il repository su GitHub
1. Vai su https://github.com/new
2. Scegli un nome, per esempio `labaroudeuse`.
3. Puoi lasciarlo **Private**. Non spuntare "Add a README" (c'è già nello zip).
4. Clicca **Create repository**.

### B. Carica i file
1. Scompatta lo zip sul computer: ottieni la cartella `labaroudeuse`.
2. Nella pagina del repository appena creato clicca il link **uploading an existing file**
   (oppure **Add file → Upload files**).
3. Apri la cartella `labaroudeuse`, seleziona **tutto il suo contenuto** (non la cartella stessa)
   e trascinalo nella pagina del browser. Le sottocartelle (`app`, `components`, `content`, …) vengono caricate con la loro struttura.
4. In basso clicca **Commit changes**.
5. Controlla che nella pagina principale del repository si vedano `package.json`, `app`, `content`, ecc.
   *Se il tuo computer nasconde il file `.gitignore`, non è un problema: non serve per pubblicare.*

### C. Collega Vercel
1. Vai su https://vercel.com/new e accedi con **Continue with GitHub**.
2. Autorizza Vercel a vedere il repository `labaroudeuse` (puoi dargli accesso solo a quello).
3. Clicca **Import** accanto al repository.
4. Vercel riconosce da solo Next.js: non cambiare nulla e clicca **Deploy**.
5. Dopo un paio di minuti il sito è online su un indirizzo tipo `labaroudeuse.vercel.app`.

### D. Aggiornamenti
Ogni volta che modifichi o carichi un file su GitHub (anche dal browser), Vercel ripubblica il sito da solo in 1–2 minuti.
Non devi fare nessun "push" a mano dal computer.

### E. Il dominio laBaroudeuse.cg (quando vuoi)
In Vercel: progetto → **Settings → Domains** → aggiungi `labaroudeuse.cg` e segui le istruzioni
per impostare i record DNS presso chi ti ha venduto il dominio. Il dominio resta tuo.

---

## 2. Modificare i contenuti

Tutti i contenuti stanno nella cartella **`content/`** e i testi dell'interfaccia in **`messages/`**.
Puoi modificarli direttamente su GitHub: apri il file, clicca la matita ✏️, modifica, poi **Commit changes**.

| File | Cosa contiene |
|---|---|
| `content/countries.json` | Paesi → città → luoghi (con data, storia del disegno e collezione collegata) |
| `content/collections.json` | Le collezioni (numero, tema, descrizione, quale è "in evidenza" in home) |
| `content/products.json` | I prodotti (nome, descrizione, prezzo, immagine, link d'acquisto) |
| `content/shops.json` | I negozi partner per la pagina "Dove trovarmi" (ora vuota) |
| `content/site.json` | Nome, firma, email, Instagram, citazione |
| `messages/it.json`, `fr.json`, `en.json` | Menu, titoli, testi delle pagine in ogni lingua |

Ogni testo tradotto ha questa forma: `{ "it": "...", "fr": "...", "en": "..." }`.
Se una lingua manca, il sito mostra la versione italiana.

**Aggiungere una città**: in `countries.json` copia un blocco città (o un intero Paese) e cambia i valori.
`slug` è la parte dell'indirizzo web (minuscole, senza spazi, es. `vecchia-citta`).
`isoNumeric` è il codice del Paese per la mappa (es. Italia `380`, Spagna `724`, Portogallo `620`, Giappone `392`).
`lat` e `lon` sono le coordinate della città (le trovi su Google Maps).

**Mettere i disegni veri**: carica l'immagine in `public/drawings/` e scrivi il percorso nel campo `"image"`,
per esempio `"image": "/drawings/tallinn.jpg"`. Finché il campo è vuoto si vede un disegno segnaposto.

**Prodotti in vendita**: quando il negozio online sarà pronto, nel campo `"buyUrl"` del prodotto metti il link
alla pagina d'acquisto: il bottone "Presto disponibile" diventa "Acquista".

**Colori**: in `app/globals.css`, in cima, ci sono i colori del marchio (crema, blu polveroso, salvia, terracotta, ocra).

> Attenzione alle virgole e alle virgolette nei file `.json`: se ne manca una, Vercel segnala un errore
> e il sito resta alla versione precedente (non si rompe). Basta correggere e ricaricare.

---

## 3. Struttura del sito

- **Home**: hero, mappa del mondo cliccabile, ultimi viaggi, collezione in evidenza, valori del marchio
- **Il mio taccuino** (`/sketchbook`): processo creativo e pagine dal taccuino
- **I miei viaggi** (`/journeys`): mondo → Paese → città → luogo/disegno → storia → collezione → prodotti
- **Collezioni** (`/collections`): per tema e destinazione
- **Negozio** (`/shop`) con scheda di ogni prodotto
- **Per i negozi** (`/for-shops`): presentazione per professionisti e modulo di richiesta
- **Dove trovarmi** (`/find-a-shop`): elenco dei negozi partner
- **Chi sono** (`/about`)

## 4. Per sviluppatori

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # verifica che tutto compili
```
Next.js 16 (App Router), tutte le pagine generate in statico. Nessun servizio esterno.
