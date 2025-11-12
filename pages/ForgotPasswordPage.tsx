import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';
import Card from '../components/Card';
import { LeafIcon } from '../constants';

const ForgotPasswordPage: React.FC = () => {
    return (
        <div className="min-h-screen bg-gray-100 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
            <div className="sm:mx-auto sm:w-full sm:max-w-md">
                 <Link to="/" className="flex justify-center items-center space-x-2">
                    <LeafIcon className="h-12 w-12 text-primary" />
                    <h2 className="text-center text-3xl font-extrabold text-gray-900 font-display">
                        KhaadSeva
                    </h2>
                </Link>
            </div>
            <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
                <Card>
                    <h3 className="text-xl font-bold text-center mb-2">Forgot Your Password?</h3>
                    <p className="text-center text-sm text-gray-600 mb-6">Enter your email and we'll send you a reset link.</p>
                    <form>
                         <div className="mb-4">
                            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">
                                Email Address
                            </label>
                            <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" id="email" type="email" placeholder="you@example.com" />
                        </div>
                        <div className="flex items-center justify-between mb-4">
                            <Button type="submit" className="w-full">Send Reset Link</Button>
                        </div>
                    </form>
                     <p className="text-center text-sm text-gray-600 mt-4">
                        Remembered your password?{' '}
                        <Link to="/auth" className="font-medium text-primary hover:text-green-700">
                            Login
                        </Link>
                    </p>
                </Card>
            </div>
        </div>
    );
};

export default ForgotPasswordPage;