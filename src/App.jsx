import { Component } from "react";
import { Container } from "react-bootstrap";
import NetflixNavbar from "./components/NetflixNavbar";
import PageHeader from "./components/PageHeader";
import SagaRow from "./components/SagaRow";
import NetflixFooter from "./components/NetflixFooter";
import gallery from "./gallery";

class App extends Component {
  state = {
    query: "", //vuoto, nessuna ricerca, si vedono le saghe
  };

  /* riceve dalla navbar il testo cercato */
  handleSearch = (text) => {
    this.setState({ query: text });
  };

  render() {
    const { query } = this.state;
    return (
      <div className="d-flex flex-column min-vh-100">
        <NetflixNavbar onSearch={this.handleSearch} />

        <main className="flex-grow-1">
          <Container fluid className="px-5 pt-4">
            <PageHeader />

            {/* risultati della ricerca oppure saghe della home */}
            {query ? (
              <SagaRow
                key={query}
                title={`Risultati per "${query}"`}
                query={query}
              />
            ) : (
              gallery.map((saga) => (
                <SagaRow
                  key={saga.query}
                  title={saga.title}
                  query={saga.query}
                />
              ))
            )}
          </Container>
        </main>

        <NetflixFooter />
      </div>
    );
  }
}

export default App;
