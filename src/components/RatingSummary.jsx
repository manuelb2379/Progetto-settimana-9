import { ProgressBar } from 'react-bootstrap'

/* media dei voti e una barra per ogni voto, da 5 a 1 */
const RatingSummary = (props) => {
  const { reviews } = props
  const total = reviews.length

  if (total === 0) return null // senza recensioni non c'è niente da calcolare

  /* somma di tutti i voti divisa per il numero di recensioni */
  const sum = reviews.reduce((acc, r) => acc + Number(r.rate), 0)
  const average = (sum / total).toFixed(1)

  /* per ogni voto conta quante recensioni lo hanno e calcola la percentuale */
  const bars = []
  for (let n = 5; n >= 1; n--) {
    const count = reviews.filter((r) => Number(r.rate) === n).length
    const percent = (count / total) * 100
    bars.push(
      <div key={n} className="d-flex align-items-center gap-2 mb-1">
        <span className="small text-nowrap">
          {n} <i className="bi bi-star-fill text-warning" />
        </span>
        <ProgressBar now={percent} variant="warning" className="rating-bar flex-grow-1" />
        <span className="small text-secondary rating-count">{count}</span>
      </div>,
    )
  }

  return (
    <div className="mb-4">
      {/* media */}
      <div className="d-flex align-items-baseline gap-2 mb-2">
        <span className="fs-2 fw-bold">{average}</span>
        <span className="text-secondary">
          su 5, {total} {total === 1 ? 'recensione' : 'recensioni'}
        </span>
      </div>

      {/* barre dei voti */}
      {bars}
    </div>
  )
}

export default RatingSummary