import React from 'react';
import { Facebook, Camera, Mail, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const Footer = () => {
    return (
        <footer className="bg-white dark:bg-background-dark border-t border-primary/10 mt-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
                    <div className="col-span-1 md:col-span-1">
                        <span className="font-serif text-xl font-bold text-primary tracking-tight">BOUTIQUE STORE</span>
                        <p className="mt-4 text-sm text-slate-500 leading-relaxed italic">
                            Preserving the rich heritage of Punjabi craftsmanship through generations of expert tailoring and design.
                        </p>
                        <div className="flex space-x-4 mt-6">
                            <a href="#" className="text-slate-400 hover:text-primary transition-colors"><Facebook className="w-5 h-5" /></a>
                            <a href="#" className="text-slate-400 hover:text-primary transition-colors"><Camera className="w-5 h-5" /></a>
                            <a href="#" className="text-slate-400 hover:text-primary transition-colors"><Mail className="w-5 h-5" /></a>
                        </div>
                    </div>
                    <div>
                        <h4 className="font-serif text-sm font-bold uppercase tracking-widest mb-6 text-slate-900 dark:text-white">Our Heritage</h4>
                        <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-400">
                            <li><Link href="#" className="hover:text-primary transition-colors">About Our Craft</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">Artisans & Weavers</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">Sustainability</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">Boutique Locations</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-serif text-sm font-bold uppercase tracking-widest mb-6 text-slate-900 dark:text-white">Customer Care</h4>
                        <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-400">
                            <li><Link href="#" className="hover:text-primary transition-colors">Sizing Guide</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">Shipping Policy</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">Returns & Exchanges</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">Track Your Order</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-serif text-sm font-bold uppercase tracking-widest mb-6 text-slate-900 dark:text-white">Newsletter</h4>
                        <p className="text-sm text-slate-500 mb-4 italic font-light">Join the elite list for collection early-access.</p>
                        <div className="relative">
                            <input
                                className="w-full bg-background-light dark:bg-slate-800 border-none rounded-lg py-3 pr-12 text-sm focus:ring-1 focus:ring-primary text-slate-900 dark:text-slate-100 placeholder-slate-400"
                                placeholder="Your email address"
                                type="email"
                            />
                            <button className="absolute right-2 top-2 p-1 text-primary hover:scale-110 transition-transform">
                                <ArrowRight className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                </div>
                <div className="mt-16 pt-8 border-t border-slate-100 dark:border-slate-800 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
                    <p className="text-[10px] uppercase tracking-widest text-slate-400">© 2024 Boutique Store India Private Limited. All Rights Reserved.</p>
                    <div className="flex space-x-6 text-[10px] uppercase tracking-widest text-slate-400">
                        <Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link>
                        <Link href="#" className="hover:text-primary transition-colors">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
