import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import NextAuthProvider from '../Providers/NextAuthProvider';

export default function layout({children}) {
    return (
        <main>
            <Header />
            {children}
            <Footer />
        </main>
    );
}

