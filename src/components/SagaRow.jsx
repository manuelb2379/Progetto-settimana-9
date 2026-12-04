import { Component } from "react";
import { Alert, Col, Row, Spinner } from "react-bootstrap";
import { checkOmdb, omdbUrl } from "../config";
import PosterCard from "./PosterCard";

/* una riga di film: fa la sua ricerca su omdb e gestisce da sola caricamento ed errori */
class SagaRow extends Component {
  state = {
    movies: [],
    isLoading: true, // si parte subito con la get
    error: "",
  };

  componentDidMount() {
    this.loadMovies();
  }

  componentWillUnmount() {
    this.controller.abort(); // se la riga sparisce prima della risposta la richiesta si annulla
  }

  /* chiede i film a omdb e tiene solo i primi sei */
  loadMovies = async () => {
    this.controller = new AbortController();
    try {
      const response = await fetch(omdbUrl({ s: this.props.query }), {
        signal: this.controller.signal,
      });
      if (!response.ok) throw new Error(`Errore ${response.status}`);
      const data = checkOmdb(await response.json());
      this.setState({ movies: data.Search.slice(0, 6), isLoading: false });
    } catch (err) {
      if (err.name === "AbortError") return; // annullata apposta, non è un errore da mostrare
      this.setState({ error: err.message, isLoading: false });
    }
  };

  render() {
    const { movies, isLoading, error } = this.state;
    return (
      <section className="mb-4">
        {/* titolo della saga */}
        <h4 className="text-light mb-2">{this.props.title}</h4>

        {/* stato di caricamento */}
        {isLoading && (
          <div className="text-center py-5">
            <Spinner animation="border" variant="danger" />
          </div>
        )}

        {/* messaggio di errore */}
        {error && <Alert variant="danger">{error}</Alert>}

        {/* poster dei film */}
        {!isLoading && !error && (
          <Row xs={2} sm={3} md={4} lg={6} className="g-2">
            {movies.map((movie) => (
              <Col key={movie.imdbID}>
                <PosterCard
                  movie={movie}
                  favorites={this.props.favorites}
                  onToggleFavorite={this.props.onToggleFavorite}
                />
              </Col>
            ))}
          </Row>
        )}
      </section>
    );
  }
}

export default SagaRow;
