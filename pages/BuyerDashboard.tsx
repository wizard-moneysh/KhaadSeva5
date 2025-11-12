import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import Card from '../components/Card';
import Button from '../components/Button';
import DashboardSidebar from '../components/DashboardSidebar';
import { UserRole, Listing } from '../types';
import { buyerSidebarLinks } from '../constants';
import { api } from '../services/api';
import Spinner from '../components/Spinner';
import PriceSlider from '../components/PriceSlider';

const BuyerDashboard: React.FC = () => {
    const [listings, setListings] = useState<Listing[]>([]);
    const [loading, setLoading] = useState(true);
    
    // Filter states
    const [searchTerm, setSearchTerm] = useState('');
    const [locationFilter, setLocationFilter] = useState('');
    const [priceRange, setPriceRange] = useState<[number, number]>([0, 100]);
    const [sortOption, setSortOption] = useState('newest');

    useEffect(() => {
        const fetchListings = async () => {
            setLoading(true);
            const data = await api.getWasteListings();
            setListings(data);
            setLoading(false);
        };
        fetchListings();
    }, []);

    const uniqueLocations = useMemo(() => {
        const locations = new Set(listings.map(l => l.location));
        return Array.from(locations);
    }, [listings]);

    const filteredAndSortedListings = useMemo(() => {
        return listings
            .filter(listing => {
                const searchMatch = listing.type.toLowerCase().includes(searchTerm.toLowerCase());
                const locationMatch = locationFilter ? listing.location === locationFilter : true;
                const priceMatch = listing.price >= priceRange[0] && listing.price <= priceRange[1];
                return searchMatch && locationMatch && priceMatch;
            })
            .sort((a, b) => {
                switch (sortOption) {
                    case 'price_asc':
                        return a.price - b.price;
                    case 'price_desc':
                        return b.price - a.price;
                    default:
                        return 0; // 'newest' would require a date field, mocking with default
                }
            });
    }, [listings, searchTerm, locationFilter, priceRange, sortOption]);
    
    const resetFilters = () => {
        setSearchTerm('');
        setLocationFilter('');
        setPriceRange([0, 100]);
        setSortOption('newest');
    };

    return (
        <div className="flex min-h-screen bg-gray-50">
            <DashboardSidebar userRole={UserRole.Buyer} links={buyerSidebarLinks} />

            <div className="flex-1 p-4 sm:p-6 lg:p-10">
                <header className="flex flex-col md:flex-row justify-between md:items-center mb-8 gap-4">
                    <h1 className="text-3xl font-bold text-gray-800">Browse Waste Listings</h1>
                    <select 
                        className="p-2 border rounded bg-white w-full md:w-auto"
                        value={sortOption}
                        onChange={(e) => setSortOption(e.target.value)}
                    >
                        <option value="newest">Sort By: Newest</option>
                        <option value="price_asc">Sort By: Price Low to High</option>
                        <option value="price_desc">Sort By: Price High to Low</option>
                    </select>
                </header>
                
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                    {/* Filter Sidebar */}
                    <aside className="lg:col-span-1">
                        <Card className="sticky top-24">
                            <h3 className="text-xl font-bold mb-4">Filters</h3>
                            <div className="space-y-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Waste Type</label>
                                    <input 
                                        type="text" 
                                        placeholder="e.g., Rice Husk" 
                                        className="mt-1 p-2 border rounded w-full"
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Location</label>
                                    <select 
                                        className="mt-1 p-2 border rounded w-full bg-white"
                                        value={locationFilter}
                                        onChange={(e) => setLocationFilter(e.target.value)}
                                    >
                                        <option value="">All Locations</option>
                                        {uniqueLocations.map(loc => <option key={loc} value={loc}>{loc}</option>)}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Price Range ($/ton)</label>
                                    <PriceSlider value={priceRange} onChange={setPriceRange} />
                                </div>
                                <Button variant="outline" className="w-full" onClick={resetFilters}>Clear Filters</Button>
                            </div>
                        </Card>
                    </aside>

                    {/* Listings Grid */}
                    <main className="lg:col-span-3">
                        {loading ? (
                            <Spinner />
                        ) : filteredAndSortedListings.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                                {filteredAndSortedListings.map(item => (
                                    <Card key={item.id} padding="p-0" className="flex flex-col h-full">
                                        <Link to={`/listing/${item.id}`} className="block group">
                                            <div className="overflow-hidden rounded-t-xl">
                                                <img src={item.photo} alt={item.type} className="h-40 w-full object-cover group-hover:scale-105 transition-transform duration-300" />
                                            </div>
                                        </Link>
                                        <div className="p-4 flex-grow flex flex-col">
                                            <Link to={`/listing/${item.id}`}>
                                                <h4 className="text-lg font-bold hover:text-primary transition-colors">{item.type}</h4>
                                            </Link>
                                            <p className="text-sm text-gray-500">{item.location}</p>
                                            <div className="flex justify-between items-center my-2">
                                                <p className="text-gray-700 text-sm">{item.quantity} tons available</p>
                                                <p className="font-bold text-primary text-lg">${item.price}/ton</p>
                                            </div>
                                            <div className="flex-grow" />
                                            <div className="mt-auto border-t pt-3">
                                                <Link to={`/checkout/${item.id}`} className="block w-full">
                                                    <Button className="w-full text-sm !py-2 !px-2">Buy Now</Button>
                                                </Link>
                                            </div>
                                        </div>
                                    </Card>
                                ))}
                            </div>
                        ) : (
                            <Card className="text-center">
                                <h3 className="text-xl font-bold">No Listings Found</h3>
                                <p className="text-gray-600 mt-2">Try adjusting your filters to find what you're looking for.</p>
                            </Card>
                        )}
                    </main>
                </div>
            </div>
        </div>
    );
};

export default BuyerDashboard;
