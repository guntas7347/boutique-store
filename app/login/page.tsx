import React from 'react';
import Link from 'next/link';
import { ShieldCheck, Lock } from 'lucide-react';

export default function LoginPage() {
    return (
        <div className="font-display bg-background-light dark:bg-background-dark text-slate-800 dark:text-slate-100 min-h-screen flex flex-col relative overflow-hidden">
            {/* Subtle Background pattern */}
            <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#c5a059 0.5px, transparent 0.5px)', backgroundSize: '24px 24px' }}></div>

            {/* Main Navigation/Header (Minimalist) */}
            <header className="relative z-10 py-8 px-6 md:px-12 flex justify-between items-center">
                <div className="flex items-center space-x-2">
                    <Link href="/" className="text-2xl font-bold tracking-tighter text-[#C5A059]">B.S.</Link>
                </div>
                <nav>
                    <Link href="/" className="text-sm uppercase tracking-widest text-primary hover:opacity-80 transition-opacity">Back to Gallery</Link>
                </nav>
            </header>

            {/* Login Container */}
            <main className="flex-grow flex items-center justify-center px-4 relative z-10">
                <div className="max-w-xl w-full">
                    {/* Branding Section */}
                    <div className="text-center mb-12">
                        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-3">Boutique Store</h1>
                        <p className="text-[#C5A059] italic text-lg md:text-xl">Exquisite Punjabi Suits</p>
                        <div className="w-16 h-px bg-[#C5A059] mx-auto mt-6"></div>
                    </div>

                    {/* Login Card */}
                    <div className="bg-white dark:bg-slate-900 rounded-xl shadow-xl shadow-[#C5A059]/5 border border-[#F5F0E5] dark:border-slate-800 p-8 md:p-12 text-center">
                        <div className="mb-10">
                            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/5 mb-6">
                                <ShieldCheck className="text-primary w-8 h-8" />
                            </div>
                            <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-4">We value your security</h2>
                            <p className="text-gray-600 dark:text-gray-400 leading-relaxed max-w-sm mx-auto">
                                We use Google Login exclusively to ensure the highest level of protection for your account, avoiding traditional email and password risks.
                            </p>
                        </div>

                        {/* Google Login Button */}
                        <div className="space-y-6">
                            <p className="text-sm text-gray-400 uppercase tracking-widest">Sign in to your wardrobe</p>
                            <button className="group relative w-full flex justify-center items-center py-4 px-6 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 hover:bg-gray-50 dark:hover:bg-slate-700 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary shadow-sm hover:shadow-md">
                                <div className="absolute left-6">
                                    <svg className="h-6 w-6" viewBox="0 0 24 24">
                                        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path>
                                        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path>
                                        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"></path>
                                        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 12-4.53z" fill="#EA4335"></path>
                                    </svg>
                                </div>
                                <span className="text-gray-700 dark:text-gray-200 font-bold text-lg">Login with Google</span>
                            </button>
                            <div className="flex items-center justify-center space-x-2 text-xs text-gray-400">
                                <Lock className="w-4 h-4" />
                                <span>Securely encrypted by Google</span>
                            </div>
                        </div>
                    </div>

                    {/* Additional Links */}
                    <div className="mt-8 flex flex-col items-center space-y-4">
                        <div className="flex space-x-6 text-sm text-gray-500 dark:text-gray-400">
                            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
                            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
                            <a href="#" className="hover:text-primary transition-colors">Contact Support</a>
                        </div>
                    </div>
                </div>
            </main>

            {/* Footer Decorative Image */}
            <footer className="mt-auto relative h-32 w-full overflow-hidden opacity-40">
                <div className="absolute inset-0 bg-gradient-to-t from-background-light dark:from-background-dark to-transparent z-10"></div>
                <div className="w-full h-full bg-slate-300"></div> {/* Placeholder for the image in HTML */}
            </footer>

        </div>
    );
}
