import { Dropdown } from 'react-bootstrap'

/* instestazione pagina */

const PageHeader = () => {
  return (
    <div className="d-flex justify-content-between align-items-center mb-4">
      {/* titolo e generi */}
      <div className="d-flex align-items-center gap-4">
        <h2 className="text-light mb-0">TV Shows</h2>
        <Dropdown data-bs-theme="dark">
          <Dropdown.Toggle
            variant="outline-light"
            size="sm"
            className="genres-toggle"
          >
            Genres
          </Dropdown.Toggle>
          <Dropdown.Menu>
            <Dropdown.Item href="#">Comedy</Dropdown.Item>
            <Dropdown.Item href="#">Drama</Dropdown.Item>
            <Dropdown.Item href="#">Thriller</Dropdown.Item>
          </Dropdown.Menu>
        </Dropdown>
      </div>
      {/* icone griglia grande e piccola */}
      <div className="d-flex gap-3 text-light fs-5">
        <i className="bi bi-grid-fill" />
        <i className="bi bi-grid-3x3-gap-fill" />
      </div>
    </div>
  );
};

export default PageHeader;
