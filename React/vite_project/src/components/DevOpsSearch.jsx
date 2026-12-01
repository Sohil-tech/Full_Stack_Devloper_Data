import React, { useState } from "react";
import { Container, Row, Col, Card, Form, InputGroup, Button } from "react-bootstrap";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import DevOpsData from "../data/DevOpsData";

const DevOpsSearch = () => {
    const [searchKeyword, setSearchKeyword] = useState("");
    const navigate = useNavigate();
    const locationInfo = useLocation();

    const parsedQuery = new URLSearchParams(locationInfo.search);
    const filterQuery = parsedQuery.get("keyword") || "";

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        if (searchKeyword.trim() !== "") {
            navigate(`/devops-search?keyword=${searchKeyword}`);
        } else {
            navigate("/devops-search");
        }
    };

    const matchingItems = DevOpsData.filter((item) =>
        item.title.toLowerCase().includes(filterQuery.toLowerCase()) ||
        item.body.toLowerCase().includes(filterQuery.toLowerCase())
    );

    return (
        <div className="p-4" style={{ backgroundColor: "#eef2f7", minHeight: "100vh" }}>
            <div className="d-flex justify-content-between align-items-center mb-3">
                <h2 className="fw-bold text-dark mb-0">🔍 DevOps Query Search</h2>
                <Button variant="outline-dark" className="rounded-pill px-4 btn-sm fw-semibold" onClick={() => navigate(-1)}>
                    ← Back
                </Button>
            </div>
            <hr />

            <Container className="px-0 mb-4">
                <Row>
                    <Col md={7}>
                        <Form onSubmit={handleSearchSubmit}>
                            <InputGroup className="shadow-sm rounded-pill overflow-hidden border">
                                <Form.Control
                                    placeholder="Type keyword to filter modules..."
                                    value={searchKeyword}
                                    onChange={(e) => setSearchKeyword(e.target.value)}
                                    className="border-0 py-2 ps-4"
                                    style={{ backgroundColor: "#fff" }}
                                />
                                <Button variant="info" type="submit" className="px-4 fw-semibold text-white">
                                    Filter
                                </Button>
                            </InputGroup>
                        </Form>
                    </Col>
                </Row>
            </Container>

            <div className="card border-0 shadow-sm rounded-4 p-3 mb-4 bg-white">
                <p className="text-secondary fw-semibold mb-2 small">📍 Router Location & Search Parameters:</p>
                <pre className="bg-dark text-light p-3 rounded-3 mb-0 small" style={{ maxHeight: "140px", overflowY: "auto" }}>
                    {JSON.stringify(locationInfo, null, 2)}
                </pre>
            </div>
            <hr />

            <Container className="p-0">
                <Row>
                    {matchingItems.length > 0 ? (
                        matchingItems.map((item) => (
                            <Col key={item.id} md={6} lg={4} className="mb-4">
                                <Card className="h-100 shadow-sm border-0 rounded-4 overflow-hidden bg-white">
                                    <div className="position-relative">
                                        <Card.Img
                                            variant="top"
                                            src={item.image}
                                            alt={item.title}
                                            style={{ height: "180px", objectFit: "cover" }}
                                        />
                                        <span className="badge bg-info position-absolute top-0 end-0 m-3 px-2 py-1 rounded-pill text-dark">
                                            Found
                                        </span>
                                    </div>
                                    <Card.Body className="d-flex flex-column p-4">
                                        <Card.Title className="fw-bold fs-6 text-dark">{item.title}</Card.Title>
                                        <Card.Text className="text-muted small flex-grow-1">
                                            {item.body.substring(0, 60)}...
                                        </Card.Text>

                                        <NavLink to={`/devops/${item.id} #devops-content`} className="btn btn-info btn-sm mt-3 rounded-pill fw-semibold py-2 text-dark">
                                        View Module →
                                    </NavLink>
                                </Card.Body>
                            </Card>
                            </Col>
                ))
                ) : (
                <Col className="text-center py-5">
                    <h4 className="text-muted">No topics matched your search "{filterQuery}".</h4>
                    <p className="text-secondary small">Try searching terms like "Docker", "Kubernetes", or "Terraform".</p>
                </Col>
                    )}
            </Row>
        </Container>
        </div >
    );
}

export default DevOpsSearch;