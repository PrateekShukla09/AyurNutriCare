import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Input } from '@/components/ui/AuthInput';
import { Button } from '@/components/ui/AuthButton';
import AuthLayout from './AuthLayout';
import { Lock, User, Phone, Mail, Stethoscope } from 'lucide-react';

const SignupForm = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        fullName: '',
        mobile: '',
        email: '',
        password: '',
        confirmPassword: '',
        role: 'patient'
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Handle signup logic
        console.log("Signup submitted", formData);
        navigate('/verify-email-sent');
    };

    return (
        <AuthLayout
            title="Create Account"
            subtitle="Join AyurNutriCare today"
        >
            <form onSubmit={handleSubmit}>
                <div className="position-relative mb-3">
                    <Input
                        label="Full Name"
                        name="fullName"
                        type="text"
                        placeholder="John Doe"
                        className="ps-5"
                        value={formData.fullName}
                        onChange={handleChange}
                        required
                    />
                    <User className="position-absolute top-50 start-0 translate-middle-y ms-3 text-muted" size={16} style={{ marginTop: '14px' }} />
                </div>

                <div className="row g-3 mb-3">
                    <div className="col-md-6 position-relative">
                        <Input
                            label="Mobile Number"
                            name="mobile"
                            type="tel"
                            placeholder="+91 9876543210"
                            className="ps-5"
                            value={formData.mobile}
                            onChange={handleChange}
                            required
                        />
                        <Phone className="position-absolute top-50 start-0 translate-middle-y ms-4 text-muted" size={16} style={{ marginTop: '14px' }} />
                    </div>
                    <div className="col-md-6 position-relative">
                        <Input
                            label="Email Address"
                            name="email"
                            type="email"
                            placeholder="john@example.com"
                            className="ps-5"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                        <Mail className="position-absolute top-50 start-0 translate-middle-y ms-4 text-muted" size={16} style={{ marginTop: '14px' }} />
                    </div>
                </div>

                <div className="position-relative mb-3">
                    <label className="form-label small fw-medium text-muted">User Role</label>
                    <div className="position-relative">
                        <select
                            name="role"
                            className="form-select ps-5"
                            value={formData.role}
                            onChange={handleChange}
                        >
                            <option value="dietitian">Ayurvedic Dietitian</option>
                            <option value="doctor">Doctor</option>
                            <option value="admin">Hospital Admin</option>
                            <option value="patient">Patient</option>
                        </select>
                        <Stethoscope className="position-absolute top-50 start-0 translate-middle-y ms-3 text-muted" size={16} />
                    </div>
                    <p className="form-text text-muted small mt-1">
                        {formData.role === 'dietitian' && "Manage patients, generate diet charts, analyze nutrients."}
                        {formData.role === 'doctor' && "View patient progress & assign diet plans."}
                        {formData.role === 'admin' && "Manage staff, data security, reports."}
                        {formData.role === 'patient' && "View personal diet charts & recommendations."}
                    </p>
                </div>

                <div className="row g-3 mb-3">
                    <div className="col-md-6 position-relative">
                        <Input
                            label="Password"
                            name="password"
                            type="password"
                            placeholder="******"
                            className="ps-5"
                            value={formData.password}
                            onChange={handleChange}
                            required
                        />
                        <Lock className="position-absolute top-50 start-0 translate-middle-y ms-4 text-muted" size={16} style={{ marginTop: '14px' }} />
                    </div>
                    <div className="col-md-6 position-relative">
                        <Input
                            label="Confirm Password"
                            name="confirmPassword"
                            type="password"
                            placeholder="******"
                            className="ps-5"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            required
                        />
                        <Lock className="position-absolute top-50 start-0 translate-middle-y ms-4 text-muted" size={16} style={{ marginTop: '14px' }} />
                    </div>
                </div>

                <div className="form-check mb-4">
                    <input
                        type="checkbox"
                        id="terms"
                        className="form-check-input"
                        required
                    />
                    <label htmlFor="terms" className="form-check-label small text-muted">
                        I agree to <a href="#" className="text-success text-decoration-none">Terms</a> & <a href="#" className="text-success text-decoration-none">Privacy Policy</a>
                    </label>
                </div>

                <Button type="submit" className="w-100 btn-success mb-4">
                    Create Account
                </Button>

                <div className="text-center small">
                    <span className="text-muted">Already have an account? </span>
                    <Link to="/login" className="text-success fw-medium text-decoration-none">
                        Sign in
                    </Link>
                </div>
            </form>
        </AuthLayout>
    );
};

export default SignupForm;
