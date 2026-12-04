import { Component } from 'react'
import { Alert, Button, Col, Row, Spinner } from 'react-bootstrap'
import { checkOmdb, omdbUrl } from '../config'
import PosterCard from './PosterCard'

/* risultati della ricerca: dieci film alla volta, con il bottone per caricare i successivi */
class SearchRow extends Component {
  state = {
    movies: [],
    page: 0, // ultima pagina caricata
    totalResults: 0, // quanti film ha trovato omdb in tutto
    isLoading: true, // caricamento della prima pagina
    isLoadingMore: false, // caricamento delle pagine successive
    error: '',
  }

  componentDidMount() {
    this.loadPage(1)
  }

  componentWillUnmount() {
    this.controller.abort() // se i risultati spariscono prima della risposta la richiesta si annulla
  }

  /* chiede a omdb una pagina di risultati e la aggiunge a quelli già mostrati */
  loadPage = async (page) => {
    this.controller = new AbortController()
    this.setState({ isLoadingMore: page > 1, error: '' })
    try {
      const response = await fetch(omdbUrl({ s: this.props.query, page: page }), { signal: this.controller.signal })
      if (!response.ok) throw new Error(`Errore ${response.status}`)
      const data = checkOmdb(await response.json())
      const newMovies = data.Search.filter((m) => !this.state.movies.some((old) => old.imdbID === m.imdbID)) // omdb a volte ripete un film tra due pagine
      this.setState({
        movies: [...this.state.movies, ...newMovies],
        page: page,
        totalResults: Number(data.totalResults), // omdb lo manda come stringa
        isLoading: false,
        isLoadingMore: false,
      })
    } catch (err) {
      if (err.name === 'AbortError') return // annullata apposta, non è un errore da mostrare
      this.setState({ error: err.message, isLoading: false, isLoadingMore: false })
    }
  }

  render() {
    const { movies, page, totalResults, isLoading, isLoadingMore, error } = this.state
    const hasMore = page * 10 < totalResults // omdb manda dieci film per pagina

    return (
      <section className="mb-4">
        {/* titolo con il numero di risultati */}
        <h4 className="text-light mb-2">
          {`Risultati per "${this.props.query}" `}
          {totalResults > 0 && <span className="fs-6 text-secondary">({totalResults} film)</span>}
        </h4>

        {/* caricamento della prima pagina */}
        {isLoading && (
          <div className="text-center py-5">
            <Spinner animation="border" variant="danger" />
          </div>
        )}

        {/* messaggio di errore */}
        {error && <Alert variant="danger">{error}</Alert>}

        {/* poster dei film trovati */}
        {movies.length > 0 && (
          <Row xs={2} sm={3} md={4} lg={6} className="g-2">
            {movies.map((movie) => (
              <Col key={movie.imdbID}>
                <PosterCard movie={movie} favorites={this.props.favorites} onToggleFavorite={this.props.onToggleFavorite} />
              </Col>
            ))}
          </Row>
        )}

        {/* bottone per la pagina successiva */}
        {hasMore && !error && (
          <div className="text-center mt-4">
            <Button variant="outline-light" onClick={() => this.loadPage(page + 1)} disabled={isLoadingMore}>
              {isLoadingMore && <Spinner animation="border" size="sm" className="me-2" />}
              {isLoadingMore ? 'Caricamento' : 'Mostra altri'}
            </Button>
          </div>
        )}
      </section>
    )
  }
}

export default SearchRow