import React from 'react';

interface CardProps {
    children: React.ReactNode;
    className?: string;
    // Fix: Add 'p-0' to the allowed padding values to support cards without internal padding, which is needed for images.
    padding?: 'p-0' | 'p-4' | 'p-6' | 'p-8';
}

const Card: React.FC<CardProps> = ({ children, className = '', padding = 'p-6' }) => {
    return (
        <div className={`bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 ${padding} ${className}`}>
            {children}
        </div>
    );
};

export default Card;