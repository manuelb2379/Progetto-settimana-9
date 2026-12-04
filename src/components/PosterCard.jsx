import { Component } from "react";
import MovieModal from "./MovieModal";

/* poster di un film con il cuore dei preferiti, al click apre la sua modale */
class PosterCard extends Component {
  state = {
    showModal: false,
    imgError: false, // diventa true se l'indirizzo del poster non funziona
  };

  openModal = () => this.setState({ showModal: true });

  closeModal = () => this.setState({ showModal: false });

  /* l'immagine non si è caricata, al suo posto va il riquadro grigio */
  handleImgError = () => this.setState({ imgError: true });

  /* aggiunge o toglie questo film dai preferiti */
  handleFavoriteClick = (e) => {
    e.stopPropagation(); // il click sul cuore non arriva alla card, quindi non apre la modale
    this.props.onToggleFavorite(this.props.movie);
  };

  render() {
    const { movie, favorites } = this.props;
    const hasPoster = movie.Poster !== "N/A" && !this.state.imgError;
    const isFavorite = favorites.some((f) => f.imdbID === movie.imdbID); // il film è già tra i preferiti

    let heartIcon = "bi bi-heart"; // cuore vuoto
    let heartLabel = "Aggiungi ai preferiti";
    if (isFavorite) {
      heartIcon = "bi bi-heart-fill text-danger"; // cuore pieno rosso
      heartLabel = "Togli dai preferiti";
    }

    return (
      <>
        {/* card cliccabile con poster e cuore */}
        <div className="poster-card" onClick={this.openModal}>
          {hasPoster ? (
            <img
              src={movie.Poster}
              alt={movie.Title}
              className="poster-img"
              onError={this.handleImgError}
            />
          ) : (
            <span className="poster-empty">
              <strong>{movie.Title}</strong>
              <small>
                🚧 Copertina del film non disponibile al momento, provvederemo a
                risolvere il prima possibile.
              </small>
            </span>
          )}

          <button
            type="button"
            className="favorite-btn"
            onClick={this.handleFavoriteClick}
            aria-label={heartLabel}
          >
            <i className={heartIcon} />
          </button>
        </div>

        {/* la modale esiste solo mentre è aperta */}
        {this.state.showModal && (
          <MovieModal
            movie={movie}
            hasPoster={hasPoster}
            isFavorite={isFavorite}
            onToggleFavorite={this.handleFavoriteClick}
            onClose={this.closeModal}
          />
        )}
      </>
    );
  }
}

export default PosterCard;
