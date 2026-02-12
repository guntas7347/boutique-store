import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

import { CheckCircle as CheckCircleLucide, Truck, CreditCard as CreditCardLucide, Printer, MessageSquare, ArrowRight } from 'lucide-react';

import Header from '@/Components/Header';
import Footer from '@/Components/Footer';
import { products } from '@/data/products';

export default function OrderConfirmationPage() {
    // Mock order items
    const orderItems = [
        { ...products[0], quantity: 1, size: 'M', color: 'Royal Maroon', price: 24999 },
        { ...products[4], quantity: 1, size: 'OS', color: 'Antique Gold', price: 32000 },
    ];

    return (
        <div className="font-display bg-background-light dark:bg-background-dark text-slate-800 dark:text-slate-100 min-h-screen flex flex-col">
            {/* Minimal Header for Order Confirmation */}
            <header className="w-full py-6 px-8 border-b border-[#C5A059]/10 flex justify-between items-center bg-white/80 dark:bg-background-dark/80 backdrop-blur-sm">
                <Link href="/" className="text-2xl font-serif font-bold text-primary tracking-widest uppercase">
                    Royal Punjabi
                </Link>
                <div className="text-xs uppercase tracking-[0.2em] font-semibold text-neutral-500 dark:text-neutral-400 hidden sm:block">
                    The Heritage Collection
                </div>
            </header>

            <main className="max-w-5xl mx-auto px-4 py-12 flex-1 w-full">
                {/* Celebratory Header Section */}
                <div className="text-center mb-16">
                    <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-6">
                        <CheckCircleLucide className="text-primary w-10 h-10" />
                    </div>
                    <h1 className="font-serif text-4xl md:text-6xl text-neutral-800 dark:text-white mb-4 italic">
                        Thank You for Your Order
                    </h1>
                    <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto mb-6">
                        Your exquisite selection from our boutique has been confirmed. We are now preparing your heritage pieces with the utmost care.
                    </p>
                    <div className="inline-block px-6 py-2 bg-[#FAF9F6] dark:bg-primary/5 border border-[#C5A059]/30 rounded-full">
                        <span className="text-sm font-semibold text-[#C5A059] tracking-widest uppercase">Order #RP-88291042</span>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Left: Order Details & Progress */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* Progress Tracker */}
                        <div className="bg-white dark:bg-neutral-900 p-8 rounded-xl shadow-sm border border-neutral-100 dark:border-neutral-800">
                            <div className="flex justify-between items-center mb-8">
                                <h2 className="font-serif text-2xl text-neutral-800 dark:text-white">Delivery Timeline</h2>
                                <span className="text-sm font-medium text-primary">Expected: Oct 12 - Oct 15</span>
                            </div>
                            <div className="relative flex items-center justify-between">
                                {/* Track Line */}
                                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-0.5 bg-neutral-200 dark:bg-neutral-800"></div>
                                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1/4 h-0.5 bg-primary"></div>
                                {/* Steps */}
                                <div className="relative flex flex-col items-center">
                                    <div className="w-4 h-4 rounded-full bg-primary border-4 border-white dark:border-neutral-900 z-10"></div>
                                    <span className="mt-2 text-xs font-bold text-primary uppercase">Placed</span>
                                </div>
                                <div className="relative flex flex-col items-center">
                                    <div className="w-4 h-4 rounded-full bg-neutral-300 dark:bg-neutral-700 border-4 border-white dark:border-neutral-900 z-10"></div>
                                    <span className="mt-2 text-xs font-semibold text-neutral-400 uppercase">Tailoring</span>
                                </div>
                                <div className="relative flex flex-col items-center">
                                    <div className="w-4 h-4 rounded-full bg-neutral-300 dark:bg-neutral-700 border-4 border-white dark:border-neutral-900 z-10"></div>
                                    <span className="mt-2 text-xs font-semibold text-neutral-400 uppercase">Shipped</span>
                                </div>
                                <div className="relative flex flex-col items-center">
                                    <div className="w-4 h-4 rounded-full bg-neutral-300 dark:bg-neutral-700 border-4 border-white dark:border-neutral-900 z-10"></div>
                                    <span className="mt-2 text-xs font-semibold text-neutral-400 uppercase">Delivered</span>
                                </div>
                            </div>
                        </div>

                        {/* Item Summary */}
                        <div className="bg-white dark:bg-neutral-900 rounded-xl shadow-sm border border-neutral-100 dark:border-neutral-800 overflow-hidden">
                            <div className="p-6 border-b border-neutral-100 dark:border-neutral-800">
                                <h2 className="font-serif text-2xl text-neutral-800 dark:text-white">Order Summary</h2>
                            </div>
                            <div className="divide-y divide-neutral-100 dark:divide-neutral-800">
                                {orderItems.map((item, index) => (
                                    <div key={index} className="p-6 flex items-center gap-6">
                                        <div className="w-24 h-32 bg-background-light rounded overflow-hidden flex-shrink-0 relative">
                                            <Image src={item.image} alt={item.name} fill className="object-cover" />
                                        </div>
                                        <div className="flex-grow">
                                            <h3 className="font-semibold text-lg text-neutral-800 dark:text-white">{item.name}</h3>
                                            <p className="text-sm text-neutral-500">Size: {item.size} • Color: {item.color}</p>
                                            <p className="text-sm text-neutral-500 mt-1">Quantity: {item.quantity}</p>
                                        </div>
                                        <div className="text-right">
                                            <span className="font-bold text-lg text-neutral-800 dark:text-white">₹{item.price.toLocaleString()}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Shipping and Payment Details */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="bg-white dark:bg-neutral-900 p-6 rounded-xl shadow-sm border border-neutral-100 dark:border-neutral-800">
                                <div className="flex items-center gap-2 mb-4 text-[#C5A059]">
                                    <Truck className="w-4 h-4" />
                                    <h3 className="text-xs uppercase tracking-widest font-bold">Shipping Address</h3>
                                </div>
                                <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed text-sm">
                                    Aradhya Malhotra<br />
                                    452 Heritage Gardens, Apt 4B<br />
                                    South Extension Part II<br />
                                    New Delhi, 110049<br />
                                    India
                                </p>
                            </div>
                            <div className="bg-white dark:bg-neutral-900 p-6 rounded-xl shadow-sm border border-neutral-100 dark:border-neutral-800">
                                <div className="flex items-center gap-2 mb-4 text-[#C5A059]">
                                    <CreditCardLucide className="w-4 h-4" />
                                    <h3 className="text-xs uppercase tracking-widest font-bold">Payment Method</h3>
                                </div>
                                <p className="text-neutral-700 dark:text-neutral-300 text-sm">
                                    Visa ending in •••• 8812<br />
                                    <span className="text-neutral-500 italic mt-2 block">Transaction ID: TXN_99120AS</span>
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Right: Totals and Actions */}
                    <div className="space-y-6">
                        <div className="bg-white dark:bg-neutral-900 p-8 rounded-xl shadow-sm border border-neutral-100 dark:border-neutral-800 sticky top-8">
                            <h2 className="font-serif text-2xl text-neutral-800 dark:text-white mb-6">Payment Summary</h2>
                            <div className="space-y-4 text-neutral-600 dark:text-neutral-400 text-sm">
                                <div className="flex justify-between">
                                    <span>Subtotal</span>
                                    <span className="text-neutral-800 dark:text-white font-medium">₹56,999.00</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Shipping (Express)</span>
                                    <span className="text-neutral-800 dark:text-white font-medium">₹950.00</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Tax (GST)</span>
                                    <span className="text-neutral-800 dark:text-white font-medium">₹6,839.88</span>
                                </div>
                                <div className="pt-4 mt-4 border-t border-neutral-100 dark:border-neutral-800 flex justify-between items-baseline">
                                    <span className="text-neutral-800 dark:text-white font-bold text-lg">Total Amount</span>
                                    <span className="text-primary font-extrabold text-2xl">₹64,788.88</span>
                                </div>
                            </div>
                            <div className="mt-8 space-y-4">
                                <Link href="/" className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-lg shadow-lg shadow-primary/20 transition-all uppercase tracking-widest text-sm flex items-center justify-center">
                                    Continue Shopping
                                </Link>
                                <button className="w-full bg-white dark:bg-neutral-800 border-2 border-primary/20 text-primary hover:bg-primary/5 font-bold py-4 rounded-lg transition-all uppercase tracking-widest text-sm flex items-center justify-center gap-2">
                                    <Printer className="w-4 h-4" /> Print Invoice
                                </button>
                            </div>
                            <div className="mt-8 pt-8 border-t border-neutral-100 dark:border-neutral-800 text-center">
                                <p className="text-xs text-neutral-500 leading-loose">
                                    Need help with your order? Our artisans are here to assist you.<br />
                                    <Link href="#" className="text-primary font-bold hover:underline">Contact Concierge</Link>
                                </p>
                            </div>
                        </div>

                        {/* Newsletter or Loyalty Subtle Card */}
                        <div className="bg-primary/5 p-6 rounded-xl border border-primary/10">
                            <h4 className="font-serif text-lg text-primary mb-2">Join the Royal Circle</h4>
                            <p className="text-xs text-neutral-600 dark:text-neutral-400 mb-4 leading-relaxed">
                                Sign up for early access to our limited festive drops and exclusive styling guides.
                            </p>
                            <div className="flex gap-2">
                                <input className="bg-white dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700 rounded text-sm w-full focus:ring-primary focus:border-primary px-3 py-2" placeholder="Email address" type="email" />
                                <button className="bg-primary text-white p-2 rounded hover:bg-primary/90 transition-colors">
                                    <ArrowRight className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <footer className="py-12 mt-12 border-t border-[#C5A059]/10 text-center text-neutral-500 text-sm bg-white dark:bg-background-dark/20">
                <p>© 2024 Royal Punjabi Boutique. All rights reserved.</p>
                <div className="flex justify-center gap-6 mt-4 uppercase tracking-[0.2em] text-[10px] font-bold">
                    <Link href="#" className="hover:text-primary transition-colors">Privacy</Link>
                    <Link href="#" className="hover:text-primary transition-colors">Terms</Link>
                    <Link href="#" className="hover:text-primary transition-colors">Returns</Link>
                </div>
            </footer>
        </div>
    );
}
