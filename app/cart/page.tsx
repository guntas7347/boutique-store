import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Minus, Plus, Trash2, ArrowLeft, Lock, ShieldCheck, Truck, RotateCcw } from 'lucide-react';

import Header from '@/Components/Header';
import Footer from '@/Components/Footer';
import PromoBar from '@/Components/PromoBar';
import { products } from '@/data/products';

export default function CartPage() {
    // Mock cart items based on sample products
    const cartItems = [
        { ...products[0], quantity: 1, size: 'M', color: 'Royal Red' },
        { ...products[1], quantity: 1, size: 'L', color: 'Antique Cream' },
    ];

    const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

    return (
        <div className="font-display bg-background-light dark:bg-background-dark text-slate-800 dark:text-slate-100 min-h-screen flex flex-col">
            <PromoBar />
            <Header />

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-1 w-full">
                {/* Page Header */}
                <header className="mb-12">
                    <h1 className="text-4xl font-light tracking-tight mb-2 font-serif text-slate-900 dark:text-white">Your Shopping Bag</h1>
                    <p className="text-slate-500 dark:text-slate-400 font-medium">{cartItems.length} Items in your selection</p>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                    {/* Cart Items List */}
                    <div className="lg:col-span-8">
                        <div className="space-y-8">
                            {cartItems.map((item) => (
                                <div key={`${item.id}-${item.size}`} className="flex flex-col sm:flex-row gap-6 p-6 bg-white dark:bg-background-dark/40 rounded-xl border border-primary/5 shadow-sm">
                                    <div className="w-full sm:w-40 aspect-[3/4] overflow-hidden rounded-lg bg-slate-100 relative">
                                        <Image
                                            src={item.image}
                                            alt={item.name}
                                            fill
                                            className="object-cover"
                                        />
                                    </div>
                                    <div className="flex-1 flex flex-col justify-between">
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <h3 className="text-xl font-semibold mb-1 font-serif text-slate-900 dark:text-white">{item.name}</h3>
                                                <p className="text-sm text-slate-500 mb-4 tracking-wide uppercase">SKU: RPS-2024-00{item.id}</p>
                                                <div className="flex space-x-6 text-sm">
                                                    <p><span className="text-slate-400 uppercase text-xs block mb-1">Size</span> <span className="font-medium text-slate-900 dark:text-white">{item.size}</span></p>
                                                    <p><span className="text-slate-400 uppercase text-xs block mb-1">Color</span> <span className="font-medium text-slate-900 dark:text-white">{item.category.split('|').pop()?.trim() || 'Multicolor'}</span></p>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <p className="text-xl font-bold text-primary">₹{item.price.toLocaleString()}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center justify-between mt-8">
                                            <div className="flex items-center border border-primary/10 rounded-lg bg-background-light dark:bg-slate-800 overflow-hidden">
                                                <button className="px-3 py-1 hover:bg-primary/10 transition-colors text-slate-600 dark:text-slate-400">
                                                    <Minus className="w-3 h-3" />
                                                </button>
                                                <input className="w-12 text-center border-none bg-transparent text-sm focus:ring-0 font-bold text-slate-900 dark:text-white" type="text" defaultValue={item.quantity} readOnly />
                                                <button className="px-3 py-1 hover:bg-primary/10 transition-colors text-slate-600 dark:text-slate-400">
                                                    <Plus className="w-3 h-3" />
                                                </button>
                                            </div>
                                            <button className="flex items-center text-slate-400 hover:text-primary transition-colors text-sm uppercase tracking-widest font-bold">
                                                <Trash2 className="w-4 h-4 mr-1" />
                                                Remove
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="mt-8">
                            <Link href="/" className="inline-flex items-center text-sm font-bold uppercase tracking-widest hover:text-primary transition-colors text-slate-900 dark:text-white">
                                <ArrowLeft className="w-4 h-4 mr-2" />
                                Continue Shopping
                            </Link>
                        </div>
                    </div>

                    {/* Cart Totals Sidebar */}
                    <aside className="lg:col-span-4 sticky top-28">
                        <div className="bg-white dark:bg-background-dark/40 rounded-xl border border-primary/10 shadow-sm p-8">
                            <h2 className="text-xl font-bold mb-6 tracking-tight uppercase font-serif text-slate-900 dark:text-white">Order Summary</h2>
                            <div className="space-y-4 mb-8">
                                <div className="flex justify-between text-slate-600 dark:text-slate-400">
                                    <span>Subtotal</span>
                                    <span className="font-semibold text-slate-900 dark:text-white">₹{subtotal.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between text-slate-600 dark:text-slate-400">
                                    <span>Estimated Shipping</span>
                                    <span className="text-slate-900 dark:text-white">Complimentary</span>
                                </div>
                                <div className="flex justify-between text-slate-600 dark:text-slate-400">
                                    <span>Tax (Calculated at checkout)</span>
                                    <span className="text-slate-900 dark:text-white">--</span>
                                </div>
                            </div>
                            <div className="mb-8">
                                <label className="block text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">Promo Code</label>
                                <div className="flex gap-2">
                                    <input className="flex-1 bg-background-light dark:bg-slate-800 border-primary/10 rounded-lg text-sm focus:ring-primary focus:border-primary text-slate-900 dark:text-white p-2" placeholder="Enter code" type="text" />
                                    <button className="px-4 py-2 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-bold uppercase hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-slate-900 dark:text-white">Apply</button>
                                </div>
                            </div>
                            <div className="pt-6 border-t border-primary/10 mb-8">
                                <div className="flex justify-between items-end">
                                    <span className="text-lg font-light text-slate-900 dark:text-white">Total</span>
                                    <span className="text-3xl font-extrabold text-primary">₹{subtotal.toLocaleString()}</span>
                                </div>
                            </div>
                            <Link href="/checkout" className="w-full bg-primary text-white py-4 rounded-lg font-bold uppercase tracking-[0.2em] text-sm hover:opacity-90 transition-all flex items-center justify-center space-x-2">
                                <span>Proceed to Checkout</span>
                                <Lock className="w-4 h-4" />
                            </Link>
                            <div className="mt-8 space-y-4">
                                <div className="flex items-center space-x-3 text-xs text-slate-500">
                                    <ShieldCheck className="w-4 h-4 text-green-600" />
                                    <span>Secure checkout powered by RoyalPay</span>
                                </div>
                                <div className="flex items-center space-x-3 text-xs text-slate-500">
                                    <Truck className="w-4 h-4" />
                                    <span>Standard delivery within 3-5 working days</span>
                                </div>
                                <div className="flex items-center space-x-3 text-xs text-slate-500">
                                    <RotateCcw className="w-4 h-4" />
                                    <span>14-day hassle-free returns policy</span>
                                </div>
                            </div>
                        </div>
                        {/* Trust Badge Banner */}
                        <div className="mt-6 flex justify-center items-center space-x-4 opacity-40 grayscale contrast-125">
                            {/* Placeholder for trust badges if needed, currently using icons in text above */}
                        </div>
                    </aside>
                </div>
            </main>

            <Footer />
        </div>
    );
}
