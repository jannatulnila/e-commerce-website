"use client"
import Header from '../components/Header';
import Footer from '../components/Footer';


export default function layout({ children }) {
    return (
        <main >
            <Header />
            <section className='min-h-screen'>{children}  </section>
            <Footer />
        </main>
    );
}



