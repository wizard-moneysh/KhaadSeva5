import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';
import Card from '../components/Card';

const LandingPage: React.FC = () => {
    
    const ImpactStat = ({ value, label, icon }: { value: string; label: string; icon: string; }) => (
        <div className="text-center">
            <div className="text-5xl mb-2">{icon}</div>
            <div className="text-4xl font-bold font-display text-primary">{value}</div>
            <p className="text-gray-600 mt-1">{label}</p>
        </div>
    );

    return (
        <div className="bg-accent">
            {/* Hero Section */}
            <section className="py-20 md:py-32">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl md:text-6xl font-bold font-display text-gray-800 mb-4">
                        Transform Waste into Wealth with KhaadSeva
                    </h1>
                    <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-8">
                        Connecting farmers and companies for sustainable fertilizer production.
                    </p>
                    <div className="flex justify-center space-x-4">
                        <Link to="/auth"><Button variant="primary" className="text-lg">Register as Farmer</Button></Link>
                        <Link to="/auth"><Button variant="secondary" className="text-lg">Register as Buyer</Button></Link>
                    </div>
                </div>
            </section>

             {/* Illustration Section */}
            <section className="pb-20">
                <div className="container mx-auto px-4">
                    <div className="bg-secondary rounded-xl p-8 flex justify-center items-center h-64 md:h-96">
                         <p className="text-primary font-bold text-2xl">Farmer 👨‍🌾 → App 📱 → Factory 🏭 → Earth 🌍</p>
                    </div>
                </div>
            </section>

            {/* How It Works Section */}
            <section className="bg-white py-20">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold font-display text-center mb-12">How It Works</h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        <Card>
                            <div className="text-5xl mb-4">📤</div>
                            <h3 className="text-xl font-bold mb-2">1. List Your Waste</h3>
                            <p className="text-gray-600">Farmers easily upload details and photos of their agro-waste, making it available to a wide network of buyers.</p>
                        </Card>
                        <Card>
                            <div className="text-5xl mb-4">🤝</div>
                            <h3 className="text-xl font-bold mb-2">2. Get Matched</h3>
                            <p className="text-gray-600">Our smart platform connects you with interested buyers and logistics partners, ensuring a seamless transaction.</p>
                        </Card>
                        <Card>
                            <div className="text-5xl mb-4">🌱</div>
                            <h3 className="text-xl font-bold mb-2">3. Create Value</h3>
                            <p className="text-gray-600">Your waste is efficiently transported and converted into high-quality fertilizer, contributing to a circular economy.</p>
                        </Card>
                    </div>
                </div>
            </section>
            
            {/* Impact Stats Section */}
            <section className="py-20">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold font-display text-center mb-12">Our Collective Impact</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <ImpactStat value="1,200+ Tons" label="Waste Recycled" icon="♻️" />
                        <ImpactStat value="850+ Tons" label="CO₂ Reduced" icon="🌍" />
                        <ImpactStat value="5,000+" label="Farmers Benefited" icon="👨‍🌾" />
                    </div>
                </div>
            </section>
        </div>
    );
};

export default LandingPage;