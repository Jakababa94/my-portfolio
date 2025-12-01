import React from 'react';
import Navbar from './Navbar';

interface LayoutProps {
    children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
    return (
        <div className="min-h-screen bg-background text-text">
            <Navbar />
            <main className="container mx-auto px-4 py-8">
                {children}
            </main>
            <footer className="text-center py-6 text-muted">
                <p>&copy; {new Date().getFullYear()} Portfolio. All rights reserved.</p>
            </footer>
        </div>
    );
};

export default Layout;
