import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../features/auth/AuthContext';
import { Eye, EyeOff, Lock, Mail, Loader2, Navigation, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState('');

    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsSubmitting(true);

        const result = await login(email, password);

        if (result.success) {
            navigate('/');
        } else {
            setError(result.message);
            setIsSubmitting(false);
        }
    };

    return (
        <div className="relative flex min-h-screen items-center justify-center bg-gray-50 overflow-hidden">
            <div className="absolute inset-0 z-0 opacity-30">
                <div className="absolute inset-0 bg-gradient-to-br from-gray-100 via-gray-200 to-gray-300">
                    <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gray-400/20 rounded-full blur-3xl animate-pulse" />
                    <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gray-500/20 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}} />
                </div>
            </div>

            <div className="relative z-10 w-full max-w-md px-4 animate-fade-in">
                <div className="overflow-hidden rounded-3xl glass-morphism shadow-[0_32px_64px_-16px_rgba(0,0,0,0.5)]">
                    <div className="px-8 pt-10 pb-12">
                        <div className="text-center mb-10">
                            <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gray-100 text-gray-700 mb-4">
                                <Navigation size={32} />
                            </div>
                            <h2 className="text-3xl font-bold tracking-tight text-gray-900">Welcome Back</h2>
                            <p className="mt-2 text-sm text-gray-600">Enterprise Fleet Management System</p>
                        </div>

                        {error && (
                            <div className="mb-6 rounded-xl bg-danger/10 p-4 text-sm text-danger border border-danger/20 animate-shake">
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2 ml-1">Email Address</label>
                                    <div className="relative group">
                                        <div className="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400 group-focus-within:text-gray-600 transition-colors">
                                            <Mail size={18} />
                                        </div>
                                        <input
                                            type="email"
                                            required
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            placeholder="admin@fleetflow.com"
                                            className="block w-full rounded-xl border-0 bg-gray-50 pl-11 pr-4 py-3.5 text-gray-900 ring-1 ring-inset ring-gray-200 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-gray-400 focus:bg-white transition-all outline-none"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2 ml-1">Password</label>
                                    <div className="relative group">
                                        <div className="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400 group-focus-within:text-gray-600 transition-colors">
                                            <Lock size={18} />
                                        </div>
                                        <input
                                            type={showPassword ? 'text' : 'password'}
                                            required
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            placeholder="••••••••"
                                            className="block w-full rounded-xl border-0 bg-gray-50 pl-11 pr-12 py-3.5 text-gray-900 ring-1 ring-inset ring-gray-200 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-gray-400 focus:bg-white transition-all outline-none"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute inset-y-0 right-0 flex items-center pr-4 text-gray-400 hover:text-gray-700 transition-colors"
                                        >
                                            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center justify-between px-1">
                                <div className="flex items-center">
                                    <input type="checkbox" className="h-4 w-4 rounded border-gray-300 text-gray-600 focus:ring-gray-400" id="remember" />
                                    <label htmlFor="remember" className="ml-2 text-sm text-gray-600 cursor-pointer">Remember me</label>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => toast.error('Account recovery system is currently offline. Please contact IT support.')}
                                    className="text-sm font-semibold text-gray-700 hover:text-gray-900 transition-colors outline-none"
                                >
                                    Forgot password?
                                </button>
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="group relative flex w-full justify-center rounded-xl bg-gray-800 px-4 py-4 text-sm font-bold text-white shadow-xl hover:bg-gray-700 hover:-translate-y-0.5 active:translate-y-0 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-all disabled:opacity-70 disabled:pointer-events-none overflow-hidden"
                            >
                                {isSubmitting ? (
                                    <Loader2 className="animate-spin" size={20} />
                                ) : (
                                    <>
                                        <span className="relative z-10 font-bold uppercase tracking-widest">Authorize Access</span>
                                        <div className="absolute inset-x-0 bottom-0 h-1 bg-gray-400 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
                                    </>
                                )}
                            </button>
                        </form>
                    </div>

                    <div className="bg-gray-50 px-8 py-5 border-t border-gray-100 text-center">
                        <p className="text-xs text-gray-500 font-medium uppercase tracking-tighter mb-1">Powered by FleetFlow Logistics Engine v1.0</p>
                        <p className="text-xs text-gray-600 font-medium">
                            Don't have an account?{' '}
                            <Link to="/signup" className="text-gray-800 font-bold hover:underline">
                                Sign Up
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;

