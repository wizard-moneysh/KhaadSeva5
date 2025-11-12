import React from 'react';
import Card from '../components/Card';
import PageHeader from '../components/PageHeader';
// FIX: Imported ShippingAddress type to be used in mock order data.
import { Order, OrderStatus, ShippingAddress } from '../types';
import { getStatusColor } from '../utils';

const FarmerOrdersPage: React.FC = () => {
    // FIX: Created a mock shipping address to satisfy the Order type.
    const mockShippingAddress: ShippingAddress = {
        fullName: 'Test Buyer',
        addressLine1: '123 Agri Lane',
        city: 'Eco City',
        state: 'Greenland',
        zipCode: '12345',
        country: 'India',
    };

    const orders: Order[] = [
        // FIX: Added missing properties to the Order object to match the type definition.
        { id: 'ORD123', listingId: '1', sellerId: 'farmer-1', buyerId: 'buyer-1', quantity: 5, pricePerTon: 45, totalPrice: 225, orderDate: '2023-10-20', status: OrderStatus.Pending, shippingAddress: mockShippingAddress, buyerInfo: 'GreenCorp', wasteType: 'Rice Husk' },
        // FIX: Added missing properties to the Order object to match the type definition.
        { id: 'ORD124', listingId: '3', sellerId: 'farmer-1', buyerId: 'buyer-2', quantity: 10, pricePerTon: 52, totalPrice: 520, orderDate: '2023-10-19', status: OrderStatus.Sold, shippingAddress: mockShippingAddress, buyerInfo: 'EcoFertilizers', wasteType: 'Sugarcane Bagasse' },
        // FIX: Added missing properties to the Order object to match the type definition.
        { id: 'ORD125', listingId: '2', sellerId: 'farmer-1', buyerId: 'buyer-3', quantity: 8, pricePerTon: 38, totalPrice: 304, orderDate: '2023-10-18', status: OrderStatus.Delivered, shippingAddress: mockShippingAddress, buyerInfo: 'AgriSolutions', wasteType: 'Wheat Straw' },
    ];
    
    return (
        <div className="container mx-auto p-4 sm:p-6 lg:p-8">
            <PageHeader title="My Orders" subtitle="Manage your active and completed sales." />
            <Card>
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Order ID</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Buyer</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Waste Type</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Quantity (Tons)</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {orders.map((order) => (
                                <tr key={order.id}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{order.id}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{order.buyerInfo}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{order.wasteType}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{order.quantity}</td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                         <span className={`px-3 py-1 text-xs font-semibold rounded-full ${getStatusColor(order.status)}`}>
                                            {order.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
};

export default FarmerOrdersPage;