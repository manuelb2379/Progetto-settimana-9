import { Component } from 'react'
import { Alert, Spinner } from 'react-bootstrap'
import { COMMENTS_URL, authHeaders } from '../config'
import RatingSummary from './RatingSummary'
import ReviewList from './ReviewList'
import ReviewForm from './ReviewForm'

/* recensioni di un film: le carica, le aggiunge e le elimina con la conferma */
class MovieReviews extends Component {
  state = {
    reviews: [],
    isLoading: true, // si parte subito con la get
    error: '', // errore della get
    deleteError: '', // separato, così l'elenco resta visibile
    pendingDeleteId: null, // id della recensione con il messaggio rosso aperto
  }

  /* parte appena la modale compare */
  componentDidMount() {
    this.loadReviews()
  }

  /* prende le recensioni del film dall'api */
  loadReviews = async () => {
    this.setState({ isLoading: true, error: '' })
    try {
      const response = await fetch(COMMENTS_URL + this.props.imdbID, {
        headers: authHeaders(),
      })
      if (response.status === 401) throw new Error('Token non valido o scaduto')
      if (!response.ok) throw new Error('Errore nel caricamento delle recensioni')
      const data = await response.json()
      this.setState({ reviews: data, isLoading: false })
    } catch (err) {
      this.setState({ error: err.message, isLoading: false })
    }
  }

  /* aggiunge in fondo alla lista la recensione appena salvata dal form */
  addReview = (newReview) => {
    this.setState({ reviews: [...this.state.reviews, newReview] })
  }

  /* apre il messaggio rosso sotto la recensione scelta */
  askDelete = (reviewId) => {
    this.setState({ pendingDeleteId: reviewId, deleteError: '' })
  }

  /* chiude il messaggio senza eliminare */
  cancelDelete = () => {
    this.setState({ pendingDeleteId: null })
  }

  /* elimina la recensione dopo il click su conferma */
  deleteReview = async (reviewId) => {
    this.setState({ deleteError: '' })
    try {
      const response = await fetch(COMMENTS_URL + reviewId, {
        method: 'DELETE',
        headers: authHeaders(),
      })
      if (response.status === 401) throw new Error('Puoi eliminare solo le tue recensioni, oppure il token è scaduto')
      if (!response.ok) throw new Error('Errore durante la cancellazione della recensione')
      this.setState({
        reviews: this.state.reviews.filter((r) => r._id !== reviewId), // toglie solo quella eliminata
        pendingDeleteId: null,
      })
    } catch (err) {
      this.setState({ deleteError: err.message, pendingDeleteId: null })
    }
  }

  render() {
    const { reviews, isLoading, error, deleteError, pendingDeleteId } = this.state
    return (
      <>
        <h6>Recensioni</h6>

        {/* stato di caricamento */}
        {isLoading && (
          <div className="text-center my-3">
            <Spinner animation="border" variant="danger" />
          </div>
        )}

        {/* errori */}
        {error && <Alert variant="danger">{error}</Alert>}
        {deleteError && <Alert variant="warning">{deleteError}</Alert>}

        {/* media dei voti e lista */}
        {!isLoading && !error && (
          <>
            <RatingSummary reviews={reviews} />
            <ReviewList
              reviews={reviews}
              pendingDeleteId={pendingDeleteId}
              onAskDelete={this.askDelete}
              onConfirmDelete={this.deleteReview}
              onCancelDelete={this.cancelDelete}
            />
          </>
        )}

        {/* form per la nuova recensione */}
        <ReviewForm imdbID={this.props.imdbID} onAdd={this.addReview} />
      </>
    )
  }
}

export default MovieReviews