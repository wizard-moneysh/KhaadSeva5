import React from 'react';
import Card from '../components/Card';
import PageHeader from '../components/PageHeader';
import Button from '../components/Button';

const ContactPage: React.FC = () => {
    return (
        <div className="container mx-auto p-4 sm:p-6 lg:p-8">
            <PageHeader title="Contact Us" subtitle="We'd love to hear from you." />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <Card>
                    <h2 className="text-xl font-bold mb-4">Send us a Message</h2>
                    <form className="space-y-4">
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-gray-700">Full Name</label>
                            <input type="text" id="name" className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary" />
                        </div>
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address</label>
                            <input type="email" id="email" className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary" />
                        </div>
                         <div>
                            <label htmlFor="message" className="block text-sm font-medium text-gray-700">Message</label>
                            <textarea id="message" rows={4} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"></textarea>
                        </div>
                        <div>
                            <Button type="submit" className="w-full">Send Message</Button>
                        </div>
                    </form>
                </Card>
                <div className="space-y-8">
                    <Card>
                        <h3 className="text-lg font-semibold font-display mb-4">Contact Information</h3>
                        <ul className="space-y-2 text-gray-600">
                            <li><strong>Email:</strong> contact@khaadseva.com</li>
                            <li><strong>Phone:</strong> +1 (234) 567-890</li>
                            <li><strong>Address:</strong> 123 Green Way, Eco City</li>
                        </ul>
                    </Card>
                    <Card className="h-64">
                         <h3 className="text-lg font-semibold font-display mb-4">Our Location</h3>
                         <div className="bg-gray-200 rounded-lg h-full flex items-center justify-center">
                             <p className="text-gray-500">Map Placeholder</p>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default ContactPage;