import { Col, Container, Row } from "react-bootstrap";

/* colonne di link del footer, una riga dell'array per colonna */
const footerLinks = [
  ["Audio and Subtitles", "Media Center", "Privacy", "Contact us"],
  ["Audio Description", "Investor Relations", "Legal Notices"],
  ["Help Center", "Jobs", "Cookie Preferences"],
  ["Gift Cards", "Terms of Use", "Corporate Information"],
];

/* footer finto: icone e link senza hover, solo service code reagisce al passaggio del mouse */
const NetflixFooter = () => {
  return (
    <footer className="netflix-footer py-5">
      <Container>
        <Row className="justify-content-center">
          <Col md={10} lg={7}>
            {/* icone social */}
            <div className="d-flex gap-3 fs-5 mb-3 ms-2">
              <i className="bi bi-facebook" />
              <i className="bi bi-instagram" />
              <i className="bi bi-twitter" />
              <i className="bi bi-youtube" />
            </div>

            {/* colonne di link */}
            <Row xs={2} md={4} className="mb-3">
              {footerLinks.map((column, index) => (
                <Col key={index}>
                  {column.map((text) => (
                    <p key={text} className="mb-2">
                      <a href="#" className="footer-link">
                        {text}
                      </a>
                    </p>
                  ))}
                </Col>
              ))}
            </Row>

            {/* pulsante service code e copyright */}
            <button type="button" className="service-code mb-3">
              Service Code
            </button>
            <p className="small mb-0">
              &copy; 1997-{new Date().getFullYear()} Netflix, Inc.
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default NetflixFooter;


