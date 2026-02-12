import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, ShoppingBag, Contact, Truck, Gauge, Lock, ShieldCheck, RefreshCw, Banknote } from 'lucide-react';
import { products } from '@/data/products';

export default function CheckoutPage() {
    // Mock cart for checkout summary
    const cartItems = [
        { ...products[0], quantity: 1, size: 'M' },
        { ...products[4], quantity: 1, size: 'OS' }, // Using different product as sample
    ];
    const subtotal = 15749; // Mocked subtotal

    return (
        <div className="font-display bg-background-light dark:bg-background-dark text-slate-800 dark:text-slate-100 min-h-screen">
            {/* Checkout Header */}
            <header className="border-b border-gray-200 dark:border-primary/20 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <Link href="/" className="text-2xl font-bold tracking-tight text-primary uppercase font-serif">Royal Punjabi</Link>
                    </div>
                    <div className="hidden md:flex items-center gap-8">
                        <div className="flex items-center gap-2 text-primary font-semibold">
                            <span className="w-6 h-6 rounded-full border-2 border-primary flex items-center justify-center text-xs">1</span>
                            <span className="text-sm">Cart</span>
                        </div>
                        <div className="w-12 h-px bg-primary/30"></div>
                        <div className="flex items-center gap-2 text-primary font-bold">
                            <span className="w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center text-xs">2</span>
                            <span className="text-sm">Delivery</span>
                        </div>
                        <div className="w-12 h-px bg-gray-300 dark:bg-gray-700"></div>
                        <div className="flex items-center gap-2 text-gray-400">
                            <span className="w-6 h-6 rounded-full border-2 border-gray-300 dark:border-gray-700 flex items-center justify-center text-xs text-gray-400">3</span>
                            <span className="text-sm">Payment</span>
                        </div>
                    </div>
                    <Link href="/cart" className="text-sm font-medium hover:text-primary transition-colors flex items-center gap-1">
                        <ArrowLeft className="w-4 h-4" /> Return to Cart
                    </Link>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-4 py-12">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    {/* Left Column: Delivery & Contact Form */}
                    <div className="lg:col-span-7 xl:col-span-8">
                        <h1 className="text-3xl font-bold mb-8 dark:text-white font-serif">Delivery Details</h1>
                        <form className="space-y-10">
                            {/* Contact Information Section */}
                            <section>
                                <div className="flex items-center gap-3 mb-6">
                                    <Contact className="text-[#C5A059] w-6 h-6" />
                                    <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Contact Information</h2>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">Email Address</label>
                                        <input className="w-full bg-[#F5F5DC] dark:bg-background-dark/50 border border-[#C5A059]/30 rounded-lg p-3 focus:ring-1 focus:ring-[#C5A059] focus:border-[#C5A059] transition-all text-slate-900 dark:text-white placeholder-slate-400" placeholder="customer@example.com" type="email" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">Phone Number</label>
                                        <div className="flex">
                                            <span className="inline-flex items-center px-3 rounded-l-lg border border-r-0 border-[#C5A059]/30 bg-[#FAF9F6] dark:bg-background-dark text-gray-500 text-sm">
                                                +91
                                            </span>
                                            <input className="w-full bg-[#F5F5DC] dark:bg-background-dark/50 border border-[#C5A059]/30 rounded-r-lg p-3 focus:ring-1 focus:ring-[#C5A059] focus:border-[#C5A059] transition-all text-slate-900 dark:text-white placeholder-slate-400" placeholder="98765-43210" type="tel" />
                                        </div>
                                    </div>
                                </div>
                            </section>

                            {/* Shipping Address Section */}
                            <section>
                                <div className="flex items-center gap-3 mb-6">
                                    <Truck className="text-[#C5A059] w-6 h-6" />
                                    <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Shipping Address</h2>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2 md:col-span-2">
                                        <label className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">Full Name</label>
                                        <input className="w-full bg-[#F5F5DC] dark:bg-background-dark/50 border border-[#C5A059]/30 rounded-lg p-3 focus:ring-1 focus:ring-[#C5A059] focus:border-[#C5A059] transition-all text-slate-900 dark:text-white placeholder-slate-400" placeholder="Enter recipient's full name" type="text" />
                                    </div>
                                    <div className="space-y-2 md:col-span-2">
                                        <label className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">Street Address</label>
                                        <input className="w-full bg-[#F5F5DC] dark:bg-background-dark/50 border border-[#C5A059]/30 rounded-lg p-3 focus:ring-1 focus:ring-[#C5A059] focus:border-[#C5A059] transition-all text-slate-900 dark:text-white placeholder-slate-400" placeholder="House number and street name" type="text" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">Apartment, Suite, etc. (Optional)</label>
                                        <input className="w-full bg-[#F5F5DC] dark:bg-background-dark/50 border border-[#C5A059]/30 rounded-lg p-3 focus:ring-1 focus:ring-[#C5A059] focus:border-[#C5A059] transition-all text-slate-900 dark:text-white placeholder-slate-400" placeholder="Apt 4B" type="text" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">City</label>
                                        <input className="w-full bg-[#F5F5DC] dark:bg-background-dark/50 border border-[#C5A059]/30 rounded-lg p-3 focus:ring-1 focus:ring-[#C5A059] focus:border-[#C5A059] transition-all text-slate-900 dark:text-white placeholder-slate-400" placeholder="Amritsar" type="text" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">State / Province</label>
                                        <select className="w-full bg-[#F5F5DC] dark:bg-background-dark/50 border border-[#C5A059]/30 rounded-lg p-3 focus:ring-1 focus:ring-[#C5A059] focus:border-[#C5A059] transition-all text-slate-900 dark:text-white">
                                            <option>Punjab</option>
                                            <option>Delhi</option>
                                            <option>Haryana</option>
                                            <option>Rajasthan</option>
                                        </select>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">ZIP / Postal Code</label>
                                        <input className="w-full bg-[#F5F5DC] dark:bg-background-dark/50 border border-[#C5A059]/30 rounded-lg p-3 focus:ring-1 focus:ring-[#C5A059] focus:border-[#C5A059] transition-all text-slate-900 dark:text-white placeholder-slate-400" placeholder="143001" type="text" />
                                    </div>
                                </div>
                            </section>

                            {/* Delivery Method */}
                            <section>
                                <div className="flex items-center gap-3 mb-6">
                                    <Gauge className="text-[#C5A059] w-6 h-6" />
                                    <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Delivery Method</h2>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <label className="relative flex items-center p-4 cursor-pointer rounded-xl border-2 border-[#C5A059] bg-[#FAF9F6] dark:bg-primary/5">
                                        <input className="h-4 w-4 text-primary border-[#C5A059] focus:ring-primary accent-primary" name="delivery" type="radio" defaultChecked />
                                        <div className="ml-4">
                                            <p className="font-bold text-slate-900 dark:text-white">Standard Shipping</p>
                                            <p className="text-sm text-gray-500">5-7 business days</p>
                                        </div>
                                        <span className="ml-auto font-bold text-slate-900 dark:text-white">Free</span>
                                    </label>
                                    <label className="relative flex items-center p-4 cursor-pointer rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-background-dark/30 hover:border-[#C5A059] transition-all">
                                        <input className="h-4 w-4 text-primary border-gray-300 focus:ring-primary accent-primary" name="delivery" type="radio" />
                                        <div className="ml-4">
                                            <p className="font-bold text-slate-900 dark:text-white">Express Shipping</p>
                                            <p className="text-sm text-gray-500">1-2 business days</p>
                                        </div>
                                        <span className="ml-auto font-bold text-primary">₹950</span>
                                    </label>
                                </div>
                            </section>
                        </form>
                    </div>

                    {/* Right Column: Order Summary */}
                    <div className="lg:col-span-5 xl:col-span-4">
                        <div className="sticky top-32 space-y-6">
                            <div className="bg-white dark:bg-background-dark/50 rounded-xl border border-gray-200 dark:border-primary/20 shadow-sm overflow-hidden">
                                <div className="p-6 bg-[#FAF9F6] dark:bg-primary/10 border-b border-gray-100 dark:border-primary/20">
                                    <h3 className="font-bold text-lg flex items-center gap-2 text-slate-900 dark:text-white">
                                        <ShoppingBag className="text-primary w-5 h-5" />
                                        Order Summary
                                    </h3>
                                </div>
                                <div className="p-6 space-y-6">
                                    {/* Items List */}
                                    <div className="space-y-4">
                                        {cartItems.map((item, index) => (
                                            <div key={index} className="flex gap-4">
                                                <div className="h-20 w-16 flex-shrink-0 bg-gray-100 rounded overflow-hidden relative">
                                                    <Image src={item.image} alt={item.name} fill className="object-cover" />
                                                </div>
                                                <div className="flex-1">
                                                    <p className="font-semibold text-sm text-slate-900 dark:text-white">{item.name}</p>
                                                    <p className="text-xs text-gray-500">Size: {item.size}</p>
                                                    <p className="font-bold mt-1 text-slate-900 dark:text-white">₹{item.price.toLocaleString()}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                    <hr className="border-gray-100 dark:border-primary/10" />
                                    {/* Discount Code */}
                                    <div className="flex gap-2">
                                        <input className="flex-1 bg-[#F5F5DC] dark:bg-background-dark/50 border border-[#C5A059]/30 rounded-lg px-3 py-2 text-sm focus:ring-[#C5A059] text-slate-900 dark:text-white placeholder-slate-400" placeholder="Promo Code" type="text" />
                                        <button className="px-4 py-2 border border-[#C5A059] text-[#C5A059] rounded-lg text-sm font-bold hover:bg-[#C5A059] hover:text-white transition-all uppercase tracking-tighter">Apply</button>
                                    </div>
                                    <hr className="border-gray-100 dark:border-primary/10" />
                                    {/* Pricing Breakdown */}
                                    <div className="space-y-3">
                                        <div className="flex justify-between text-sm">
                                            <span className="text-gray-500">Subtotal</span>
                                            <span className="text-slate-900 dark:text-white">₹{subtotal.toLocaleString()}</span>
                                        </div>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-gray-500">Shipping</span>
                                            <span className="text-green-600 font-medium">Free</span>
                                        </div>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-gray-500">GST (Estimated)</span>
                                            <span className="text-slate-900 dark:text-white">₹1,890</span>
                                        </div>
                                        <div className="flex justify-between text-xl font-bold pt-3 border-t border-gray-100 dark:border-primary/10">
                                            <span className="text-slate-900 dark:text-white">Total</span>
                                            <span className="text-primary">₹{(subtotal + 1890).toLocaleString()}</span>
                                        </div>
                                    </div>
                                    <Link href="/order-confirmation" className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/20 transition-all uppercase tracking-widest text-sm flex items-center justify-center">
                                        Place Order
                                    </Link>
                                </div>
                            </div>
                            {/* Trust Indicators */}
                            <div className="bg-gray-50 dark:bg-background-dark/20 p-4 rounded-lg flex items-center justify-center gap-6">
                                <div className="flex flex-col items-center gap-1 opacity-60 text-slate-600 dark:text-slate-400">
                                    <ShieldCheck className="w-5 h-5" />
                                    <span className="text-[10px] uppercase font-bold tracking-tighter">Secure SSL</span>
                                </div>
                                <div className="flex flex-col items-center gap-1 opacity-60 text-slate-600 dark:text-slate-400">
                                    <RefreshCw className="w-5 h-5" />
                                    <span className="text-[10px] uppercase font-bold tracking-tighter">Easy Returns</span>
                                </div>
                                <div className="flex flex-col items-center gap-1 opacity-60 text-slate-600 dark:text-slate-400">
                                    <Banknote className="w-5 h-5" />
                                    <span className="text-[10px] uppercase font-bold tracking-tighter">COD Available</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <footer className="mt-20 border-t border-gray-200 dark:border-primary/20 py-10 bg-white dark:bg-background-dark">
                <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-sm text-gray-500">© 2024 Royal Punjabi Boutique. All rights reserved.</p>
                    <div className="flex gap-6">
                        <Link href="#" className="text-sm text-gray-500 hover:text-primary transition-colors">Privacy Policy</Link>
                        <Link href="#" className="text-sm text-gray-500 hover:text-primary transition-colors">Terms of Service</Link>
                        <Link href="#" className="text-sm text-gray-500 hover:text-primary transition-colors">Contact Us</Link>
                    </div>
                </div>
            </footer>
        </div>
    );
}
