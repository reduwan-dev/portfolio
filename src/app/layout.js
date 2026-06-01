import React from 'react';
import Navbar from './Components/Navbar';
import './globals.css'; 
import Footer from './Components/Footer';
import { ThemeProvider } from 'next-themes'; // 👈 ইমপোর্ট করা হলো

const RootLayout = ({ children }) => {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      {/* suppressHydrationWarning টি দেওয়া হয়েছে কারণ থিম 
         সার্ভার এবং ক্লায়েন্ট সাইডে ভিন্ন হতে পারে 
      */}
      <body className="bg-slate-950 text-slate-50 antialiased">
        
        {/* থিম প্রোভাইডার দিয়ে পুরো অ্যাপটি মুড়িয়ে দেওয়া হলো */}
        <ThemeProvider attribute="class" defaultTheme="dark">
          
          <Navbar />
          
          <main className="min-h-screen pt-16">
            {children}
          </main>
          
          <Footer />
          
        </ThemeProvider>
      </body>
    </html>
  );
};

export default RootLayout;