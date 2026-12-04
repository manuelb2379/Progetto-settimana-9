# Netflix in React
 
![React](https://img.shields.io/badge/React-19.3.1-61DAFB?logo=react&logoColor=white&labelColor=555)
![Vite](https://img.shields.io/badge/Vite-8.4.1-646CFF?logo=vite&logoColor=white&labelColor=555)
![React Bootstrap](https://img.shields.io/badge/React%20Bootstrap-2.10.10-41E0FD?logo=reactbootstrap&logoColor=white&labelColor=555)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3.9-7952B3?logo=bootstrap&logoColor=white&labelColor=555)
![Bootstrap Icons](https://img.shields.io/badge/Bootstrap%20Icons-1.13.1-7952B3?logo=bootstrap&logoColor=white&labelColor=555)
![OMDb](https://img.shields.io/badge/OMDb-API-F5C518?labelColor=555)
![Strive](https://img.shields.io/badge/Strive-Comments%20API-E50914?labelColor=555)
 
Clone della home page di Netflix realizzato in React. I film arrivano da The Open Movie Database (OMDb),
le recensioni dall'API Comments di striveschool. Si possono cercare film per titolo, aprire una modale
con trama e recensioni, lasciare un voto e salvare i film preferiti.
 
## Funzionalità
 
Legenda: ✅ fatto · ❌ non fatto
 
### Base – Richieste della traccia
 
- ✅ App React creata con Vite, home page divisa in componenti (navbar, intestazione, gallerie, footer)
- ✅ 3 gallerie di film di saghe: **Harry Potter**, **Avengers** e **Star Wars**
- ✅ Ogni galleria fa la fetch da OMDb al caricamento del componente (`componentDidMount`)
- ✅ L'array dei film viene preso dalla proprietà `Search` della risposta
- ✅ [EXTRA] Loader (Spinner) durante il caricamento di ogni galleria
- ✅ [EXTRA] Gestione errori con Alert, separata per ogni galleria: se una fallisce le altre restano visibili
 
### Indicazioni del docente
 
**Header**
- ✅ Navbar finta: link Home, TV Shows, Movies, Recently Added, My List
- ✅ 3 icone finte in alto a destra (KIDS, notifiche, profilo)
- ✅ Barra di ricerca per titolo funzionante (parte con Invio)
- ✅ Intestazione "TV Shows" con menu Genres che non filtra
- ✅ Icone griglia grande e piccola non funzionanti
 
**Footer**
- ✅ Icone social e link senza hover
- ✅ Unico elemento con hover: il pulsante Service Code, che al click non fa niente
 
**Card**
- ✅ Transition all'hover con `transform: scale(1.2)`, senza ombra
- ✅ Al click si apre la modale del film
 
**Modale**
- ✅ Recensione con testo e voto, che compare subito nella lista senza ricaricare
- ✅ Eliminazione delle recensioni già presenti
- ✅ Grafica libera: tema scuro, poster, titolo e anno
 
### Aggiunte personali (non richieste dalla traccia)
 
**Modale**
- ✅ Trama del film presa da OMDb con una seconda richiesta (`i=` con l'id del film)
- ✅ Voto con 5 stelle cliccabili e numero accanto, al posto della select
- ✅ Media dei voti con una barra per ogni voto da 5 a 1, riempita in percentuale
- ✅ Conferma di eliminazione con messaggio rosso sotto la recensione (Conferma / Annulla)
- ✅ Per ogni recensione: autore e da quanto tempo è stata scritta ("3 ore fa"), data esatta all'hover
- ✅ Layout responsive: poster a sinistra da 768px, piccolo e sopra le recensioni su telefono
 
**Preferiti**
- ✅ Cuore in alto a destra sulla card (compare all'hover) e accanto all'anno nella modale
- ✅ Cuore vuoto per aggiungere, cuore pieno rosso se il film è già tra i preferiti
- ✅ Pagina My List dalla navbar con tutti i preferiti; togliendo il cuore il film sparisce
- ✅ Preferiti salvati in `localStorage`, restano dopo il refresh
 
**Ricerca**
- ✅ Tutti i risultati di OMDb, 10 alla volta, con il bottone "Mostra altri" e il totale dei film trovati
- ✅ Ultime 3 ricerche salvate come etichette: il testo rifà la ricerca, la X la elimina
- ✅ Ritorno alla home da logo, link Home o svuotando il campo di ricerca
- ✅ Nessuna richiesta a ogni lettera: la ricerca parte solo con Invio
 
**Altro**
- ✅ Riquadro grigio con titolo e messaggio per i film senza copertina o con l'immagine non più disponibile
- ✅ Richieste annullate con `AbortController` se una galleria sparisce prima della risposta
- ✅ Animazioni disattivate per chi ha attivato "riduci movimento" nel sistema (`prefers-reduced-motion`)
 
## Struttura del progetto
 
    public/
    src/
    ├── assets/
    │   └── netflix-logo.png      → logo della navbar
    ├── components/
    │   ├── MovieModal.jsx        → modale con titolo, cuore, poster e trama
    │   ├── MovieReviews.jsx      → caricamento, aggiunta ed eliminazione delle recensioni
    │   ├── MyListRow.jsx         → film preferiti
    │   ├── NetflixFooter.jsx     → footer con link e Service Code
    │   ├── NetflixNavbar.jsx     → navbar con la ricerca funzionante
    │   ├── PageHeader.jsx        → "TV Shows", menu Genres e icone griglia
    │   ├── PosterCard.jsx        → card del film con il cuore, apre la modale
    │   ├── RatingSummary.jsx     → media dei voti e barre
    │   ├── RecentSearches.jsx    → ultime 3 ricerche con la X
    │   ├── ReviewForm.jsx        → form con le stelle cliccabili
    │   ├── ReviewList.jsx        → lista delle recensioni con stelle e conferma di eliminazione
    │   ├── SagaRow.jsx           → una galleria della home (6 film)
    │   └── SearchRow.jsx         → risultati della ricerca con "Mostra altri"
    ├── styles/
    │   └── netflix.css           → stile del progetto
    ├── App.jsx                   → stato principale: ricerca, My List, preferiti, ricerche recenti
    ├── config.js                 → url, key e token letti dal .env, funzioni per OMDb
    ├── gallery.js                → le saghe della home (titolo e testo da cercare)
    └── main.jsx                  → avvio dell'app e import di Bootstrap, icone e CSS
    .env                          → key di OMDb e token di striveschool (non caricato su GitHub)
    .gitignore
    .oxlintrc.json
    index.html
    package-lock.json
    package.json
    README.md
    vite.config.js
 
- **App.jsx**: decide cosa mostrare (saghe, risultati o preferiti) e tiene le liste salvate in `localStorage`.
  Passa ai componenti figli i dati e le funzioni per modificarli.
- **config.js**: unico file che legge il `.env`. Costruisce l'url di OMDb con `URLSearchParams` e controlla
  il campo `Response`, perché OMDb risponde 200 anche quando non trova niente.
- **SagaRow.jsx** e **SearchRow.jsx**: componenti a classe con i tre stati (film, caricamento, errore) e la
  fetch in `componentDidMount`.
- **MovieModal.jsx** e **MovieReviews.jsx**: la modale è divisa in due, la finestra con la trama da una parte
  e tutta la logica delle recensioni (GET, POST, DELETE) dall'altra.
 
## Librerie esterne
 
- [React Bootstrap](https://react-bootstrap.github.io/) per griglia, navbar, modale, form, spinner, alert e progress bar
- [Bootstrap 5.3](https://getbootstrap.com/) per le classi utility e il tema scuro (`data-bs-theme="dark"`)
- [Bootstrap Icons](https://icons.getbootstrap.com/) per stelle, cuori, icone della navbar e del footer
 
## API utilizzate
 
**[OMDb](https://www.omdbapi.com/)** (richiede una key gratuita)
 
| Richiesta | Restituisce |
|---|---|
| `?s={titolo}&page={n}` | 10 film per pagina nella proprietà `Search`, con il totale in `totalResults` |
| `?i={imdbID}` | tutti i dettagli di un film, tra cui la trama (`Plot`) |
 
**[Striveschool Comments](https://striveschool-api.herokuapp.com/)** (richiede un token personale)
 
| Metodo | Indirizzo | Cosa fa |
|---|---|---|
| GET | `/api/comments/{imdbID}` | recensioni di un film |
| POST | `/api/comments/` | nuova recensione con `comment`, `rate` ed `elementId` |
| DELETE | `/api/comments/{id}` | elimina una recensione |
 
## Snippet di codice
 
**Url di OMDb e controllo della risposta** (`config.js`)
 
```javascript
/* URLSearchParams codifica spazi e caratteri speciali, { s: 'star wars' } diventa s=star+wars */
export const omdbUrl = (params) =>
  `${OMDB_URL}?${new URLSearchParams({ apikey: import.meta.env.VITE_OMDB_KEY, ...params })}`
 
/* omdb risponde 200 anche quando non trova niente, l'errore arriva nel campo Response */
export const checkOmdb = (data) => {
  if (data.Response === 'False') throw new Error(data.Error)
  return data
}
```
 
**Le tre gallerie create dall'array delle saghe** (`App.jsx`)
 
```jsx
content = gallery.map((saga) => (
  <SagaRow
    key={saga.query}
    title={saga.title}
    query={saga.query}
    favorites={favorites}
    onToggleFavorite={this.toggleFavorite}
  />
))
```
 
**Fetch al caricamento del componente con loader ed errori** (`SagaRow.jsx`)
 
```jsx
componentDidMount() {
  this.loadMovies()
}
 
/* chiede i film a omdb e tiene solo i primi sei */
loadMovies = async () => {
  this.controller = new AbortController()
  try {
    const response = await fetch(omdbUrl({ s: this.props.query }), { signal: this.controller.signal })
    if (!response.ok) throw new Error(`Errore ${response.status}`)
    const data = checkOmdb(await response.json())
    this.setState({ movies: data.Search.slice(0, 6), isLoading: false })
  } catch (err) {
    if (err.name === 'AbortError') return // annullata apposta, non è un errore da mostrare
    this.setState({ error: err.message, isLoading: false })
  }
}
```
 
**Recensione che compare subito dopo la POST** (`MovieReviews.jsx`)
 
```jsx
/* aggiunge in fondo alla lista la recensione appena salvata dal form */
addReview = (newReview) => {
  this.setState({ reviews: [...this.state.reviews, newReview] })
}
```
 
**Card che si ingrandisce senza ombra** (`netflix.css`)
 
```css
.poster-card {
  position: relative;
  cursor: pointer;
  transition: transform 0.3s ease;
}
 
.poster-card:hover {
  transform: scale(1.2);
  z-index: 2; /* il poster ingrandito passa sopra ai vicini */
}
```
 
## Come avviarlo
 
1. Installare le dipendenze:
 
```bash
npm install
```
 
2. Creare il file `.env` nella cartella principale, accanto a `package.json`:
 
```
VITE_OMDB_KEY='la-tua-key-di-omdb'
VITE_REVIEWS_TOKEN='il-tuo-token-di-striveschool'
```
 
   La key si richiede gratis su [omdbapi.com/apikey.aspx](https://www.omdbapi.com/apikey.aspx), il token
   con la registrazione su striveschool. Il file `.env` è nel `.gitignore` e non viene caricato su GitHub.
 
3. Avviare il server di sviluppo:
 
```bash
npm run dev
```
 
   Se il `.env` viene modificato con il server acceso, bisogna fermarlo e riavviarlo.
 
# Progetto Settimana 9 - EPICODE
 
Questo file `README.md` è stato creato per documentare e presentare il **Progetto della Settimana 9 del percorso EPICODE**, raccogliendo le informazioni principali sul lavoro svolto, la struttura e i ruoli coinvolti nella realizzazione.
 
## Realizzato da
 
| Persona | Ruolo |
|---|---|
| Manuel Burgalassi | README, React, JSX, CSS |