import { Component } from 'react'
import { Container } from 'react-bootstrap'
import NetflixNavbar from './components/NetflixNavbar'
import PageHeader from './components/PageHeader'
import SagaRow from './components/SagaRow'
import MyListRow from './components/MyListRow'
import NetflixFooter from './components/NetflixFooter'
import gallery from './gallery'

/* legge i preferiti salvati, se non ci sono o sono rovinati parte da una lista vuota */
const loadFavorites = () => {
  try {
    return JSON.parse(localStorage.getItem('favorites')) || []
  } catch {
    return []
  }
}

/* pagina principale: saghe della home, risultati della ricerca o preferiti */
class App extends Component {
  state = {
    query: '', // vuoto, nessuna ricerca
    showMyList: false, // true dopo il click su my list
    favorites: loadFavorites(), // film aggiunti ai preferiti
  }

  /* ricerca dalla navbar, vuota riporta alla home */
  handleSearch = (text) => {
    this.setState({ query: text, showMyList: false })
  }

  /* click su my list nella navbar */
  handleShowMyList = () => {
    this.setState({ query: '', showMyList: true })
  }

  /* aggiunge il film se non c'è, lo toglie se c'è già, e salva la lista */
  toggleFavorite = (movie) => {
    const alreadyIn = this.state.favorites.some((f) => f.imdbID === movie.imdbID)
    let favorites
    if (alreadyIn) {
      favorites = this.state.favorites.filter((f) => f.imdbID !== movie.imdbID)
    } else {
      favorites = [...this.state.favorites, movie]
    }
    this.setState({ favorites: favorites })
    localStorage.setItem('favorites', JSON.stringify(favorites))
  }

  render() {
    const { query, showMyList, favorites } = this.state

    /* sceglie cosa mostrare sotto l'intestazione */
    let content
    if (showMyList) {
      content = <MyListRow favorites={favorites} onToggleFavorite={this.toggleFavorite} />
    } else if (query) {
      content = (
        <SagaRow
          key={query}
          title={`Risultati per "${query}"`}
          query={query}
          favorites={favorites}
          onToggleFavorite={this.toggleFavorite}
        />
      )
    } else {
      content = gallery.map((saga) => (
        <SagaRow
          key={saga.query}
          title={saga.title}
          query={saga.query}
          favorites={favorites}
          onToggleFavorite={this.toggleFavorite}
        />
      ))
    }

    return (
      <div className="d-flex flex-column min-vh-100 page-wrapper">
        <NetflixNavbar onSearch={this.handleSearch} onShowMyList={this.handleShowMyList} showMyList={showMyList} />

        <main className="flex-grow-1">
          <Container fluid className="px-5 pt-4">
            <PageHeader />
            {content}
          </Container>
        </main>

        <NetflixFooter />
      </div>
    )
  }
}

export default App