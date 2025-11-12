import React from 'react';
import { useParams } from 'react-router-dom';
import Card from '../components/Card';

const LogisticsTrackingPage: React.FC = () => {
    const { orderId } = useParams();

    const timelineEvents = [
        { status: 'Pickup', completed: true },
        { status: 'In Transit', completed: true },
        { status: 'Delivered', completed: false },
    ];

    return (
        <div className="container mx-auto p-4 sm:p-6 lg:p-8">
            <Card className="mb-8">
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-2xl font-bold">Tracking Order</h1>
                        <p className="text-gray-600 font-mono">{orderId}</p>
                    </div>
                    <span className="px-4 py-2 text-sm font-semibold rounded-full bg-blue-100 text-blue-800">
                        In Transit
                    </span>
                </div>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                    <Card className="h-full">
                        <h2 className="text-xl font-bold mb-4">Live Location</h2>
                        {/* Placeholder for map */}
                        <div className="bg-gray-200 rounded-lg h-96 flex items-center justify-center">
                             <p className="text-gray-500">Map Placeholder</p>
                        </div>
                    </Card>
                </div>
                <div>
                    <Card className="h-full">
                         <h2 className="text-xl font-bold mb-4">Delivery Details</h2>
                         <div className="space-y-4">
                            <div>
                                <h3 className="font-semibold mb-2">Timeline</h3>
                                <div className="flex items-center">
                                {timelineEvents.map((event, index) => (
                                    <React.Fragment key={event.status}>
                                        <div className="flex flex-col items-center">
                                            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${event.completed ? 'bg-primary text-white' : 'bg-gray-300'}`}>
                                                ✓
                                            </div>
                                            <p className="text-sm mt-1">{event.status}</p>
                                        </div>
                                        {index < timelineEvents.length - 1 && (
                                            <div className={`flex-1 h-1 ${event.completed ? 'bg-primary' : 'bg-gray-300'}`}></div>
                                        )}
                                    </React.Fragment>
                                ))}
                                </div>
                            </div>
                            <hr/>
                            <div>
                                <h3 className="font-semibold mb-2">Driver Information</h3>
                                <div className="flex items-center">
                                    <img src="https://picsum.photos/seed/driver/50" alt="Driver" className="w-12 h-12 rounded-full mr-4"/>
                                    <div>
                                        <p className="font-medium">Ravi Kumar</p>
                                        <p className="text-sm text-gray-500">Contact: +91 98765 43210</p>
                                    </div>
                                </div>
                            </div>
                             <hr/>
                            <div>
                                <h3 className="font-semibold">Estimated Time of Arrival (ETA)</h3>
                                <p className="text-lg font-bold text-primary">4:30 PM Today</p>
                            </div>
                         </div>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default LogisticsTrackingPage;
