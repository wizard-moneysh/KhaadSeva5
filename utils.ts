import { OrderStatus } from './types';

export const getStatusColor = (status: OrderStatus) => {
    switch (status) {
        case OrderStatus.Pending: return 'bg-yellow-100 text-yellow-800';
        case OrderStatus.Sold: return 'bg-blue-100 text-blue-800';
        case OrderStatus.InTransit: return 'bg-indigo-100 text-indigo-800';
        case OrderStatus.Delivered: return 'bg-green-100 text-green-800';
        default: return 'bg-gray-100 text-gray-800';
    }
}
