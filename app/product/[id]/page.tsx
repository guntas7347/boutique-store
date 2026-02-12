import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ChevronRight, Star, Ruler, ShoppingCart, Heart, Truck, CheckCircle, ChevronDown, ChevronUp, ArrowRight } from 'lucide-react';

import Header from '@/Components/Header';
import Footer from '@/Components/Footer';
import PromoBar from '@/Components/PromoBar';
import ProductCard from '@/Components/ProductCard';
import { products } from '@/data/products';

export function generateStaticParams() {
    return products.map((product) => ({
        id: product.id,
    }));
}

export default async function ProductPage({ params }: { params: { id: string } }) {
    const { id } = await params;
    const product = products.find((p) => p.id === id);

    console.log(id)

    if (!product) {
        notFound();
    }

    // Related products (just excluding current one for demo)
    const relatedProducts = products.filter((p) => p.id !== id).slice(0, 4);

    return (
        <div className="font-display bg-background-light dark:bg-background-dark text-slate-800 dark:text-slate-100 antialiased overflow-x-hidden">
            <PromoBar />
            <Header />

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Breadcrumbs */}
                <nav className="mb-8 flex items-center text-xs uppercase tracking-widest text-slate-500 font-medium">
                    <Link href="/" className="hover:text-primary transition-colors">Home</Link>
                    <ChevronRight className="w-3 h-3 mx-2" />
                    <Link href="/" className="hover:text-primary transition-colors">Collections</Link>
                    <ChevronRight className="w-3 h-3 mx-2" />
                    <span className="text-secondary">{product.name}</span>
                </nav>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                    {/* Left Side: Image Gallery */}
                    <div className="lg:col-span-7 grid grid-cols-12 gap-4">
                        {/* Thumbnails */}
                        <div className="col-span-2 space-y-4">
                            {[1, 2, 3, 4].map((i) => (
                                <div key={i} className="aspect-[3/4] rounded-lg overflow-hidden border border-slate-200 hover:border-primary/50 cursor-pointer relative">
                                    <Image
                                        src={product.image}
                                        alt={`${product.name} thumbnail ${i}`}
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                            ))}
                        </div>
                        {/* Main Image */}
                        <div className="col-span-10 relative group">
                            <div className="aspect-[3/4.5] rounded-xl overflow-hidden bg-white shadow-xl shadow-slate-200 dark:shadow-none relative">
                                <Image
                                    src={product.image}
                                    alt={product.name}
                                    fill
                                    className="object-cover"
                                    priority
                                />
                            </div>
                        </div>
                    </div>

                    {/* Right Side: Product Details (Sticky) */}
                    <div className="lg:col-span-5 sticky top-28">
                        <div className="bg-white dark:bg-background-dark/50 p-8 rounded-2xl border border-slate-200 dark:border-slate-800">
                            <div className="flex items-center gap-2 mb-2">
                                <span className="text-[10px] bg-[#C5A059] text-white px-2 py-0.5 rounded-full tracking-tighter font-bold uppercase">{product.category}</span>
                                <div className="flex text-[#C5A059]">
                                    {[1, 2, 3, 4, 5].map((s) => (
                                        <Star key={s} className="w-4 h-4 fill-current" />
                                    ))}
                                </div>
                            </div>
                            <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-2 leading-tight font-serif">{product.name}</h1>
                            <p className="text-[#C5A059] font-semibold text-lg mb-6 tracking-wide italic">{product.description}</p>

                            <div className="flex items-baseline gap-4 mb-8">
                                <span className="text-3xl font-bold text-primary">₹{product.price.toLocaleString()}</span>
                                {product.originalPrice && (
                                    <>
                                        <span className="text-lg text-slate-400 line-through">₹{product.originalPrice.toLocaleString()}</span>
                                        <span className="text-sm font-bold text-green-600 bg-green-50 px-2 py-1 rounded">
                                            {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
                                        </span>
                                    </>
                                )}
                            </div>

                            <div className="space-y-6">
                                {/* Size Selection */}
                                <div>
                                    <div className="flex justify-between items-center mb-4">
                                        <span className="text-sm font-bold uppercase tracking-widest text-slate-500">Select Size</span>
                                        <button className="text-xs text-primary font-bold underline flex items-center gap-1">
                                            <Ruler className="w-4 h-4" /> Size Guide
                                        </button>
                                    </div>
                                    <div className="flex flex-wrap gap-3">
                                        {['S', 'M', 'L', 'XL', 'XXL'].map((size) => (
                                            <button
                                                key={size}
                                                className={`h-12 w-16 flex items-center justify-center rounded border font-bold transition-all ${size === 'M'
                                                    ? 'border-2 border-primary bg-primary/5 text-primary'
                                                    : 'border-slate-200 hover:border-primary hover:bg-primary/5 dark:border-slate-700'
                                                    }`}
                                            >
                                                {size}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* CTA Buttons */}
                                <div className="grid grid-cols-1 gap-4 pt-4">
                                    <button className="bg-primary text-white h-14 rounded-lg font-bold text-lg uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">
                                        <ShoppingCart className="w-5 h-5" />
                                        Add to Bag
                                    </button>
                                    <button className="bg-white dark:bg-transparent text-slate-800 dark:text-white border-2 border-slate-200 dark:border-slate-700 h-14 rounded-lg font-bold text-lg uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all">
                                        <Heart className="w-5 h-5" />
                                        Wishlist
                                    </button>
                                </div>

                                {/* Highlights */}
                                <div className="grid grid-cols-2 gap-4 py-6 border-y border-slate-100 dark:border-slate-800">
                                    <div className="flex items-center gap-3">
                                        <Truck className="text-[#C5A059] w-5 h-5" />
                                        <span className="text-xs font-medium">Free Express Shipping</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <CheckCircle className="text-[#C5A059] w-5 h-5" />
                                        <span className="text-xs font-medium">Authentic Handwork</span>
                                    </div>
                                </div>

                                {/* Informational Tabs/Accordions */}
                                <div className="space-y-4">
                                    {/* Simplified for demo */}
                                    <div className="py-3 border-b border-slate-100 dark:border-slate-800">
                                        <span className="text-sm font-bold uppercase tracking-widest flex justify-between cursor-pointer">
                                            Product Details <ChevronDown className="w-4 h-4" />
                                        </span>
                                        <div className="py-4 text-sm text-slate-600 dark:text-slate-400 leading-relaxed space-y-3">
                                            <p>Experience the royal heritage with our meticulously handcrafted Heritage Silk suit.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Recommended / Related Section */}
                <section className="mt-24">
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-2xl font-extrabold tracking-tight font-serif text-slate-900 dark:text-white">Complete the Look</h2>
                        <Link href="/" className="text-primary font-bold flex items-center gap-1 hover:underline">
                            View More <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {relatedProducts.map((p) => (
                            <ProductCard key={p.id} product={p} />
                        ))}
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}
