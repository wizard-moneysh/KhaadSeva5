export enum UserRole {
    Farmer = 'Farmer',
    Buyer = 'Buyer',
    Logistics = 'Logistics Partner'
}

export enum OrderStatus {
    Pending = 'Pending',
    Sold = 'Sold',
    InTransit = 'In Transit',
    Delivered = 'Delivered'
}

export interface ShippingAddress {
    fullName: string;
    addressLine1: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
}
export interface Order {
    id: string;
    listingId: string;
    sellerId: string;
    buyerId: string;
    quantity: number;
    pricePerTon: number;
    totalPrice: number;
    orderDate: string;
    status: OrderStatus;
    shippingAddress: ShippingAddress;
    // Simplified for this context
    wasteType: string;
    sellerInfo?: string;
    buyerInfo?: string;
}

export interface Listing {
    id: string;
    type: string;
    quantity: number;
    price: number;
    seller: string;
    sellerId: string;
    location: string;
    description: string;
    photo: string;
}