import heroImage from "@/assets/hero-ayurveda.jpg";

const Hero = () => {
  return (
    <section className="position-relative overflow-hidden" style={{ background: 'linear-gradient(135deg, rgba(5, 150, 105, 0.1), rgba(217, 119, 6, 0.1))' }}>
      <div className="container py-5">
        <div className="row align-items-center min-vh-100">
          <div className="col-lg-6 mb-5 mb-lg-0">
            <div className="mb-4">
              <span className="badge bg-success bg-opacity-10 text-success px-3 py-2 rounded-pill">
                🌿 Modern Ayurvedic Practice Management
              </span>
            </div>
            
            <h1 className="display-4 fw-bold text-dark mb-4">
              Transform Your 
              <span className="text-success"> Ayurvedic Practice</span> with 
              <span className="text-warning"> Smart Nutrition</span>
            </h1>
            
            <p className="lead text-muted mb-5">
              Comprehensive cloud-based software combining traditional Ayurvedic wisdom 
              with modern nutrient analysis. Manage 8,000+ foods, create personalized 
              diet plans, and deliver holistic care to your patients.
            </p>
            
            <div className="d-flex flex-column flex-sm-row gap-3 mb-5">
              <button className="btn btn-success btn-lg px-4 py-3 rounded-pill">
                Start Free Trial
                <span className="ms-2">→</span>
              </button>
              <button className="btn btn-outline-success btn-lg px-4 py-3 rounded-pill">
                Watch Demo
                <span className="ms-2">▶</span>
              </button>
            </div>
            
            <div className="row text-center">
              <div className="col-4">
                <div className="fw-bold fs-4 text-success">8,000+</div>
                <small className="text-muted">Food Items</small>
              </div>
              <div className="col-4">
                <div className="fw-bold fs-4 text-warning">500+</div>
                <small className="text-muted">Practitioners</small>
              </div>
              <div className="col-4">
                <div className="fw-bold fs-4 text-success">10,000+</div>
                <small className="text-muted">Patients</small>
              </div>
            </div>
          </div>
          
          <div className="col-lg-6">
            <div className="position-relative">
              <img 
                src={heroImage} 
                alt="Ayurvedic nutrition consultation" 
                className="img-fluid rounded-4 shadow-lg position-relative"
                style={{ zIndex: 2 }}
              />
              
              <div className="position-absolute bottom-0 end-0 bg-white rounded-3 shadow-lg p-3 me-4 mb-4" style={{ zIndex: 3 }}>
                <div className="d-flex align-items-center">
                  <div className="rounded-circle bg-success bg-opacity-10 p-2 me-3">
                    <span className="text-success">✓</span>
                  </div>
                  <div>
                    <div className="fw-bold text-dark">Diet Plan Created</div>
                    <small className="text-muted">Vata-Pitta Constitution</small>
                  </div>
                </div>
              </div>
              
              <div className="position-absolute top-0 start-0 bg-white rounded-3 shadow-lg p-3 ms-4 mt-4" style={{ zIndex: 3 }}>
                <div className="d-flex align-items-center">
                  <div className="rounded-circle bg-warning bg-opacity-10 p-2 me-3">
                    <span className="text-warning">🌾</span>
                  </div>
                  <div>
                    <div className="fw-bold text-dark">Ayurvedic Analysis</div>
                    <small className="text-muted">Complete nutritional profile</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;