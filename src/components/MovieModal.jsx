import { Component } from 'react'
import { Col, Modal, Row, Spinner } from 'react-bootstrap'
import { checkOmdb, omdbUrl } from '../config'
import MovieReviews from './MovieReviews'

/* modale del film con titolo, cuore dei preferiti, poster e trama */
class MovieModal extends Component {
  state = {
    plot: null, // null mentre carica, poi il testo della trama
  }

  /* appena si apre la modale chiede la trama */
  componentDidMount() {
    this.loadPlot()
  }

  /* chiede a omdb i dettagli del film con il suo id, ci serve solo la trama */
  loadPlot = async () => {
    try {
      const response = await fetch(omdbUrl({ i: this.props.movie.imdbID }))
      if (!response.ok) throw new Error()
      const data = checkOmdb(await response.json())
      if (data.Plot === 'N/A') throw new Error() // omdb non ha la trama di questo film
      this.setState({ plot: data.Plot })
    } catch {
      this.setState({ plot: 'Descrizione non disponibile al momento' })
    }
  }

  render() {
    const { movie, isFavorite } = this.props
    const { plot } = this.state

    let heartIcon = 'bi bi-heart' // cuore vuoto
    let heartLabel = 'Aggiungi ai preferiti'
    if (isFavorite) {
      heartIcon = 'bi bi-heart-fill text-danger' // cuore pieno rosso
      heartLabel = 'Togli dai preferiti'
    }

    return (
      <Modal
        show={true} // sempre aperta, postercard la crea solo quando serve
        onHide={this.props.onClose} // x, tasto esc o click fuori chiudono la modale
        centered
        scrollable
        size="lg"
        dialogClassName="movie-modal"
        data-bs-theme="dark"
      >
        {/* titolo, anno e cuore dei preferiti */}
        <Modal.Header closeButton>
          <Modal.Title className="d-flex align-items-center flex-wrap gap-2">
            {movie.Title}
            <span className="fs-6 text-secondary">({movie.Year})</span>
            <button type="button" className="favorite-btn" onClick={this.props.onToggleFavorite} aria-label={heartLabel}>
              <i className={heartIcon} />
            </button>
          </Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Row className="g-4">
            {/* poster del film */}
            <Col md={4}>
              <div className="modal-poster">
                {this.props.hasPoster ? (
                  <img src={movie.Poster} alt={movie.Title} className="img-fluid rounded" />
                ) : (
                  <div className="poster-empty rounded">
                    <small>🚧 Copertina non disponibile</small>
                  </div>
                )}
              </div>
            </Col>

            {/* trama e recensioni */}
            <Col md={8}>
              <h6>Trama</h6>
              {plot === null ? (
                <div className="mb-3">
                  <Spinner animation="border" size="sm" variant="danger" />
                </div>
              ) : (
                <p className="text-secondary">{plot}</p>
              )}

              <MovieReviews imdbID={movie.imdbID} />
            </Col>
          </Row>
        </Modal.Body>
      </Modal>
    )
  }
}

export default MovieModal