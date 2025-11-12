import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Card from '../components/Card';
import Button from '../components/Button';
import PageHeader from '../components/PageHeader';
import { api } from '../services/api';
import { Listing } from '../types';
import Spinner from '../components/Spinner';

const WasteListingDetailsPage: React.FC = () => {
    const { listingId } = useParams<{ listingId: string }>();
    const [listing, setListing] = useState<Listing | null>(null);
    const [loading, setLoading] = useState(true);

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

    if (loading) {
        return <div className="container mx-auto p-8"><Spinner /></div>;
    }

    if (!listing) {
        return (
            <div className="container mx-auto p-8 text-center">
                <PageHeader title="Listing Not Found" />
                <p>The listing you are looking for does not exist.</p>
                <Link to="/buyer-dashboard"><Button className="mt-4">Back to Listings</Button></Link>
            </div>
        );
    }

    return (
        <div className="container mx-auto p-4 sm:p-6 lg:p-8">
            <PageHeader title={listing.type} />
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                    <Card padding="p-0">
                        <img src={listing.photo} alt={listing.type} className="rounded-t-xl w-full h-96 object-cover" />
                    </Card>
                     <Card className="mt-8">
                        <h2 className="text-xl font-bold mb-2">Description</h2>
                        <p className="text-gray-700">{listing.description}</p>
                    </Card>
                </div>
                <div>
                    <Card>
                        <h2 className="text-3xl font-bold text-primary mb-4">${listing.price}<span className="text-lg font-normal text-gray-600">/ton</span></h2>
                        <div className="space-y-3 text-gray-700">
                           <p><strong>Quantity Available:</strong> {listing.quantity} tons</p>
                           <p><strong>Seller:</strong> {listing.seller}</p>
                           <p><strong>Location:</strong> {listing.location}</p>
                        </div>
                        <Link to={`/checkout/${listing.id}`}>
                            <Button className="w-full mt-6 text-lg">Buy Now</Button>
                        </Link>
                        <Button variant="outline" className="w-full mt-3">Message Seller</Button>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default WasteListingDetailsPage;
