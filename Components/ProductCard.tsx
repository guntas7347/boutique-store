import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Product } from '@/types';

interface ProductCardProps {
    product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
    return (
        <div className="group">
            <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-slate-100 mb-4">
                <Image
                    src={product.image}
                    alt={product.alt}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-6">
                    <Link
                        href={`/product/${product.id}`}
                        className="bg-white text-slate-900 px-6 py-2.5 rounded-full text-xs font-bold tracking-widest uppercase shadow-xl hover:bg-primary hover:text-white transition-all transform translate-y-4 group-hover:translate-y-0 duration-300"
                    >
                        Quick View
                    </Link>
                </div>
                {product.isNew && (
                    <span className="absolute top-4 left-4 bg-primary text-white text-[10px] px-3 py-1 rounded-full uppercase tracking-widest font-bold">
                        New
                    </span>
                )}
                {product.isSoldOut && (
                    <span className="absolute top-4 left-4 bg-slate-900 text-white text-[10px] px-3 py-1 rounded-full uppercase tracking-widest font-bold">
                        Sold Out
                    </span>
                )}
            </div>
            <div className="space-y-1">
                <Link href={`/product/${product.id}`}>
                    <h3 className={`font-serif text-lg group-hover:text-primary transition-colors cursor-pointer ${product.isSoldOut ? 'text-slate-400' : ''}`}>
                        {product.name}
                    </h3>
                </Link>
                <p className="text-xs text-slate-500 italic">{product.category} | {product.description?.split('|')[1]?.trim() || 'Collection'}</p>
                <div className="flex items-center space-x-2 pt-1">
                    <span className={`font-bold ${product.isSoldOut ? 'text-slate-400' : 'text-slate-900 dark:text-white'}`}>
                        ₹{product.price.toLocaleString()}
                    </span>
                    {product.originalPrice && (
                        <span className="text-xs text-slate-400 line-through">
                            ₹{product.originalPrice.toLocaleString()}
                        </span>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
