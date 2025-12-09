import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="navbar navbar-expand-lg navbar-light bg-white border-bottom sticky-top"
      style={{
        backgroundColor: "rgba(255, 255, 255, 0.95)",
        backdropFilter: "blur(10px)",
        paddingTop: "0.25rem",
        paddingBottom: "0.25rem",
        minHeight: "56px"
      }}
    >
      <div className="container align-items-center">
        <Link to="/" className="navbar-brand d-flex align-items-center m-0 text-decoration-none">
          <div className="rounded-circle d-flex align-items-center justify-content-center me-2" style={{ width: '28px', height: '28px', background: 'linear-gradient(135deg, #059669, #d97706)' }}>
            <span className="text-white" style={{ fontSize: "17px" }}>🌿</span>
          </div>
          <span className="fw-bold fs-4 m-0 text-dark">AyurNutriCare</span>
        </Link>

        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <nav className="navbar-nav ms-auto me-4 d-flex gap-4">
            <Link to="/" className="nav-link py-2">Home</Link>
            <Link to="/dashboard" className="nav-link py-2">Dashboard</Link>
            <a href="#features" className="nav-link py-2">Features</a>
            <a href="#contact" className="nav-link py-2">Contact</a>
          </nav>

          <div className="d-flex gap-3">
            <Link to="/login" className="btn btn-outline-secondary btn-sm">Login</Link>
            <Link to="/signup" className="btn btn-success btn-sm">Sign Up</Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;