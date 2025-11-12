import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import Card from '../components/Card';
import { LeafIcon } from '../constants';
import { UserRole } from '../types';

const AuthPage: React.FC = () => {
    const [isRegistering, setIsRegistering] = useState(false);
    const [selectedRole, setSelectedRole] = useState<UserRole>(UserRole.Farmer);
    const navigate = useNavigate();

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        // Mock login logic based on some condition, for now, just farmer
        navigate('/farmer-dashboard');
    };
    
    const handleRegister = (e: React.FormEvent) => {
        e.preventDefault();
        // Mock register logic and redirect based on role
        switch(selectedRole) {
            case UserRole.Farmer:
                navigate('/farmer-dashboard');
                break;
            case UserRole.Buyer:
                navigate('/buyer-dashboard');
                break;
            case UserRole.Logistics:
                 navigate('/tracking/dummy-order');
                 break;
            default:
                navigate('/');
        }
    };

    const roleTabs: UserRole[] = [UserRole.Farmer, UserRole.Buyer, UserRole.Logistics];

    const renderRegistrationFields = () => {
        return (
            <>
                <div className="mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="fullName">
                        Full Name
                    </label>
                    <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" id="fullName" type="text" placeholder="Full Name" />
                </div>
                <div className="mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">
                        Email
                    </label>
                    <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" id="email" type="email" placeholder="Email" />
                </div>
                <div className="mb-6">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="password">
                        Password
                    </label>
                    <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 mb-3 leading-tight focus:outline-none focus:shadow-outline" id="password" type="password" placeholder="******************" />
                </div>

                {selectedRole === UserRole.Logistics && (
                    <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="vehicleNumber">
                            Vehicle Number
                        </label>
                        <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" id="vehicleNumber" type="text" placeholder="e.g., MH-12-AB-3456" />
                    </div>
                )}
            </>
        );
    };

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
                <Card className="shadow-2xl">
                    {isRegistering ? (
                        <div>
                            <h3 className="text-xl font-bold text-center mb-2">Create an Account</h3>
                            <div className="flex border-b mb-4">
                                {roleTabs.map(role => (
                                    <button 
                                        key={role} 
                                        onClick={() => setSelectedRole(role)}
                                        className={`flex-1 py-2 text-sm font-medium transition-colors ${selectedRole === role ? 'border-b-2 border-primary text-primary' : 'text-gray-500 hover:text-gray-700'}`}
                                    >
                                        {role}
                                    </button>
                                ))}
                            </div>
                            <form onSubmit={handleRegister}>
                                {renderRegistrationFields()}
                                <div className="flex items-center justify-between">
                                    <Button type="submit" className="w-full">Register</Button>
                                </div>
                            </form>
                             <p className="text-center text-sm text-gray-600 mt-4">
                                Already have an account?{' '}
                                <button onClick={() => setIsRegistering(false)} className="font-medium text-primary hover:text-green-700">
                                    Login
                                </button>
                            </p>
                        </div>
                    ) : (
                        <div>
                             <h3 className="text-xl font-bold text-center mb-6">Sign in to your account</h3>
                            <form onSubmit={handleLogin}>
                                <div className="mb-4">
                                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="username">
                                        Email
                                    </label>
                                    <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" id="username" type="text" placeholder="Email" />
                                </div>
                                <div className="mb-6">
                                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="password_login">
                                        Password
                                    </label>
                                    <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 mb-3 leading-tight focus:outline-none focus:shadow-outline" id="password_login" type="password" placeholder="******************" />
                                </div>
                                <div className="flex items-center justify-between mb-4">
                                    <Button type="submit" className="w-full">Login</Button>
                                </div>
                                 <Link className="inline-block align-baseline font-bold text-sm text-primary hover:text-green-800" to="/forgot-password">
                                        Forgot Password?
                                 </Link>
                            </form>
                            <p className="text-center text-sm text-gray-600 mt-4">
                                New user?{' '}
                                <button onClick={() => setIsRegistering(true)} className="font-medium text-primary hover:text-green-700">
                                    Register Now
                                </button>
                            </p>
                        </div>
                    )}
                </Card>
            </div>
        </div>
    );
};

export default AuthPage;