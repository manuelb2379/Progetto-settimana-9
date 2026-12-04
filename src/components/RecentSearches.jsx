/* ultime ricerche: il testo rifà la ricerca, la x la elimina */
const RecentSearches = (props) => {
  if (props.searches.length === 0) return null // nessuna ricerca salvata

  return (
    <div className="d-flex align-items-center flex-wrap gap-2 mb-4">
      <span className="small text-secondary">Ricerche recenti:</span>
      {props.searches.map((text) => (
        <span key={text} className="recent-chip">
          <button type="button" className="recent-text" onClick={() => props.onSelect(text)}>
            {text}
          </button>
          <button type="button" className="recent-remove" onClick={() => props.onRemove(text)} aria-label={`Elimina ${text}`}>
            <i className="bi bi-x" />
          </button>
        </span>
      ))}
    </div>
  )
}

export default RecentSearches