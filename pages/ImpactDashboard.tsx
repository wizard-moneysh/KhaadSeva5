import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import Card from '../components/Card';

const ImpactDashboard: React.FC = () => {

    const wasteCollectedData = [
        { name: 'Jan', tons: 400 },
        { name: 'Feb', tons: 300 },
        { name: 'Mar', tons: 500 },
        { name: 'Apr', tons: 450 },
        { name: 'May', tons: 600 },
        { name: 'Jun', tons: 700 },
    ];

    const wasteTypeData = [
        { name: 'Rice Husk', value: 400 },
        { name: 'Wheat Straw', value: 300 },
        { name: 'Sugarcane Bagasse', value: 300 },
        { name: 'Other', value: 200 },
    ];
    
    const co2ReductionData = [
        { name: 'Jan', co2: 200 },
        { name: 'Feb', co2: 250 },
        { name: 'Mar', co2: 400 },
        { name: 'Apr', co2: 380 },
        { name: 'May', co2: 500 },
        { name: 'Jun', co2: 620 },
    ];

    const COLORS = ['#2E7D32', '#A5D6A7', '#795548', '#F1F8E9'];

    return (
        <div className="container mx-auto p-4 sm:p-6 lg:p-8">
            <h1 className="text-3xl font-bold font-display text-gray-800 mb-8">KhaadSeva Impact Dashboard</h1>
            
            {/* Highlights Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <Card className="text-center bg-secondary">
                    <p className="text-4xl font-bold text-primary">5,000+</p>
                    <p className="text-lg text-primary mt-2">Farmers Empowered</p>
                </Card>
                <Card className="text-center">
                    <p className="text-4xl font-bold text-gray-800">950+</p>
                    <p className="text-lg text-gray-600 mt-2">Fertilizer Produced (Tons)</p>
                </Card>
                <Card className="text-center">
                    <p className="text-4xl font-bold text-gray-800">$1.2M+</p>
                    <p className="text-lg text-gray-600 mt-2">Revenue Generated</p>
                </Card>
                 <Card className="text-center bg-earthy text-white">
                    <p className="text-4xl font-bold">850+</p>
                    <p className="text-lg mt-2">CO₂ Reduced (Tons)</p>
                </Card>
            </div>
            
            {/* Analytics Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <Card>
                    <h2 className="text-xl font-bold mb-4">Total Waste Collected (Monthly)</h2>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={wasteCollectedData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Bar dataKey="tons" fill="#2E7D32" />
                        </BarChart>
                    </ResponsiveContainer>
                </Card>
                <Card>
                    <h2 className="text-xl font-bold mb-4">Waste Type Distribution</h2>
                    <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                            <Pie data={wasteTypeData} cx="50%" cy="50%" labelLine={false} outerRadius={100} fill="#8884d8" dataKey="value" nameKey="name" label={(entry) => entry.name}>
                                {wasteTypeData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip />
                        </PieChart>
                    </ResponsiveContainer>
                </Card>
                 <Card className="lg:col-span-2">
                    <h2 className="text-xl font-bold mb-4">CO₂ Reduction Over Time</h2>
                    <ResponsiveContainer width="100%" height={300}>
                         <LineChart data={co2ReductionData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Line type="monotone" dataKey="co2" stroke="#795548" strokeWidth={2} activeDot={{ r: 8 }} />
                        </LineChart>
                    </ResponsiveContainer>
                </Card>
            </div>
        </div>
    );
};

export default ImpactDashboard;
