import React from 'react';
import Card from '../components/Card';
import PageHeader from '../components/PageHeader';

const AboutUsPage: React.FC = () => {
    return (
        <div className="container mx-auto p-4 sm:p-6 lg:p-8">
            <PageHeader title="About KhaadSeva" subtitle="Our mission to create a sustainable future." />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div>
                    <img src="https://picsum.photos/seed/about/600/400" alt="Sustainable farming" className="rounded-lg shadow-lg" />
                </div>
                <div className="space-y-6">
                    <h2 className="text-2xl font-bold font-display text-primary">Our Story</h2>
                    <p className="text-gray-700 leading-relaxed">
                        KhaadSeva was born from a simple idea: what if we could turn agricultural waste into a valuable resource? We saw farmers struggling with crop residue and, at the same time, a growing need for organic, sustainable fertilizers.
                    </p>
                     <p className="text-gray-700 leading-relaxed">
                        Our platform connects these two worlds, creating a circular economy that benefits farmers, buyers, and the planet. By facilitating the conversion of waste to "khaad" (fertilizer), we empower rural communities, reduce pollution, and promote healthier soils.
                    </p>
                </div>
            </div>

            <div className="mt-16">
                 <h2 className="text-3xl font-bold font-display text-center mb-12">Meet the Team</h2>
                 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {['Founder & CEO', 'Head of Technology', 'Operations Lead', 'Farmer Relations'].map((role, index) => (
                        <Card key={index} className="text-center">
                            <img src={`https://picsum.photos/seed/team${index}/200`} alt={role} className="w-32 h-32 rounded-full mx-auto mb-4" />
                            <h3 className="font-bold text-lg">Person {index + 1}</h3>
                            <p className="text-gray-500">{role}</p>
                        </Card>
                    ))}
                 </div>
            </div>
        </div>
    );
};

export default AboutUsPage;