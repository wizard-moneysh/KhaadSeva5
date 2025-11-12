import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    children: React.ReactNode;
    variant?: 'primary' | 'secondary' | 'outline';
    className?: string;
}

const Button: React.FC<ButtonProps> = ({ children, variant = 'primary', className = '', ...props }) => {
    const baseStyle = "px-6 py-2.5 font-medium rounded-lg shadow-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2";
    
    const variantStyles = {
        primary: "bg-primary text-white hover:bg-green-700 focus:ring-primary",
        secondary: "bg-secondary text-primary hover:bg-green-200 focus:ring-secondary",
        outline: "bg-transparent text-primary border border-primary hover:bg-green-50 focus:ring-primary",
    };

    return (
        <button className={`${baseStyle} ${variantStyles[variant]} ${className}`} {...props}>
            {children}
        </button>
    );
};

export default Button;
