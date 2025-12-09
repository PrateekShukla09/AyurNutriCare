import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light">
      <div className="text-center">
        <h1 className="display-1 fw-bold text-success">404</h1>
        <p className="fs-3 text-muted">Page not found</p>
        <p className="lead">
          The page you're looking for doesn't exist.
        </p>
        <Link to="/" className="btn btn-success">
          Go back home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;