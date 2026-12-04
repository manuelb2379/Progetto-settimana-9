import { Component } from "react";
import { Container, Form, Nav, Navbar } from "react-bootstrap";
import logo from "../assets/netflix-logo.png";

/* barra in alto: tutto finto tranne la ricerca per titolo */
class NetflixNavbar extends Component {
  state = {
    searchText: "", // testo scritto nella barra di ricerca
  };

  /* quando la ricerca cambia da fuori, per esempio da una ricerca recente, il campo si aggiorna */
  componentDidUpdate(prevProps) {
    if (prevProps.query !== this.props.query) {
      this.setState({ searchText: this.props.query });
    }
  }
  
  /* con invio manda ad app il testo cercato, vuoto riporta alla home */
  handleSubmit = (e) => {
    e.preventDefault(); // blocca il ricaricamento della pagina
    this.props.onSearch(this.state.searchText.trim());
  };

  /* logo e home: svuota il campo e riporta alle saghe */
  goHome = (e) => {
    e.preventDefault(); // il link non salta in cima alla pagina con il #
    this.setState({ searchText: "" });
    this.props.onSearch("");
  };

  /* aggiorna il testo, se il campo resta vuoto torna subito alla home */
  handleChange = (e) => {
    const text = e.target.value;
    this.setState({ searchText: text });
    if (text === "") this.props.onSearch(""); // nessuna richiesta mentre si scrive, solo quando si svuota
  };

  showMyList = (e) => {
    e.preventDefault();
    this.setState({ searchText: "" });
    this.props.onShowMyList();
  };

  render() {
    return (
      <Navbar expand="lg" data-bs-theme="dark" className="netflix-navbar">
        <Container fluid className="px-4">
          {/* logo */}
          <Navbar.Brand href="#" onClick={this.goHome}>
            <img src={logo} alt="Netflix" className="netflix-logo" />
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="main-menu" />{" "}
          {/* bottone hamburger su mobile */}
          <Navbar.Collapse id="main-menu">
            {/* link finti */}
            <Nav
              className="me-auto fw-bold"
              activeKey={this.props.showMyList ? "my-list" : "tv-shows"}
            >
              <Nav.Link href="#" eventKey="home" onClick={this.goHome}>
                Home
              </Nav.Link>
              <Nav.Link href="#" eventKey="tv-shows">
                TV Shows
              </Nav.Link>
              <Nav.Link href="#" eventKey="movies">
                Movies
              </Nav.Link>
              <Nav.Link href="#" eventKey="recently-added">
                Recently Added
              </Nav.Link>
              <Nav.Link href="#" eventKey="my-list" onClick={this.showMyList}>
                My List
              </Nav.Link>
            </Nav>

            {/* ricerca funzionante e icone finte */}
            <div className="d-flex align-items-center gap-3 text-light">
              <Form onSubmit={this.handleSubmit}>
                <Form.Control
                  type="search"
                  size="sm"
                  placeholder="Cerca e premi Invio"
                  value={this.state.searchText}
                  onChange={this.handleChange}
                />
              </Form>
              <span className="small">KIDS</span>
              <i className="bi bi-bell-fill" />
              <i className="bi bi-person-fill fs-5" />
            </div>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    );
  }
}

export default NetflixNavbar;
