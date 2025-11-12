import React from 'react';
import Card from '../components/Card';
import Button from '../components/Button';
// FIX: Imported ShippingAddress type to be used in mock order data.
import { Order, OrderStatus, UserRole, ShippingAddress } from '../types';
import DashboardSidebar from '../components/DashboardSidebar';
import { farmerSidebarLinks } from '../constants';
import { getStatusColor } from '../utils';

const FarmerDashboard: React.FC = () => {

    // FIX: Created a mock shipping address to satisfy the Order type.
    const mockShippingAddress: ShippingAddress = {
        fullName: 'GreenCorp Buyer',
        addressLine1: '123 Industrial Park',
        city: 'Greenville',
        state: 'Ecostate',
        zipCode: '54321',
        country: 'India',
    };

    const activeOrders: Order[] = [
        // FIX: Added missing properties to the Order object to match the type definition.
        { id: 'ORD123', listingId: '1', sellerId: 'farmer-1', buyerId: 'buyer-1', quantity: 5, pricePerTon: 45, totalPrice: 225, orderDate: '2023-10-20', status: OrderStatus.Pending, shippingAddress: mockShippingAddress, buyerInfo: 'GreenCorp', wasteType: 'Rice Husk' },
        // FIX: Added missing properties to the Order object to match the type definition.
        { id: 'ORD124', listingId: '3', sellerId: 'farmer-1', buyerId: 'buyer-2', quantity: 10, pricePerTon: 52, totalPrice: 520, orderDate: '2023-10-19', status: OrderStatus.Sold, shippingAddress: mockShippingAddress, buyerInfo: 'EcoFertilizers', wasteType: 'Sugarcane Bagasse' },
        // FIX: Added missing properties to the Order object to match the type definition.
        { id: 'ORD125', listingId: '2', sellerId: 'farmer-1', buyerId: 'buyer-3', quantity: 8, pricePerTon: 38, totalPrice: 304, orderDate: '2023-10-18', status: OrderStatus.Delivered, shippingAddress: mockShippingAddress, buyerInfo: 'AgriSolutions', wasteType: 'Wheat Straw' },
    ];

    return (
        <div className="flex min-h-screen bg-gray-50">
            <DashboardSidebar userRole={UserRole.Farmer} links={farmerSidebarLinks} />

            {/* Main Content */}
            <div className="flex-1 p-4 sm:p-6 lg:p-10">
                {/* Top Bar */}
                <header className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
                    <div className="flex items-center space-x-4">
                        <span className="relative">
                            <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6 6 0 00-5-5.917V5a2 2 0 00-4 0v.083A6 6 0 004 11v3.159c0 .538-.214 1.055-.595 1.436L2 17h5m8 0v1a3 3 0 01-6 0v-1m6 0H9" /></svg>
                            <span className="absolute top-0 right-0 h-2 w-2 bg-red-500 rounded-full"></span>
                        </span>
                        <img src="https://picsum.photos/40" alt="Profile" className="w-10 h-10 rounded-full" />
                    </div>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Column */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* List Agro-Waste Card */}
                        <Card>
                            <h3 className="text-xl font-bold mb-4">List Your Agro-Waste</h3>
                            <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <input type="text" placeholder="Waste Type (e.g., Rice Husk)" className="p-2 border rounded"/>
                                <input type="number" placeholder="Quantity (in tons)" className="p-2 border rounded"/>
                                <input type="text" placeholder="Location" className="p-2 border rounded"/>
                                <input type="file" className="p-1.5 border rounded text-sm text-gray-500 file:mr-4 file:py-1 file:px-2 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-secondary file:text-primary hover:file:bg-green-200 col-span-1 md:col-span-2"/>
                                <div className="md:col-span-2">
                                    <Button type="submit" className="w-full">Submit Listing</Button>
                                </div>
                            </form>
                        </Card>

                        {/* Active Orders */}
                        <Card>
                            <h3 className="text-xl font-bold mb-4">Active Orders</h3>
                            <div className="space-y-4">
                                {activeOrders.map(order => (
                                    <div key={order.id} className="p-4 border rounded-lg flex justify-between items-center">
                                        <div>
                                            <p className="font-semibold">{order.id} - {order.wasteType} ({order.quantity} tons)</p>
                                            <p className="text-sm text-gray-500">Buyer: {order.buyerInfo}</p>
                                        </div>
                                        <span className={`px-3 py-1 text-sm font-semibold rounded-full ${getStatusColor(order.status)}`}>
                                            {order.status}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </Card>
                    </div>

                    {/* Right Column */}
                    <div className="space-y-8">
                        {/* Suggested Price Widget */}
                        <Card>
                             <h3 className="text-xl font-bold mb-2">Suggested Price</h3>
                             <p className="text-gray-500 mb-4">Based on current market rates for Rice Husk.</p>
                             <p className="text-4xl font-bold text-primary">$45.00 <span className="text-lg font-normal text-gray-600">/ ton</span></p>
                        </Card>
                        {/* Notifications Feed */}
                        <Card>
                            <h3 className="text-xl font-bold mb-4">Notifications</h3>
                            <ul className="space-y-3">
                                <li className="text-sm">New request from GreenCorp for Rice Husk.</li>
                                <li className="text-sm">Price match found for your Sugarcane Bagasse listing.</li>
                                <li className="text-sm">Order ORD125 has been delivered successfully.</li>
                            </ul>
                        </Card>
                    </div>
                </div>
                
                {/* Bottom Info Bar */}
                <div className="mt-8 bg-blue-100 text-blue-800 p-4 rounded-lg text-center">
                    💡 Quick Tip: Add clear photos to your listings to attract more buyers!
                </div>
            </div>
        </div>
    );
};

export default FarmerDashboard;