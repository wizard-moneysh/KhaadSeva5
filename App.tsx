import React from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';

// Page Imports
import LandingPage from './pages/LandingPage';
import FarmerDashboard from './pages/FarmerDashboard';
import BuyerDashboard from './pages/BuyerDashboard';
import MessagingPage from './pages/MessagingPage';
import AuthPage from './pages/AuthPage';
import LogisticsTrackingPage from './pages/LogisticsTrackingPage';
import ImpactDashboard from './pages/ImpactDashboard';
import FarmerOrdersPage from './pages/FarmerOrdersPage';
import BuyerOrdersPage from './pages/BuyerOrdersPage';
import SettingsPage from './pages/SettingsPage';
import WasteListingDetailsPage from './pages/WasteListingDetailsPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import AboutUsPage from './pages/AboutUsPage';
import ContactPage from './pages/ContactPage';
import CheckoutPage from './pages/CheckoutPage';
import OrderConfirmationPage from './pages/OrderConfirmationPage';

// Component Imports
import Header from './components/Header';
import Footer from './components/Footer';

const AppContent: React.FC = () => {
    const location = useLocation();
    // Pages that should not have a header or footer
    const noHeaderFooterRoutes = ['/auth', '/forgot-password'];
    const showHeaderFooter = !noHeaderFooterRoutes.includes(location.pathname);

    return (
        <div className="font-sans bg-accent min-h-screen flex flex-col">
            {showHeaderFooter && <Header />}
            <main className="flex-grow">
                <Routes>
                    <Route path="/" element={<LandingPage />} />
                    <Route path="/auth" element={<AuthPage />} />
                    <Route path="/forgot-password" element={<ForgotPasswordPage />} />
                    
                    {/* Farmer Routes */}
                    <Route path="/farmer-dashboard" element={<FarmerDashboard />} />
                    <Route path="/farmer-orders" element={<FarmerOrdersPage />} />

                    {/* Buyer Routes */}
                    <Route path="/buyer-dashboard" element={<BuyerDashboard />} />
                    <Route path="/buyer-orders" element={<BuyerOrdersPage />} />
                    <Route path="/listing/:listingId" element={<WasteListingDetailsPage />} />
                    <Route path="/checkout/:listingId" element={<CheckoutPage />} />
                    <Route path="/order-confirmation/:orderId" element={<OrderConfirmationPage />} />
                    
                    {/* Common Routes */}
                    <Route path="/messaging" element={<MessagingPage />} />
                    <Route path="/tracking/:orderId" element={<LogisticsTrackingPage />} />
                    <Route path="/impact" element={<ImpactDashboard />} />
                    <Route path="/settings" element={<SettingsPage />} />
                    <Route path="/about" element={<AboutUsPage />} />
                    <Route path="/contact" element={<ContactPage />} />
                </Routes>
            </main>
            {showHeaderFooter && <Footer />}
        </div>
    );
};

const App: React.FC = () => {
  return (
    <HashRouter>
        <AppContent />
    </HashRouter>
  );
};

export default App;