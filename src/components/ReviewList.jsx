import { Button, ListGroup } from "react-bootstrap";

/* recensioni ricevute da modale */
const ReviewList = (props) => {
  if (props.reviews.length === 0) {
    return (
      <p className="text-secondary">
        Nessuna recensione presente per questo film.
      </p>
    );
  }

  return (
    <ListGroup className="mb-4">
      {props.reviews.map((r) => (
        <ListGroup.Item key={r._id}>
          <div className="d-flex justify-content-between">
            <span>{r.comment}</span>
            <span className="text-nowrap ms-2">
              {[1, 2, 3, 4, 5].map((n) => (
                <i
                  key={n}
                  className={
                    n <= r.rate
                      ? "bi bi-star-fill text-warning"
                      : "bi bi-star text-secondary"
                  }
                />
              ))}
            </span>
          </div>
          <div className="d-flex justify-content-between align-items-center mt-1">
            <small className="text-secondary">{r.author}</small>
            <Button
              variant="outline-danger"
              size="sm"
              onClick={() => props.onDelete(r._id)}
            >
              <i className="bi bi-trash" /> Elimina
            </Button>
          </div>
        </ListGroup.Item>
      ))}
    </ListGroup>
  );
};

export default ReviewList;
