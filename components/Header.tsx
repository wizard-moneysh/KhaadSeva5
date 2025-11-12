import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { LeafIcon, navLinks } from '../constants';
import Button from './Button';

const Header: React.FC = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const activeLinkStyle = {
        color: '#2E7D32',
        fontWeight: '600',
    };

    return (
        <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex-shrink-0">
                        <Link to="/" className="flex items-center space-x-2">
                            <LeafIcon className="h-8 w-8 text-primary" />
                            <span className="text-2xl font-display font-bold text-gray-800">KhaadSeva</span>
                        </Link>
                    </div>
                    <div className="hidden md:block">
                        <nav className="flex items-center space-x-8">
                            {navLinks.map((link) => (
                                <NavLink 
                                    key={link.name} 
                                    to={link.path} 
                                    className="text-gray-600 hover:text-primary transition-colors duration-200"
                                    style={({ isActive }) => isActive ? activeLinkStyle : {}}
                                >
                                    {link.name}
                                </NavLink>
                            ))}
                        </nav>
                    </div>
                    <div className="hidden md:flex items-center space-x-2">
                        <Link to="/auth" className="text-gray-600 hover:text-primary font-medium px-4 py-2 rounded-lg transition-colors">Login</Link>
                        <Button onClick={() => window.location.hash = '/auth'}>Join Now</Button>
                    </div>
                    <div className="md:hidden">
                        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-600 hover:text-primary focus:outline-none">
                            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
            {isMenuOpen && (
                <div className="md:hidden bg-white py-4">
                    <nav className="flex flex-col items-center space-y-4">
                        {navLinks.map((link) => (
                             <NavLink 
                                key={link.name} 
                                to={link.path} 
                                onClick={() => setIsMenuOpen(false)}
                                className="text-gray-600 hover:text-primary transition-colors duration-200"
                                style={({ isActive }) => isActive ? activeLinkStyle : {}}
                            >
                                {link.name}
                            </NavLink>
                        ))}
                        <Link to="/auth" onClick={() => setIsMenuOpen(false)} className="text-gray-600 hover:text-primary font-medium px-4 py-2 rounded-lg transition-colors">Login</Link>
                        <Button onClick={() => { window.location.hash = '/auth'; setIsMenuOpen(false); }}>Join Now</Button>
                    </nav>
                </div>
            )}
        </header>
    );
};

export default Header;