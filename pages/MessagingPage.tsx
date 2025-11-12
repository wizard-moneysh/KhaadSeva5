import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';
import Card from '../components/Card';

const MessagingPage: React.FC = () => {

    const conversations = [
        { id: 1, name: 'Ram Singh', lastMessage: 'Is the price negotiable?', unread: true, avatar: 'https://picsum.photos/seed/ram/40' },
        { id: 2, name: 'Sita Devi', lastMessage: 'Great, I will arrange pickup.', unread: false, avatar: 'https://picsum.photos/seed/sita/40' },
        { id: 3, name: 'Logistics Team', lastMessage: 'Your driver is on the way.', unread: false, avatar: 'https://picsum.photos/seed/truck/40' },
    ];
    
    const messages = [
        { id: 1, sender: 'Ram Singh', text: 'Hello, I am interested in your Rice Husk listing.', time: '10:30 AM', sent: false },
        { id: 2, sender: 'You', text: 'Hi Ram, it is available. How many tons are you looking for?', time: '10:31 AM', sent: true },
        { id: 3, sender: 'Ram Singh', text: 'Around 5 tons. Is the price negotiable?', time: '10:32 AM', sent: false },
    ];

    return (
        <div className="flex h-[calc(100vh-128px)] bg-white container mx-auto my-8 rounded-xl shadow-lg overflow-hidden">
            {/* Left Sidebar: Conversation List */}
            <aside className="w-1/4 border-r border-gray-200">
                <header className="p-4 border-b">
                    <h2 className="text-xl font-bold">Messages</h2>
                </header>
                <div className="overflow-y-auto">
                    {conversations.map(conv => (
                        <div key={conv.id} className={`p-4 flex items-center cursor-pointer hover:bg-gray-100 ${conv.unread ? 'bg-secondary' : ''}`}>
                            <img src={conv.avatar} alt={conv.name} className="w-12 h-12 rounded-full mr-4"/>
                            <div className="flex-1">
                                <p className="font-semibold">{conv.name}</p>
                                <p className="text-sm text-gray-600 truncate">{conv.lastMessage}</p>
                            </div>
                            {conv.unread && <div className="w-2.5 h-2.5 bg-primary rounded-full"></div>}
                        </div>
                    ))}
                </div>
            </aside>

            {/* Main Chat Window */}
            <main className="flex-1 flex flex-col">
                <header className="p-4 border-b flex items-center">
                    <img src="https://picsum.photos/seed/ram/40" alt="Ram Singh" className="w-10 h-10 rounded-full mr-4"/>
                    <div>
                        <p className="font-semibold">Ram Singh</p>
                        <p className="text-sm text-green-600">Online</p>
                    </div>
                </header>

                <div className="flex-1 p-6 overflow-y-auto bg-accent">
                    <div className="space-y-4">
                        {messages.map(msg => (
                             <div key={msg.id} className={`flex ${msg.sent ? 'justify-end' : 'justify-start'}`}>
                                <div className={`max-w-xs lg:max-w-md p-3 rounded-lg ${msg.sent ? 'bg-primary text-white' : 'bg-white'}`}>
                                    <p>{msg.text}</p>
                                    <p className={`text-xs mt-1 ${msg.sent ? 'text-green-200' : 'text-gray-500'} text-right`}>{msg.time}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="p-4 bg-white border-t">
                    <div className="flex items-center">
                        <input type="text" placeholder="Type your message..." className="flex-1 p-2 border rounded-full focus:outline-none focus:ring-2 focus:ring-primary"/>
                        <button className="ml-4 p-2 rounded-full bg-primary text-white hover:bg-green-700">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
                        </button>
                    </div>
                </div>
            </main>

            {/* Right Panel: Context */}
            <aside className="w-1/4 border-l border-gray-200 p-6 hidden lg:block">
                 <h3 className="text-xl font-bold mb-4">Order Details</h3>
                 <Card>
                    <p className="font-semibold">Listing: Rice Husk</p>
                    <p className="text-sm text-gray-500">Seller: Ram Singh</p>
                    <hr className="my-2"/>
                    <p>Quantity: 5 tons</p>
                    <p>Price: $45/ton</p>
                    <Link to="/listing/1">
                        <Button className="w-full mt-4">View Listing</Button>
                    </Link>
                 </Card>
            </aside>
        </div>
    );
};

export default MessagingPage;