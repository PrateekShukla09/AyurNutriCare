import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/AuthButton';
import { OTPInput } from '@/components/ui/OTPInput';
import AuthLayout from './AuthLayout';
import { Mail, CheckCircle, AlertCircle, ArrowRight, RefreshCw, ShieldCheck } from 'lucide-react';

// 1. Verification Email Sent Page
export const VerifyEmailSent = () => {
    const [timer, setTimer] = useState(30);

    useEffect(() => {
        const interval = setInterval(() => {
            setTimer((prev) => (prev > 0 ? prev - 1 : 0));
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    return (
        <AuthLayout
            title="Verify Your Email"
            subtitle="We've sent a secure verification link to your inbox."
        >
            <div className="flex flex-col items-center text-center space-y-6">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-2">
                    <Mail className="h-10 w-10 text-primary" />
                </div>

                <div className="space-y-2">
                    <p className="text-gray-600">
                        Please check your inbox and click the link to activate your AyurNutriCare account.
                    </p>
                    <p className="font-medium text-gray-800">user@example.com</p>
                </div>

                <div className="w-full space-y-4">
                    <Button
                        variant="outline"
                        className="w-full"
                        disabled={timer > 0}
                    >
                        {timer > 0 ? `Resend Email in ${timer}s` : "Resend Verification Email"}
                    </Button>

                    <Link to="/login">
                        <Button variant="link" className="text-gray-500">
                            Back to Login
                        </Button>
                    </Link>
                </div>

                <div className="flex items-center justify-center gap-2 text-xs text-gray-400">
                    <AlertCircle className="h-3 w-3" />
                    <span>Link expires in 15 minutes for security.</span>
                </div>
            </div>
        </AuthLayout>
    );
};

// 2. Email Verified Successfully Page
export const VerifyEmailSuccess = () => {
    return (
        <AuthLayout
            title="Email Verified!"
            subtitle="Your account is now active."
        >
            <div className="flex flex-col items-center text-center space-y-6">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-2 animate-bounce">
                    <CheckCircle className="h-10 w-10 text-primary" />
                </div>

                <p className="text-gray-600">
                    Welcome to AyurNutriCare — your companion for Ayurvedic diet analysis & patient management.
                </p>

                <Link to="/login" className="w-full">
                    <Button className="w-full bg-primary hover:bg-primary/90">
                        Go to Login <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                </Link>
            </div>
        </AuthLayout>
    );
};

// 3. Invalid / Expired Token Page
export const VerifyEmailFailed = () => {
    return (
        <AuthLayout
            title="Link Expired"
            subtitle="Verification link is invalid or expired."
        >
            <div className="flex flex-col items-center text-center space-y-6">
                <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mb-2">
                    <AlertCircle className="h-10 w-10 text-red-500" />
                </div>

                <p className="text-gray-600">
                    Please request a new verification email to activate your account.
                </p>

                <div className="w-full space-y-4">
                    <Button className="w-full">
                        Resend Verification Link
                    </Button>

                    <Link to="/login">
                        <Button variant="link" className="text-gray-500">
                            Back to Login
                        </Button>
                    </Link>
                </div>
            </div>
        </AuthLayout>
    );
};

// 4. OTP Verification Page
export const OTPVerify = () => {
    const navigate = useNavigate();
    const [timer, setTimer] = useState(30);
    const [isComplete, setIsComplete] = useState(false);

    useEffect(() => {
        const interval = setInterval(() => {
            setTimer((prev) => (prev > 0 ? prev - 1 : 0));
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    const handleOTPComplete = (otp) => {
        console.log("OTP Entered:", otp);
        setIsComplete(true);
    };

    const handleVerify = () => {
        if (isComplete) {
            navigate('/dashboard');
        }
    };

    return (
        <AuthLayout
            title="Verify Your Account"
            subtitle="Enter the 6-digit OTP sent to your mobile/email."
        >
            <div className="flex flex-col items-center space-y-8">
                <OTPInput length={6} onComplete={handleOTPComplete} />

                <div className="text-center text-sm text-gray-500">
                    {timer > 0 ? (
                        <p>Resend OTP in <span className="font-medium text-gray-900">{timer}s</span></p>
                    ) : (
                        <button className="text-primary font-medium hover:underline flex items-center justify-center w-full gap-1">
                            <RefreshCw className="h-3 w-3" /> Resend OTP
                        </button>
                    )}
                </div>

                <div className="w-full space-y-4">
                    <Button
                        className="w-full bg-primary hover:bg-primary/90"
                        disabled={!isComplete}
                        onClick={handleVerify}
                    >
                        Verify OTP
                    </Button>

                    <Link to="/login" className="block text-center">
                        <Button variant="link" className="text-gray-500">
                            Back to Login
                        </Button>
                    </Link>
                </div>

                <div className="flex items-center justify-center gap-2 text-xs text-gray-400">
                    <ShieldCheck className="h-3 w-3" />
                    <span>Your data is protected with end-to-end encryption</span>
                </div>
            </div>
        </AuthLayout>
    );
};
