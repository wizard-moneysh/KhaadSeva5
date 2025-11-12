import React from 'react';
import { NavLink } from 'react-router-dom';
import { UserRole } from '../types';

interface SidebarLink {
    name: string;
    path: string;
    icon: React.ReactNode;
}

interface DashboardSidebarProps {
    userRole: UserRole;
    links: SidebarLink[];
}

const DashboardSidebar: React.FC<DashboardSidebarProps> = ({ userRole, links }) => {
    const portalTitle = userRole === UserRole.Farmer ? "Farmer Portal" : "Buyer Portal";
    const activeLinkStyle = {
        backgroundColor: '#A5D6A7', // secondary color
        color: '#2E7D32', // primary color
        fontWeight: '600',
    };

    return (
        <aside className="w-64 bg-white shadow-md hidden md:block flex-shrink-0">
            <div className="p-6">
                <h2 className="text-2xl font-bold font-display text-primary">{portalTitle}</h2>
            </div>
            <nav className="mt-6">
                {links.map(link => (
                    <NavLink
                        key={link.name}
                        to={link.path}
                        className="flex items-center py-3 px-6 text-gray-700 hover:bg-secondary hover:text-primary transition duration-200"
                        style={({ isActive }) => isActive ? activeLinkStyle : {}}
                    >
                        <span className="mr-3">{link.icon}</span>
                        {link.name}
                    </NavLink>
                ))}
            </nav>
        </aside>
    );
};

export default DashboardSidebar;