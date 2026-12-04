import { Button, ListGroup } from "react-bootstrap";

/* cinque stelle piene o vuote in base al voto */
const renderStars = (rate) => {
  const stars = [];
  for (let n = 1; n <= 5; n++) {
    if (n <= rate) {
      stars.push(<i key={n} className="bi bi-star-fill text-warning" />); // stella piena
    } else {
      stars.push(<i key={n} className="bi bi-star text-secondary" />); // stella vuota
    }
  }
  return stars;
};

/* trasforma la data della recensione in un testo come "3 ore fa" */
const timeAgo = (dateString) => {
  if (!dateString) return ""; // recensione senza data

  const seconds = Math.floor(
    (Date.now() - new Date(dateString).getTime()) / 1000,
  );
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);
  const months = Math.floor(days / 30);
  const years = Math.floor(days / 365);

  if (minutes < 1) return "pochi secondi fa";
  if (minutes < 60) {
    if (minutes === 1) return "1 minuto fa";
    return `${minutes} minuti fa`;
  }
  if (hours < 24) {
    if (hours === 1) return "1 ora fa";
    return `${hours} ore fa`;
  }
  if (days < 30) {
    if (days === 1) return "ieri";
    return `${days} giorni fa`;
  }
  if (months < 12) {
    if (months === 1) return "1 mese fa";
    return `${months} mesi fa`;
  }
  if (years === 1) return "1 anno fa";
  return `${years} anni fa`;
};

/* elenco delle recensioni, con la conferma di eliminazione sotto quella scelta */
const ReviewList = (props) => {
  if (props.reviews.length === 0) {
    return <p className="text-secondary">Nessuna recensione per questo film</p>;
  }

  return (
    <ListGroup className="mb-4">
      {props.reviews.map((r) => (
        <ListGroup.Item key={r._id}>
          {/* testo e stelle */}
          <div className="d-flex justify-content-between">
            <span>{r.comment}</span>
            <span className="text-nowrap ms-2">{renderStars(r.rate)}</span>
          </div>

          {/* autore, tempo passato ed elimina */}
          <div className="d-flex justify-content-between align-items-center mt-1">
            <small
              className="text-secondary"
              title={new Date(r.createdAt).toLocaleString("it-IT")}
            >
              {r.author} · {timeAgo(r.createdAt)}
            </small>
            <Button
              variant="outline-danger"
              size="sm"
              onClick={() => props.onAskDelete(r._id)}
            >
              <i className="bi bi-trash" /> Elimina
            </Button>
          </div>

          {/* messaggio di conferma solo sotto la recensione scelta */}
          {props.pendingDeleteId === r._id && (
            <div className="bg-danger text-white rounded p-2 mt-2 d-flex justify-content-between align-items-center">
              <span>Vuoi eliminare questa recensione?</span>
              <div className="d-flex gap-2">
                <Button
                  variant="light"
                  size="sm"
                  onClick={() => props.onConfirmDelete(r._id)}
                >
                  Conferma
                </Button>
                <Button
                  variant="outline-light"
                  size="sm"
                  onClick={props.onCancelDelete}
                >
                  Annulla
                </Button>
              </div>
            </div>
          )}
        </ListGroup.Item>
      ))}
    </ListGroup>
  );
};

export default ReviewList;
