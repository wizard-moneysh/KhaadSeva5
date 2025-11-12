import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Card from '../components/Card';
import Button from '../components/Button';
import PageHeader from '../components/PageHeader';
import { api } from '../services/api';
import { Listing } from '../types';
import Spinner from '../components/Spinner';

const CheckoutPage: React.FC = () => {
    const { listingId } = useParams<{ listingId: string }>();
    const navigate = useNavigate();
    const [listing, setListing] = useState<Listing | null>(null);
    const [loading, setLoading] = useState(true);
    const [isProcessing, setIsProcessing] = useState(false);
    const [quantity, setQuantity] = useState(1);

    useEffect(() => {
        if (!listingId) return;
        const fetchListing = async () => {
            setLoading(true);
            const data = await api.getListingById(listingId);
            setListing(data || null);
            setLoading(false);
        };
        fetchListing();
    }, [listingId]);
    
    const handlePurchase = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!listing) return;
        
        setIsProcessing(true);
        // Form data would be collected here in a real app
        const mockShippingAddress = {
            fullName: 'Test Buyer',
            addressLine1: '123 Agri Lane',
            city: 'Eco City',
            state: 'Greenland',
            zipCode: '12345',
            country: 'India',
        };
        
        try {
            const newOrder = await api.processPaymentAndCreateOrder(listing, quantity, mockShippingAddress);
            navigate(`/order-confirmation/${newOrder.id}`);
        } catch (error) {
            console.error("Payment failed", error);
            alert("There was an error processing your order. Please try again.");
            setIsProcessing(false);
        }
    };


    if (loading) return <div className="container mx-auto p-8"><Spinner /></div>;
    if (!listing) return <div className="container mx-auto p-8 text-center"><PageHeader title="Listing not found" /></div>;
    
    const totalPrice = listing.price * quantity;

    return (
        <div className="container mx-auto p-4 sm:p-6 lg:p-8">
            <PageHeader title="Checkout" />
            <form onSubmit={handlePurchase}>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Column: Forms */}
                    <div className="lg:col-span-2 space-y-8">
                        <Card>
                            <h2 className="text-xl font-bold mb-4">Shipping Information</h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <input required type="text" placeholder="Full Name" className="p-2 border rounded" defaultValue="Test Buyer" />
                                <input required type="text" placeholder="Address Line 1" className="p-2 border rounded" defaultValue="123 Agri Lane" />
                                <input required type="text" placeholder="City" className="p-2 border rounded" defaultValue="Eco City" />
                                <input required type="text" placeholder="State / Province" className="p-2 border rounded" defaultValue="Greenland" />
                                <input required type="text" placeholder="ZIP / Postal Code" className="p-2 border rounded" defaultValue="12345" />
                                <input required type="text" placeholder="Country" className="p-2 border rounded" defaultValue="India" />
                            </div>
                        </Card>
                         <Card>
                            <h2 className="text-xl font-bold mb-4">Payment Details</h2>
                             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <input required type="text" placeholder="Card Number" className="p-2 border rounded sm:col-span-2" defaultValue="4242 4242 4242 4242" />
                                <input required type="text" placeholder="Name on Card" className="p-2 border rounded sm:col-span-2" defaultValue="Test Buyer" />
                                <input required type="text" placeholder="MM / YY" className="p-2 border rounded" defaultValue="12 / 25" />
                                <input required type="text" placeholder="CVC" className="p-2 border rounded" defaultValue="123" />
                            </div>
                        </Card>
                    </div>

                    {/* Right Column: Order Summary */}
                    <div className="lg:col-span-1">
                        <Card className="sticky top-24">
                            <h2 className="text-xl font-bold mb-4">Order Summary</h2>
                            <div className="space-y-4">
                                <div className="flex items-center space-x-4">
                                    <img src={listing.photo} alt={listing.type} className="w-20 h-20 rounded-lg object-cover" />
                                    <div>
                                        <h3 className="font-semibold">{listing.type}</h3>
                                        <p className="text-sm text-gray-500">from {listing.seller}</p>
                                    </div>
                                </div>
                                <hr />
                                <div className="flex items-center justify-between">
                                    <label htmlFor="quantity">Quantity (tons):</label>
                                    <input 
                                        id="quantity"
                                        type="number"
                                        min="1"
                                        max={listing.quantity}
                                        value={quantity}
                                        onChange={(e) => setQuantity(Number(e.target.value))}
                                        className="p-2 border rounded w-20 text-center"
                                    />
                                </div>
                                <div className="flex justify-between text-gray-600">
                                    <span>Price per ton:</span>
                                    <span>${listing.price.toFixed(2)}</span>
                                </div>
                                <hr />
                                <div className="flex justify-between font-bold text-lg">
                                    <span>Total Price:</span>
                                    <span>${totalPrice.toFixed(2)}</span>
                                </div>
                                <Button type="submit" className="w-full text-lg" disabled={isProcessing}>
                                    {isProcessing ? 'Processing...' : 'Confirm Purchase'}
                                </Button>
                            </div>
                        </Card>
                    </div>
                </div>
            </form>
        </div>
    );
};

export default CheckoutPage;
