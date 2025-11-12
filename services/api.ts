import { wasteListings, orders as mockOrders } from '../data/mockData';
import { Listing, Order, OrderStatus, ShippingAddress } from '../types';

const API_DELAY = 500; // 500ms delay to simulate network latency

export const api = {
    getWasteListings: async (): Promise<Listing[]> => {
        return new Promise(resolve => {
            setTimeout(() => {
                resolve(JSON.parse(JSON.stringify(wasteListings))); // Deep copy
            }, API_DELAY);
        });
    },

    getListingById: async (id: string): Promise<Listing | undefined> => {
        return new Promise(resolve => {
            setTimeout(() => {
                const listing = wasteListings.find(item => item.id === id);
                resolve(listing ? JSON.parse(JSON.stringify(listing)) : undefined);
            }, API_DELAY);
        });
    },
    
    getOrderById: async (id: string): Promise<Order | undefined> => {
        return new Promise(resolve => {
            setTimeout(() => {
                const order = mockOrders.find(item => item.id === id);
                resolve(order ? JSON.parse(JSON.stringify(order)) : undefined);
            }, API_DELAY);
        });
    },

    processPaymentAndCreateOrder: async (
        listing: Listing,
        quantity: number,
        shippingAddress: ShippingAddress
    ): Promise<Order> => {
        return new Promise(resolve => {
            setTimeout(() => {
                const newOrder: Order = {
                    id: `ORD${String(mockOrders.length + 1).padStart(3, '0')}`,
                    listingId: listing.id,
                    sellerId: listing.sellerId,
                    buyerId: 'currentUser', // Mocked
                    quantity,
                    pricePerTon: listing.price,
                    totalPrice: listing.price * quantity,
                    orderDate: new Date().toISOString(),
                    status: OrderStatus.Pending,
                    shippingAddress,
                    wasteType: listing.type,
                    sellerInfo: listing.seller,
                };
                mockOrders.push(newOrder);
                resolve(JSON.parse(JSON.stringify(newOrder)));
            }, API_DELAY + 500); // Longer delay for "processing"
        });
    },
};
