import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Card from '../components/Card';
import Button from '../components/Button';
import PageHeader from '../components/PageHeader';
import { api } from '../services/api';
import { Order } from '../types';
import Spinner from '../components/Spinner';
import { getStatusColor } from '../utils';

const OrderConfirmationPage: React.FC = () => {
    const { orderId } = useParams<{ orderId: string }>();
    const [order, setOrder] = useState<Order | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!orderId) return;
        const fetchOrder = async () => {
            setLoading(true);
            const data = await api.getOrderById(orderId);
            setOrder(data || null);
            setLoading(false);
        };
        fetchOrder();
    }, [orderId]);

    if (loading) return <div className="container mx-auto p-8"><Spinner /></div>;
    if (!order) return <div className="container mx-auto p-8 text-center"><PageHeader title="Order not found" /></div>;

    return (
        <div className="container mx-auto p-4 sm:p-6 lg:p-8">
            <div className="max-w-2xl mx-auto">
                <Card className="text-center">
                    <div className="text-5xl mb-4">🎉</div>
                    <h1 className="text-3xl font-bold font-display text-gray-800">Thank you for your order!</h1>
                    <p className="text-gray-600 mt-2">Your purchase has been confirmed. A confirmation email has been sent to you.</p>
                    <p className="font-mono text-sm text-gray-500 mt-4">Order ID: {order.id}</p>

                    <div className="text-left bg-accent rounded-lg p-6 my-8 space-y-4">
                         <h2 className="text-xl font-bold mb-4">Order Summary</h2>
                         <div className="flex justify-between">
                            <span className="font-semibold">Item:</span>
                            <span>{order.wasteType}</span>
                         </div>
                         <div className="flex justify-between">
                            <span className="font-semibold">Quantity:</span>
                            <span>{order.quantity} tons</span>
                         </div>
                          <div className="flex justify-between">
                            <span className="font-semibold">Total Price:</span>
                            <span>${order.totalPrice.toFixed(2)}</span>
                         </div>
                         <div className="flex justify-between">
                            <span className="font-semibold">Shipping to:</span>
                            <span>{order.shippingAddress.fullName}, {order.shippingAddress.city}</span>
                         </div>
                         <div className="flex justify-between items-center">
                            <span className="font-semibold">Status:</span>
                            <span className={`px-3 py-1 text-sm font-semibold rounded-full ${getStatusColor(order.status)}`}>
                                {order.status}
                            </span>
                         </div>
                    </div>

                    <div className="flex justify-center space-x-4">
                        <Link to={`/tracking/${order.id}`}>
                            <Button>Track Order</Button>
                        </Link>
                         <Link to="/buyer-dashboard">
                            <Button variant="outline">Continue Shopping</Button>
                        </Link>
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default OrderConfirmationPage;
