import { Component } from "react";
import { Container } from "react-bootstrap";
import NetflixNavbar from "./components/NetflixNavbar";
import PageHeader from "./components/PageHeader";
import RecentSearches from "./components/RecentSearches";
import SagaRow from "./components/SagaRow";
import SearchRow from "./components/SearchRow";
import MyListRow from "./components/MyListRow";
import NetflixFooter from "./components/NetflixFooter";
import gallery from "./gallery";

/* legge una lista salvata, se non c'è o è rovinata parte da una lista vuota */
const loadSaved = (key) => {
  try {
    return JSON.parse(localStorage.getItem(key)) || [];
  } catch {
    return [];
  }
};

/* pagina principale: saghe della home, risultati della ricerca o preferiti */
class App extends Component {
  state = {
    query: "", // vuoto, nessuna ricerca
    showMyList: false, // true dopo il click su my list
    favorites: loadSaved("favorites"), // film aggiunti ai preferiti
    recentSearches: loadSaved("recentSearches"), // ultime tre ricerche, la più nuova per prima
  };

  /* ricerca dalla navbar o dalle ricerche recenti, vuota riporta alla home */
  handleSearch = (text) => {
    this.setState({ query: text, showMyList: false });
    if (text !== "") this.saveRecentSearch(text);
  };

  /* mette la ricerca in cima e tiene solo le ultime tre */
  saveRecentSearch = (text) => {
    const others = this.state.recentSearches.filter(
      (s) => s.toLowerCase() !== text.toLowerCase(),
    ); // se c'era già la tolgo per rimetterla in cima
    const recentSearches = [text, ...others].slice(0, 3);
    this.setState({ recentSearches: recentSearches });
    localStorage.setItem("recentSearches", JSON.stringify(recentSearches));
  };

  /* la x accanto a una ricerca recente */
  removeRecentSearch = (text) => {
    const recentSearches = this.state.recentSearches.filter((s) => s !== text);
    this.setState({ recentSearches: recentSearches });
    localStorage.setItem("recentSearches", JSON.stringify(recentSearches));
  };

  /* click su my list nella navbar */
  handleShowMyList = () => {
    this.setState({ query: "", showMyList: true });
  };

  /* aggiunge il film se non c'è, lo toglie se c'è già, e salva la lista */
  toggleFavorite = (movie) => {
    const alreadyIn = this.state.favorites.some(
      (f) => f.imdbID === movie.imdbID,
    );
    let favorites;
    if (alreadyIn) {
      favorites = this.state.favorites.filter((f) => f.imdbID !== movie.imdbID);
    } else {
      favorites = [...this.state.favorites, movie];
    }
    this.setState({ favorites: favorites });
    localStorage.setItem("favorites", JSON.stringify(favorites));
  };

  render() {
    const { query, showMyList, favorites, recentSearches } = this.state;

    /* sceglie cosa mostrare sotto l'intestazione */
    let content;
    if (showMyList) {
      content = (
        <MyListRow
          favorites={favorites}
          onToggleFavorite={this.toggleFavorite}
        />
      );
    } else if (query) {
      content = (
        <SearchRow
          key={query}
          query={query}
          favorites={favorites}
          onToggleFavorite={this.toggleFavorite}
        />
      );
    } else {
      content = gallery.map((saga) => (
        <SagaRow
          key={saga.query}
          title={saga.title}
          query={saga.query}
          favorites={favorites}
          onToggleFavorite={this.toggleFavorite}
        />
      ));
    }

    return (
      <div className="d-flex flex-column min-vh-100">
        <NetflixNavbar
          query={query}
          showMyList={showMyList}
          onSearch={this.handleSearch}
          onShowMyList={this.handleShowMyList}
        />

        <main className="flex-grow-1">
          <Container fluid className="px-5 pt-4 pb-5">
            <PageHeader />
            <RecentSearches
              searches={recentSearches}
              onSelect={this.handleSearch}
              onRemove={this.removeRecentSearch}
            />
            {content}
          </Container>
        </main>

        <NetflixFooter />
      </div>
    );
  }
}

export default App;
