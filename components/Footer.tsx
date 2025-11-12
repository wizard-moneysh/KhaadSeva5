import React from 'react';
import { Link } from 'react-router-dom';
import { LeafIcon } from '../constants';

const Footer: React.FC = () => {
    return (
        <footer className="bg-gray-800 text-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {/* About Section */}
                    <div className="space-y-4">
                        <Link to="/" className="flex items-center space-x-2">
                            <LeafIcon className="h-8 w-8 text-secondary" />
                            <span className="text-2xl font-display font-bold">KhaadSeva</span>
                        </Link>
                        <p className="text-gray-400">Transforming waste into wealth, connecting farmers and buyers for a sustainable future.</p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-semibold font-display mb-4">Quick Links</h3>
                        <ul className="space-y-2">
                            <li><Link to="/about" className="text-gray-400 hover:text-white">About Us</Link></li>
                            <li><Link to="/contact" className="text-gray-400 hover:text-white">Contact</Link></li>
                            <li><Link to="/impact" className="text-gray-400 hover:text-white">Our Impact</Link></li>
                            <li><Link to="/auth" className="text-gray-400 hover:text-white">Login/Register</Link></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="text-lg font-semibold font-display mb-4">Contact Us</h3>
                        <ul className="space-y-2 text-gray-400">
                            <li>Email: contact@khaadseva.com</li>
                            <li>Phone: +1 (234) 567-890</li>
                            <li>Address: 123 Green Way, Eco City</li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h3 className="text-lg font-semibold font-display mb-4">Newsletter</h3>
                        <p className="text-gray-400 mb-4">Stay updated with our latest news.</p>
                        <form className="flex">
                            <input type="email" placeholder="Your Email" className="w-full rounded-l-md px-4 py-2 text-gray-800 focus:outline-none" />
                            <button type="submit" className="bg-primary hover:bg-green-700 text-white px-4 py-2 rounded-r-md">Subscribe</button>
                        </form>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-8 pt-8 border-t border-gray-700 flex flex-col md:flex-row justify-between items-center">
                    <p className="text-gray-500">&copy; {new Date().getFullYear()} KhaadSeva. All Rights Reserved.</p>
                    <div className="flex space-x-4 mt-4 md:mt-0">
                        {/* Social Icons would go here */}
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;