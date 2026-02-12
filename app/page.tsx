import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Link from 'next/link';

import PromoBar from '@/Components/PromoBar';
import Header from '@/Components/Header';
import Footer from '@/Components/Footer';
import SidebarFilters from '@/Components/SidebarFilters';
import ProductCard from '@/Components/ProductCard';
import { products } from '@/data/products';

export default function Home() {
  return (
    <div className="font-display bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 min-h-screen flex flex-col">
      <PromoBar />
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full">
        {/* Hero Section / Breadcrumb */}
        <div className="mb-8">
          <nav aria-label="Breadcrumb" className="flex text-xs uppercase tracking-widest text-slate-500 mb-4">
            <ol className="flex items-center space-x-2">
              <li><Link href="/" className="hover:text-primary">Home</Link></li>
              <li><span className="mx-2">/</span></li>
              <li className="text-primary font-bold">Shop All Collections</li>
            </ol>
          </nav>
          <h1 className="font-serif text-4xl font-bold text-slate-900 dark:text-white">The Royal Collection</h1>
          <p className="mt-2 text-slate-600 dark:text-slate-400 max-w-2xl font-light italic">
            Handcrafted elegance featuring authentic Punjabi silhouettes, intricate zari work, and premium silks.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          <SidebarFilters />

          {/* Product Grid */}
          <div className="flex-1">
            {/* Sorting & View Options */}
            <div className="flex justify-between items-center mb-6 pb-4 border-b border-primary/10">
              <span className="text-sm font-light text-slate-500">
                Showing <span className="text-slate-900 dark:text-white font-semibold">{products.length}</span> of <span className="text-slate-900 dark:text-white font-semibold">48</span> products
              </span>
              <div className="flex items-center space-x-4">
                <select className="bg-transparent border-none text-sm font-medium focus:ring-0 cursor-pointer text-slate-900 dark:text-white">
                  <option>Sort by: Newest Arrivals</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                  <option>Popularity</option>
                </select>
              </div>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-6 gap-y-10">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {/* Pagination */}
            <div className="mt-16 flex justify-center">
              <nav className="flex items-center space-x-2">
                <button className="p-2 rounded-lg hover:bg-primary/10 transition-colors">
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button className="w-10 h-10 rounded-lg bg-primary text-white font-bold text-sm">1</button>
                <button className="w-10 h-10 rounded-lg hover:bg-primary/10 transition-colors text-sm">2</button>
                <button className="w-10 h-10 rounded-lg hover:bg-primary/10 transition-colors text-sm">3</button>
                <span className="px-2">...</span>
                <button className="w-10 h-10 rounded-lg hover:bg-primary/10 transition-colors text-sm">8</button>
                <button className="p-2 rounded-lg hover:bg-primary/10 transition-colors">
                  <ChevronRight className="w-4 h-4" />
                </button>
              </nav>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
