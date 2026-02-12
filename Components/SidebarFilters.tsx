"use client";

import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Filter } from 'lucide-react';

const SidebarFilters = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <aside className="w-full lg:w-64 flex-shrink-0">
            {/* Mobile Toggle Button */}
            <div className="lg:hidden mb-6">
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="w-full flex items-center justify-between px-4 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-sm text-slate-900 dark:text-white font-medium"
                >
                    <span className="flex items-center gap-2">
                        <Filter className="w-4 h-4" />
                        Filters & Sorting
                    </span>
                    {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
            </div>

            {/* Filter Content */}
            <div className={`${isOpen ? 'block' : 'hidden'} lg:block sticky top-28 space-y-8 animate-fade-in`}>
                {/* Category */}
                <div>
                    <h3 className="font-serif text-lg font-bold mb-4 border-b border-primary/20 pb-2 text-slate-900 dark:text-white">Collections</h3>
                    <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-300">
                        <li>
                            <label className="flex items-center cursor-pointer group">
                                <input type="checkbox" className="rounded text-primary focus:ring-primary mr-3 accent-primary" />
                                <span className="group-hover:text-primary transition-colors">Anarkali Suits</span>
                            </label>
                        </li>
                        <li>
                            <label className="flex items-center cursor-pointer group">
                                <input type="checkbox" className="rounded text-primary focus:ring-primary mr-3 accent-primary" defaultChecked />
                                <span className="group-hover:text-primary transition-colors text-primary font-medium">Salwar Kameez</span>
                            </label>
                        </li>
                        <li>
                            <label className="flex items-center cursor-pointer group">
                                <input type="checkbox" className="rounded text-primary focus:ring-primary mr-3 accent-primary" />
                                <span className="group-hover:text-primary transition-colors">Sharara Sets</span>
                            </label>
                        </li>
                        <li>
                            <label className="flex items-center cursor-pointer group">
                                <input type="checkbox" className="rounded text-primary focus:ring-primary mr-3 accent-primary" />
                                <span className="group-hover:text-primary transition-colors">Patiala Heritage</span>
                            </label>
                        </li>
                        <li>
                            <label className="flex items-center cursor-pointer group">
                                <input type="checkbox" className="rounded text-primary focus:ring-primary mr-3 accent-primary" />
                                <span className="group-hover:text-primary transition-colors">Bridal Couture</span>
                            </label>
                        </li>
                    </ul>
                </div>

                {/* Color */}
                <div>
                    <h3 className="font-serif text-lg font-bold mb-4 border-b border-primary/20 pb-2 text-slate-900 dark:text-white">Palette</h3>
                    <div className="flex flex-wrap gap-3">
                        <button className="w-8 h-8 rounded-full border border-slate-200 dark:border-slate-600 bg-[#fdfbf7]" title="Cream"></button>
                        <button className="w-8 h-8 rounded-full border border-slate-200 dark:border-slate-600 bg-[#d41121]" title="Royal Red"></button>
                        <button className="w-8 h-8 rounded-full border border-slate-200 dark:border-slate-600 bg-[#004225]" title="Emerald"></button>
                        <button className="w-8 h-8 rounded-full border border-slate-200 dark:border-slate-600 bg-[#FFD700]" title="Gold"></button>
                        <button className="w-8 h-8 rounded-full border border-slate-200 dark:border-slate-600 bg-[#800020]" title="Burgundy"></button>
                    </div>
                </div>

                {/* Size */}
                <div>
                    <h3 className="font-serif text-lg font-bold mb-4 border-b border-primary/20 pb-2 text-slate-900 dark:text-white">Size</h3>
                    <div className="grid grid-cols-3 gap-2 text-slate-600 dark:text-slate-300">
                        <button className="py-2 text-xs border border-slate-200 dark:border-slate-700 rounded-lg hover:border-primary hover:text-primary transition-all hover:bg-white dark:hover:bg-slate-800">S</button>
                        <button className="py-2 text-xs border border-primary bg-primary/10 text-primary font-bold rounded-lg">M</button>
                        <button className="py-2 text-xs border border-slate-200 dark:border-slate-700 rounded-lg hover:border-primary hover:text-primary transition-all hover:bg-white dark:hover:bg-slate-800">L</button>
                        <button className="py-2 text-xs border border-slate-200 dark:border-slate-700 rounded-lg hover:border-primary hover:text-primary transition-all hover:bg-white dark:hover:bg-slate-800">XL</button>
                        <button className="py-2 text-xs border border-slate-200 dark:border-slate-700 rounded-lg hover:border-primary hover:text-primary transition-all hover:bg-white dark:hover:bg-slate-800">XXL</button>
                        <button className="py-2 text-xs border border-slate-200 dark:border-slate-700 rounded-lg hover:border-primary hover:text-primary transition-all hover:bg-white dark:hover:bg-slate-800">Custom</button>
                    </div>
                </div>

                {/* Price Range */}
                <div>
                    <h3 className="font-serif text-lg font-bold mb-4 border-b border-primary/20 pb-2 text-slate-900 dark:text-white">Price Range</h3>
                    <input
                        type="range"
                        min="5000"
                        max="100000"
                        step="1000"
                        className="w-full accent-primary h-1 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer"
                    />
                    <div className="flex justify-between mt-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                        <span>₹5,000</span>
                        <span>₹1,00,000+</span>
                    </div>
                </div>
            </div>
        </aside>
    );
};

export default SidebarFilters;
