import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer id="contact" className="bg-dark text-light py-5">
      <div className="container py-4">
        <div className="row g-4">
          <div className="col-lg-4 mb-4">
            <div className="d-flex align-items-center mb-4">
              <div className="rounded-circle d-flex align-items-center justify-content-center me-3" style={{ width: '40px', height: '40px', background: 'linear-gradient(135deg, #059669, #d97706)' }}>
                <span className="text-white">🌿</span>
              </div>
              <span className="h4 fw-bold mb-0">AyurNutriCare</span>
            </div>
            <p className="text-light-emphasis mb-4">
              Empowering Ayurvedic practitioners with modern technology to deliver 
              exceptional patient care through personalized nutrition guidance.
            </p>
            <div className="d-flex gap-3">
              <a href="#" className="btn btn-outline-light btn-sm rounded-circle" style={{ width: '40px', height: '40px' }}>
                <span>f</span>
              </a>
              <a href="#" className="btn btn-outline-light btn-sm rounded-circle" style={{ width: '40px', height: '40px' }}>
                <span>t</span>
              </a>
              <a href="#" className="btn btn-outline-light btn-sm rounded-circle" style={{ width: '40px', height: '40px' }}>
                <span>in</span>
              </a>
              <a href="#" className="btn btn-outline-light btn-sm rounded-circle" style={{ width: '40px', height: '40px' }}>
                <span>@</span>
              </a>
            </div>
          </div>

          <div className="col-lg-2 col-md-6 mb-4">
            <h5 className="fw-bold mb-3 text-success">Product</h5>
            <ul className="list-unstyled">
              <li className="mb-2">
                <a href="#" className="text-light-emphasis text-decoration-none">Features</a>
              </li>
              <li className="mb-2">
                <a href="#" className="text-light-emphasis text-decoration-none">Pricing</a>
              </li>
              <li className="mb-2">
                <a href="#" className="text-light-emphasis text-decoration-none">Demo</a>
              </li>
              <li className="mb-2">
                <a href="#" className="text-light-emphasis text-decoration-none">API</a>
              </li>
            </ul>
          </div>

          <div className="col-lg-2 col-md-6 mb-4">
            <h5 className="fw-bold mb-3 text-success">Resources</h5>
            <ul className="list-unstyled">
              <li className="mb-2">
                <a href="#" className="text-light-emphasis text-decoration-none">Documentation</a>
              </li>
              <li className="mb-2">
                <a href="#" className="text-light-emphasis text-decoration-none">Help Center</a>
              </li>
              <li className="mb-2">
                <a href="#" className="text-light-emphasis text-decoration-none">Blog</a>
              </li>
              <li className="mb-2">
                <a href="#" className="text-light-emphasis text-decoration-none">Community</a>
              </li>
            </ul>
          </div>

          <div className="col-lg-2 col-md-6 mb-4">
            <h5 className="fw-bold mb-3 text-success">Company</h5>
            <ul className="list-unstyled">
              <li className="mb-2">
                <a href="#" className="text-light-emphasis text-decoration-none">About Us</a>
              </li>
              <li className="mb-2">
                <a href="#" className="text-light-emphasis text-decoration-none">Careers</a>
              </li>
              <li className="mb-2">
                <a href="#" className="text-light-emphasis text-decoration-none">Press</a>
              </li>
              <li className="mb-2">
                <a href="#" className="text-light-emphasis text-decoration-none">Contact</a>
              </li>
            </ul>
          </div>

          <div className="col-lg-2 col-md-6 mb-4">
            <h5 className="fw-bold mb-3 text-success">Legal</h5>
            <ul className="list-unstyled">
              <li className="mb-2">
                <a href="#" className="text-light-emphasis text-decoration-none">Privacy Policy</a>
              </li>
              <li className="mb-2">
                <a href="#" className="text-light-emphasis text-decoration-none">Terms of Service</a>
              </li>
              <li className="mb-2">
                <a href="#" className="text-light-emphasis text-decoration-none">HIPAA Compliance</a>
              </li>
              <li className="mb-2">
                <a href="#" className="text-light-emphasis text-decoration-none">Security</a>
              </li>
            </ul>
          </div>
        </div>

        <hr className="border-secondary my-4" />

        <div className="row align-items-center">
          <div className="col-md-6">
            <p className="text-light-emphasis mb-0">
              © 2024 AyurNutriCare. All rights reserved. 
              <span className="text-success"> Made with 🌿 for Ayurvedic practitioners</span>
            </p>
          </div>
          <div className="col-md-6 text-md-end">
            <div className="d-flex flex-wrap justify-content-md-end gap-4">
              <span className="badge bg-success bg-opacity-10 text-success">
                🔒 HIPAA Compliant
              </span>
              <span className="badge bg-success bg-opacity-10 text-success">
                ☁️ Cloud Secure
              </span>
              <span className="badge bg-success bg-opacity-10 text-success">
                📱 Mobile Ready
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;