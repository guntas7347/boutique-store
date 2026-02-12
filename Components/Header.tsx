"use client";

import React from 'react';
import { Search, User, Heart, ShoppingBag, Moon, Sun } from 'lucide-react';
import Link from 'next/link';
import { useDarkMode } from '@/lib/dark';

const Header = () => {
    const { mode, toggle } = useDarkMode();

    return (
        <nav className="sticky top-0 z-50 bg-white/95 dark:bg-background-dark/95 backdrop-blur-md border-b border-primary/10 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    {/* Brand Title */}
                    <Link href="/" className="flex-shrink-0 flex flex-col group">
                        <span className="font-serif text-2xl font-bold tracking-tight text-primary group-hover:opacity-80 transition-opacity">BOUTIQUE STORE</span>
                        <span className="text-[10px] tracking-[0.3em] uppercase opacity-70 text-slate-900 dark:text-slate-100 group-hover:text-primary transition-colors">Royal Punjabi Heritage</span>
                    </Link>

                    {/* Desktop Search */}
                    <div className="hidden md:flex flex-1 max-w-md mx-8 transition-all duration-300">
                        <div className="relative w-full group">
                            <input
                                className="w-full bg-background-light dark:bg-slate-800 border-none rounded-full py-2 pl-10 pr-4 text-sm focus:ring-1 focus:ring-primary text-slate-900 dark:text-slate-100 placeholder-slate-400 transition-all shadow-sm group-hover:shadow-md"
                                placeholder="Search for Anarkalis, Shararas..."
                                type="text"
                            />
                            <Search className="absolute left-3 top-2.5 text-slate-400 w-4 h-4 group-hover:text-primary transition-colors" />
                        </div>
                    </div>

                    {/* Utility Icons */}
                    <div className="flex items-center space-x-4 sm:space-x-6 text-slate-600 dark:text-slate-300">
                        <button
                            onClick={toggle}
                            className="hover:text-primary transition-colors flex items-center p-2 rounded-full hover:bg-primary/5 active:scale-95 duration-200"
                            aria-label="Toggle Dark Mode"
                        >
                            {mode === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                        </button>
                        <Link href='/login' className="hover:text-primary transition-colors flex items-center p-2 rounded-full hover:bg-primary/5 active:scale-95 duration-200">
                            <User className="w-6 h-6" />
                        </Link>
                        {/* <button className="hover:text-primary transition-colors flex items-center relative p-2 rounded-full hover:bg-primary/5 active:scale-95 duration-200">
                            <Heart className="w-6 h-6" />
                            <span className="absolute top-0 right-0 bg-primary text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center animate-bounce-slow">2</span>
                        </button> */}
                        <Link href="/cart" className="hover:text-primary transition-colors flex items-center relative p-2 rounded-full hover:bg-primary/5 active:scale-95 duration-200">
                            <ShoppingBag className="w-6 h-6" />
                            <span className="absolute top-0 right-0 bg-primary text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold animate-bounce-slow">3</span>
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Header;
