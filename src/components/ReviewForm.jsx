import { Component } from 'react'
import { Alert, Button, Form, Spinner } from 'react-bootstrap'
import { COMMENTS_URL, authHeaders } from '../config'

/* form per scrivere e salvare una nuova recensione */
class ReviewForm extends Component {
  state = {
    comment: '', // testo della recensione
    rate: '5', // voto scelto nella select
    isSending: false, // true mentre aspettiamo la risposta della post
    error: '',
  }

  /* manda la recensione all'api con la post */
  handleSubmit = async (e) => {
    e.preventDefault() // blocca il ricaricamento della pagina
    this.setState({ isSending: true, error: '' })
    try {
      const response = await fetch(COMMENTS_URL, {
        method: 'POST',
        headers: {
          ...authHeaders(),
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          comment: this.state.comment,
          rate: Number(this.state.rate), // il value della select è una stringa
          elementId: this.props.imdbID,
        }),
      })
      if (response.status === 401) throw new Error('Token non valido o scaduto, controlla il file .env')
      if (!response.ok) throw new Error('Errore nel salvataggio della recensione')
      const newReview = await response.json() // il server rimanda la recensione salvata con il suo _id
      this.setState({ comment: '', rate: '5', isSending: false }) // svuota il form
      this.props.onAdd(newReview)
    } catch (err) {
      this.setState({ error: err.message, isSending: false })
    }
  }

  render() {
    return (
      <Form onSubmit={this.handleSubmit}>
        <h6>Lascia una recensione</h6>

        <Form.Group className="mb-3" controlId="comment">
          <Form.Label>Commento</Form.Label>
          <Form.Control
            as="textarea"
            rows={3}
            required
            value={this.state.comment}
            onChange={(e) => this.setState({ comment: e.target.value })}
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="rate">
          <Form.Label>Voto</Form.Label>
          <Form.Select value={this.state.rate} onChange={(e) => this.setState({ rate: e.target.value })}>
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
            <option value="5">5</option>
          </Form.Select>
        </Form.Group>

        {this.state.error && <Alert variant="danger">{this.state.error}</Alert>}

        <Button type="submit" variant="danger" disabled={this.state.isSending}>
          {this.state.isSending && <Spinner animation="border" size="sm" className="me-2" />}
          {this.state.isSending ? 'Invio in corso' : 'Invia recensione'}
        </Button>
      </Form>
    )
  }
}

export default ReviewForm