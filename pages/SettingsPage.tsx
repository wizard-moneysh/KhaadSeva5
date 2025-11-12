import React, { useState } from 'react';
import Card from '../components/Card';
import PageHeader from '../components/PageHeader';
import Button from '../components/Button';

type ActiveTab = 'Profile' | 'Notifications' | 'Security';

const SettingsPage: React.FC = () => {
    const [activeTab, setActiveTab] = useState<ActiveTab>('Profile');

    const renderContent = () => {
        switch (activeTab) {
            case 'Profile':
                return (
                    <form className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium">Full Name</label>
                                <input type="text" className="mt-1 block w-full border rounded-md p-2" defaultValue="Test User" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium">Email Address</label>
                                <input type="email" className="mt-1 block w-full border rounded-md p-2" defaultValue="test@example.com" disabled />
                            </div>
                        </div>
                        <div>
                            <Button>Save Changes</Button>
                        </div>
                    </form>
                );
            case 'Notifications':
                 return (
                    <div className="space-y-4">
                        <div className="flex items-center justify-between">
                            <p>Email notifications for new messages</p>
                            <label className="switch">
                                <input type="checkbox" defaultChecked />
                                <span className="slider round"></span>
                            </label>
                        </div>
                         <div className="flex items-center justify-between">
                            <p>Email notifications for order updates</p>
                             <label className="switch">
                                <input type="checkbox" defaultChecked />
                                <span className="slider round"></span>
                            </label>
                        </div>
                    </div>
                 );
            case 'Security':
                 return (
                     <form className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium">Current Password</label>
                            <input type="password" placeholder="••••••••" className="mt-1 block w-full border rounded-md p-2" />
                        </div>
                         <div>
                            <label className="block text-sm font-medium">New Password</label>
                            <input type="password" placeholder="••••••••" className="mt-1 block w-full border rounded-md p-2" />
                        </div>
                         <div>
                            <Button>Update Password</Button>
                        </div>
                    </form>
                 );
            default:
                return null;
        }
    };
    
    return (
        <div className="container mx-auto p-4 sm:p-6 lg:p-8">
            <PageHeader title="Settings" />
            <div className="flex flex-col md:flex-row gap-8">
                <aside className="md:w-1/4">
                    <div className="bg-white rounded-lg shadow p-4">
                        {['Profile', 'Notifications', 'Security'].map(tab => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab as ActiveTab)}
                                className={`w-full text-left p-3 rounded-md font-medium ${activeTab === tab ? 'bg-secondary text-primary' : 'hover:bg-gray-100'}`}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>
                </aside>
                <main className="flex-1">
                    <Card>
                        {renderContent()}
                    </Card>
                </main>
            </div>
            {/* Basic styles for the toggle switch */}
            <style>{`
                .switch{position:relative;display:inline-block;width:60px;height:34px}
                .switch input{opacity:0;width:0;height:0}
                .slider{position:absolute;cursor:pointer;top:0;left:0;right:0;bottom:0;background-color:#ccc;transition:.4s}
                .slider:before{position:absolute;content:"";height:26px;width:26px;left:4px;bottom:4px;background-color:white;transition:.4s}
                input:checked + .slider{background-color:#2E7D32}
                input:checked + .slider:before{transform:translateX(26px)}
                .slider.round{border-radius:34px}
                .slider.round:before{border-radius:50%}
            `}</style>
        </div>
    );
};

export default SettingsPage;