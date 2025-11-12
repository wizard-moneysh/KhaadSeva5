import { Listing, Order, OrderStatus } from '../types';

export const wasteListings: Listing[] = [
    { id: '1', type: 'Rice Husk', quantity: 5, price: 45, seller: 'Ram Singh', sellerId: 'farmer1', location: 'Punjab', description: 'High-quality, dry rice husk available for immediate pickup. Suitable for biofuel, animal bedding, or fertilizer production.', photo: 'https://picsum.photos/seed/rice/800/600' },
    { id: '2', type: 'Wheat Straw', quantity: 12, price: 38, seller: 'Sita Devi', sellerId: 'farmer2', location: 'Haryana', description: 'Clean and well-preserved wheat straw. Ideal for livestock feed and bedding.', photo: 'https://picsum.photos/seed/wheat/800/600' },
    { id: '3', type: 'Sugarcane Bagasse', quantity: 20, price: 52, seller: 'Anil Kumar', sellerId: 'farmer3', location: 'Uttar Pradesh', description: 'Fibrous residue from sugarcane processing. Excellent for biofuel and paper production.', photo: 'https://picsum.photos/seed/sugarcane/800/600' },
    { id: '4', type: 'Corn Stover', quantity: 8, price: 41, seller: 'Priya Sharma', sellerId: 'farmer4', location: 'Punjab', description: 'Includes stalks, leaves, and cobs of corn plants. Great for cellulosic ethanol.', photo: 'https://picsum.photos/seed/corn/800/600' },
    { id: '5', type: 'Cotton Stalk', quantity: 15, price: 48, seller: 'Vijay Patil', sellerId: 'farmer5', location: 'Gujarat', description: 'Post-harvest cotton stalks. Can be used for particle board or as a fuel source.', photo: 'https://picsum.photos/seed/cotton/800/600' },
    { id: '6', type: 'Mustard Straw', quantity: 7, price: 35, seller: 'Rani Kaur', sellerId: 'farmer6', location: 'Rajasthan', description: 'Dry mustard straw, perfect for animal fodder and composting.', photo: 'https://picsum.photos/seed/mustard/800/600' },
    { id: '7', type: 'Rice Husk', quantity: 10, price: 42, seller: 'Suresh Kumar', sellerId: 'farmer7', location: 'Haryana', description: 'Bulk quantity of rice husk from the latest harvest. Ready for dispatch.', photo: 'https://picsum.photos/seed/rice2/800/600' },
];

export const orders: Order[] = [
    { 
        id: 'ORD001', 
        listingId: '3', 
        sellerId: 'farmer3',
        buyerId: 'buyer1',
        quantity: 10,
        pricePerTon: 52,
        totalPrice: 520,
        orderDate: '2023-10-26T10:00:00Z',
        status: OrderStatus.Delivered,
        shippingAddress: {
            fullName: 'EcoFertilizers Ltd.',
            addressLine1: '456 Industrial Area',
            city: 'Noida',
            state: 'Uttar Pradesh',
            zipCode: '201301',
            country: 'India'
        },
        wasteType: 'Sugarcane Bagasse'
    }
];
