import { Component } from "react";
import { Alert, Col, Modal, Row, Spinner } from "react-bootstrap";
import { COMMENTS_URL, authHeaders } from "../config";
import ReviewList from "./ReviewList";
import ReviewForm from "./ReviewForm";
import RatingSummary from "./RatingSummary";

/* modale del film che poster, titolo e recensioni */
class MovieModal extends Component {
  state = {
    reviews: [],
    isLoading: true,
    error: "",
    deleteError: "",
    pendingDeleteId: null,
  };

  /* appena si apre la modale */
  componentDidMount() {
    this.loadReviews();
  }

  /* prende le recensioni dall'API del film */
  loadReviews = async () => {
    this.setState({ isLoading: true, error: "" });
    try {
      const response = await fetch(COMMENTS_URL + this.props.movie.imdbID, {
        headers: authHeaders(),
      });
      if (response.status === 401)
        throw new Error("Toker non valido o scaduto");
      if (!response.ok)
        throw new Error("Errore nel caricamento delle recensioni");
      const data = await response.json();
      this.setState({ reviews: data, isLoading: false });
    } catch (err) {
      this.setState({ error: err.massage, isLoading: false });
    }
  };

  /* aggiunta recensione in fondo */
  addReview = (newReview) => {
    this.setState({ reviews: [...this.state.reviews, newReview] });
  };

  /* elimina la recensione con questo id dopo la conferma */
  /* apre il messaggio rosso sotto la recensione scelta */
  askDelete = (reviewId) => {
    this.setState({ pendingDeleteId: reviewId, deleteError: "" });
  };

  /* chiude il messaggio senza eliminare */
  cancelDelete = () => {
    this.setState({ pendingDeleteId: null });
  };

  /* elimina la recensione dopo il click su conferma */
  deleteReview = async (reviewId) => {
    this.setState({ deleteError: "" });
    try {
      const response = await fetch(COMMENTS_URL + reviewId, {
        method: "DELETE",
        headers: authHeaders(),
      });
      if (response.status === 401)
        throw new Error(
          "Puoi eliminare solo le tue recensioni, oppure il token è scaduto",
        );
      if (!response.ok)
        throw new Error("Errore durante la cancellazione della recensione");
      this.setState({
        reviews: this.state.reviews.filter((r) => r._id !== reviewId), // toglie solo quella eliminata
        pendingDeleteId: null,
      });
    } catch (err) {
      this.setState({ deleteError: err.message, pendingDeleteId: null });
    }
  };

  render() {
    const { movie } = this.props;
    const { reviews, isLoading, error, deleteError } = this.state;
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
        <Modal.Header closeButton>
          <Modal.Title>
            {movie.Title}{" "}
            <span className="fs-6 text-secondary">({movie.Year})</span>
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Row className="g-4">
            {/* poster del film */}
              <Col md={4}>
              <div className="modal-poster">
                {this.props.hasPoster ? (
                  <img
                    src={movie.Poster}
                    alt={movie.Title}
                    className="img-fluid rounded"
                  />
                ) : (
                  <div className="poster-empty rounded">
                    <small>🚧 Copertina non disponibile</small>
                  </div>
                )}
              </div>
            </Col>

            {/* recensioni e form */}
             <Col md={8}>
              <h6>Recensioni</h6>

              {isLoading && (
                <div className="text-center my-3">
                  <Spinner animation="border" variant="danger" />
                </div>
              )}

              {error && <Alert variant="danger">{error}</Alert>}

              {deleteError && <Alert variant="warning">{deleteError}</Alert>}

              {!isLoading && !error && (
                <>
                  <RatingSummary reviews={reviews} />
                  <ReviewList
                    reviews={reviews}
                    pendingDeleteId={this.state.pendingDeleteId}
                    onAskDelete={this.askDelete}
                    onConfirmDelete={this.deleteReview}
                    onCancelDelete={this.cancelDelete}
                  />
                </>
              )}

              <ReviewForm imdbID={movie.imdbID} onAdd={this.addReview} />
            </Col>
          </Row>
        </Modal.Body>
      </Modal>
    );
  }
}

export default MovieModal;
