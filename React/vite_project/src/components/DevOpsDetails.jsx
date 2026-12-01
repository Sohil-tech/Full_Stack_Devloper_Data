import React, { useEffect } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import DevOpsData from "../data/DevOpsData";

const DevOpsDetails = () => {
    const routeParams = useParams();
    const locationState = useLocation();
    const { pathname, hash } = useLocation();
    const navigate = useNavigate();

    const currentModule = DevOpsData.find(
        (item) => String(item.id) === String(routeParams.moduleId)
    );

    useEffect(() => {
        if (hash) {
            const elementToScroll = document.querySelector(hash);
            if (elementToScroll) {
                setTimeout(() => {
                    elementToScroll.scrollIntoView({ behavior: "smooth" });
                }, 100);
            }
        }
    }, [hash]);

    const scrollToTopWindow = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    const handleReturnBack = () => {
        scrollToTopWindow();
        navigate("/devops");
    };

    if (!currentModule) {
        return (
            <div className="p-5 text-center bg-light min-vh-100 d-flex flex-column justify-content-center align-items-center">
                <h3 className="text-danger fw-bold">⚠️ 404 - Module Not Found!</h3>
                <p className="text-muted">Requested Module ID <strong>{routeParams.moduleId}</strong> does not exist.</p>
                <button className="btn btn-dark mt-3 rounded-pill px-4 shadow-sm" onClick={() => navigate(-1)}>
                    ← Return Back
                </button>
            </div>
        );
    }

    return (
        <div className="p-4" style={{ backgroundColor: "#eef2f7", minHeight: "100vh" }}>
            <div className="container py-3 bg-white shadow-sm rounded-4 p-4 border-0">
                <h2 className="fw-bold text-info mb-3">📖 Module Detail Reader</h2>
                <hr className="mb-4" />

                <div className="row g-3 mb-4">
                    <div className="col-md-6">
                        <div className="p-3 bg-light rounded-3 border">
                            <p className="fw-semibold text-secondary small mb-1">Current Pathname:</p>
                            <code className="text-dark">{pathname}</code>
                        </div>
                    </div>
                    <div className="col-md-6">
                        <div className="p-3 bg-light rounded-3 border">
                            <p className="fw-semibold text-secondary small mb-1">URL Parameters (Params):</p>
                            <code className="text-dark">{JSON.stringify(routeParams)}</code>
                        </div>
                    </div>
                </div>

                <div className="mb-4">
                    <p className="fw-semibold text-secondary small mb-1">Full Location Object State:</p>
                    <pre className="bg-dark text-light p-3 rounded-3 small" style={{ maxHeight: "130px", overflowY: "auto" }}>
                        {JSON.stringify(locationState, null, 2)}
                    </pre>
                </div>
                <hr />

                <div className="mt-4" id="devops-content">
                    <img 
                        src={currentModule.image} 
                        alt={currentModule.title} 
                        style={{ width: "100%", maxHeight: "400px", objectFit: "cover" }} 
                        className="mb-4 rounded-4 shadow-sm"
                    />
                    <h1 className="fw-bold text-dark display-6 mb-3">{currentModule.title}</h1>
                    <p className="text-muted mb-3"><strong>Lead Engineer:</strong> {currentModule.engineer}</p>
                    <p className="lead text-secondary lh-lg mb-4">{currentModule.body}</p>
                    
                    <div className="d-flex gap-3 text-muted small bg-light p-3 rounded-3 border d-inline-block">
                        <span>👁️ <strong>Views:</strong> {currentModule.views}</span>
                        <span>•</span>
                        <span>❤️ <strong>Likes:</strong> {currentModule.reactions.likes}</span>
                    </div>
                </div>

                <div className="mt-5 d-flex gap-3 flex-wrap pt-3 border-top">
                    <button 
                        className="btn btn-info rounded-pill px-4 shadow-sm text-dark fw-semibold" 
                        onClick={handleReturnBack}
                    >
                        ← Back to Directory Top
                    </button>

                    <button 
                        className="btn btn-outline-dark rounded-pill px-4 shadow-sm" 
                        onClick={scrollToTopWindow}
                    >
                        ⬆️ Back to Top
                    </button>
                </div>
            </div>
        </div>
    );
};

export default DevOpsDetails;