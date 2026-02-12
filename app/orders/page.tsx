import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Search, ShoppingBag, Wand2, PhoneCall } from 'lucide-react';

import { products } from '@/data/products';

export default function MyOrdersPage() {
    // Mock orders
    const orders = [
        {
            id: 'RP-88291',
            date: 'October 24, 2023',
            status: 'Shipped',
            total: 18500,
            items: [products[1]], // Silk Tussar Sharara
            trackStatus: 2 // 0: Ordered, 1: Processing, 2: Shipped, 3: Delivered
        },
        {
            id: 'RP-88102',
            date: 'October 18, 2023',
            status: 'Processing',
            total: 24900,
            items: [products[0]], // Zari-Work Velvet Anarkali
            trackStatus: 1
        }
    ];

    return (
        <div className="font-display bg-background-light dark:bg-background-dark text-slate-800 dark:text-slate-100 min-h-screen">
            <header className="bg-white/80 dark:bg-black/20 backdrop-blur-md sticky top-0 z-50 border-b border-primary/10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-20">
                        <div className="flex items-center gap-2">
                            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                                <Wand2 className="text-white w-5 h-5" />
                            </div>
                            <span className="text-2xl font-bold tracking-tight text-primary">Royal Punjabi</span>
                        </div>
                        <nav className="hidden md:flex space-x-8 text-sm font-semibold uppercase tracking-widest">
                            <Link href="/" className="hover:text-primary transition-colors">Collections</Link>
                            <Link href="#" className="hover:text-primary transition-colors">Bespoke</Link>
                            <Link href="#" className="hover:text-primary transition-colors text-primary border-b-2 border-primary">My Account</Link>
                        </nav>
                        <div className="flex items-center gap-4">
                            <button className="p-2 hover:bg-primary/10 rounded-full transition-colors">
                                <Search className="w-5 h-5" />
                            </button>
                            <button className="p-2 hover:bg-primary/10 rounded-full transition-colors relative">
                                <ShoppingBag className="w-5 h-5" />
                                <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full"></span>
                            </button>
                            <div className="w-10 h-10 rounded-full border-2 border-primary/20 overflow-hidden bg-slate-200 flex items-center justify-center">
                                <div className="w-full h-full flex items-center justify-center bg-primary/20 text-primary font-bold">U</div>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {/* Page Header */}
                <div className="mb-10">
                    <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-2 font-serif">My Orders</h1>
                    <p className="text-slate-500 dark:text-slate-400">Manage your luxury suit purchases and track their delivery progress.</p>
                </div>

                {/* Tab Navigation */}
                <div className="flex items-center space-x-8 border-b border-slate-200 dark:border-slate-800 mb-8">
                    <button className="pb-4 text-sm font-bold uppercase tracking-widest text-primary border-b-2 border-primary">
                        Current Orders ({orders.length})
                    </button>
                    <button className="pb-4 text-sm font-bold uppercase tracking-widest text-slate-400 hover:text-slate-600 transition-colors">
                        Order History
                    </button>
                </div>

                {/* Orders List */}
                <div className="space-y-6">
                    {orders.map((order) => (
                        <div key={order.id} className="bg-white dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800 rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow group">
                            <div className="p-6 md:p-8">
                                <div className="flex flex-col md:flex-row gap-8">
                                    {/* Image */}
                                    <div className="w-full md:w-32 h-40 md:h-32 flex-shrink-0 bg-slate-50 dark:bg-slate-800 rounded-lg overflow-hidden border border-slate-100 dark:border-slate-800 relative">
                                        <Image src={order.items[0].image} alt={order.items[0].name} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                                    </div>
                                    {/* Info */}
                                    <div className="flex-grow">
                                        <div className="flex flex-wrap justify-between items-start gap-4 mb-4">
                                            <div>
                                                <h3 className="text-xl font-bold text-slate-900 dark:text-white font-serif">{order.items[0].name}</h3>
                                                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Order ID: <span className="text-slate-900 dark:text-slate-200 font-semibold">#{order.id}</span></p>
                                                <p className="text-sm text-slate-500 dark:text-slate-400">Placed on: {order.date}</p>
                                            </div>
                                            <div className="flex flex-col items-end">
                                                <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${order.status === 'Shipped'
                                                        ? 'bg-primary/10 text-primary border-primary/20'
                                                        : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-700'
                                                    }`}>
                                                    {order.status === 'Shipped' && <span className="w-2 h-2 rounded-full bg-primary mr-2 animate-pulse"></span>}
                                                    {order.status}
                                                </span>
                                                <p className="text-2xl font-extrabold text-primary mt-3">₹{order.total.toLocaleString()}.00</p>
                                            </div>
                                        </div>
                                        {/* Delivery Status Visualization */}
                                        <div className="mt-6">
                                            <div className="relative w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                                                <div className="absolute top-0 left-0 h-full bg-primary rounded-full" style={{ width: `${(order.trackStatus + 1) * 33.33}%` }}></div>
                                            </div>
                                            <div className="flex justify-between mt-2 text-[10px] font-bold uppercase tracking-widest text-slate-400">
                                                <span className={order.trackStatus >= 0 ? 'text-primary' : ''}>Ordered</span>
                                                <span className={order.trackStatus >= 1 ? 'text-primary' : ''}>Processing</span>
                                                <span className={order.trackStatus >= 2 ? 'text-primary' : ''}>Shipped</span>
                                                <span className={order.trackStatus >= 3 ? 'text-primary' : ''}>Delivered</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            {/* Actions */}
                            <div className="bg-slate-50 dark:bg-white/5 border-t border-slate-100 dark:border-slate-800 p-4 md:px-8 flex flex-wrap gap-4 justify-end">
                                <button className="px-6 py-2.5 rounded-lg text-sm font-bold border border-slate-200 dark:border-slate-700 hover:bg-white dark:hover:bg-slate-800 transition-colors text-slate-900 dark:text-white">
                                    View Order Details
                                </button>
                                <button className={`px-8 py-2.5 rounded-lg text-sm font-bold ${order.status === 'Shipped'
                                        ? 'bg-primary text-white hover:bg-primary/90 shadow-lg shadow-primary/20'
                                        : 'bg-slate-200 dark:bg-slate-700 text-slate-400 cursor-not-allowed'
                                    } transition-all`}>
                                    Track Shipment
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Help Section */}
                <div className="mt-16 bg-primary/5 rounded-2xl p-8 border border-primary/10 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center text-primary">
                            <PhoneCall className="w-6 h-6" />
                        </div>
                        <div>
                            <h4 className="font-bold text-lg text-slate-900 dark:text-white">Need help with your orders?</h4>
                            <p className="text-slate-500 dark:text-slate-400 text-sm">Our artisans and support team are here for you 24/7.</p>
                        </div>
                    </div>
                    <div className="flex gap-4">
                        <button className="px-6 py-2 rounded-lg text-sm font-bold border border-primary text-primary hover:bg-primary hover:text-white transition-all">
                            Chat with Us
                        </button>
                        <button className="px-6 py-2 rounded-lg text-sm font-bold text-slate-600 dark:text-slate-300 hover:underline">
                            View FAQ
                        </button>
                    </div>
                </div>
            </main>

            <footer className="mt-20 border-t border-primary/10 py-12 bg-white dark:bg-black/10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
                    <div className="flex items-center gap-2 mb-6">
                        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                            <Wand2 className="text-white w-4 h-4" />
                        </div>
                        <span className="text-xl font-bold tracking-tight text-primary">Royal Punjabi</span>
                    </div>
                    <p className="text-sm text-slate-400 dark:text-slate-500 mb-8 text-center max-w-md">
                        Experience the luxury of traditional craftsmanship, tailored for the modern queen. Pure fabrics, intricate embroidery, and royal silhouettes.
                    </p>
                    <p className="mt-8 text-xs text-slate-400 uppercase tracking-widest">© 2023 Royal Punjabi Boutique. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
}
