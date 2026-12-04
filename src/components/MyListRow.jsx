import { Col, Row } from 'react-bootstrap'
import PosterCard from './PosterCard'

/* i film preferiti, presi dallo stato di app senza nessuna fetch */
const MyListRow = (props) => {
  return (
    <section className="mb-4">
      <h4 className="text-light mb-2">My List</h4>

      {props.favorites.length === 0 ? (
        <p className="text-secondary">Non hai ancora film preferiti, passa sopra a un poster e clicca il cuore</p>
      ) : (
        <Row xs={2} sm={3} md={4} lg={6} className="g-2">
          {props.favorites.map((movie) => (
            <Col key={movie.imdbID}>
              <PosterCard movie={movie} favorites={props.favorites} onToggleFavorite={props.onToggleFavorite} />
            </Col>
          ))}
        </Row>
      )}
    </section>
  )
}

export default MyListRow