import React, { useState, useEffect } from "react";
import { Container, Row, Col, Card, Form, InputGroup, Button } from "react-bootstrap";
import { NavLink, useNavigate } from "react-router-dom";
import DevOpsData from "../data/DevOpsData";

const DevOpsListing = () => {
  const navigate = useNavigate();
  const [displayTopBtn, setDisplayTopBtn] = useState(false);

  useEffect(() => {
    const checkScrollPosition = () => {
      if (window.scrollY > 200) {
        setDisplayTopBtn(true);
      } else {
        setDisplayTopBtn(false);
      }
    };
    window.addEventListener("scroll", checkScrollPosition);
    return () => window.removeEventListener("scroll", checkScrollPosition);
  }, []);

  const scrollToTopWindow = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleFormSubmission = (e) => {
    e.preventDefault();
    navigate("/devops-search");
  };

  return (
    <div className="p-4 position-relative" style={{ backgroundColor: "#eef2f7", minHeight: "100vh" }}>
      <div className="d-flex justify-content-between align-items-center mb-4 bg-white p-4 rounded-4 shadow-sm">
        <div>
          <h2 className="fw-bold text-info mb-1">🚀 DevOps & Cloud Portal</h2>
          <p className="text-muted mb-0 small">Learn modern infrastructure, containers, and deployment automation.</p>
        </div>
        <Button
          variant="info"
          className="rounded-pill px-4 shadow-sm fw-semibold text-white"
          onClick={() => {
            scrollToTopWindow();
            navigate('/devops/1#devops-content', { state: { role: "Administrator", source: "Quick Shortcut" } });
          }}
        >
          ⚡ Jump to First Topic
        </Button>
      </div>

      <Container className="px-0 mb-4">
        <Row>
          <Col md={7}>
            <Form onSubmit={handleFormSubmission}>
              <InputGroup className="shadow-sm rounded-pill overflow-hidden border">
                <Form.Control
                  placeholder="🔍 Search DevOps topics..."
                  aria-label="Search DevOps topics..."
                  onClick={() => navigate("/devops-search")}
                  readOnly
                  className="border-0 py-2 ps-4"
                  style={{ cursor: "pointer", backgroundColor: "#fff" }}
                />
                <Button variant="info" type="submit" className="px-4 fw-semibold text-white">
                  Search
                </Button>
              </InputGroup>
            </Form>
          </Col>
        </Row>
      </Container>

      <Container className="p-0">
        <Row>
          {DevOpsData && DevOpsData.map((item) => (
            <Col key={item.id} md={6} lg={4} className="mb-4">
              <Card className="h-100 shadow-sm border-0 rounded-4 overflow-hidden bg-white">
                <div className="position-relative">
                  <Card.Img
                    variant="top"
                    src={item.image}
                    alt={item.title}
                    style={{ height: "190px", objectFit: "cover" }}
                  />
                  <span className="badge bg-secondary position-absolute top-0 start-0 m-3 px-3 py-2 rounded-pill small">
                    {item.engineer}
                  </span>
                </div>
                <Card.Body className="d-flex flex-column p-4">
                  <Card.Title className="fw-bold text-dark fs-6 mb-2">{item.title}</Card.Title>
                  <Card.Text className="text-muted small flex-grow-1">
                    {item.body.substring(0, 65)}...
                  </Card.Text>

                  <NavLink
                    to={`/devops/${item.id}#devops-content`}
                  className="btn btn-outline-info btn-sm mt-3 rounded-pill fw-semibold py-2 text-dark"
                  state={{ fromListing: true }}
                                    >
                  Explore Topic →
                </NavLink>
              </Card.Body>
            </Card>
                        </Col>
                    ))}
      </Row>
    </Container>

            {
    displayTopBtn && (
      <Button
        variant="info"
        onClick={scrollToTopWindow}
        style={{
          position: "fixed",
          bottom: "30px",
          right: "30px",
          zIndex: 999,
          borderRadius: "50%",
          width: "50px",
          height: "50px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0px 6px 15px rgba(13, 202, 240, 0.4)",
          fontSize: "18px",
          color: "#fff"
        }}
        title="Scroll to Top"
      >
        TOP
      </Button>
    )
  }
        </div >
    );
};

export default DevOpsListing;