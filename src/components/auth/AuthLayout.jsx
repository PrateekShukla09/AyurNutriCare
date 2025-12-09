import React from 'react';
import authBg from '../../assets/auth-bg.png';

const AuthLayout = ({ children, title, subtitle }) => {
    return (
        <div className="d-flex min-vh-100 w-100 bg-light">
            {/* Left Side - Illustration */}
            <div className="d-none d-lg-flex col-lg-6 position-relative overflow-hidden align-items-center justify-center bg-gradient-ayur">
                <div className="position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-10" style={{ zIndex: 1 }} />
                <img
                    src={authBg}
                    alt="Ayurveda Illustration"
                    className="position-absolute top-0 start-0 w-100 h-100 object-fit-cover"
                />
                <div className="position-relative text-white text-center p-5" style={{ zIndex: 2 }}>
                    <h1 className="display-4 fw-bold mb-4">AyurNutriCare</h1>
                    <p className="lead text-white-50">
                        Comprehensive Cloud-Based Practice Management & Nutrient Analysis Software
                    </p>
                </div>
            </div>

            {/* Right Side - Form */}
            <div className="col-12 col-lg-6 d-flex flex-column align-items-center justify-center p-4 p-lg-5 animate-fade-in">
                <div className="w-100" style={{ maxWidth: '450px' }}>
                    <div className="text-center mb-4">
                        <div className="d-flex justify-content-center mb-4">
                            {/* Logo Placeholder */}
                            <div className="rounded-circle bg-success d-flex align-items-center justify-content-center text-white" style={{ width: '48px', height: '48px' }}>
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-leaf"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" /><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" /></svg>
                            </div>
                        </div>
                        <h2 className="h2 fw-bold text-dark">{title}</h2>
                        <p className="text-muted">{subtitle}</p>
                    </div>

                    {children}

                    <div className="mt-5 text-center small text-muted">
                        <p className="mb-2">© 2025 AyurNutriCare – MedTech x Ayurveda</p>
                        <div className="d-flex justify-content-center gap-3">
                            <a href="#" className="text-decoration-none text-muted hover-text-primary">Privacy Policy</a>
                            <a href="#" className="text-decoration-none text-muted hover-text-primary">Terms of Use</a>
                            <a href="#" className="text-decoration-none text-muted hover-text-primary">Contact Support</a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AuthLayout;
