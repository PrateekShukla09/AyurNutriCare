import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Input } from '@/components/ui/AuthInput';
import { Button } from '@/components/ui/AuthButton';
import AuthLayout from './AuthLayout';
import { Eye, EyeOff, Lock, Mail } from 'lucide-react';

const LoginForm = () => {
    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        // Handle login logic here
        console.log("Login submitted");
        navigate('/dashboard');
    };

    return (
        <AuthLayout
            title="Welcome Back"
            subtitle="Sign in to access your dashboard"
        >
            <form onSubmit={handleSubmit}>
                <div className="d-flex flex-column gap-3 mb-4">
                    <div className="position-relative">
                        <Input
                            label="Email or Mobile Number"
                            type="text"
                            placeholder="Enter your email or mobile"
                            className="ps-5"
                        />
                        <Mail className="position-absolute top-50 start-0 translate-middle-y ms-3 text-muted" size={16} style={{ marginTop: '14px' }} />
                    </div>

                    <div className="position-relative">
                        <Input
                            label="Password"
                            type={showPassword ? "text" : "password"}
                            placeholder="Enter your password"
                            className="ps-5 pe-5"
                        />
                        <Lock className="position-absolute top-50 start-0 translate-middle-y ms-3 text-muted" size={16} style={{ marginTop: '14px' }} />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="btn btn-link position-absolute top-50 end-0 translate-middle-y me-2 text-muted p-0"
                            style={{ marginTop: '14px' }}
                        >
                            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                        </button>
                    </div>
                </div>

                <div className="d-flex align-items-center justify-content-between mb-4">
                    <div className="form-check">
                        <input
                            id="remember-me"
                            name="remember-me"
                            type="checkbox"
                            className="form-check-input"
                        />
                        <label htmlFor="remember-me" className="form-check-label small text-muted">
                            Remember me
                        </label>
                    </div>

                    <div className="small">
                        <a href="#" className="text-decoration-none text-success fw-medium">
                            Forgot your password?
                        </a>
                    </div>
                </div>

                <Button type="submit" className="w-100 btn-success mb-4">
                    Sign in
                </Button>

                <div className="position-relative mb-4">
                    <div className="position-absolute top-50 start-0 w-100 border-top" />
                    <div className="position-relative d-flex justify-content-center">
                        <span className="bg-white px-3 text-muted small">OR Login With</span>
                    </div>
                </div>

                <div className="row g-3 mb-4">
                    <div className="col-6">
                        <Button variant="social" type="button" className="w-100">
                            <svg className="me-2" width="20" height="20" viewBox="0 0 24 24">
                                <path
                                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                                    fill="#4285F4"
                                />
                                <path
                                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                                    fill="#34A853"
                                />
                                <path
                                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                                    fill="#FBBC05"
                                />
                                <path
                                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                                    fill="#EA4335"
                                />
                            </svg>
                            Google
                        </Button>
                    </div>
                    <div className="col-6">
                        <Button variant="social" type="button" className="w-100">
                            <svg className="me-2 text-dark" width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24.02-1.44.58-2.2.44-3.06-.42C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.53 5.85.79 7.13-.67 1.95-1.7 3.84-2.84 4.08zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
                            </svg>
                            Apple
                        </Button>
                    </div>
                </div>

                <div className="text-center small mb-4">
                    <span className="text-muted">Don't have an account? </span>
                    <Link to="/signup" className="text-decoration-none text-success fw-medium">
                        Create a new account
                    </Link>
                </div>

                <div className="d-flex align-items-center justify-content-center gap-2 small text-muted">
                    <Lock size={12} />
                    <span>Your data is encrypted & secure (HIPAA Compliant)</span>
                </div>
            </form>
        </AuthLayout>
    );
};

export default LoginForm;
