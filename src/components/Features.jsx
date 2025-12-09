const Features = () => {
  const features = [
    {
      icon: "👥",
      title: "Patient & Appointment Management",
      description: "Comprehensive patient profiles with age, gender, dietary habits, meal frequency, and critical health parameters. Streamlined appointment scheduling."
    },
    {
      icon: "🌿",
      title: "Ayurvedic + Nutrient-Based Diet Planning",
      description: "Create balanced diet plans combining modern nutritional science with Ayurvedic principles including doshas, six tastes (Rasa), and food properties."
    },
    {
      icon: "📊",
      title: "Progress Tracking Dashboard",
      description: "Monitor patient progress with detailed analytics, nutritional reports, and Ayurvedic compliance tracking in real-time."
    },
    {
      icon: "🔒",
      title: "Secure Cloud Access",
      description: "HIPAA-compliant cloud storage with multi-device access. Your patient data is secure and accessible anytime, anywhere."
    },
    {
      icon: "🍽️",
      title: "8,000+ Food Database",
      description: "Extensive database covering Indian, multicultural, and international cuisines with complete nutritional and Ayurvedic categorization."
    },
    {
      icon: "📋",
      title: "Automated Recipe Analysis",
      description: "Generate detailed diet charts with automated nutrient analysis and recipe-based meal planning for actionable patient guidance."
    }
  ];

  return (
    <section id="features" className="py-5 bg-light">
      <div className="container py-5">
        <div className="text-center mb-5">
          <div className="mb-3">
            <span className="badge bg-success bg-opacity-10 text-success px-3 py-2 rounded-pill">
              ✨ Powerful Features
            </span>
          </div>
          <h2 className="display-5 fw-bold text-dark mb-4">
            Everything You Need for 
            <span className="text-success"> Modern Ayurvedic Practice</span>
          </h2>
          <p className="lead text-muted mx-auto" style={{ maxWidth: '600px' }}>
            Seamlessly blend traditional Ayurvedic wisdom with cutting-edge nutrition science 
            to deliver exceptional patient care.
          </p>
        </div>

        <div className="row g-4">
          {features.map((feature, index) => (
            <div key={index} className="col-md-6 col-lg-4">
              <div className="card h-100 border-0 shadow-sm hover-lift">
                <div className="card-body p-4">
                  <div className="rounded-circle bg-success bg-opacity-10 d-inline-flex align-items-center justify-content-center mb-4" style={{ width: '60px', height: '60px' }}>
                    <span className="fs-3">{feature.icon}</span>
                  </div>
                  
                  <h3 className="h5 fw-bold text-dark mb-3">{feature.title}</h3>
                  <p className="text-muted mb-4">{feature.description}</p>
                  
                  <a href="#" className="text-success fw-medium text-decoration-none">
                    Learn more →
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-5">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="card border-0 shadow-lg" style={{ background: 'linear-gradient(135deg, #059669, #d97706)' }}>
                <div className="card-body p-5 text-white text-center">
                  <h3 className="h3 fw-bold mb-3">Ready to Transform Your Practice?</h3>
                  <p className="lead opacity-90 mb-4">
                    Join hundreds of Ayurvedic practitioners who've revolutionized their patient care with AyurNutriCare.
                  </p>
                  <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center">
                    <button className="btn btn-light btn-lg px-4 py-3 rounded-pill">
                      Start Free Trial
                    </button>
                    <button className="btn btn-outline-light btn-lg px-4 py-3 rounded-pill">
                      Schedule Demo
                    </button>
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

export default Features;